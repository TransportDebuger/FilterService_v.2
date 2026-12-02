"""
@file config_controller.py
@brief Контроллер управления конфигурацией C++-сервиса.
"""
import json
import logging
from flask import Blueprint, request, jsonify
from domain.services.config_validator import ConfigValidationError
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase

logger = logging.getLogger(__name__)

config_bp = Blueprint('config', __name__, url_prefix='/api/v1/config')

class ConfigController:
    """Контроллер для работы с конфигурацией сервиса."""
    
    def __init__(self, 
                 get_config_uc: GetConfigurationUseCase,
                 update_config_uc: UpdateConfigurationUseCase,
                 schema_path: str):
        self._get_config_uc = get_config_uc
        self._update_config_uc = update_config_uc
        self._schema_path = schema_path
    
    def register_routes(self):
        """Регистрирует маршруты контроллера в Flask Blueprint."""
        
        @config_bp.route('', methods=['GET'])
        def get_config():
            try:
                result = self._get_config_uc.execute()
                response = jsonify(result.config)
                response.headers['ETag'] = result.etag
                return response, 200
            except Exception as e:
                logger.exception("Failed to get configuration")
                return jsonify({"error": str(e)}), 500
        
        @config_bp.route('/schema', methods=['GET'])
        def get_schema():
            try:
                with open(self._schema_path, 'r', encoding='utf-8') as f:
                    schema = json.load(f)
                return jsonify(schema), 200
            except FileNotFoundError:
                logger.error(f"Schema file not found: {self._schema_path}")
                return jsonify({"error": "Schema file not found"}), 500
            except Exception as e:
                logger.exception("Failed to read schema")
                return jsonify({"error": str(e)}), 500
        
        @config_bp.route('', methods=['PATCH'])
        def patch_config():
            etag = request.headers.get('If-Match')
            if not etag:
                return jsonify({"error": "If-Match header is required"}), 400
            
            patch_data = request.get_json()
            if not patch_data:
                return jsonify({"error": "Request body is required"}), 400
            
            try:
                dto = self._update_config_uc.execute(patch_data, etag)
                response = jsonify(dto.config)
                response.headers['ETag'] = dto.etag
                return response, 200
            except ValueError as e:
                if "ETag mismatch" in str(e):
                    return jsonify({"error": "Precondition Failed: ETag mismatch"}), 412
                return jsonify({"error": str(e)}), 400
            except ConfigValidationError as e:
                return jsonify({"error": str(e)}), 400
            except Exception as e:
                logger.exception("Failed to patch configuration")
                return jsonify({"error": str(e)}), 500
        
        @config_bp.route('', methods=['PUT'])
        def put_config():
            """Полная замена конфигурации (используется редактором JSON)."""
            etag = request.headers.get('If-Match')
            if not etag:
                return jsonify({"error": "If-Match header is required"}), 400
            
            new_config = request.get_json()
            if not new_config:
                return jsonify({"error": "Request body is required"}), 400
            
            try:
                # Преобразуем PUT в PATCH с одной операцией replace на корневом уровне
                patch_data = [{"op": "replace", "path": "", "value": new_config}]
                dto = self._update_config_uc.execute(patch_data, etag)
                
                response = jsonify(dto.config)
                response.headers['ETag'] = dto.etag
                return response, 200
            except ValueError as e:
                if "ETag mismatch" in str(e):
                    return jsonify({"error": "Precondition Failed: ETag mismatch"}), 412
                return jsonify({"error": str(e)}), 400
            except ConfigValidationError as e:
                return jsonify({"error": f"Validation error: {str(e)}"}), 400
            except Exception as e:
                logger.exception("Failed to put configuration")
                return jsonify({"error": str(e)}), 500