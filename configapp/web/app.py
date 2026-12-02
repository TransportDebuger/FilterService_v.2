import sys
import os
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

import logging
import yaml
import atexit
from flask import Flask, jsonify, render_template
from flasgger import Swagger
from di.container import Container
from web.controller.auth_controller import AuthController, auth_bp
from web.controller.config_controller import ConfigController, config_bp
from web.controller.service_controller import ServiceController, service_bp
from web.controller.export_controller import ExportController, export_bp
from web.middleware.jwt_auth import create_jwt_middleware
from web.controller.comparison_controller import ComparisonController, comparison_bp

def bundle_openapi_spec(spec_dir: Path, root_file: str) -> dict:
    """
    Читает корневой OpenAPI YAML и рекурсивно разрешает локальные $ref 
    к другим YAML-файлам, возвращая единый словарь для flasgger.
    """
    spec_path = spec_dir / root_file
    if not spec_path.exists():
        return {}
        
    with open(spec_path, 'r', encoding='utf-8') as f:
        root_spec = yaml.safe_load(f)
    
    def resolve_refs(node, current_dir):
        if isinstance(node, dict):
            if '$ref' in node and not node['$ref'].startswith(('http://', 'https://', '#/')):
                ref_path = node['$ref']
                if '#' in ref_path:
                    file_part, anchor_part = ref_path.split('#', 1)
                else:
                    file_part, anchor_part = ref_path, None
                
                if file_part:
                    full_path = (current_dir / file_part).resolve()
                    if not full_path.exists():
                        return node # Если файл не найден, возвращаем как есть
                    with open(full_path, 'r', encoding='utf-8') as f:
                        ref_data = yaml.safe_load(f)
                    
                    if anchor_part:
                        keys = [k for k in anchor_part.split('/') if k]
                        for k in keys:
                            ref_data = ref_data.get(k, {})
                    
                    return resolve_refs(ref_data, full_path.parent)
            else:
                return {k: resolve_refs(v, current_dir) for k, v in node.items()}
        elif isinstance(node, list):
            return [resolve_refs(item, current_dir) for item in node]
        return node

    return resolve_refs(root_spec, spec_path.parent)

def create_app() -> Flask:
    app = Flask(__name__, 
                static_folder='static', 
                template_folder='templates')
    
    # Настройка логирования
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    logger = logging.getLogger(__name__)
    
    # Инициализация DI контейнера
    container = Container()
    
    # =========================================================================
    # Регистрация контроллеров и маршрутов
    # =========================================================================
    
    # 1. Модуль аутентификации
    auth_controller = AuthController(
        authenticate_use_case=container.authenticate_user_use_case(),
        jwt_provider=container.jwt_provider
    )
    auth_controller.register_routes()
    
    # 2. Модуль управления конфигурацией
    config_controller = ConfigController(
        get_config_uc=container.get_configuration_use_case(),
        update_config_uc=container.update_configuration_use_case(),
        schema_path=Path(app.config.get('CONFIG_SCHEMA_PATH', '/opt/xmlfilter/config/schema.json')).as_posix()
    )
    config_controller.register_routes()
    
    # 3. Модуль управления жизненным циклом сервиса
    service_controller = ServiceController(
        get_status_use_case=container.get_service_status_use_case(),
        restart_use_case=container.restart_service_use_case()
    )
    service_controller.register_routes()

    # 4. Модуль обмена данными (Exchange)
    export_controller = ExportController(
        generate_manifest_uc=container.generate_export_manifest_use_case(),
        serve_file_uc=container.serve_file_by_token_use_case(),
        process_ack_uc=container.process_acknowledgment_use_case(),
        export_config_repo=container.export_config_repository
    )
    export_controller.register_routes()

    # 5. Модуль управления списками сравнения
    comparison_controller = ComparisonController(
        orchestrator=container.update_comparison_list_orchestrator(),
        get_records_uc=container.get_comparison_records_use_case(),
        comparison_repo=container.comparison_repository
    )
    comparison_controller.register_routes()
    
    spec_dir = Path(__file__).parent.parent / 'docs' / 'openapi'
    
    swagger_config = {
        "headers": [],
        "specs": [
            {
                "endpoint": "apispec",
                "route": "/apispec.json",
                # КРИТИЧНО: Отключаем автоматическое сканирование маршрутов Flask.
                # Это заставляет flasgger использовать ТОЛЬКО наш YAML-шаблон,
                # игнорируя docstrings контроллеров, и предотвращает дублирование.
                "rule_filter": lambda rule: False, 
                "model_filter": lambda tag: True,
            }
        ],
        "static_url_path": "/flasgger_static",
        "swagger_ui": True,
        "specs_route": "/apidocs/"
    }
    
    # Загружаем и бандлим декомпозированные YAML-файлы
    swagger_template = {}
    if spec_dir.exists():
        swagger_template = bundle_openapi_spec(spec_dir, 'openapi.yaml')
        if swagger_template:
            logger.info(f"OpenAPI specification successfully bundled from {spec_dir}")
        else:
            logger.warning(f"Failed to bundle OpenAPI spec from {spec_dir}")
    else:
        logger.warning(f"OpenAPI spec directory not found at {spec_dir}. Swagger UI will be empty.")

    # Инициализация Swagger
    Swagger(app, config=swagger_config, template=swagger_template)

    # =========================================================================
    # Регистрация Blueprints и Middleware
    # =========================================================================
    app.register_blueprint(auth_bp)
    app.register_blueprint(config_bp)
    app.register_blueprint(service_bp)
    app.register_blueprint(export_bp)

    app.register_blueprint(comparison_bp)
    
    
    # Глобальный middleware для проверки JWT
    app.before_request(create_jwt_middleware(container.jwt_provider))
    
    # =========================================================================
    # Фоновые задачи (Push-модель)
    # =========================================================================
    scheduler = container.background_scheduler()
    scheduler.start()
    logger.info("Background Push-dispatcher started.")
    
    # Регистрация хука для корректной остановки планировщика при завершении процесса
    atexit.register(lambda: scheduler.stop())

    # =========================================================================
    # Маршруты и обработчики ошибок
    # =========================================================================
    
    @app.route('/')
    def index():
        return render_template('index.html')

    @app.errorhandler(Exception)
    def handle_exception(e):
        logger.exception("Unhandled exception occurred")
        return jsonify({"error": "Internal server error"}), 500

    @app.errorhandler(404)
    def handle_not_found(e):
        return jsonify({"error": "Resource not found"}), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(e):
        return jsonify({"error": "Method not allowed"}), 405

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)