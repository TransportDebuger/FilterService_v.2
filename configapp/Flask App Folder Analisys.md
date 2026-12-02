# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/configapp
Files analyzed: 106

Estimated tokens: 91.3k

## Directory Structure

Directory structure:
└── configapp/
    ├── Flask App Folder Analisys.md
    ├── requirements.txt
    ├── schema.json
    ├── .env.example
    ├── application/
    │   ├── __init__.py
    │   ├── dto/
    │   │   ├── __init__.py
    │   │   ├── auth_dto.py
    │   │   ├── config_dto.py
    │   │   ├── export_dto.py
    │   │   └── service_dto.py
    │   └── use_cases/
    │       ├── __init__.py
    │       ├── apply_comparison_batch.py
    │       ├── authenticate_user.py
    │       ├── dispatch_excluded_files.py
    │       ├── generate_export_manifest.py
    │       ├── get_comparison_records.py
    │       ├── get_configuration.py
    │       ├── get_service_status.py
    │       ├── process_acknowledgment.py
    │       ├── restart_service.py
    │       ├── serve_file_by_token.py
    │       ├── update_comparison_list.py
    │       ├── update_configuration.py
    │       └── application/
    │           └── use_cases/
    │               └── sync_comparison_list.py
    ├── datasource/
    │   ├── __init__.py
    │   ├── database.py
    │   ├── file_system/
    │   │   ├── __init__.py
    │   │   ├── file_config_repository.py
    │   │   ├── file_user_repository.py
    │   │   └── local_file_system_excluded_files_repository.py
    │   └── sqlite/
    │       ├── sqlite_comparison_repository.py
    │       ├── sqlite_export_config_repository.py
    │       └── sqlite_user_repository.py
    ├── di/
    │   ├── __init__.py
    │   └── container.py
    ├── docs/
    │   └── openapi/
    │       ├── auth.yaml
    │       ├── comparison.yaml
    │       ├── components.yaml
    │       ├── config.yaml
    │       ├── export.yaml
    │       ├── openapi.yaml
    │       └── service.yaml
    ├── domain/
    │   ├── __init__.py
    │   ├── entities/
    │   │   ├── __init__.py
    │   │   ├── comparison_list.py
    │   │   ├── comparison_record.py
    │   │   ├── excluded_file.py
    │   │   ├── export_profile.py
    │   │   ├── source_config.py
    │   │   └── user.py
    │   ├── ports/
    │   │   ├── __init__.py
    │   │   ├── comparison_repository.py
    │   │   ├── config_repository.py
    │   │   ├── excluded_files_repository.py
    │   │   ├── export_config_repository.py
    │   │   ├── file_system_operator.py
    │   │   ├── health_check_client.py
    │   │   ├── service_controller.py
    │   │   ├── token_provider.py
    │   │   ├── transport_gateway.py
    │   │   └── user_repository.py
    │   ├── services/
    │   │   ├── __init__.py
    │   │   ├── comparison_version_validator.py
    │   │   ├── config_validator.py
    │   │   ├── jwt_provider.py
    │   │   └── source_config_extractor.py
    │   └── value_objects/
    │       ├── __init__.py
    │       ├── comparison_dto.py
    │       ├── etag.py
    │       ├── exchange_action.py
    │       └── service_state.py
    ├── infrastructure/
    │   ├── __init__.py
    │   ├── file_system/
    │   │   └── file_system_operator.py
    │   ├── network/
    │   │   ├── __init__.py
    │   │   ├── prometheus_health_check_client.py
    │   │   ├── rabbitmq_transport_gateway.py
    │   │   └── webhook_transport_gateway.py
    │   ├── os/
    │   │   ├── __init__.py
    │   │   ├── signal_sender.py
    │   │   └── systemd_service_controller.py
    │   ├── scheduler/
    │   │   └── background_scheduler.py
    │   └── security/
    │       └── hmac_token_provider.py
    ├── scripts/
    │   └── create_admin.py
    └── web/
        ├── __init__.py
        ├── app.py
        ├── controller/
        │   ├── __init__.py
        │   ├── auth_controller.py
        │   ├── comparison_controller.py
        │   ├── config_controller.py
        │   ├── export_controller.py
        │   └── service_controller.py
        ├── middleware/
        │   ├── __init__.py
        │   └── jwt_auth.py
        ├── static/
        │   ├── css/
        │   │   └── style.css
        │   └── js/
        │       ├── api.js
        │       ├── comparison-api.js
        │       ├── comparison-manager.js
        │       ├── export-api.js
        │       ├── export-manifest.js
        │       ├── export-profiles.js
        │       ├── main.js
        │       ├── patch-generator.js
        │       ├── schema-renderer.js
        │       ├── state.js
        │       └── ui.js
        └── templates/
            └── index.html


## Files Content

================================================
FILE: Flask App Folder Analisys.md
================================================
# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/configapp
Files analyzed: 99

Estimated tokens: 55.9k

## Directory Structure

Directory structure:
└── configapp/
    ├── Repository Analysis Flask App.md
    ├── requirements.txt
    ├── schema.json
    ├── .env.example
    ├── application/
    │   ├── __init__.py
    │   ├── dto/
    │   │   ├── __init__.py
    │   │   ├── auth_dto.py
    │   │   ├── config_dto.py
    │   │   ├── export_dto.py
    │   │   └── service_dto.py
    │   └── use_cases/
    │       ├── __init__.py
    │       ├── apply_comparison_batch.py
    │       ├── authenticate_user.py
    │       ├── dispatch_excluded_files.py
    │       ├── generate_export_manifest.py
    │       ├── get_comparison_records.py
    │       ├── get_configuration.py
    │       ├── get_service_status.py
    │       ├── process_acknowledgment.py
    │       ├── restart_service.py
    │       ├── serve_file_by_token.py
    │       ├── update_comparison_list.py
    │       ├── update_configuration.py
    │       └── application/
    │           └── use_cases/
    │               └── sync_comparison_list.py
    ├── datasource/
    │   ├── __init__.py
    │   ├── database.py
    │   ├── file_system/
    │   │   ├── __init__.py
    │   │   ├── file_config_repository.py
    │   │   ├── file_user_repository.py
    │   │   └── local_file_system_excluded_files_repository.py
    │   └── sqlite/
    │       ├── sqlite_comparison_repository.py
    │       ├── sqlite_export_config_repository.py
    │       └── sqlite_user_repository.py
    ├── di/
    │   ├── __init__.py
    │   └── container.py
    ├── domain/
    │   ├── __init__.py
    │   ├── entities/
    │   │   ├── __init__.py
    │   │   ├── comparison_list.py
    │   │   ├── comparison_record.py
    │   │   ├── excluded_file.py
    │   │   ├── export_profile.py
    │   │   ├── source_config.py
    │   │   └── user.py
    │   ├── ports/
    │   │   ├── __init__.py
    │   │   ├── comparison_repository.py
    │   │   ├── config_repository.py
    │   │   ├── excluded_files_repository.py
    │   │   ├── export_config_repository.py
    │   │   ├── file_system_operator.py
    │   │   ├── health_check_client.py
    │   │   ├── service_controller.py
    │   │   ├── token_provider.py
    │   │   ├── transport_gateway.py
    │   │   └── user_repository.py
    │   ├── services/
    │   │   ├── __init__.py
    │   │   ├── comparison_version_validator.py
    │   │   ├── config_validator.py
    │   │   ├── jwt_provider.py
    │   │   └── source_config_extractor.py
    │   └── value_objects/
    │       ├── __init__.py
    │       ├── comparison_dto.py
    │       ├── etag.py
    │       ├── exchange_action.py
    │       └── service_state.py
    ├── infrastructure/
    │   ├── __init__.py
    │   ├── file_system/
    │   │   └── file_system_operator.py
    │   ├── network/
    │   │   ├── __init__.py
    │   │   ├── prometheus_health_check_client.py
    │   │   ├── rabbitmq_transport_gateway.py
    │   │   └── webhook_transport_gateway.py
    │   ├── os/
    │   │   ├── __init__.py
    │   │   ├── signal_sender.py
    │   │   └── systemd_service_controller.py
    │   ├── scheduler/
    │   │   └── background_scheduler.py
    │   └── security/
    │       └── hmac_token_provider.py
    ├── scripts/
    │   └── create_admin.py
    └── web/
        ├── __init__.py
        ├── app.py
        ├── controller/
        │   ├── __init__.py
        │   ├── auth_controller.py
        │   ├── comparison_controller.py
        │   ├── config_controller.py
        │   ├── export_controller.py
        │   └── service_controller.py
        ├── middleware/
        │   ├── __init__.py
        │   └── jwt_auth.py
        ├── static/
        │   ├── css/
        │   │   └── style.css
        │   └── js/
        │       ├── api.js
        │       ├── comparison-api.js
        │       ├── comparison-manager.js
        │       ├── export-api.js
        │       ├── export-manifest.js
        │       ├── export-profiles.js
        │       ├── main.js
        │       ├── patch-generator.js
        │       ├── schema-renderer.js
        │       ├── state.js
        │       └── ui.js
        └── templates/
            └── index.html


## Files Content

================================================
FILE: Repository Analysis Flask App.md
================================================
# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/configapp
Files analyzed: 83

Estimated tokens: 23.8k

## Directory Structure

Directory structure:
└── configapp/
    ├── requirements.txt
    ├── .env.example
    ├── application/
    │   ├── __init__.py
    │   ├── dto/
    │   │   ├── __init__.py
    │   │   ├── auth_dto.py
    │   │   ├── config_dto.py
    │   │   ├── export_dto.py
    │   │   └── service_dto.py
    │   └── use_cases/
    │       ├── __init__.py
    │       ├── authenticate_user.py
    │       ├── dispatch_excluded_files.py
    │       ├── generate_export_manifest.py
    │       ├── get_configuration.py
    │       ├── get_service_status.py
    │       ├── process_acknowledgment.py
    │       ├── restart_service.py
    │       ├── serve_file_by_token.py
    │       └── update_configuration.py
    ├── datasource/
    │   ├── __init__.py
    │   ├── database.py
    │   ├── file_system/
    │   │   ├── __init__.py
    │   │   ├── file_config_repository.py
    │   │   ├── file_user_repository.py
    │   │   └── local_file_system_excluded_files_repository.py
    │   └── sqlite/
    │       ├── sqlite_export_config_repository.py
    │       └── sqlite_user_repository.py
    ├── di/
    │   ├── __init__.py
    │   └── container.py
    ├── domain/
    │   ├── __init__.py
    │   ├── entities/
    │   │   ├── __init__.py
    │   │   ├── excluded_file.py
    │   │   ├── export_profile.py
    │   │   ├── source_config.py
    │   │   └── user.py
    │   ├── ports/
    │   │   ├── __init__.py
    │   │   ├── config_repository.py
    │   │   ├── excluded_files_repository.py
    │   │   ├── export_config_repository.py
    │   │   ├── file_system_operator.py
    │   │   ├── health_check_client.py
    │   │   ├── service_controller.py
    │   │   ├── token_provider.py
    │   │   ├── transport_gateway.py
    │   │   └── user_repository.py
    │   ├── services/
    │   │   ├── __init__.py
    │   │   ├── config_validator.py
    │   │   ├── jwt_provider.py
    │   │   └── source_config_extractor.py
    │   └── value_objects/
    │       ├── __init__.py
    │       ├── etag.py
    │       ├── exchange_action.py
    │       └── service_state.py
    ├── infrastructure/
    │   ├── __init__.py
    │   ├── file_system/
    │   │   └── file_system_operator.py
    │   ├── network/
    │   │   ├── __init__.py
    │   │   ├── prometheus_health_check_client.py
    │   │   ├── rabbitmq_transport_gateway.py
    │   │   └── webhook_transport_gateway.py
    │   ├── os/
    │   │   ├── __init__.py
    │   │   └── systemd_service_controller.py
    │   ├── scheduler/
    │   │   └── background_scheduler.py
    │   └── security/
    │       └── hmac_token_provider.py
    ├── scripts/
    │   └── create_admin.py
    └── web/
        ├── __init__.py
        ├── app.py
        ├── controller/
        │   ├── __init__.py
        │   ├── auth_controller.py
        │   ├── config_controller.py
        │   ├── export_controller.py
        │   └── service_controller.py
        ├── middleware/
        │   ├── __init__.py
        │   └── jwt_auth.py
        ├── static/
        │   ├── css/
        │   │   └── style.css
        │   └── js/
        │       ├── api.js
        │       ├── export-api.js
        │       ├── export-manifest.js
        │       ├── export-profiles.js
        │       ├── main.js
        │       ├── patch-generator.js
        │       ├── schema-renderer.js
        │       ├── state.js
        │       └── ui.js
        └── templates/
            └── index.html


## Files Content

================================================
FILE: requirements.txt
================================================
Flask==3.0.2
jsonschema==4.21.1
python-dotenv==1.0.1
PyJWT==2.8.0
bcrypt==4.1.2
requests==2.31.0
jsonpatch==1.33
pika==1.3.2


================================================
FILE: .env.example
================================================
# Пути к файлам (синхронизированы через Vagrant)
CONFIG_PATH=/opt/xmlfilter/config.json
BACKUP_DIR=/opt/xmlfilter/backups
USERS_FILE=/opt/xmlfilter/users.json
CONFIG_SCHEMA_PATH=/opt/xmlfilter/schema.json

# JWT конфигурация
JWT_SECRET=vagrant_dev_insecure_secret
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRES_MINUTES=60
JWT_REFRESH_TOKEN_EXPIRES_DAYS=30

# Параметры целевого сервиса
SERVICE_NAME=xmlfilter
# PID-файл перенесен в /tmp для избежания проблем с правами root в /var/run
SERVICE_PID_FILE=/tmp/xmlfilter.pid
SERVICE_METRICS_PORT=9090

# Путь к базе данных SQLite для хранения пользователей и профилей обмена
DATABASE_PATH=./data/app.db

# Настройки модуля обмена данными
EXPORT_TOKEN_TTL_SECONDS=3600
TRASH_DIR=/opt/xmlfilter/.trash

# Интервал (в секундах) для фонового сканирования и отправки файлов по Push-модели
PUSH_DISPATCH_INTERVAL_SECONDS=10


================================================
FILE: application/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/auth_dto.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class AuthResponseDTO:
    access_token: str
    refresh_token: str


================================================
FILE: application/dto/config_dto.py
================================================
from dataclasses import dataclass
from typing import Any, Dict

@dataclass(frozen=True)
class ConfigResponseDTO:
    config: Dict[str, Any]
    etag: str


================================================
FILE: application/dto/export_dto.py
================================================
from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class ExcludedFileDTO:
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str
    download_token: str
    ack_token: str

@dataclass(frozen=True)
class ExportManifestDTO:
    files: List[ExcludedFileDTO]
    total_count: int


================================================
FILE: application/dto/service_dto.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceStatusResponseDTO:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: application/use_cases/__init__.py
================================================
[Empty file]


================================================
FILE: application/use_cases/authenticate_user.py
================================================
import bcrypt
from domain.ports.user_repository import UserRepository
from domain.services.jwt_provider import JwtTokenProvider
from application.dto.auth_dto import AuthResponseDTO

class AuthenticationError(Exception):
    pass

class AuthenticateUserUseCase:
    def __init__(self, user_repo: UserRepository, jwt_provider: JwtTokenProvider):
        self._user_repo = user_repo
        self._jwt_provider = jwt_provider

    def execute(self, username: str, password: str) -> AuthResponseDTO:
        user = self._user_repo.get_user(username)
        if user is None:
            raise AuthenticationError("Invalid username or password")

        # Проверка хеша пароля
        if not bcrypt.checkpw(password.encode('utf-8'), user.password_hash.encode('utf-8')):
            raise AuthenticationError("Invalid username or password")

        access_token = self._jwt_provider.generate_access_token(subject=username)
        refresh_token = self._jwt_provider.generate_refresh_token(subject=username)

        return AuthResponseDTO(access_token=access_token, refresh_token=refresh_token)


================================================
FILE: application/use_cases/dispatch_excluded_files.py
================================================
from typing import Dict
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.export_config_repository import ExportConfigRepository
from domain.ports.transport_gateway import TransportGateway
from domain.ports.file_system_operator import FileSystemOperator
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.value_objects.exchange_action import ExchangeAction

class DispatchExcludedFilesUseCase:
    """
    Сканирует директории, находит файлы, для которых настроен Push-транспорт,
    отправляет их и применяет политику пост-обработки (удаление/перемещение).
    """
    def __init__(
        self,
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository,
        export_config_repo: ExportConfigRepository,
        transport_gateways: Dict[str, TransportGateway],
        fs_operator: FileSystemOperator
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._excluded_files_repo = excluded_files_repo
        self._export_config_repo = export_config_repo
        self._transport_gateways = transport_gateways
        self._fs_operator = fs_operator

    def execute(self) -> int:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        excluded_files = self._excluded_files_repo.find_excluded_files(sources)
        
        dispatched_count = 0
        for ef in excluded_files:
            profile = self._export_config_repo.get_profile_by_source(ef.source_name)
            
            # Пропускаем файлы, для которых не настроен профиль или выбран Pull
            if not profile or profile.transport_type == 'pull':
                continue
                
            gateway = self._transport_gateways.get(profile.transport_type)
            if not gateway:
                continue
                
            # Попытка отправки
            if gateway.send(ef, profile):
                # Успешная отправка. Применяем политику post-обработки.
                if profile.ack_action == ExchangeAction.DELETE:
                    self._fs_operator.delete_file(ef.file_path)
                elif profile.ack_action == ExchangeAction.MOVE:
                    dest = profile.transport_config.get('archive_dir', '/opt/xmlfilter/archive')
                    self._fs_operator.move_file(ef.file_path, dest)
                dispatched_count += 1
                
        return dispatched_count


================================================
FILE: application/use_cases/generate_export_manifest.py
================================================
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.token_provider import TokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from application.dto.export_dto import ExportManifestDTO, ExcludedFileDTO

class GenerateExportManifestUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository, 
        token_provider: TokenProvider
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._repo = excluded_files_repo
        self._token_provider = token_provider

    def execute(self) -> ExportManifestDTO:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        
        excluded_files = self._repo.find_excluded_files(sources)
        
        manifest_files = []
        for ef in excluded_files:
            download_payload = {"action": "download", "file_path": ef.file_path, "hash": ef.file_hash}
            ack_payload = {"action": "ack", "file_path": ef.file_path, "hash": ef.file_hash, "source": ef.source_name}
            
            manifest_files.append(ExcludedFileDTO(
                file_path=ef.file_path,
                source_name=ef.source_name,
                size_bytes=ef.size_bytes,
                file_hash=ef.file_hash,
                download_token=self._token_provider.generate_token(download_payload),
                ack_token=self._token_provider.generate_token(ack_payload)
            ))
            
        return ExportManifestDTO(files=manifest_files, total_count=len(manifest_files))


================================================
FILE: application/use_cases/get_configuration.py
================================================
from domain.ports.config_repository import ConfigRepository
from application.dto.config_dto import ConfigResponseDTO

class GetConfigurationUseCase:
    def __init__(self, config_repo: ConfigRepository):
        self._config_repo = config_repo

    def execute(self) -> ConfigResponseDTO:
        config, etag = self._config_repo.read_config()
        return ConfigResponseDTO(config=config, etag=str(etag))


================================================
FILE: application/use_cases/get_service_status.py
================================================
from domain.ports.service_controller import ServiceController
from application.dto.service_dto import ServiceStatusResponseDTO

class GetServiceStatusUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> ServiceStatusResponseDTO:
        state = self._service_controller.get_status()
        return ServiceStatusResponseDTO(
            is_active=state.is_active,
            pid=state.pid,
            status_text=state.status_text
        )


================================================
FILE: application/use_cases/process_acknowledgment.py
================================================
from domain.ports.token_provider import TokenProvider
from domain.ports.file_system_operator import FileSystemOperator
from domain.ports.export_config_repository import ExportConfigRepository
from domain.value_objects.exchange_action import ExchangeAction

class ProcessAcknowledgmentUseCase:
    def __init__(
        self, 
        token_provider: TokenProvider, 
        fs_operator: FileSystemOperator,
        export_config_repo: ExportConfigRepository
    ):
        self._token_provider = token_provider
        self._fs_operator = fs_operator
        self._export_config_repo = export_config_repo

    def execute(self, token: str) -> None:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "ack":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        source_name = payload.get("source")
        
        if not file_path or not source_name:
            raise ValueError("Invalid payload")
            
        profile = self._export_config_repo.get_profile_by_source(source_name)
        
        # Если профиль не задан, по умолчанию удаляем файл, чтобы не засорять диск
        if not profile or profile.ack_action == ExchangeAction.DELETE:
            self._fs_operator.delete_file(file_path)
        elif profile.ack_action == ExchangeAction.MOVE:
            dest_dir = profile.transport_config.get("archive_dir", "/opt/xmlfilter/archive")
            self._fs_operator.move_file(file_path, dest_dir)


================================================
FILE: application/use_cases/restart_service.py
================================================
from domain.ports.service_controller import ServiceController

class RestartServiceUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> None:
        self._service_controller.restart()


================================================
FILE: application/use_cases/serve_file_by_token.py
================================================
from pathlib import Path
from domain.ports.token_provider import TokenProvider

class ServeFileByTokenUseCase:
    def __init__(self, token_provider: TokenProvider):
        self._token_provider = token_provider

    def execute(self, token: str) -> str:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "download":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        if not file_path or not Path(file_path).exists():
            raise FileNotFoundError("File not found")
            
        return file_path


================================================
FILE: application/use_cases/update_configuration.py
================================================
import jsonpatch
from typing import List, Dict, Any
from domain.ports.config_repository import ConfigRepository
from domain.ports.service_controller import ServiceController
from domain.services.config_validator import ConfigValidator
from application.dto.config_dto import ConfigResponseDTO

class UpdateConfigurationUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository, 
        config_validator: ConfigValidator,
        service_controller: ServiceController
    ):
        self._config_repo = config_repo
        self._config_validator = config_validator
        self._service_controller = service_controller

    def execute(self, patch: List[Dict[str, Any]], base_etag: str) -> ConfigResponseDTO:
        # 1. Чтение текущей конфигурации и проверка ETag
        current_config, current_etag = self._config_repo.read_config()
        if str(current_etag) != base_etag:
            raise ValueError("Configuration has been modified by another user (ETag mismatch)")

        # 2. Применение JSON Patch
        patch_obj = jsonpatch.JsonPatch(patch)
        new_config = patch_obj.apply(current_config)

        # 3. Валидация результирующей конфигурации
        self._config_validator.validate(new_config)

        # 4. Атомарная запись
        new_etag = self._config_repo.write_config(new_config, current_etag)

        # 5. Перезагрузка сервиса (отправка SIGHUP)
        try:
            self._service_controller.reload()
        except Exception as e:
            # Логирование ошибки перезагрузки, но конфигурация уже сохранена
            pass 

        return ConfigResponseDTO(config=new_config, etag=str(new_etag))


================================================
FILE: datasource/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/database.py
================================================
import sqlite3
from pathlib import Path

class Database:
    """Инкапсулирует подключение и инициализацию схемы SQLite."""
    
    def __init__(self, db_path: Path):
        self._db_path = db_path
        self._init_db()

    def _init_db(self):
        self._db_path.parent.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(self._db_path) as conn:
            conn.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE NOT NULL,
                    password_hash TEXT NOT NULL
                )
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS export_profiles (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    source_name TEXT UNIQUE NOT NULL,
                    transport_type TEXT NOT NULL,
                    transport_config TEXT NOT NULL,
                    ack_action TEXT NOT NULL
                )
            """)
            conn.commit()

    def get_connection(self):
        return sqlite3.connect(self._db_path)


================================================
FILE: datasource/file_system/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/file_system/file_config_repository.py
================================================
import json
import hashlib
import os
import tempfile
import shutil
from pathlib import Path
from datetime import datetime
from typing import Tuple, Dict, Any

from domain.ports.config_repository import ConfigRepository
from domain.value_objects.etag import ETag

class ConfigConcurrencyError(Exception):
    """Исключение при конфликте версий (Optimistic Concurrency Control)."""
    pass

class FileConfigRepository(ConfigRepository):
    """Реализация репозитория конфигурации с атомарной записью и бэкапами."""

    def __init__(self, config_path: Path, backup_dir: Path):
        self._config_path = config_path
        self._backup_dir = backup_dir
        self._backup_dir.mkdir(parents=True, exist_ok=True)

    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        if not self._config_path.exists():
            return {}, ETag(self._compute_etag({}))
        
        with open(self._config_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        etag = self._compute_etag(data)
        return data, ETag(etag)

    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        # 1. Проверка конкурентного доступа (Optimistic Locking)
        current_data, current_etag = self.read_config()
        if str(current_etag) != str(expected_etag):
            raise ConfigConcurrencyError(
                f"ETag mismatch. Expected: {expected_etag}, Current: {current_etag}"
            )

        # 2. Создание резервной копии
        if self._config_path.exists():
            timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
            backup_name = f"{self._config_path.stem}-{timestamp}{self._config_path.suffix}"
            shutil.copy2(self._config_path, self._backup_dir / backup_name)

        # 3. Атомарная запись
        self._config_path.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._config_path.name + ".", 
            suffix=".tmp", 
            dir=str(self._config_path.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(config, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp_path, self._config_path)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

        # 4. Возврат нового ETag
        new_etag = self._compute_etag(config)
        return ETag(new_etag)

    def _compute_etag(self, data: Dict[str, Any]) -> str:
        raw = json.dumps(data, sort_keys=True, ensure_ascii=False).encode('utf-8')
        return hashlib.sha256(raw).hexdigest()


================================================
FILE: datasource/file_system/file_user_repository.py
================================================
import json
import fcntl
import tempfile
import os
from pathlib import Path
from typing import Optional, List, Dict
from contextlib import contextmanager

from domain.ports.user_repository import UserRepository
from domain.entities.user import User

class FileUserRepository(UserRepository):
    """Реализация репозитория пользователей с файловым хранилищем и блокировками."""

    def __init__(self, users_file: Path):
        self._users_file = users_file
        self._users_file.parent.mkdir(parents=True, exist_ok=True)
        if not self._users_file.exists():
            self._write_users_raw([])

    def get_user(self, username: str) -> Optional[User]:
        with self._lock_file(shared=True):
            users = self._read_users_raw()
            for u_data in users:
                if u_data.get("username") == username:
                    return User(username=u_data["username"], password_hash=u_data["password_hash"])
        return None

    def save_user(self, user: User) -> None:
        with self._lock_file(shared=False):
            users = self._read_users_raw()
            updated = False
            for i, u_data in enumerate(users):
                if u_data.get("username") == user.username:
                    users[i] = {"username": user.username, "password_hash": user.password_hash}
                    updated = True
                    break
            if not updated:
                users.append({"username": user.username, "password_hash": user.password_hash})
            
            self._write_users_raw(users, locked=True)

    def _read_users_raw(self) -> List[Dict[str, str]]:
        try:
            with open(self._users_file, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []

    def _write_users_raw(self, users: List[Dict[str, str]], locked: bool = False) -> None:
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._users_file.name + ".", 
            suffix=".tmp", 
            dir=str(self._users_file.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(users, f, ensure_ascii=False, indent=2)
            os.replace(tmp_path, self._users_file)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

    @contextmanager
    def _lock_file(self, shared: bool):
        """Контекстный менеджер для файловой блокировки (fcntl)."""
        # Открываем файл для чтения/записи, чтобы получить файловый дескриптор для flock
        mode = 'r+' if self._users_file.exists() else 'w+'
        f = open(self._users_file, mode)
        try:
            lock_type = fcntl.LOCK_SH if shared else fcntl.LOCK_EX
            fcntl.flock(f.fileno(), lock_type)
            yield
        finally:
            fcntl.flock(f.fileno(), fcntl.LOCK_UN)
            f.close()


================================================
FILE: datasource/file_system/local_file_system_excluded_files_repository.py
================================================
import hashlib
import fnmatch
from pathlib import Path
from typing import List
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.entities.excluded_file import ExcludedFile
from domain.entities.source_config import SourceConfig

class LocalFileSystemExcludedFilesRepository(ExcludedFilesRepository):
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        excluded_files = []
        
        for source in sources:
            source_dir = Path(source.excluded_dir)
            if not source_dir.exists() or not source_dir.is_dir():
                continue
                
            # Генерация маски на основе прямой подстановки (дублирует логику C++-сервиса)
            mask = source.get_excluded_mask()
            
            for file_path in source_dir.rglob('*'):
                if file_path.is_file() and fnmatch.fnmatch(file_path.name, mask):
                    file_hash = self._compute_hash(file_path)
                    excluded_files.append(ExcludedFile(
                        file_path=str(file_path),
                        source_name=source.name,
                        size_bytes=file_path.stat().st_size,
                        file_hash=file_hash
                    ))
                    
        return excluded_files

    def _compute_hash(self, file_path: Path) -> str:
        sha256 = hashlib.sha256()
        with open(file_path, 'rb') as f:
            for chunk in iter(lambda: f.read(4096), b""):
                sha256.update(chunk)
        return sha256.hexdigest()


================================================
FILE: datasource/sqlite/sqlite_export_config_repository.py
================================================
import json
from typing import List, Optional
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction
from datasource.database import Database

class SqliteExportConfigRepository(ExportConfigRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles WHERE source_name = ?",
                (source_name,)
            )
            row = cursor.fetchone()
            return self._map_row_to_profile(row) if row else None

    def get_all_profiles(self) -> List[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles"
            )
            return [self._map_row_to_profile(row) for row in cursor.fetchall()]

    def save_profile(self, profile: ExportProfile) -> int:
        config_json = json.dumps(profile.transport_config)
        with self._db.get_connection() as conn:
            if profile.id:
                conn.execute("""
                    UPDATE export_profiles 
                    SET source_name=?, transport_type=?, transport_config=?, ack_action=?
                    WHERE id=?
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value, profile.id))
                conn.commit()
                return profile.id
            else:
                cursor = conn.execute("""
                    INSERT INTO export_profiles (source_name, transport_type, transport_config, ack_action)
                    VALUES (?, ?, ?, ?)
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value))
                conn.commit()
                return cursor.lastrowid

    def delete_profile(self, profile_id: int) -> None:
        with self._db.get_connection() as conn:
            conn.execute("DELETE FROM export_profiles WHERE id = ?", (profile_id,))
            conn.commit()

    def _map_row_to_profile(self, row) -> ExportProfile:
        return ExportProfile(
            id=row[0],
            source_name=row[1],
            transport_type=row[2],
            transport_config=json.loads(row[3]),
            ack_action=ExchangeAction(row[4])
        )


================================================
FILE: datasource/sqlite/sqlite_user_repository.py
================================================
from typing import Optional
from domain.ports.user_repository import UserRepository
from domain.entities.user import User
from datasource.database import Database

class SqliteUserRepository(UserRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_user(self, username: str) -> Optional[User]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT username, password_hash FROM users WHERE username = ?", 
                (username,)
            )
            row = cursor.fetchone()
            if row:
                return User(username=row[0], password_hash=row[1])
        return None

    def save_user(self, user: User) -> None:
        with self._db.get_connection() as conn:
            conn.execute("""
                INSERT INTO users (username, password_hash) VALUES (?, ?)
                ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash
            """, (user.username, user.password_hash))
            conn.commit()


================================================
FILE: di/__init__.py
================================================
[Empty file]


================================================
FILE: di/container.py
================================================
import json
import logging
from pathlib import Path
from typing import Optional, Dict

# Datasource
from datasource.env.env_reader import EnvReader
from datasource.database import Database
from datasource.file_system.file_config_repository import FileConfigRepository
from datasource.file_system.local_file_system_excluded_files_repository import LocalFileSystemExcludedFilesRepository
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from datasource.sqlite.sqlite_export_config_repository import SqliteExportConfigRepository

# Infrastructure
from infrastructure.os.systemd_service_controller import SystemdServiceController
from infrastructure.network.prometheus_health_check_client import PrometheusHealthCheckClient
from infrastructure.security.hmac_token_provider import HmacTokenProvider
from infrastructure.file_system.file_system_operator import LocalFileSystemOperator
from infrastructure.network.webhook_transport_gateway import WebhookTransportGateway
from infrastructure.network.rabbitmq_transport_gateway import RabbitMQTransportGateway
from infrastructure.scheduler.background_scheduler import BackgroundScheduler

# Domain
from domain.services.config_validator import ConfigValidator
from domain.services.jwt_provider import JwtTokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.ports.transport_gateway import TransportGateway

# Application (Use Cases)
from application.use_cases.authenticate_user import AuthenticateUserUseCase
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from application.use_cases.dispatch_excluded_files import DispatchExcludedFilesUseCase

logger = logging.getLogger(__name__)

class Container:
    """
    Корень композиции (Composition Root).
    Инкапсулирует создание и связывание всех зависимостей приложения.
    """

    def __init__(self, env_file: Optional[Path] = None):
        # 1. Загрузка переменных окружения
        self._env_reader = EnvReader(env_file or Path('.env'))
        self._env_reader.load()

        # 2. Инициализация персистентного хранилища (SQLite)
        db_path = Path(self._env_reader.get('DATABASE_PATH', './data/app.db'))
        self._db = Database(db_path)

        # 3. Инициализация репозиториев (Datasource)
        self._config_repo = FileConfigRepository(
            config_path=Path(self._env_reader.get('CONFIG_PATH')),
            backup_dir=Path(self._env_reader.get('BACKUP_DIR'))
        )
        self._user_repo = SqliteUserRepository(self._db)
        self._export_config_repo = SqliteExportConfigRepository(self._db)
        self._excluded_files_repo = LocalFileSystemExcludedFilesRepository()

        # 4. Инициализация инфраструктурных адаптеров
        self._service_controller = SystemdServiceController(
            pid_file=Path(self._env_reader.get('SERVICE_PID_FILE')),
            service_name=self._env_reader.get('SERVICE_NAME', 'xmlfilter')
        )
        
        metrics_port = self._env_reader.get('SERVICE_METRICS_PORT', '9090')
        self._health_check_client = PrometheusHealthCheckClient(
            metrics_url=f"http://localhost:{metrics_port}/metrics"
        )
        
        self._token_provider = HmacTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            ttl_seconds=int(self._env_reader.get('EXPORT_TOKEN_TTL_SECONDS', '3600'))
        )
        
        self._fs_operator = LocalFileSystemOperator(
            trash_dir=self._env_reader.get('TRASH_DIR', '/opt/xmlfilter/.trash')
        )

        # Инициализация шлюзов транспорта (Transport Gateways)
        self._transport_gateways: Dict[str, TransportGateway] = {
            'webhook': WebhookTransportGateway(),
            'rabbitmq': RabbitMQTransportGateway()
        }

        # 5. Инициализация доменных сервисов
        schema_path = Path(self._env_reader.get('CONFIG_SCHEMA_PATH'))
        with open(schema_path, 'r', encoding='utf-8') as f:
            schema = json.load(f)
            
        self._config_validator = ConfigValidator(schema=schema)
        
        self._jwt_provider = JwtTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            algorithm=self._env_reader.get('JWT_ALGORITHM', 'HS256'),
            access_expires_minutes=int(self._env_reader.get('JWT_ACCESS_TOKEN_EXPIRES_MINUTES', '15')),
            refresh_expires_days=int(self._env_reader.get('JWT_REFRESH_TOKEN_EXPIRES_DAYS', '7'))
        )
        
        self._source_extractor = SourceConfigExtractor()

    # =========================================================================
    # Фабрики Use Cases (Application Layer)
    # =========================================================================

    def authenticate_user_use_case(self) -> AuthenticateUserUseCase:
        return AuthenticateUserUseCase(self._user_repo, self._jwt_provider)

    def get_configuration_use_case(self) -> GetConfigurationUseCase:
        return GetConfigurationUseCase(self._config_repo)

    def update_configuration_use_case(self) -> UpdateConfigurationUseCase:
        return UpdateConfigurationUseCase(
            config_repo=self._config_repo,
            config_validator=self._config_validator,
            service_controller=self._service_controller
        )

    def get_service_status_use_case(self) -> GetServiceStatusUseCase:
        return GetServiceStatusUseCase(self._service_controller)

    def restart_service_use_case(self) -> RestartServiceUseCase:
        return RestartServiceUseCase(self._service_controller)

    def generate_export_manifest_use_case(self) -> GenerateExportManifestUseCase:
        return GenerateExportManifestUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            token_provider=self._token_provider
        )

    def serve_file_by_token_use_case(self) -> ServeFileByTokenUseCase:
        return ServeFileByTokenUseCase(self._token_provider)

    def process_acknowledgment_use_case(self) -> ProcessAcknowledgmentUseCase:
        return ProcessAcknowledgmentUseCase(
            token_provider=self._token_provider,
            fs_operator=self._fs_operator,
            export_config_repo=self._export_config_repo
        )

    def dispatch_excluded_files_use_case(self) -> DispatchExcludedFilesUseCase:
        return DispatchExcludedFilesUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            export_config_repo=self._export_config_repo,
            transport_gateways=self._transport_gateways,
            fs_operator=self._fs_operator
        )

    def background_scheduler(self) -> BackgroundScheduler:
        interval = int(self._env_reader.get('PUSH_DISPATCH_INTERVAL_SECONDS', '10'))
        return BackgroundScheduler(
            use_case=self.dispatch_excluded_files_use_case(),
            interval_seconds=interval
        )

    # =========================================================================
    # Прямой доступ к компонентам для Web/Middleware слоя
    # =========================================================================

    @property
    def jwt_provider(self) -> JwtTokenProvider:
        """Предоставляет провайдер JWT для middleware аутентификации."""
        return self._jwt_provider

    @property
    def export_config_repository(self) -> SqliteExportConfigRepository:
        """Предоставляет репозиторий профилей обмена для контроллеров."""
        return self._export_config_repo


================================================
FILE: domain/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/excluded_file.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ExcludedFile:
    """Метаданные файла, исключенного C++-сервисом."""
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str


================================================
FILE: domain/entities/export_profile.py
================================================
from dataclasses import dataclass
from typing import Dict, Any, Optional
from domain.value_objects.exchange_action import ExchangeAction

@dataclass
class ExportProfile:
    """Профиль обмена данными для конкретного источника."""
    id: Optional[int]
    source_name: str
    transport_type: str  # 'pull', 'webhook', 'rabbitmq'
    transport_config: Dict[str, Any]  # URL, параметры брокера и т.д.
    ack_action: ExchangeAction


================================================
FILE: domain/entities/source_config.py
================================================
from dataclasses import dataclass
import pathlib

@dataclass(frozen=True)
class SourceConfig:
    """
    Read-only представление источника данных, извлеченное из config.json.
    Инкапсулирует логику генерации маски для исключенных файлов.
    """
    name: str
    path: str
    excluded_dir: str
    file_mask: str
    excluded_template: str

    def get_excluded_mask(self) -> str:
        """
        Формирует glob-маску для поиска исключенных файлов.
        Основана на прямой подстановке file_mask в excluded_template,
        что полностью дублирует логику C++-сервиса (SourceConfig::applyTemplate).
        """
        p = pathlib.PurePath(self.file_mask)
        stem = p.stem
        ext = p.suffix.lstrip('.')
        
        mask = self.excluded_template
        mask = mask.replace("{filename}", stem)
        mask = mask.replace("{ext}", ext)
        
        return mask


================================================
FILE: domain/entities/user.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    username: str
    password_hash: str


================================================
FILE: domain/ports/__init__.py
================================================
[Empty file]


================================================
FILE: domain/ports/config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Any, Dict, Tuple
from domain.value_objects.etag import ETag

class ConfigRepository(ABC):
    @abstractmethod
    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        """Читает конфигурацию и возвращает её текущий ETag."""
        pass

    @abstractmethod
    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        """
        Атомарно записывает конфигурацию.
        Выбрасывает исключение при несовпадении expected_etag с актуальным (Optimistic Concurrency Control).
        Возвращает новый ETag записанной конфигурации.
        """
        pass


================================================
FILE: domain/ports/excluded_files_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List
from domain.entities.source_config import SourceConfig
from domain.entities.excluded_file import ExcludedFile

class ExcludedFilesRepository(ABC):
    @abstractmethod
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        pass


================================================
FILE: domain/ports/export_config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.export_profile import ExportProfile

class ExportConfigRepository(ABC):
    @abstractmethod
    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        pass

    @abstractmethod
    def get_all_profiles(self) -> List[ExportProfile]:
        pass

    @abstractmethod
    def save_profile(self, profile: ExportProfile) -> int:
        pass

    @abstractmethod
    def delete_profile(self, profile_id: int) -> None:
        pass


================================================
FILE: domain/ports/file_system_operator.py
================================================
from abc import ABC, abstractmethod

class FileSystemOperator(ABC):
    @abstractmethod
    def delete_file(self, file_path: str) -> None:
        pass

    @abstractmethod
    def move_file(self, file_path: str, destination_dir: str) -> None:
        pass


================================================
FILE: domain/ports/health_check_client.py
================================================
from abc import ABC, abstractmethod

class HealthCheckClient(ABC):
    @abstractmethod
    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        """
        Опрашивает эндпоинт метрик/статуса целевого сервиса.
        Возвращает True, если сервис отвечает успешно в рамках таймаута.
        """
        pass


================================================
FILE: domain/ports/service_controller.py
================================================
from abc import ABC, abstractmethod
from domain.value_objects.service_state import ServiceState

class ServiceController(ABC):
    @abstractmethod
    def get_status(self) -> ServiceState:
        """Возвращает текущее состояние процесса сервиса."""
        pass

    @abstractmethod
    def reload(self) -> None:
        """Отправляет сигнал SIGHUP для перечитывания конфигурации без остановки."""
        pass

    @abstractmethod
    def restart(self) -> None:
        """Инициирует полную перезагрузку сервиса."""
        pass


================================================
FILE: domain/ports/token_provider.py
================================================
from abc import ABC, abstractmethod
from typing import Dict, Any

class TokenProvider(ABC):
    @abstractmethod
    def generate_token(self, payload: Dict[str, Any]) -> str:
        pass

    @abstractmethod
    def validate_token(self, token: str) -> Dict[str, Any]:
        pass


================================================
FILE: domain/ports/transport_gateway.py
================================================
from abc import ABC, abstractmethod
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class TransportGateway(ABC):
    """Абстракция для отправки файлов во внешние системы (Push-модель)."""
    @abstractmethod
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        """
        Отправляет файл или его метаданные согласно конфигурации профиля.
        Возвращает True в случае успешной доставки (или подтверждения брокером).
        """
        pass


================================================
FILE: domain/ports/user_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Optional
from domain.entities.user import User

class UserRepository(ABC):
    @abstractmethod
    def get_user(self, username: str) -> Optional[User]:
        pass

    @abstractmethod
    def save_user(self, user: User) -> None:
        pass


================================================
FILE: domain/services/__init__.py
================================================
[Empty file]


================================================
FILE: domain/services/config_validator.py
================================================
import jsonschema
from typing import Any, Dict

class ConfigValidationError(Exception):
    """Исключение, возникающее при несоответствии конфигурации JSON Schema."""
    pass

class ConfigValidator:
    def __init__(self, schema: Dict[str, Any]):
        self._schema = schema

    def validate(self, config: Dict[str, Any]) -> None:
        try:
            jsonschema.validate(instance=config, schema=self._schema)
        except jsonschema.ValidationError as e:
            raise ConfigValidationError(f"Configuration validation failed: {e.message}") from e
        except jsonschema.SchemaError as e:
            raise ConfigValidationError(f"Invalid JSON Schema: {e.message}") from e


================================================
FILE: domain/services/jwt_provider.py
================================================
import jwt
from datetime import datetime, timedelta, timezone
from typing import Any, Dict

class TokenExpiredError(Exception):
    pass

class InvalidTokenError(Exception):
    pass

class JwtTokenProvider:
    def __init__(
        self, 
        secret: str, 
        algorithm: str, 
        access_expires_minutes: int, 
        refresh_expires_days: int
    ):
        self._secret = secret
        self._algorithm = algorithm
        self._access_expires = timedelta(minutes=access_expires_minutes)
        self._refresh_expires = timedelta(days=refresh_expires_days)

    def generate_access_token(self, subject: str) -> str:
        return self._generate_token(subject, self._access_expires, token_type="access")

    def generate_refresh_token(self, subject: str) -> str:
        return self._generate_token(subject, self._refresh_expires, token_type="refresh")

    def decode_token(self, token: str) -> Dict[str, Any]:
        try:
            return jwt.decode(token, self._secret, algorithms=[self._algorithm])
        except jwt.ExpiredSignatureError as e:
            raise TokenExpiredError("Token has expired") from e
        except jwt.InvalidTokenError as e:
            raise InvalidTokenError(f"Invalid token: {e}") from e

    def _generate_token(self, subject: str, expires_delta: timedelta, token_type: str) -> str:
        now = datetime.now(timezone.utc)
        payload = {
            "sub": subject,
            "iat": now,
            "exp": now + expires_delta,
            "type": token_type
        }
        return jwt.encode(payload, self._secret, algorithm=self._algorithm)


================================================
FILE: domain/services/source_config_extractor.py
================================================
from typing import List, Dict, Any
from domain.entities.source_config import SourceConfig

class SourceConfigExtractor:
    """
    Извлекает плоский список конфигураций источников из иерархического JSON.
    Учитывает как глобальные настройки (defaults), так и переопределения в окружениях.
    """
    def extract(self, raw_config: Dict[str, Any]) -> List[SourceConfig]:
        sources = []
        
        defaults = raw_config.get("defaults", {})
        for s in defaults.get("sources", []):
            sources.append(self._map_to_entity(s))
            
        environments = raw_config.get("environments", {})
        for env_name, env_data in environments.items():
            for s in env_data.get("sources", []):
                sources.append(self._map_to_entity(s, env_name))
                
        return sources

    def _map_to_entity(self, data: Dict[str, Any], env_name: str = None) -> SourceConfig:
        return SourceConfig(
            name=data.get("name"),
            path=data.get("path", ""),
            excluded_dir=data.get("excluded_dir", ""),
            file_mask=data.get("file_mask", "*.xml"),
            excluded_template=data.get("excluded_template", "{filename}_excluded.{ext}")
        )


================================================
FILE: domain/value_objects/__init__.py
================================================
[Empty file]


================================================
FILE: domain/value_objects/etag.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ETag:
    value: str

    def __str__(self) -> str:
        return self.value


================================================
FILE: domain/value_objects/exchange_action.py
================================================
from enum import Enum

class ExchangeAction(str, Enum):
    """Действие, выполняемое с файлом после успешного подтверждения (ACK) или отправки."""
    DELETE = "delete"
    MOVE = "move"


================================================
FILE: domain/value_objects/service_state.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceState:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: infrastructure/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/file_system/file_system_operator.py
================================================
import os
import time
from pathlib import Path
from domain.ports.file_system_operator import FileSystemOperator

class LocalFileSystemOperator(FileSystemOperator):
    """
    Обеспечивает безопасное удаление и перемещение файлов.
    Удаление выполняется атомарно через предварительное перемещение в директорию-корзину (.trash).
    """
    def __init__(self, trash_dir: str = "/opt/xmlfilter/.trash"):
        self._trash_dir = Path(trash_dir)
        self._trash_dir.mkdir(parents=True, exist_ok=True)

    def delete_file(self, file_path: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
        
        trash_path = self._trash_dir / f"{path.name}.{os.getpid()}.{int(time.time())}"
        os.replace(path, trash_path)
        os.unlink(trash_path)

    def move_file(self, file_path: str, destination_dir: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
            
        dest = Path(destination_dir)
        dest.mkdir(parents=True, exist_ok=True)
        dest_path = dest / path.name
        os.replace(path, dest_path)


================================================
FILE: infrastructure/network/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/network/prometheus_health_check_client.py
================================================
import requests
from domain.ports.health_check_client import HealthCheckClient

class PrometheusHealthCheckClient(HealthCheckClient):
    """Проверка живости сервиса через опрос эндпоинта метрик."""

    def __init__(self, metrics_url: str):
        self._metrics_url = metrics_url

    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        try:
            response = requests.get(self._metrics_url, timeout=timeout_seconds)
            return response.status_code == 200
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/network/rabbitmq_transport_gateway.py
================================================
import pika
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class RabbitMQTransportGateway(TransportGateway):
    """Публикация файлов в очередь RabbitMQ (AMQP)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        broker_url = profile.transport_config.get('broker_url')
        queue_name = profile.transport_config.get('queue_name')
        if not broker_url or not queue_name:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                file_content = f.read()
            
            params = pika.URLParameters(broker_url)
            connection = pika.BlockingConnection(params)
            channel = connection.channel()
            channel.queue_declare(queue=queue_name, durable=True)
            
            properties = pika.BasicProperties(
                headers={
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash, 
                    'file_name': Path(file.file_path).name
                },
                delivery_mode=2, # Персистентность сообщений
                content_type='application/xml'
            )
            
            channel.basic_publish(
                exchange='',
                routing_key=queue_name,
                body=file_content,
                properties=properties
            )
            connection.close()
            return True
        except pika.exceptions.AMQPError:
            return False


================================================
FILE: infrastructure/network/webhook_transport_gateway.py
================================================
import requests
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class WebhookTransportGateway(TransportGateway):
    """Отправка файлов через HTTP POST (multipart/form-data)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        url = profile.transport_config.get('url')
        if not url:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                files = {'file': (Path(file.file_path).name, f, 'application/xml')}
                data = {
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash
                }
                response = requests.post(url, data=data, files=files, timeout=15)
                return 200 <= response.status_code < 300
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/os/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/os/systemd_service_controller.py
================================================
import os
import signal
import subprocess
from pathlib import Path
from typing import Optional

from domain.ports.service_controller import ServiceController
from domain.value_objects.service_state import ServiceState

class SystemdServiceController(ServiceController):
    """Управление жизненным циклом сервиса через systemd и прямую отправку сигналов."""

    def __init__(self, pid_file: Path, service_name: str):
        self._pid_file = pid_file
        self._service_name = service_name

    def get_status(self) -> ServiceState:
        pid = self._read_pid()
        if pid is None:
            return ServiceState(is_active=False, pid=None, status_text="inactive (no pid file)")
        
        if self._is_pid_alive(pid):
            return ServiceState(is_active=True, pid=pid, status_text="active")
        else:
            return ServiceState(is_active=False, pid=pid, status_text="failed (stale pid file)")

    def reload(self) -> None:
        """Отправляет SIGHUP для транзакционной перезагрузки конфигурации."""
        pid = self._read_pid()
        if pid is None or not self._is_pid_alive(pid):
            raise RuntimeError("Service is not running. Cannot send SIGHUP.")
        
        os.kill(pid, signal.SIGHUP)

    def restart(self) -> None:
        """Инициирует полную перезагрузку через systemctl."""
        result = subprocess.run(
            ['systemctl', 'restart', self._service_name],
            capture_output=True, text=True
        )
        if result.returncode != 0:
            raise RuntimeError(f"systemctl restart failed: {result.stderr}")

    def _read_pid(self) -> Optional[int]:
        if not self._pid_file.exists():
            return None
        try:
            with open(self._pid_file, 'r') as f:
                return int(f.read().strip())
        except (ValueError, IOError):
            return None

    def _is_pid_alive(self, pid: int) -> bool:
        try:
            os.kill(pid, 0)
            return True
        except OSError:
            return False


================================================
FILE: infrastructure/scheduler/background_scheduler.py
================================================
import threading
import logging

class BackgroundScheduler:
    """
    Инкапсулирует фоновый поток для периодического запуска Use Case.
    Использует threading.Event для корректного завершения (graceful shutdown).
    """
    def __init__(self, use_case, interval_seconds: int = 10):
        self._use_case = use_case
        self._interval = interval_seconds
        self._stop_event = threading.Event()
        self._thread = None
        self._logger = logging.getLogger(__name__)

    def start(self):
        if self._thread and self._thread.is_alive():
            return
        self._stop_event.clear()
        self._thread = threading.Thread(target=self._run, daemon=True, name="PushDispatcher")
        self._thread.start()
        self._logger.info(f"Background scheduler started (interval: {self._interval}s)")

    def stop(self):
        self._stop_event.set()
        if self._thread:
            self._thread.join(timeout=5)
        self._logger.info("Background scheduler stopped")

    def _run(self):
        while not self._stop_event.is_set():
            try:
                count = self._use_case.execute()
                if count > 0:
                    self._logger.info(f"Push dispatcher processed {count} files")
            except Exception as e:
                self._logger.exception(f"Error in background dispatch loop: {e}")
            
            # Ожидание с возможностью прерывания через stop_event
            self._stop_event.wait(self._interval)


================================================
FILE: infrastructure/security/hmac_token_provider.py
================================================
import hmac
import hashlib
import json
import base64
import time
from domain.ports.token_provider import TokenProvider

class HmacTokenProvider(TokenProvider):
    """
    Генерация и валидация токенов на основе HMAC-SHA256.
    Используется для подписывания ссылок на скачивание и ACK-запросов.
    """
    def __init__(self, secret: str, ttl_seconds: int = 3600):
        self._secret = secret.encode('utf-8')
        self._ttl = ttl_seconds

    def generate_token(self, payload: dict) -> str:
        payload['exp'] = int(time.time()) + self._ttl
        data = json.dumps(payload, sort_keys=True).encode('utf-8')
        signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
        
        token_data = {
            'payload': base64.urlsafe_b64encode(data).decode('utf-8'),
            'signature': signature
        }
        return base64.urlsafe_b64encode(json.dumps(token_data).encode('utf-8')).decode('utf-8')

    def validate_token(self, token: str) -> dict:
        try:
            token_data = json.loads(base64.urlsafe_b64decode(token.encode('utf-8')))
            payload_b64 = token_data['payload']
            signature = token_data['signature']
            
            data = base64.urlsafe_b64decode(payload_b64.encode('utf-8'))
            expected_signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
            
            if not hmac.compare_digest(signature, expected_signature):
                raise ValueError("Invalid signature")
                
            payload = json.loads(data)
            if payload.get('exp', 0) < time.time():
                raise ValueError("Token expired")
                
            return payload
        except Exception as e:
            raise ValueError(f"Invalid token: {e}")


================================================
FILE: scripts/create_admin.py
================================================
import os
import bcrypt
from pathlib import Path
from dotenv import load_dotenv

from datasource.database import Database
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from domain.entities.user import User

def create_admin_user():
    load_dotenv()
    db_path = Path(os.getenv('DATABASE_PATH', './data/app.db'))
    
    # Инициализация БД и репозитория
    db = Database(db_path)
    user_repo = SqliteUserRepository(db)

    username = "admin"
    password = "admin"

    password_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password_bytes, salt).decode('utf-8')

    user = User(username=username, password_hash=hashed_password)
    user_repo.save_user(user)
    
    print(f"Пользователь '{username}' успешно создан/обновлен в SQLite.")
    print(f"База данных: {db_path.resolve()}")

if __name__ == "__main__":
    create_admin_user()


================================================
FILE: web/__init__.py
================================================
[Empty file]


================================================
FILE: web/app.py
================================================
import logging
import atexit
from flask import Flask, jsonify, render_template
from di.container import Container
from web.controller.auth_controller import AuthController, auth_bp
from web.controller.config_controller import ConfigController, config_bp
from web.controller.service_controller import ServiceController, service_bp
from web.controller.export_controller import ExportController, export_bp
from web.middleware.jwt_auth import create_jwt_middleware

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
        get_config_use_case=container.get_configuration_use_case(),
        update_config_use_case=container.update_configuration_use_case()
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
    
    # =========================================================================
    # Регистрация Blueprints и Middleware
    # =========================================================================
    app.register_blueprint(auth_bp)
    app.register_blueprint(config_bp)
    app.register_blueprint(service_bp)
    app.register_blueprint(export_bp)
    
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


================================================
FILE: web/controller/__init__.py
================================================
[Empty file]


================================================
FILE: web/controller/auth_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.authenticate_user import AuthenticateUserUseCase, AuthenticationError
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

auth_bp = Blueprint('auth', __name__, url_prefix='/api/v1/auth')

class AuthController:
    def __init__(self, authenticate_use_case: AuthenticateUserUseCase, jwt_provider: JwtTokenProvider):
        self._authenticate_use_case = authenticate_use_case
        self._jwt_provider = jwt_provider

    def register_routes(self):
        @auth_bp.route('/login', methods=['POST'])
        def login():
            data = request.get_json()
            if not data or 'username' not in data or 'password' not in data:
                return jsonify({"error": "Username and password are required"}), 400
            
            try:
                dto = self._authenticate_use_case.execute(data['username'], data['password'])
                return jsonify({
                    "access_token": dto.access_token,
                    "refresh_token": dto.refresh_token
                }), 200
            except AuthenticationError as e:
                return jsonify({"error": str(e)}), 401

        @auth_bp.route('/refresh', methods=['POST'])
        def refresh():
            data = request.get_json()
            if not data or 'refresh_token' not in data:
                return jsonify({"error": "Refresh token is required"}), 400
            
            try:
                payload = self._jwt_provider.decode_token(data['refresh_token'])
                if payload.get('type') != 'refresh':
                    return jsonify({"error": "Invalid token type"}), 401
                
                username = payload.get('sub')
                new_access = self._jwt_provider.generate_access_token(subject=username)
                new_refresh = self._jwt_provider.generate_refresh_token(subject=username)
                
                return jsonify({
                    "access_token": new_access,
                    "refresh_token": new_refresh
                }), 200
            except TokenExpiredError:
                return jsonify({"error": "Refresh token expired"}), 401
            except InvalidTokenError:
                return jsonify({"error": "Invalid refresh token"}), 401


================================================
FILE: web/controller/config_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from datasource.file_system.file_config_repository import ConfigConcurrencyError
from domain.services.config_validator import ConfigValidationError

config_bp = Blueprint('config', __name__, url_prefix='/api/v1/config')

class ConfigController:
    def __init__(self, get_config_use_case: GetConfigurationUseCase, update_config_use_case: UpdateConfigurationUseCase):
        self._get_config_use_case = get_config_use_case
        self._update_config_use_case = update_config_use_case

    def register_routes(self):
        @config_bp.route('', methods=['GET'])
        def get_config():
            dto = self._get_config_use_case.execute()
            response = jsonify(dto.config)
            response.headers['ETag'] = dto.etag
            return response, 200

        @config_bp.route('', methods=['PATCH'])
        def update_config():
            patch = request.get_json()
            if not isinstance(patch, list):
                return jsonify({"error": "Payload must be a JSON Patch array"}), 400
            
            base_etag = request.headers.get('If-Match')
            if not base_etag:
                return jsonify({"error": "If-Match header is required"}), 400
            
            try:
                dto = self._update_config_use_case.execute(patch, base_etag)
                response = jsonify(dto.config)
                response.headers['ETag'] = dto.etag
                return response, 200
            except ConfigConcurrencyError as e:
                return jsonify({"error": str(e)}), 409
            except ConfigValidationError as e:
                return jsonify({"error": str(e)}), 400
            except ValueError as e:
                return jsonify({"error": str(e)}), 409


================================================
FILE: web/controller/export_controller.py
================================================
from flask import Blueprint, request, jsonify, send_file
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction

export_bp = Blueprint('export', __name__, url_prefix='/api/v1/export')

class ExportController:
    def __init__(
        self,
        generate_manifest_uc: GenerateExportManifestUseCase,
        serve_file_uc: ServeFileByTokenUseCase,
        process_ack_uc: ProcessAcknowledgmentUseCase,
        export_config_repo: ExportConfigRepository
    ):
        self._generate_manifest_uc = generate_manifest_uc
        self._serve_file_uc = serve_file_uc
        self._process_ack_uc = process_ack_uc
        self._export_config_repo = export_config_repo

    def register_routes(self):
        # =====================================================================
        # Pull-модель: Манифест, Скачивание, Подтверждение (ACK)
        # =====================================================================

        @export_bp.route('/manifest', methods=['GET'])
        def get_manifest():
            """
            Возвращает список исключенных файлов и токены для их скачивания/ACK.
            Требует JWT-аутентификации.
            """
            dto = self._generate_manifest_uc.execute()
            files_data = [
                {
                    "file_path": f.file_path,
                    "source_name": f.source_name,
                    "size_bytes": f.size_bytes,
                    "file_hash": f.file_hash,
                    "download_token": f.download_token,
                    "ack_token": f.ack_token
                }
                for f in dto.files
            ]
            return jsonify({"files": files_data, "total_count": dto.total_count}), 200

        @export_bp.route('/download', methods=['GET'])
        def download_file():
            """
            Отдает файл по HMAC-токену.
            Не требует JWT-аутентификации (защищен самим фактом валидности токена).
            """
            token = request.args.get('token')
            if not token:
                return jsonify({"error": "Query parameter 'token' is required"}), 400
            
            try:
                file_path = self._serve_file_uc.execute(token)
                return send_file(file_path, as_attachment=True)
            except ValueError as e:
                return jsonify({"error": str(e)}), 401
            except FileNotFoundError:
                return jsonify({"error": "File not found or already processed"}), 404

        @export_bp.route('/ack', methods=['POST'])
        def acknowledge():
            """
            Подтверждение получения файла. Инициирует физическое удаление или перемещение.
            Не требует JWT-аутентификации.
            """
            token = None
            if request.is_json and 'token' in request.json:
                token = request.json['token']
            else:
                token = request.headers.get('X-ACK-Token')
            
            if not token:
                return jsonify({"error": "Token is required (in JSON body or X-ACK-Token header)"}), 400
                
            try:
                self._process_ack_uc.execute(token)
                return jsonify({"message": "Acknowledged successfully"}), 200
            except ValueError as e:
                return jsonify({"error": str(e)}), 401

        # =====================================================================
        # Управление профилями обмена (CRUD)
        # =====================================================================

        @export_bp.route('/profiles', methods=['GET'])
        def get_profiles():
            """Возвращает все настроенные профили обмена. Требует JWT."""
            profiles = self._export_config_repo.get_all_profiles()
            profiles_data = [
                {
                    "id": p.id,
                    "source_name": p.source_name,
                    "transport_type": p.transport_type,
                    "transport_config": p.transport_config,
                    "ack_action": p.ack_action.value
                }
                for p in profiles
            ]
            return jsonify(profiles_data), 200

        @export_bp.route('/profiles', methods=['POST'])
        def save_profile():
            """Создает или обновляет профиль обмена. Требует JWT."""
            data = request.get_json()
            if not data:
                return jsonify({"error": "Invalid JSON payload"}), 400
            
            try:
                action = ExchangeAction(data.get('ack_action', 'delete'))
            except ValueError:
                return jsonify({"error": f"Invalid ack_action. Allowed: {[e.value for e in ExchangeAction]}"}), 400

            profile = ExportProfile(
                id=data.get('id'),
                source_name=data.get('source_name'),
                transport_type=data.get('transport_type'),
                transport_config=data.get('transport_config', {}),
                ack_action=action
            )
            
            if not profile.source_name or not profile.transport_type:
                return jsonify({"error": "Fields 'source_name' and 'transport_type' are required"}), 400

            profile_id = self._export_config_repo.save_profile(profile)
            return jsonify({"id": profile_id, "message": "Profile saved successfully"}), 200

        @export_bp.route('/profiles/<int:profile_id>', methods=['DELETE'])
        def delete_profile(profile_id):
            """Удаляет профиль обмена. Требует JWT."""
            self._export_config_repo.delete_profile(profile_id)
            return jsonify({"message": "Profile deleted successfully"}), 200


================================================
FILE: web/controller/service_controller.py
================================================
from flask import Blueprint, jsonify
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase

service_bp = Blueprint('service', __name__, url_prefix='/api/v1/service')

class ServiceController:
    def __init__(self, get_status_use_case: GetServiceStatusUseCase, restart_use_case: RestartServiceUseCase):
        self._get_status_use_case = get_status_use_case
        self._restart_use_case = restart_use_case

    def register_routes(self):
        @service_bp.route('/status', methods=['GET'])
        def get_status():
            dto = self._get_status_use_case.execute()
            return jsonify({
                "is_active": dto.is_active,
                "pid": dto.pid,
                "status_text": dto.status_text
            }), 200

        @service_bp.route('/restart', methods=['POST'])
        def restart():
            try:
                self._restart_use_case.execute()
                return jsonify({"message": "Service restart initiated"}), 200
            except Exception as e:
                return jsonify({"error": str(e)}), 500


================================================
FILE: web/middleware/__init__.py
================================================
[Empty file]


================================================
FILE: web/middleware/jwt_auth.py
================================================
from flask import request, jsonify, g
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

def create_jwt_middleware(jwt_provider: JwtTokenProvider):
    def middleware():
        # 1. Исключаем публичные эндпоинты аутентификации
        if request.blueprint == 'auth':
            return None
            
        # 2. Исключаем эндпоинты обмена, защищенные HMAC-токенами
        if request.blueprint == 'export' and request.path in [
            '/api/v1/export/download', 
            '/api/v1/export/ack'
        ]:
            return None
            
        # 3. Проверка JWT для всех остальных защищенных эндпоинтов
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({"error": "Missing or invalid Authorization header"}), 401
        
        token = auth_header.split(' ')[1]
        try:
            payload = jwt_provider.decode_token(token)
            if payload.get('type') != 'access':
                return jsonify({"error": "Invalid token type"}), 401
            
            g.current_user = payload.get('sub')
        except TokenExpiredError:
            return jsonify({"error": "Token has expired"}), 401
        except InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401
            
        return None

    return middleware


================================================
FILE: web/static/css/style.css
================================================
/* Tabs */
.tabs { display: flex; background: #34495e; padding: 0 20px; }
.tab-btn { background: none; border: none; color: #bdc3c7; padding: 15px 20px; cursor: pointer; font-size: 1em; border-bottom: 3px solid transparent; }
.tab-btn.active { color: #fff; border-bottom: 3px solid #3498db; }
.tab-btn:hover { color: #fff; }

.tab-content { display: none; padding: 20px; }
.tab-content.active { display: block; }

.tab-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }

/* Tables */
table { width: 100%; border-collapse: collapse; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
th { background: #f8f9fa; font-weight: bold; }
tr:hover { background: #f1f1f1; }

/* Forms & Modals */
#profile-form-container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px; border: 1px solid #3498db; }
.form-actions { margin-top: 20px; display: flex; gap: 10px; justify-content: flex-end; }

/* Badges */
.badge { padding: 4px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; color: #fff; }
.badge-pull { background: #9b59b6; }
.badge-push { background: #e67e22; }
.badge-delete { background: #e74c3c; }
.badge-move { background: #2ecc71; }


================================================
FILE: web/static/js/api.js
================================================
class ApiClient {
    constructor() {
        this.baseUrl = '/api/v1';
        this.accessToken = localStorage.getItem('access_token');
    }

    setTokens(access, refresh) {
        this.accessToken = access;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
    }

    clearTokens() {
        this.accessToken = null;
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
        
        if (this.accessToken) {
            headers['Authorization'] = `Bearer ${this.accessToken}`;
        }

        try {
            const response = await fetch(url, { ...options, headers });
            
            if (response.status === 401) {
                // Попытка обновить токен
                const refreshed = await this._tryRefresh();
                if (refreshed) {
                    headers['Authorization'] = `Bearer ${this.accessToken}`;
                    return fetch(url, { ...options, headers });
                }
                throw new Error('Unauthorized');
            }
            return response;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async _tryRefresh() {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) return false;

        try {
            const res = await fetch(`${this.baseUrl}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh_token: refreshToken })
            });
            if (res.ok) {
                const data = await res.json();
                this.setTokens(data.access_token, data.refresh_token);
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }
}

export const api = new ApiClient();


================================================
FILE: web/static/js/export-api.js
================================================
import { api } from './api.js';

class ExportApiClient {
    // Profiles CRUD
    async getProfiles() {
        const res = await api.request('/export/profiles');
        if (!res.ok) throw new Error('Failed to fetch profiles');
        return res.json();
    }

    async saveProfile(profileData) {
        const res = await api.request('/export/profiles', {
            method: 'POST',
            body: JSON.stringify(profileData)
        });
        if (!res.ok) throw new Error('Failed to save profile');
        return res.json();
    }

    async deleteProfile(id) {
        const res = await api.request(`/export/profiles/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete profile');
    }

    // Manifest
    async getManifest() {
        const res = await api.request('/export/manifest');
        if (!res.ok) throw new Error('Failed to fetch manifest');
        return res.json();
    }

    async acknowledge(token) {
        const res = await api.request('/export/ack', {
            method: 'POST',
            body: JSON.stringify({ token })
        });
        if (!res.ok) throw new Error('Failed to send ACK');
    }
}

export const exportApi = new ExportApiClient();


================================================
FILE: web/static/js/export-manifest.js
================================================
import { exportApi } from './export-api.js';

export class ManifestManager {
    constructor() {
        this.container = document.getElementById('manifest-container');
        document.getElementById('btn-refresh-manifest').addEventListener('click', () => this.loadManifest());
    }

    async loadManifest() {
        this.container.innerHTML = '<p>Loading manifest...</p>';
        try {
            const data = await exportApi.getManifest();
            this._renderTable(data.files);
        } catch (e) {
            this.container.innerHTML = `<p class="error-msg">Failed to load manifest: ${e.message}</p>`;
        }
    }

    _renderTable(files) {
        if (!files || files.length === 0) {
            this.container.innerHTML = '<p>No excluded files found in monitored directories.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>File Path</th><th>Size</th><th>Hash</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const f of files) {
            const sizeKb = (f.size_bytes / 1024).toFixed(2);
            const downloadUrl = `/api/v1/export/download?token=${encodeURIComponent(f.download_token)}`;
            
            html += `<tr>
                <td>${f.source_name}</td>
                <td><code>${f.file_path}</code></td>
                <td>${sizeKb} KB</td>
                <td><code title="${f.file_hash}">${f.file_hash.substring(0, 8)}...</code></td>
                <td>
                    <a href="${downloadUrl}" target="_blank" class="btn-primary" style="text-decoration:none; display:inline-block; margin-right:5px;">Download</a>
                    <button class="btn-warning" onclick="window.manifestManager.acknowledge('${f.ack_token}')">ACK (Delete/Move)</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    async acknowledge(token) {
        if (!confirm('Confirm receipt? The file will be deleted or moved according to the profile.')) return;
        try {
            await exportApi.acknowledge(token);
            this.loadManifest(); // Refresh list
        } catch (e) {
            alert('ACK failed: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/export-profiles.js
================================================
import { exportApi } from './export-api.js';

export class ProfilesManager {
    constructor() {
        this.container = document.getElementById('profiles-container');
        this.formContainer = document.getElementById('profile-form-container');
        this.form = document.getElementById('profile-form');
        this._bindEvents();
    }

    _bindEvents() {
        document.getElementById('btn-add-profile').addEventListener('click', () => this._showForm());
        document.getElementById('btn-cancel-profile').addEventListener('click', () => this._hideForm());
        document.getElementById('profile-action').addEventListener('change', (e) => {
            document.getElementById('move-config').classList.toggle('hidden', e.target.value !== 'move');
        });
        document.getElementById('profile-transport').addEventListener('change', (e) => this._renderTransportFields(e.target.value));
        
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._saveProfile();
        });
    }

    async loadProfiles() {
        try {
            const profiles = await exportApi.getProfiles();
            this._renderTable(profiles);
        } catch (e) {
            console.error(e);
        }
    }

    _renderTable(profiles) {
        if (profiles.length === 0) {
            this.container.innerHTML = '<p>No transport profiles configured.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>Transport</th><th>ACK Action</th><th>Config</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const p of profiles) {
            const transportBadge = p.transport_type === 'pull' ? 'badge-pull' : 'badge-push';
            const actionBadge = p.ack_action === 'delete' ? 'badge-delete' : 'badge-move';
            
            html += `<tr>
                <td>${p.source_name}</td>
                <td><span class="badge ${transportBadge}">${p.transport_type.toUpperCase()}</span></td>
                <td><span class="badge ${actionBadge}">${p.ack_action.toUpperCase()}</span></td>
                <td><code>${JSON.stringify(p.transport_config)}</code></td>
                <td>
                    <button class="btn-danger" onclick="window.profilesManager.deleteProfile(${p.id})">Delete</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    _showForm(profile = null) {
        this.formContainer.classList.remove('hidden');
        document.getElementById('profile-id').value = profile ? profile.id : '';
        document.getElementById('profile-source').value = profile ? profile.source_name : '';
        document.getElementById('profile-transport').value = profile ? profile.transport_type : 'pull';
        document.getElementById('profile-action').value = profile ? profile.ack_action : 'delete';
        
        this._renderTransportFields(profile ? profile.transport_type : 'pull', profile ? profile.transport_config : {});
        
        if (profile && profile.ack_action === 'move') {
            document.getElementById('move-config').classList.remove('hidden');
            document.getElementById('profile-archive-dir').value = profile.transport_config.archive_dir || '';
        } else {
            document.getElementById('move-config').classList.add('hidden');
        }
    }

    _hideForm() {
        this.formContainer.classList.add('hidden');
        this.form.reset();
    }

    _renderTransportFields(type, config = {}) {
        const container = document.getElementById('transport-config-fields');
        container.innerHTML = '';

        if (type === 'webhook') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Webhook URL:</label>
                    <input type="text" id="cfg-url" value="${config.url || ''}" required>
                </div>`;
        } else if (type === 'rabbitmq') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Broker URL:</label>
                    <input type="text" id="cfg-broker" value="${config.broker_url || ''}" placeholder="amqp://guest:guest@localhost:5672/" required>
                </div>
                <div class="field-row">
                    <label>Queue Name:</label>
                    <input type="text" id="cfg-queue" value="${config.queue_name || ''}" required>
                </div>`;
        }
    }

    async _saveProfile() {
        const id = document.getElementById('profile-id').value;
        const source = document.getElementById('profile-source').value;
        const transport = document.getElementById('profile-transport').value;
        const action = document.getElementById('profile-action').value;
        
        let transportConfig = {};
        if (transport === 'webhook') {
            transportConfig.url = document.getElementById('cfg-url').value;
        } else if (transport === 'rabbitmq') {
            transportConfig.broker_url = document.getElementById('cfg-broker').value;
            transportConfig.queue_name = document.getElementById('cfg-queue').value;
        }
        
        if (action === 'move') {
            transportConfig.archive_dir = document.getElementById('profile-archive-dir').value;
        }

        const payload = {
            id: id ? parseInt(id) : null,
            source_name: source,
            transport_type: transport,
            transport_config: transportConfig,
            ack_action: action
        };

        try {
            await exportApi.saveProfile(payload);
            this._hideForm();
            this.loadProfiles();
        } catch (e) {
            alert('Error saving profile: ' + e.message);
        }
    }

    async deleteProfile(id) {
        if (!confirm('Delete this profile?')) return;
        try {
            await exportApi.deleteProfile(id);
            this.loadProfiles();
        } catch (e) {
            alert('Error deleting profile: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/main.js
================================================
import { UIController } from './ui.js';
import { api } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    // Проверка наличия токена при загрузке
    if (api.accessToken) {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
    }
    
    // Инициализация UI
    new UIController();
});


================================================
FILE: web/static/js/patch-generator.js
================================================
// Генерация JSON Patch (RFC 6902)
export function generatePatch(original, modified, basePath = '') {
    const patch = [];

    function compare(obj1, obj2, path) {
        if (obj1 === obj2) return;

        if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
            if (obj1 !== obj2) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        if (Array.isArray(obj1) && Array.isArray(obj2)) {
            // Упрощенная обработка массивов: пересоздание целиком при изменении
            // Для продакшена требуется более сложный алгоритм с diff'ом элементов
            if (JSON.stringify(obj1) !== JSON.stringify(obj2)) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        const keys1 = Object.keys(obj1);
        const keys2 = Object.keys(obj2);

        // Проверка удаленных ключей
        for (const key of keys1) {
            if (!keys2.includes(key)) {
                patch.push({ op: 'remove', path: `${path}/${escapeJsonPointer(key)}` });
            }
        }

        // Проверка добавленных и измененных ключей
        for (const key of keys2) {
            const newPath = `${path}/${escapeJsonPointer(key)}`;
            if (!keys1.includes(key)) {
                patch.push({ op: 'add', path: newPath, value: obj2[key] });
            } else {
                compare(obj1[key], obj2[key], newPath);
            }
        }
    }

    compare(original, modified, basePath);
    return patch;
}

function escapeJsonPointer(str) {
    return String(str).replace(/~/g, '~0').replace(/\//g, '~1');
}


================================================
FILE: web/static/js/schema-renderer.js
================================================
import { state } from './state.js';

// Упрощенный рендерер, адаптированный под структуру config.json
export class SchemaRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(config) {
        this.container.innerHTML = '';
        this.container.appendChild(this._renderObject(config, '', 'root'));
    }

    _renderObject(obj, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = title || 'Configuration';
        group.appendChild(header);

        for (const [key, value] of Object.entries(obj)) {
            const currentPath = path ? `${path}.${key}` : key;
            
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                // Рекурсия для вложенных объектов
                const subGroup = this._renderObject(value, currentPath, key);
                group.appendChild(subGroup);
            } else if (Array.isArray(value)) {
                group.appendChild(this._renderArray(value, currentPath, key));
            } else {
                group.appendChild(this._renderPrimitive(value, currentPath, key));
            }
        }
        return group;
    }

    _renderArray(arr, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = `${title} (Array)`;
        group.appendChild(header);

        const listContainer = document.createElement('div');
        
        arr.forEach((item, index) => {
            const itemPath = `${path}.${index}`;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'array-item';
            
            if (typeof item === 'object' && item !== null) {
                itemDiv.appendChild(this._renderObject(item, itemPath, `Item ${index}`));
            } else {
                itemDiv.appendChild(this._renderPrimitive(item, itemPath, `Item ${index}`));
            }

            const delBtn = document.createElement('button');
            delBtn.className = 'btn-danger';
            delBtn.textContent = 'Delete';
            delBtn.onclick = () => {
                // Удаление элемента из массива в state
                const currentArr = this._getValueByPath(state.currentConfig, path);
                currentArr.splice(index, 1);
                state.notify();
            };
            itemDiv.appendChild(delBtn);
            listContainer.appendChild(itemDiv);
        });

        group.appendChild(listContainer);

        const addBtn = document.createElement('button');
        addBtn.className = 'btn-add';
        addBtn.textContent = `Add ${title}`;
        addBtn.onclick = () => {
            const currentArr = this._getValueByPath(state.currentConfig, path);
            // Добавление пустого объекта или строки в зависимости от контекста
            currentArr.push({}); 
            state.notify();
        };
        group.appendChild(addBtn);

        return group;
    }

    _renderPrimitive(value, path, key) {
        const row = document.createElement('div');
        row.className = 'field-row';

        const label = document.createElement('label');
        label.textContent = key;
        row.appendChild(label);

        let input;
        if (typeof value === 'boolean') {
            input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = value;
            input.onchange = () => state.updateCurrentConfig(path, input.checked);
        } else if (typeof value === 'number') {
            input = document.createElement('input');
            input.type = 'number';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, Number(input.value));
        } else {
            input = document.createElement('input');
            input.type = 'text';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, input.value);
        }
        
        row.appendChild(input);
        return row;
    }

    _getValueByPath(obj, path) {
        return path.split('.').reduce((acc, part) => acc[part], obj);
    }
}


================================================
FILE: web/static/js/state.js
================================================
class AppState {
    constructor() {
        this.initialConfig = null;
        this.currentConfig = null;
        this.currentEtag = null;
        this.serviceStatus = { is_active: false, status_text: 'Unknown' };
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notify() {
        this.listeners.forEach(l => l(this));
    }

    setConfig(config, etag) {
        this.initialConfig = JSON.parse(JSON.stringify(config)); // Deep clone for snapshot
        this.currentConfig = config;
        this.currentEtag = etag;
        this.notify();
    }

    updateCurrentConfig(path, value) {
        // Упрощенное обновление по пути (например, "defaults.logging.level")
        const keys = path.split('.');
        let obj = this.currentConfig;
        for (let i = 0; i < keys.length - 1; i++) {
            obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = value;
        this.notify();
    }

    resetToInitial() {
        this.currentConfig = JSON.parse(JSON.stringify(this.initialConfig));
        this.notify();
    }

    setServiceStatus(status) {
        this.serviceStatus = status;
        this.notify();
    }
}

export const state = new AppState();


================================================
FILE: web/static/js/ui.js
================================================
import { api } from './api.js';
import { state } from './state.js';
import { generatePatch } from './patch-generator.js';
import { SchemaRenderer } from './schema-renderer.js';
import { ProfilesManager } from './export-profiles.js';
import { ManifestManager } from './export-manifest.js';

export class UIController {
    constructor() {
        this.renderer = new SchemaRenderer('config-editor-container');
        this.profilesManager = new ProfilesManager();
        this.manifestManager = new ManifestManager();
        
        // Экспорт в window для onclick handlers в HTML
        window.profilesManager = this.profilesManager;
        window.manifestManager = this.manifestManager;

        this._bindEvents();
        this._startStatusPolling();
        this._initTabs();
        
        state.subscribe(() => this._updateConfigView());
    }

    _initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const contents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-tab');
                document.getElementById(targetId).classList.add('active');

                // Ленивая загрузка данных при переключении вкладок
                if (targetId === 'profiles-tab') this.profilesManager.loadProfiles();
                if (targetId === 'manifest-tab') this.manifestManager.loadManifest();
            });
        });
    }

    _bindEvents() {
        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._handleLogin();
        });

        document.getElementById('btn-logout').addEventListener('click', () => {
            api.clearTokens();
            location.reload();
        });

        document.getElementById('btn-cancel').addEventListener('click', () => state.resetToInitial());
        document.getElementById('btn-save').addEventListener('click', async () => await this._handleSave());
        document.getElementById('btn-restart-service').addEventListener('click', async () => await this._handleRestart());
    }

    async _handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorEl = document.getElementById('auth-error');

        try {
            const res = await api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            if (res.ok) {
                const data = await res.json();
                api.setTokens(data.access_token, data.refresh_token);
                document.getElementById('auth-screen').classList.add('hidden');
                document.getElementById('app-screen').classList.remove('hidden');
                await this._loadConfig();
            } else {
                errorEl.textContent = 'Invalid credentials';
            }
        } catch (err) {
            errorEl.textContent = 'Connection error';
        }
    }

    async _loadConfig() {
        try {
            const res = await api.request('/config');
            if (res.ok) {
                const config = await res.json();
                const etag = res.headers.get('ETag');
                state.setConfig(config, etag);
            }
        } catch (err) {
            console.error('Failed to load config', err);
        }
    }

    async _handleSave() {
        const patch = generatePatch(state.initialConfig, state.currentConfig);
        if (patch.length === 0) {
            alert('No changes to save.');
            return;
        }

        try {
            const res = await api.request('/config', {
                method: 'PATCH',
                headers: { 'If-Match': state.currentEtag },
                body: JSON.stringify(patch)
            });

            if (res.ok) {
                const newConfig = await res.json();
                const newEtag = res.headers.get('ETag');
                state.setConfig(newConfig, newEtag);
                alert('Configuration saved and service reloaded.');
            } else if (res.status === 409) {
                alert('Conflict: Configuration was modified. Please reload.');
                await this._loadConfig();
            } else {
                const err = await res.json();
                alert(`Error: ${err.error}`);
            }
        } catch (err) {
            alert('Network error while saving.');
        }
    }

    async _handleRestart() {
        if (!confirm('Are you sure you want to restart the service?')) return;
        try {
            await api.request('/service/restart', { method: 'POST' });
            alert('Restart initiated.');
        } catch (err) {
            alert('Failed to restart service.');
        }
    }

    _startStatusPolling() {
        const poll = async () => {
            if (!api.accessToken) return;
            try {
                const res = await api.request('/service/status');
                if (res.ok) state.setServiceStatus(await res.json());
            } catch (e) { /* ignore */ }
        };
        poll();
        setInterval(poll, 5000);
    }

    _updateConfigView() {
        if (state.currentConfig) {
            this.renderer.render(state.currentConfig);
        }

        const statusEl = document.getElementById('service-status');
        const textEl = document.getElementById('status-text');
        const status = state.serviceStatus;
        
        statusEl.className = `status-indicator ${status.is_active ? 'active' : 'inactive'}`;
        textEl.textContent = `${status.status_text} (PID: ${status.pid || 'N/A'})`;
    }
}


================================================
FILE: web/templates/index.html
================================================
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>XmlFilter Management Console</title>
    <link rel="stylesheet" href="/static/css/style.css">
</head>
<body>
    <!-- Экран авторизации -->
    <div id="auth-screen" class="screen">
        <div class="auth-box">
            <h2>Authentication</h2>
            <form id="login-form">
                <input type="text" id="username" placeholder="Username" required>
                <input type="password" id="password" placeholder="Password" required>
                <button type="submit">Login</button>
                <p id="auth-error" class="error-msg"></p>
            </form>
        </div>
    </div>

    <!-- Основное приложение -->
    <div id="app-screen" class="screen hidden">
        <header>
            <h1>XmlFilter Management Console</h1>
            <div class="header-actions">
                <div id="service-status" class="status-indicator unknown" title="Unknown">
                    <span class="status-dot"></span> <span id="status-text">Unknown</span>
                </div>
                <button id="btn-restart-service" class="btn-warning">Restart Service</button>
                <button id="btn-logout" class="btn-secondary">Logout</button>
            </div>
        </header>
        
        <!-- Навигация (Табы) -->
        <nav class="tabs">
            <button class="tab-btn active" data-tab="config-tab">Configuration</button>
            <button class="tab-btn" data-tab="profiles-tab">Exchange Profiles</button>
            <button class="tab-btn" data-tab="manifest-tab">Exchange Manifest</button>
        </nav>

        <main>
            <!-- Вкладка 1: Конфигуратор -->
            <section id="config-tab" class="tab-content active">
                <div class="tab-header">
                    <h2>Service Configuration</h2>
                    <div>
                        <button id="btn-cancel" class="btn-secondary">Cancel Changes</button>
                        <button id="btn-save" class="btn-primary">Save & Reload</button>
                    </div>
                </div>
                <div id="config-editor-container"></div>
            </section>

            <!-- Вкладка 2: Профили обмена -->
            <section id="profiles-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Transport Profiles</h2>
                    <button id="btn-add-profile" class="btn-primary">Add Profile</button>
                </div>
                <div id="profiles-container"></div>
                
                <!-- Модальное окно / Форма для профиля -->
                <div id="profile-form-container" class="hidden">
                    <h3 id="profile-form-title">New Profile</h3>
                    <form id="profile-form">
                        <input type="hidden" id="profile-id">
                        <div class="field-row">
                            <label>Source Name:</label>
                            <select id="profile-source" required></select>
                        </div>
                        <div class="field-row">
                            <label>Transport Type:</label>
                            <select id="profile-transport" required>
                                <option value="pull">Pull (REST API)</option>
                                <option value="webhook">Push (Webhook)</option>
                                <option value="rabbitmq">Push (RabbitMQ)</option>
                            </select>
                        </div>
                        <div id="transport-config-fields"></div>
                        <div class="field-row">
                            <label>ACK Action:</label>
                            <select id="profile-action" required>
                                <option value="delete">Delete File</option>
                                <option value="move">Move to Archive</option>
                            </select>
                        </div>
                        <div id="move-config" class="hidden field-row">
                            <label>Archive Dir:</label>
                            <input type="text" id="profile-archive-dir" placeholder="/opt/xmlfilter/archive">
                        </div>
                        <div class="form-actions">
                            <button type="button" id="btn-cancel-profile" class="btn-secondary">Cancel</button>
                            <button type="submit" class="btn-primary">Save Profile</button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Вкладка 3: Манифест файлов -->
            <section id="manifest-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Excluded Files Manifest</h2>
                    <button id="btn-refresh-manifest" class="btn-secondary">Refresh</button>
                </div>
                <div id="manifest-container"></div>
            </section>
        </main>
    </div>

    <script type="module" src="/static/js/main.js"></script>
</body>
</html>




================================================
FILE: requirements.txt
================================================
Flask==3.0.2
jsonschema==4.21.1
python-dotenv==1.0.1
PyJWT==2.8.0
bcrypt==4.1.2
requests==2.31.0
jsonpatch==1.33
pika==1.3.2


================================================
FILE: schema.json
================================================
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "XmlFilter Service Configuration",
  "type": "object",
  "required": ["defaults", "environments"],
  "properties": {
    "defaults": {
      "type": "object",
      "required": ["logging", "sources"],
      "properties": {
        "logging": {
          "type": "object",
          "properties": {
            "level": { "type": "string", "enum": ["trace", "debug", "info", "warning", "error", "critical"] },
            "formatter": { "type": "string" },
            "max_file_size": { "type": "integer" }
          }
        },
        "sources": {
          "type": "object",
          "properties": {
            "file_mask": { "type": "string" },
            "processed_dir": { "type": "string" },
            "bad_dir": { "type": "string" },
            "excluded_dir": { "type": "string" },
            "temp_dir": { "type": "string" },
            "filtered_template": { "type": "string" },
            "excluded_template": { "type": "string" }
          }
        }
      }
    },
    "environments": {
      "type": "object",
      "additionalProperties": {
        "type": "object",
        "required": ["sources"],
        "properties": {
          "metrics_port": { "type": "integer" },
          "comparison_list": { "type": "string" },
          "logging": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["type", "level"],
              "properties": {
                "type": { "type": "string", "enum": ["console", "sync_file", "async_file"] },
                "level": { "type": "string" },
                "file": { "type": "string" },
                "formatter": { "type": "string" },
                "rotation": {
                  "type": "object",
                  "properties": {
                    "type": { "type": "string", "enum": ["size", "time", "circular"] },
                    "max_size_mb": { "type": "number" },
                    "max_archives": { "type": "integer" },
                    "interval_sec": { "type": "integer" },
                    "time_format": { "type": "string" }
                  }
                }
              }
            }
          },
          "sources": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["name", "type", "path", "file_mask", "processed_dir", "excluded_dir", "bad_dir", "enabled"],
              "properties": {
                "name": { "type": "string" },
                "type": { "type": "string", "enum": ["local", "ftp", "smb"] },
                "path": { "type": "string" },
                "file_mask": { "type": "string" },
                "processed_dir": { "type": "string" },
                "excluded_dir": { "type": "string" },
                "bad_dir": { "type": "string" },
                "temp_dir": { "type": "string" },
                "filtered_template": { "type": "string" },
                "excluded_template": { "type": "string" },
                "monitoring_strategy": { "type": "string", "enum": ["auto", "inotify", "polling"] },
                "filtering_enabled": { "type": "boolean" },
                "check_interval": { "type": "integer" },
                "enabled": { "type": "boolean" },
                "xml_filter": {
                  "type": "object",
                  "properties": {
                    "object_name": { "type": "string" },
                    "object_namespace_uri": { "type": "string" },
                    "record_count": {
                      "type": "object",
                      "properties": {
                        "path": { "type": "string" }
                      }
                    },
                    "auto_register_namespaces": { "type": "boolean" },
                    "logic_operator": { "type": "string", "enum": ["AND", "OR", "MAJORITY", "WEIGHTED"] },
                    "threshold": { "type": "number" },
                    "comparison_list": { "type": "string" },
                    "namespaces": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "required": ["prefix", "uri"],
                        "properties": {
                          "prefix": { "type": "string" },
                          "uri": { "type": "string" }
                        }
                      }
                    },
                    "criteria": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "required": ["path", "csv_column", "required", "weight"],
                        "properties": {
                          "path": { "type": "string" },
                          "csv_column": { "type": "string" },
                          "required": { "type": "boolean" },
                          "weight": { "type": "number" }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}


================================================
FILE: .env.example
================================================
# Пути к файлам (синхронизированы через Vagrant)
CONFIG_PATH=/opt/xmlfilter/config.json
BACKUP_DIR=/opt/xmlfilter/backups
USERS_FILE=/opt/xmlfilter/users.json
CONFIG_SCHEMA_PATH=/opt/xmlfilter/schema.json

# JWT конфигурация
JWT_SECRET=vagrant_dev_insecure_secret
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRES_MINUTES=60
JWT_REFRESH_TOKEN_EXPIRES_DAYS=30

# Параметры целевого сервиса
SERVICE_NAME=xmlfilter
# PID-файл перенесен в /tmp для избежания проблем с правами root в /var/run
SERVICE_PID_FILE=/tmp/xmlfilter.pid
SERVICE_METRICS_PORT=9090

# Путь к базе данных SQLite для хранения пользователей и профилей обмена
DATABASE_PATH=./data/app.db

# Настройки модуля обмена данными
EXPORT_TOKEN_TTL_SECONDS=3600
TRASH_DIR=/opt/xmlfilter/.trash

# Интервал (в секундах) для фонового сканирования и отправки файлов по Push-модели
PUSH_DISPATCH_INTERVAL_SECONDS=10


================================================
FILE: application/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/auth_dto.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class AuthResponseDTO:
    access_token: str
    refresh_token: str


================================================
FILE: application/dto/config_dto.py
================================================
from dataclasses import dataclass
from typing import Any, Dict

@dataclass(frozen=True)
class ConfigResponseDTO:
    config: Dict[str, Any]
    etag: str


================================================
FILE: application/dto/export_dto.py
================================================
from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class ExcludedFileDTO:
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str
    download_token: str
    ack_token: str

@dataclass(frozen=True)
class ExportManifestDTO:
    files: List[ExcludedFileDTO]
    total_count: int


================================================
FILE: application/dto/service_dto.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceStatusResponseDTO:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: application/use_cases/__init__.py
================================================
[Empty file]


================================================
FILE: application/use_cases/apply_comparison_batch.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from domain.services.comparison_version_validator import ComparisonVersionValidator
from domain.value_objects.comparison_dto import BatchUpdateRequest, UpdateResult
import logging

class ApplyComparisonBatchUseCase:
    def __init__(self, repo: ComparisonRepository, validator: ComparisonVersionValidator):
        self._repo = repo
        self._validator = validator
        self._logger = logging.getLogger(__name__)

    def execute(self, request: BatchUpdateRequest) -> UpdateResult:
        # 1. Валидация версии
        is_valid, error_msg = self._validator.validate(request.list_id, request.version)
        if not is_valid:
            return UpdateResult(success=False, error=error_msg)

        # 2. Применение пакета в транзакции
        try:
            self._repo.begin_transaction()
            
            for op in request.operations:
                if op.op == "add":
                    self._repo.add_record(request.list_id, op.data)
                elif op.op == "update":
                    if op.record_id is None:
                        raise ValueError("record_id is required for UPDATE operation")
                    self._repo.update_record(op.record_id, op.data)
                elif op.op == "delete":
                    if op.record_id is None:
                        raise ValueError("record_id is required for DELETE operation")
                    self._repo.delete_record(op.record_id)
                else:
                    raise ValueError(f"Unknown operation type: {op.op}")

            # 3. Инкремент глобальной версии
            new_version = self._repo.increment_list_version(request.list_id)
            
            self._repo.commit()
            self._logger.info(f"Batch applied successfully. List {request.list_id}, new version {new_version}")
            return UpdateResult(success=True, new_version=new_version, data_persisted=True)

        except Exception as e:
            self._repo.rollback()
            self._logger.error(f"Batch apply failed: {e}")
            return UpdateResult(success=False, error=str(e), data_persisted=False)


================================================
FILE: application/use_cases/authenticate_user.py
================================================
import bcrypt
from domain.ports.user_repository import UserRepository
from domain.services.jwt_provider import JwtTokenProvider
from application.dto.auth_dto import AuthResponseDTO

class AuthenticationError(Exception):
    pass

class AuthenticateUserUseCase:
    def __init__(self, user_repo: UserRepository, jwt_provider: JwtTokenProvider):
        self._user_repo = user_repo
        self._jwt_provider = jwt_provider

    def execute(self, username: str, password: str) -> AuthResponseDTO:
        user = self._user_repo.get_user(username)
        if user is None:
            raise AuthenticationError("Invalid username or password")

        # Проверка хеша пароля
        if not bcrypt.checkpw(password.encode('utf-8'), user.password_hash.encode('utf-8')):
            raise AuthenticationError("Invalid username or password")

        access_token = self._jwt_provider.generate_access_token(subject=username)
        refresh_token = self._jwt_provider.generate_refresh_token(subject=username)

        return AuthResponseDTO(access_token=access_token, refresh_token=refresh_token)


================================================
FILE: application/use_cases/dispatch_excluded_files.py
================================================
from typing import Dict
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.export_config_repository import ExportConfigRepository
from domain.ports.transport_gateway import TransportGateway
from domain.ports.file_system_operator import FileSystemOperator
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.value_objects.exchange_action import ExchangeAction

class DispatchExcludedFilesUseCase:
    """
    Сканирует директории, находит файлы, для которых настроен Push-транспорт,
    отправляет их и применяет политику пост-обработки (удаление/перемещение).
    """
    def __init__(
        self,
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository,
        export_config_repo: ExportConfigRepository,
        transport_gateways: Dict[str, TransportGateway],
        fs_operator: FileSystemOperator
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._excluded_files_repo = excluded_files_repo
        self._export_config_repo = export_config_repo
        self._transport_gateways = transport_gateways
        self._fs_operator = fs_operator

    def execute(self) -> int:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        excluded_files = self._excluded_files_repo.find_excluded_files(sources)
        
        dispatched_count = 0
        for ef in excluded_files:
            profile = self._export_config_repo.get_profile_by_source(ef.source_name)
            
            # Пропускаем файлы, для которых не настроен профиль или выбран Pull
            if not profile or profile.transport_type == 'pull':
                continue
                
            gateway = self._transport_gateways.get(profile.transport_type)
            if not gateway:
                continue
                
            # Попытка отправки
            if gateway.send(ef, profile):
                # Успешная отправка. Применяем политику post-обработки.
                if profile.ack_action == ExchangeAction.DELETE:
                    self._fs_operator.delete_file(ef.file_path)
                elif profile.ack_action == ExchangeAction.MOVE:
                    dest = profile.transport_config.get('archive_dir', '/opt/xmlfilter/archive')
                    self._fs_operator.move_file(ef.file_path, dest)
                dispatched_count += 1
                
        return dispatched_count


================================================
FILE: application/use_cases/generate_export_manifest.py
================================================
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.token_provider import TokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from application.dto.export_dto import ExportManifestDTO, ExcludedFileDTO

class GenerateExportManifestUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository, 
        token_provider: TokenProvider
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._repo = excluded_files_repo
        self._token_provider = token_provider

    def execute(self) -> ExportManifestDTO:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        
        excluded_files = self._repo.find_excluded_files(sources)
        
        manifest_files = []
        for ef in excluded_files:
            download_payload = {"action": "download", "file_path": ef.file_path, "hash": ef.file_hash}
            ack_payload = {"action": "ack", "file_path": ef.file_path, "hash": ef.file_hash, "source": ef.source_name}
            
            manifest_files.append(ExcludedFileDTO(
                file_path=ef.file_path,
                source_name=ef.source_name,
                size_bytes=ef.size_bytes,
                file_hash=ef.file_hash,
                download_token=self._token_provider.generate_token(download_payload),
                ack_token=self._token_provider.generate_token(ack_payload)
            ))
            
        return ExportManifestDTO(files=manifest_files, total_count=len(manifest_files))


================================================
FILE: application/use_cases/get_comparison_records.py
================================================
from typing import List
from domain.ports.comparison_repository import ComparisonRepository
from domain.entities.comparison_record import ComparisonRecord

class GetComparisonRecordsUseCase:
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo

    def execute(self, list_id: int) -> List[ComparisonRecord]:
        return self._repo.get_records(list_id, include_deleted=False)


================================================
FILE: application/use_cases/get_configuration.py
================================================
from domain.ports.config_repository import ConfigRepository
from application.dto.config_dto import ConfigResponseDTO

class GetConfigurationUseCase:
    def __init__(self, config_repo: ConfigRepository):
        self._config_repo = config_repo

    def execute(self) -> ConfigResponseDTO:
        config, etag = self._config_repo.read_config()
        return ConfigResponseDTO(config=config, etag=str(etag))


================================================
FILE: application/use_cases/get_service_status.py
================================================
from domain.ports.service_controller import ServiceController
from application.dto.service_dto import ServiceStatusResponseDTO

class GetServiceStatusUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> ServiceStatusResponseDTO:
        state = self._service_controller.get_status()
        return ServiceStatusResponseDTO(
            is_active=state.is_active,
            pid=state.pid,
            status_text=state.status_text
        )


================================================
FILE: application/use_cases/process_acknowledgment.py
================================================
from domain.ports.token_provider import TokenProvider
from domain.ports.file_system_operator import FileSystemOperator
from domain.ports.export_config_repository import ExportConfigRepository
from domain.value_objects.exchange_action import ExchangeAction

class ProcessAcknowledgmentUseCase:
    def __init__(
        self, 
        token_provider: TokenProvider, 
        fs_operator: FileSystemOperator,
        export_config_repo: ExportConfigRepository
    ):
        self._token_provider = token_provider
        self._fs_operator = fs_operator
        self._export_config_repo = export_config_repo

    def execute(self, token: str) -> None:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "ack":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        source_name = payload.get("source")
        
        if not file_path or not source_name:
            raise ValueError("Invalid payload")
            
        profile = self._export_config_repo.get_profile_by_source(source_name)
        
        # Если профиль не задан, по умолчанию удаляем файл, чтобы не засорять диск
        if not profile or profile.ack_action == ExchangeAction.DELETE:
            self._fs_operator.delete_file(file_path)
        elif profile.ack_action == ExchangeAction.MOVE:
            dest_dir = profile.transport_config.get("archive_dir", "/opt/xmlfilter/archive")
            self._fs_operator.move_file(file_path, dest_dir)


================================================
FILE: application/use_cases/restart_service.py
================================================
from domain.ports.service_controller import ServiceController

class RestartServiceUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> None:
        self._service_controller.restart()


================================================
FILE: application/use_cases/serve_file_by_token.py
================================================
from pathlib import Path
from domain.ports.token_provider import TokenProvider

class ServeFileByTokenUseCase:
    def __init__(self, token_provider: TokenProvider):
        self._token_provider = token_provider

    def execute(self, token: str) -> str:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "download":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        if not file_path or not Path(file_path).exists():
            raise FileNotFoundError("File not found")
            
        return file_path


================================================
FILE: application/use_cases/update_comparison_list.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from infrastructure.os.signal_sender import SignalSender
from domain.value_objects.comparison_dto import BatchUpdateRequest, UpdateResult
from application.use_cases.apply_comparison_batch import ApplyComparisonBatchUseCase
import logging

class UpdateComparisonListOrchestrator:
    """
    Оркестратор: применяет изменения и инициирует Hot-Reload в C++-сервисе.
    """
    def __init__(
        self, 
        apply_batch_uc: ApplyComparisonBatchUseCase, 
        signal_sender: SignalSender
    ):
        self._apply_batch_uc = apply_batch_uc
        self._signal_sender = signal_sender
        self._logger = logging.getLogger(__name__)

    def execute(self, request: BatchUpdateRequest) -> UpdateResult:
        # 1. Применение изменений в SQLite
        apply_result = self._apply_batch_uc.execute(request)
        
        if not apply_result.success:
            return apply_result

        # 2. Отправка сигнала SIGUSR1 (только если данные успешно сохранены)
        try:
            self._signal_sender.send_sigusr1()
            self._logger.info("SIGUSR1 sent to C++ service.")
        except Exception as e:
            self._logger.error(f"Failed to send SIGUSR1: {e}")
            # Данные уже сохранены, но сигнал не отправлен.
            # Возвращаем успех с предупреждением, чтобы внешняя система знала, что данные в БД.
            return UpdateResult(
                success=True, 
                new_version=apply_result.new_version, 
                error=f"Data saved, but SIGUSR1 failed: {str(e)}",
                data_persisted=True
            )

        return apply_result


================================================
FILE: application/use_cases/update_configuration.py
================================================
import jsonpatch
from typing import List, Dict, Any
from domain.ports.config_repository import ConfigRepository
from domain.ports.service_controller import ServiceController
from domain.services.config_validator import ConfigValidator
from application.dto.config_dto import ConfigResponseDTO

class UpdateConfigurationUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository, 
        config_validator: ConfigValidator,
        service_controller: ServiceController
    ):
        self._config_repo = config_repo
        self._config_validator = config_validator
        self._service_controller = service_controller

    def execute(self, patch: List[Dict[str, Any]], base_etag: str) -> ConfigResponseDTO:
        # 1. Чтение текущей конфигурации и проверка ETag
        current_config, current_etag = self._config_repo.read_config()
        if str(current_etag) != base_etag:
            raise ValueError("Configuration has been modified by another user (ETag mismatch)")

        # 2. Применение JSON Patch
        patch_obj = jsonpatch.JsonPatch(patch)
        new_config = patch_obj.apply(current_config)

        # 3. Валидация результирующей конфигурации
        self._config_validator.validate(new_config)

        # 4. Атомарная запись
        new_etag = self._config_repo.write_config(new_config, current_etag)

        # 5. Перезагрузка сервиса (отправка SIGHUP)
        try:
            self._service_controller.reload()
        except Exception as e:
            # Логирование ошибки перезагрузки, но конфигурация уже сохранена
            pass 

        return ConfigResponseDTO(config=new_config, etag=str(new_etag))


================================================
FILE: application/use_cases/application/use_cases/sync_comparison_list.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from domain.value_objects.comparison_dto import FullSyncRequest, UpdateResult
import logging

class SyncComparisonListUseCase:
    """
    Полная синхронизация (AXFR). Заменяет все активные записи на предоставленные.
    Используется при рассинхронизации версий или первичной инициализации.
    """
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo
        self._logger = logging.getLogger(__name__)

    def execute(self, request: FullSyncRequest) -> UpdateResult:
        try:
            self._repo.begin_transaction()
            
            # Помечаем все текущие записи как удаленные (мягкое удаление)
            current_records = self._repo.get_records(request.list_id, include_deleted=False)
            for record in current_records:
                self._repo.delete_record(record.id)
            
            # Добавляем новые записи
            for data in request.records:
                self._repo.add_record(request.list_id, data)
                
            new_version = self._repo.increment_list_version(request.list_id)
            
            self._repo.commit()
            self._logger.info(f"Full sync completed. List {request.list_id}, new version {new_version}")
            return UpdateResult(success=True, new_version=new_version, data_persisted=True)

        except Exception as e:
            self._repo.rollback()
            self._logger.error(f"Full sync failed: {e}")
            return UpdateResult(success=False, error=str(e))


================================================
FILE: datasource/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/database.py
================================================
import sqlite3
from pathlib import Path

class Database:
    """Инкапсулирует подключение и инициализацию схемы SQLite."""
    
    def __init__(self, db_path: Path):
        self._db_path = db_path
        self._init_db()

    def _init_db(self):
        self._db_path.parent.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(self._db_path) as conn:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE NOT NULL,
                    password_hash TEXT NOT NULL
                )
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS export_profiles (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    source_name TEXT UNIQUE NOT NULL,
                    transport_type TEXT NOT NULL,
                    transport_config TEXT NOT NULL,
                    ack_action TEXT NOT NULL
                )
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS comparison_lists (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    db_path TEXT UNIQUE NOT NULL,
                    serial_version INTEGER NOT NULL DEFAULT 1,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            conn.execute("""
                CREATE TABLE IF NOT EXISTS comparison_records (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    list_id INTEGER NOT NULL,
                    data TEXT NOT NULL, -- JSON строка
                    record_version INTEGER NOT NULL DEFAULT 1,
                    is_deleted BOOLEAN NOT NULL DEFAULT 0,
                    FOREIGN KEY(list_id) REFERENCES comparison_lists(id)
                )
            """)
            conn.commit()

    def get_connection(self):
        conn = sqlite3.connect(self._db_path)
        conn.execute("PRAGMA journal_mode=WAL;")
        return sqlite3.connect(self._db_path)


================================================
FILE: datasource/file_system/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/file_system/file_config_repository.py
================================================
import json
import hashlib
import os
import tempfile
import shutil
from pathlib import Path
from datetime import datetime
from typing import Tuple, Dict, Any

from domain.ports.config_repository import ConfigRepository
from domain.value_objects.etag import ETag

class ConfigConcurrencyError(Exception):
    """Исключение при конфликте версий (Optimistic Concurrency Control)."""
    pass

class FileConfigRepository(ConfigRepository):
    """Реализация репозитория конфигурации с атомарной записью и бэкапами."""

    def __init__(self, config_path: Path, backup_dir: Path):
        self._config_path = config_path
        self._backup_dir = backup_dir
        self._backup_dir.mkdir(parents=True, exist_ok=True)

    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        if not self._config_path.exists():
            return {}, ETag(self._compute_etag({}))
        
        with open(self._config_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        etag = self._compute_etag(data)
        return data, ETag(etag)

    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        # 1. Проверка конкурентного доступа (Optimistic Locking)
        current_data, current_etag = self.read_config()
        if str(current_etag) != str(expected_etag):
            raise ConfigConcurrencyError(
                f"ETag mismatch. Expected: {expected_etag}, Current: {current_etag}"
            )

        # 2. Создание резервной копии
        if self._config_path.exists():
            timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
            backup_name = f"{self._config_path.stem}-{timestamp}{self._config_path.suffix}"
            shutil.copy2(self._config_path, self._backup_dir / backup_name)

        # 3. Атомарная запись
        self._config_path.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._config_path.name + ".", 
            suffix=".tmp", 
            dir=str(self._config_path.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(config, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp_path, self._config_path)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

        # 4. Возврат нового ETag
        new_etag = self._compute_etag(config)
        return ETag(new_etag)

    def _compute_etag(self, data: Dict[str, Any]) -> str:
        raw = json.dumps(data, sort_keys=True, ensure_ascii=False).encode('utf-8')
        return hashlib.sha256(raw).hexdigest()


================================================
FILE: datasource/file_system/file_user_repository.py
================================================
import json
import fcntl
import tempfile
import os
from pathlib import Path
from typing import Optional, List, Dict
from contextlib import contextmanager

from domain.ports.user_repository import UserRepository
from domain.entities.user import User

class FileUserRepository(UserRepository):
    """Реализация репозитория пользователей с файловым хранилищем и блокировками."""

    def __init__(self, users_file: Path):
        self._users_file = users_file
        self._users_file.parent.mkdir(parents=True, exist_ok=True)
        if not self._users_file.exists():
            self._write_users_raw([])

    def get_user(self, username: str) -> Optional[User]:
        with self._lock_file(shared=True):
            users = self._read_users_raw()
            for u_data in users:
                if u_data.get("username") == username:
                    return User(username=u_data["username"], password_hash=u_data["password_hash"])
        return None

    def save_user(self, user: User) -> None:
        with self._lock_file(shared=False):
            users = self._read_users_raw()
            updated = False
            for i, u_data in enumerate(users):
                if u_data.get("username") == user.username:
                    users[i] = {"username": user.username, "password_hash": user.password_hash}
                    updated = True
                    break
            if not updated:
                users.append({"username": user.username, "password_hash": user.password_hash})
            
            self._write_users_raw(users, locked=True)

    def _read_users_raw(self) -> List[Dict[str, str]]:
        try:
            with open(self._users_file, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []

    def _write_users_raw(self, users: List[Dict[str, str]], locked: bool = False) -> None:
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._users_file.name + ".", 
            suffix=".tmp", 
            dir=str(self._users_file.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(users, f, ensure_ascii=False, indent=2)
            os.replace(tmp_path, self._users_file)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

    @contextmanager
    def _lock_file(self, shared: bool):
        """Контекстный менеджер для файловой блокировки (fcntl)."""
        # Открываем файл для чтения/записи, чтобы получить файловый дескриптор для flock
        mode = 'r+' if self._users_file.exists() else 'w+'
        f = open(self._users_file, mode)
        try:
            lock_type = fcntl.LOCK_SH if shared else fcntl.LOCK_EX
            fcntl.flock(f.fileno(), lock_type)
            yield
        finally:
            fcntl.flock(f.fileno(), fcntl.LOCK_UN)
            f.close()


================================================
FILE: datasource/file_system/local_file_system_excluded_files_repository.py
================================================
import hashlib
import fnmatch
from pathlib import Path
from typing import List
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.entities.excluded_file import ExcludedFile
from domain.entities.source_config import SourceConfig

class LocalFileSystemExcludedFilesRepository(ExcludedFilesRepository):
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        excluded_files = []
        
        for source in sources:
            source_dir = Path(source.excluded_dir)
            if not source_dir.exists() or not source_dir.is_dir():
                continue
                
            # Генерация маски на основе прямой подстановки (дублирует логику C++-сервиса)
            mask = source.get_excluded_mask()
            
            for file_path in source_dir.rglob('*'):
                if file_path.is_file() and fnmatch.fnmatch(file_path.name, mask):
                    file_hash = self._compute_hash(file_path)
                    excluded_files.append(ExcludedFile(
                        file_path=str(file_path),
                        source_name=source.name,
                        size_bytes=file_path.stat().st_size,
                        file_hash=file_hash
                    ))
                    
        return excluded_files

    def _compute_hash(self, file_path: Path) -> str:
        sha256 = hashlib.sha256()
        with open(file_path, 'rb') as f:
            for chunk in iter(lambda: f.read(4096), b""):
                sha256.update(chunk)
        return sha256.hexdigest()


================================================
FILE: datasource/sqlite/sqlite_comparison_repository.py
================================================
import json
from typing import List, Optional
from datetime import datetime
from domain.ports.comparison_repository import ComparisonRepository
from domain.entities.comparison_list import ComparisonList
from domain.entities.comparison_record import ComparisonRecord
from datasource.database import Database

class SqliteComparisonRepository(ComparisonRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_list_by_id(self, list_id: int) -> Optional[ComparisonList]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, db_path, serial_version, updated_at FROM comparison_lists WHERE id = ?", 
                (list_id,)
            )
            row = cursor.fetchone()
            if row:
                return ComparisonList(
                    id=row[0], 
                    db_path=row[1], 
                    serial_version=row[2], 
                    updated_at=datetime.fromisoformat(row[3])
                )
        return None

    def get_records(self, list_id: int, include_deleted: bool = False) -> List[ComparisonRecord]:
        with self._db.get_connection() as conn:
            query = "SELECT id, list_id, data, record_version, is_deleted FROM comparison_records WHERE list_id = ?"
            if not include_deleted:
                query += " AND is_deleted = 0"
            
            cursor = conn.execute(query, (list_id,))
            records = []
            for row in cursor.fetchall():
                records.append(ComparisonRecord(
                    id=row[0],
                    list_id=row[1],
                    data=json.loads(row[2]),
                    record_version=row[3],
                    is_deleted=bool(row[4])
                ))
            return records

    def add_record(self, list_id: int, data: dict) -> int:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "INSERT INTO comparison_records (list_id, data, record_version) VALUES (?, ?, 1)",
                (list_id, json.dumps(data, ensure_ascii=False))
            )
            conn.commit()
            return cursor.lastrowid

    def update_record(self, record_id: int, new_data: dict) -> None:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_records SET data = ?, record_version = record_version + 1 WHERE id = ?",
                (json.dumps(new_data, ensure_ascii=False), record_id)
            )
            conn.commit()

    def delete_record(self, record_id: int) -> None:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_records SET is_deleted = 1, record_version = record_version + 1 WHERE id = ?",
                (record_id,)
            )
            conn.commit()

    def increment_list_version(self, list_id: int) -> int:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_lists SET serial_version = serial_version + 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                (list_id,)
            )
            conn.commit()
            
            cursor = conn.execute("SELECT serial_version FROM comparison_lists WHERE id = ?", (list_id,))
            return cursor.fetchone()[0]

    def begin_transaction(self) -> None:
        self._conn = self._db.get_connection()
        self._conn.execute("BEGIN TRANSACTION")

    def commit(self) -> None:
        if self._conn:
            self._conn.commit()
            self._conn.close()
            self._conn = None

    def rollback(self) -> None:
        if self._conn:
            self._conn.rollback()
            self._conn.close()
            self._conn = None

    def get_or_create_list(self, db_path: str) -> int:
        with self._db.get_connection() as conn:
            cursor = conn.execute("SELECT id FROM comparison_lists WHERE db_path = ?", (db_path,))
            row = cursor.fetchone()
            if row:
                return row[0]
            
            cursor = conn.execute(
                "INSERT INTO comparison_lists (db_path, serial_version) VALUES (?, 1)", 
                (db_path,)
            )
            conn.commit()
            return cursor.lastrowid

    def get_all_lists(self) -> List[ComparisonList]:
        with self._db.get_connection() as conn:
            cursor = conn.execute("SELECT id, db_path, serial_version, updated_at FROM comparison_lists")
            return [
                ComparisonList(
                    id=row[0], db_path=row[1], serial_version=row[2], 
                    updated_at=datetime.fromisoformat(row[3])
                )
                for row in cursor.fetchall()
            ]    


================================================
FILE: datasource/sqlite/sqlite_export_config_repository.py
================================================
import json
from typing import List, Optional
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction
from datasource.database import Database

class SqliteExportConfigRepository(ExportConfigRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles WHERE source_name = ?",
                (source_name,)
            )
            row = cursor.fetchone()
            return self._map_row_to_profile(row) if row else None

    def get_all_profiles(self) -> List[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles"
            )
            return [self._map_row_to_profile(row) for row in cursor.fetchall()]

    def save_profile(self, profile: ExportProfile) -> int:
        config_json = json.dumps(profile.transport_config)
        with self._db.get_connection() as conn:
            if profile.id:
                conn.execute("""
                    UPDATE export_profiles 
                    SET source_name=?, transport_type=?, transport_config=?, ack_action=?
                    WHERE id=?
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value, profile.id))
                conn.commit()
                return profile.id
            else:
                cursor = conn.execute("""
                    INSERT INTO export_profiles (source_name, transport_type, transport_config, ack_action)
                    VALUES (?, ?, ?, ?)
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value))
                conn.commit()
                return cursor.lastrowid

    def delete_profile(self, profile_id: int) -> None:
        with self._db.get_connection() as conn:
            conn.execute("DELETE FROM export_profiles WHERE id = ?", (profile_id,))
            conn.commit()

    def _map_row_to_profile(self, row) -> ExportProfile:
        return ExportProfile(
            id=row[0],
            source_name=row[1],
            transport_type=row[2],
            transport_config=json.loads(row[3]),
            ack_action=ExchangeAction(row[4])
        )


================================================
FILE: datasource/sqlite/sqlite_user_repository.py
================================================
from typing import Optional
from domain.ports.user_repository import UserRepository
from domain.entities.user import User
from datasource.database import Database

class SqliteUserRepository(UserRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_user(self, username: str) -> Optional[User]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT username, password_hash FROM users WHERE username = ?", 
                (username,)
            )
            row = cursor.fetchone()
            if row:
                return User(username=row[0], password_hash=row[1])
        return None

    def save_user(self, user: User) -> None:
        with self._db.get_connection() as conn:
            conn.execute("""
                INSERT INTO users (username, password_hash) VALUES (?, ?)
                ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash
            """, (user.username, user.password_hash))
            conn.commit()


================================================
FILE: di/__init__.py
================================================
[Empty file]


================================================
FILE: di/container.py
================================================
import json
import logging
from pathlib import Path
from typing import Optional, Dict

# Datasource
from datasource.env.env_reader import EnvReader
from datasource.database import Database
from datasource.file_system.file_config_repository import FileConfigRepository
from datasource.file_system.local_file_system_excluded_files_repository import LocalFileSystemExcludedFilesRepository
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from datasource.sqlite.sqlite_export_config_repository import SqliteExportConfigRepository
from datasource.sqlite.sqlite_comparison_repository import SqliteComparisonRepository

# Infrastructure
from infrastructure.os.systemd_service_controller import SystemdServiceController
from infrastructure.os.signal_sender import SignalSender
from infrastructure.network.prometheus_health_check_client import PrometheusHealthCheckClient
from infrastructure.security.hmac_token_provider import HmacTokenProvider
from infrastructure.file_system.file_system_operator import LocalFileSystemOperator
from infrastructure.network.webhook_transport_gateway import WebhookTransportGateway
from infrastructure.network.rabbitmq_transport_gateway import RabbitMQTransportGateway
from infrastructure.scheduler.background_scheduler import BackgroundScheduler

# Domain
from domain.services.config_validator import ConfigValidator
from domain.services.jwt_provider import JwtTokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.services.comparison_version_validator import ComparisonVersionValidator
from domain.ports.transport_gateway import TransportGateway

# Application (Use Cases)
from application.use_cases.authenticate_user import AuthenticateUserUseCase
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from application.use_cases.dispatch_excluded_files import DispatchExcludedFilesUseCase
from application.use_cases.apply_comparison_batch import ApplyComparisonBatchUseCase
from application.use_cases.sync_comparison_list import SyncComparisonListUseCase
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase
from application.use_cases.update_comparison_list import UpdateComparisonListOrchestrator

from web.controller.comparison_controller import ComparisonController, comparison_bp
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase


logger = logging.getLogger(__name__)

class Container:
    """
    Корень композиции (Composition Root).
    Инкапсулирует создание и связывание всех зависимостей приложения.
    """

    def __init__(self, env_file: Optional[Path] = None):
        # 1. Загрузка переменных окружения
        self._env_reader = EnvReader(env_file or Path('.env'))
        self._env_reader.load()

        # 2. Инициализация персистентного хранилища (SQLite)
        db_path = Path(self._env_reader.get('DATABASE_PATH', './data/app.db'))
        self._db = Database(db_path)

        # 3. Инициализация репозиториев (Datasource)
        self._config_repo = FileConfigRepository(
            config_path=Path(self._env_reader.get('CONFIG_PATH')),
            backup_dir=Path(self._env_reader.get('BACKUP_DIR'))
        )
        self._user_repo = SqliteUserRepository(self._db)
        self._export_config_repo = SqliteExportConfigRepository(self._db)
        self._excluded_files_repo = LocalFileSystemExcludedFilesRepository()
        self._comparison_repo = SqliteComparisonRepository(self._db)

        # 4. Инициализация инфраструктурных адаптеров
        self._service_controller = SystemdServiceController(
            pid_file=Path(self._env_reader.get('SERVICE_PID_FILE')),
            service_name=self._env_reader.get('SERVICE_NAME', 'xmlfilter')
        )
        self._signal_sender = SignalSender(
            pid_file_path=Path(self._env_reader.get('SERVICE_PID_FILE'))
        )
        
        metrics_port = self._env_reader.get('SERVICE_METRICS_PORT', '9090')
        self._health_check_client = PrometheusHealthCheckClient(
            metrics_url=f"http://localhost:{metrics_port}/metrics"
        )
        
        self._token_provider = HmacTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            ttl_seconds=int(self._env_reader.get('EXPORT_TOKEN_TTL_SECONDS', '3600'))
        )
        
        self._fs_operator = LocalFileSystemOperator(
            trash_dir=self._env_reader.get('TRASH_DIR', '/opt/xmlfilter/.trash')
        )

        # Инициализация шлюзов транспорта (Transport Gateways)
        self._transport_gateways: Dict[str, TransportGateway] = {
            'webhook': WebhookTransportGateway(),
            'rabbitmq': RabbitMQTransportGateway()
        }

        # 5. Инициализация доменных сервисов
        schema_path = Path(self._env_reader.get('CONFIG_SCHEMA_PATH'))
        with open(schema_path, 'r', encoding='utf-8') as f:
            schema = json.load(f)
            
        self._config_validator = ConfigValidator(schema=schema)
        
        self._jwt_provider = JwtTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            algorithm=self._env_reader.get('JWT_ALGORITHM', 'HS256'),
            access_expires_minutes=int(self._env_reader.get('JWT_ACCESS_TOKEN_EXPIRES_MINUTES', '15')),
            refresh_expires_days=int(self._env_reader.get('JWT_REFRESH_TOKEN_EXPIRES_DAYS', '7'))
        )
        
        self._source_extractor = SourceConfigExtractor()
        self._comparison_validator = ComparisonVersionValidator(self._comparison_repo)

    # =========================================================================
    # Фабрики Use Cases (Application Layer)
    # =========================================================================

    def authenticate_user_use_case(self) -> AuthenticateUserUseCase:
        return AuthenticateUserUseCase(self._user_repo, self._jwt_provider)

    def get_configuration_use_case(self) -> GetConfigurationUseCase:
        return GetConfigurationUseCase(self._config_repo)

    def update_configuration_use_case(self) -> UpdateConfigurationUseCase:
        return UpdateConfigurationUseCase(
            config_repo=self._config_repo,
            config_validator=self._config_validator,
            service_controller=self._service_controller
        )

    def get_service_status_use_case(self) -> GetServiceStatusUseCase:
        return GetServiceStatusUseCase(self._service_controller)

    def restart_service_use_case(self) -> RestartServiceUseCase:
        return RestartServiceUseCase(self._service_controller)

    def generate_export_manifest_use_case(self) -> GenerateExportManifestUseCase:
        return GenerateExportManifestUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            token_provider=self._token_provider
        )

    def serve_file_by_token_use_case(self) -> ServeFileByTokenUseCase:
        return ServeFileByTokenUseCase(self._token_provider)

    def process_acknowledgment_use_case(self) -> ProcessAcknowledgmentUseCase:
        return ProcessAcknowledgmentUseCase(
            token_provider=self._token_provider,
            fs_operator=self._fs_operator,
            export_config_repo=self._export_config_repo
        )

    def dispatch_excluded_files_use_case(self) -> DispatchExcludedFilesUseCase:
        return DispatchExcludedFilesUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            export_config_repo=self._export_config_repo,
            transport_gateways=self._transport_gateways,
            fs_operator=self._fs_operator
        )

    def apply_comparison_batch_use_case(self) -> ApplyComparisonBatchUseCase:
        return ApplyComparisonBatchUseCase(self._comparison_repo, self._comparison_validator)

    def sync_comparison_list_use_case(self) -> SyncComparisonListUseCase:
        return SyncComparisonListUseCase(self._comparison_repo)

    def get_comparison_records_use_case(self) -> GetComparisonRecordsUseCase:
        return GetComparisonRecordsUseCase(self._comparison_repo)

    def update_comparison_list_orchestrator(self) -> UpdateComparisonListOrchestrator:
        return UpdateComparisonListOrchestrator(
            apply_batch_uc=self.apply_comparison_batch_use_case(),
            signal_sender=self._signal_sender
        )

    def background_scheduler(self) -> BackgroundScheduler:
        interval = int(self._env_reader.get('PUSH_DISPATCH_INTERVAL_SECONDS', '10'))
        return BackgroundScheduler(
            use_case=self.dispatch_excluded_files_use_case(),
            interval_seconds=interval
        )

    # =========================================================================
    # Прямой доступ к компонентам для Web/Middleware слоя
    # =========================================================================

    @property
    def jwt_provider(self) -> JwtTokenProvider:
        """Предоставляет провайдер JWT для middleware аутентификации."""
        return self._jwt_provider

    @property
    def export_config_repository(self) -> SqliteExportConfigRepository:
        """Предоставляет репозиторий профилей обмена для контроллеров."""
        return self._export_config_repo

    @property
    def comparison_repository(self) -> SqliteComparisonRepository:
        """Предоставляет репозиторий списков сравнения для контроллеров."""
        return self._comparison_repo

    # Фабрики Use Cases
    def get_comparison_records_use_case(self) -> GetComparisonRecordsUseCase:
        return GetComparisonRecordsUseCase(self._comparison_repo)

    # Прямой доступ для Web
    @property
    def comparison_repository(self) -> SqliteComparisonRepository:
        return self._comparison_repo


================================================
FILE: domain/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/comparison_list.py
================================================
from dataclasses import dataclass
from typing import Optional
from datetime import datetime

@dataclass
class ComparisonList:
    """Метаданные списка сравнения (аналог зоны DNS)."""
    id: Optional[int]
    db_path: str  # Путь к SQLite-базе (используется для идентификации, хотя физически БД одна)
    serial_version: int  # Глобальный номер версии списка (SOA Serial)
    updated_at: datetime


================================================
FILE: domain/entities/comparison_record.py
================================================
from dataclasses import dataclass
from typing import Optional, Dict, Any

@dataclass
class ComparisonRecord:
    """Запись списка сравнения. Поле data хранит произвольный JSON."""
    id: Optional[int]
    list_id: int
    data: Dict[str, Any]  # Произвольный набор полей (например, {"lname": "Иванов", "ndoc": "123"})
    record_version: int
    is_deleted: bool = False


================================================
FILE: domain/entities/excluded_file.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ExcludedFile:
    """Метаданные файла, исключенного C++-сервисом."""
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str


================================================
FILE: domain/entities/export_profile.py
================================================
from dataclasses import dataclass
from typing import Dict, Any, Optional
from domain.value_objects.exchange_action import ExchangeAction

@dataclass
class ExportProfile:
    """Профиль обмена данными для конкретного источника."""
    id: Optional[int]
    source_name: str
    transport_type: str  # 'pull', 'webhook', 'rabbitmq'
    transport_config: Dict[str, Any]  # URL, параметры брокера и т.д.
    ack_action: ExchangeAction


================================================
FILE: domain/entities/source_config.py
================================================
from dataclasses import dataclass
import pathlib

@dataclass(frozen=True)
class SourceConfig:
    """
    Read-only представление источника данных, извлеченное из config.json.
    Инкапсулирует логику генерации маски для исключенных файлов.
    """
    name: str
    path: str
    excluded_dir: str
    file_mask: str
    excluded_template: str

    def get_excluded_mask(self) -> str:
        """
        Формирует glob-маску для поиска исключенных файлов.
        Основана на прямой подстановке file_mask в excluded_template,
        что полностью дублирует логику C++-сервиса (SourceConfig::applyTemplate).
        """
        p = pathlib.PurePath(self.file_mask)
        stem = p.stem
        ext = p.suffix.lstrip('.')
        
        mask = self.excluded_template
        mask = mask.replace("{filename}", stem)
        mask = mask.replace("{ext}", ext)
        
        return mask


================================================
FILE: domain/entities/user.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    username: str
    password_hash: str


================================================
FILE: domain/ports/__init__.py
================================================
[Empty file]


================================================
FILE: domain/ports/comparison_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.comparison_list import ComparisonList
from domain.entities.comparison_record import ComparisonRecord

class ComparisonRepository(ABC):
    @abstractmethod
    def get_list_by_id(self, list_id: int) -> Optional[ComparisonList]:
        pass

    @abstractmethod
    def get_records(self, list_id: int, include_deleted: bool = False) -> List[ComparisonRecord]:
        pass

    @abstractmethod
    def add_record(self, list_id: int, data: dict) -> int:
        pass

    @abstractmethod
    def update_record(self, record_id: int, new_data: dict) -> None:
        pass

    @abstractmethod
    def delete_record(self, record_id: int) -> None:
        pass

    @abstractmethod
    def increment_list_version(self, list_id: int) -> int:
        pass

    @abstractmethod
    def begin_transaction(self) -> None:
        pass

    @abstractmethod
    def commit(self) -> None:
        pass

    @abstractmethod
    def rollback(self) -> None:
        pass
    
    @abstractmethod
    def get_or_create_list(self, db_path: str) -> int:
        """Возвращает ID списка. Если список не существует, создает его с версией 1."""
        pass

    @abstractmethod
    def get_all_lists(self) -> List['ComparisonList']:
        pass


================================================
FILE: domain/ports/config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Any, Dict, Tuple
from domain.value_objects.etag import ETag

class ConfigRepository(ABC):
    @abstractmethod
    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        """Читает конфигурацию и возвращает её текущий ETag."""
        pass

    @abstractmethod
    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        """
        Атомарно записывает конфигурацию.
        Выбрасывает исключение при несовпадении expected_etag с актуальным (Optimistic Concurrency Control).
        Возвращает новый ETag записанной конфигурации.
        """
        pass


================================================
FILE: domain/ports/excluded_files_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List
from domain.entities.source_config import SourceConfig
from domain.entities.excluded_file import ExcludedFile

class ExcludedFilesRepository(ABC):
    @abstractmethod
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        pass


================================================
FILE: domain/ports/export_config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.export_profile import ExportProfile

class ExportConfigRepository(ABC):
    @abstractmethod
    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        pass

    @abstractmethod
    def get_all_profiles(self) -> List[ExportProfile]:
        pass

    @abstractmethod
    def save_profile(self, profile: ExportProfile) -> int:
        pass

    @abstractmethod
    def delete_profile(self, profile_id: int) -> None:
        pass


================================================
FILE: domain/ports/file_system_operator.py
================================================
from abc import ABC, abstractmethod

class FileSystemOperator(ABC):
    @abstractmethod
    def delete_file(self, file_path: str) -> None:
        pass

    @abstractmethod
    def move_file(self, file_path: str, destination_dir: str) -> None:
        pass


================================================
FILE: domain/ports/health_check_client.py
================================================
from abc import ABC, abstractmethod

class HealthCheckClient(ABC):
    @abstractmethod
    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        """
        Опрашивает эндпоинт метрик/статуса целевого сервиса.
        Возвращает True, если сервис отвечает успешно в рамках таймаута.
        """
        pass


================================================
FILE: domain/ports/service_controller.py
================================================
from abc import ABC, abstractmethod
from domain.value_objects.service_state import ServiceState

class ServiceController(ABC):
    @abstractmethod
    def get_status(self) -> ServiceState:
        """Возвращает текущее состояние процесса сервиса."""
        pass

    @abstractmethod
    def reload(self) -> None:
        """Отправляет сигнал SIGHUP для перечитывания конфигурации без остановки."""
        pass

    @abstractmethod
    def restart(self) -> None:
        """Инициирует полную перезагрузку сервиса."""
        pass


================================================
FILE: domain/ports/token_provider.py
================================================
from abc import ABC, abstractmethod
from typing import Dict, Any

class TokenProvider(ABC):
    @abstractmethod
    def generate_token(self, payload: Dict[str, Any]) -> str:
        pass

    @abstractmethod
    def validate_token(self, token: str) -> Dict[str, Any]:
        pass


================================================
FILE: domain/ports/transport_gateway.py
================================================
from abc import ABC, abstractmethod
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class TransportGateway(ABC):
    """Абстракция для отправки файлов во внешние системы (Push-модель)."""
    @abstractmethod
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        """
        Отправляет файл или его метаданные согласно конфигурации профиля.
        Возвращает True в случае успешной доставки (или подтверждения брокером).
        """
        pass


================================================
FILE: domain/ports/user_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Optional
from domain.entities.user import User

class UserRepository(ABC):
    @abstractmethod
    def get_user(self, username: str) -> Optional[User]:
        pass

    @abstractmethod
    def save_user(self, user: User) -> None:
        pass


================================================
FILE: domain/services/__init__.py
================================================
[Empty file]


================================================
FILE: domain/services/comparison_version_validator.py
================================================
from domain.ports.comparison_repository import ComparisonRepository

class ComparisonVersionValidator:
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo

    def validate(self, list_id: int, requested_version: int) -> tuple[bool, str]:
        current_list = self._repo.get_list_by_id(list_id)
        if not current_list:
            return False, f"List with id {list_id} not found"
            
        current_version = current_list.serial_version
        
        if requested_version < current_version:
            return False, f"Stale version: requested {requested_version}, current {current_version}"
        
        if requested_version == current_version:
            return False, f"Duplicate version: {requested_version}"
        
        if requested_version > current_version + 1:
            return False, f"Version gap: requested {requested_version}, current {current_version}. Full sync required."
        
        return True, ""


================================================
FILE: domain/services/config_validator.py
================================================
import jsonschema
from typing import Any, Dict

class ConfigValidationError(Exception):
    """Исключение, возникающее при несоответствии конфигурации JSON Schema."""
    pass

class ConfigValidator:
    def __init__(self, schema: Dict[str, Any]):
        self._schema = schema

    def validate(self, config: Dict[str, Any]) -> None:
        try:
            jsonschema.validate(instance=config, schema=self._schema)
        except jsonschema.ValidationError as e:
            raise ConfigValidationError(f"Configuration validation failed: {e.message}") from e
        except jsonschema.SchemaError as e:
            raise ConfigValidationError(f"Invalid JSON Schema: {e.message}") from e


================================================
FILE: domain/services/jwt_provider.py
================================================
import jwt
from datetime import datetime, timedelta, timezone
from typing import Any, Dict

class TokenExpiredError(Exception):
    pass

class InvalidTokenError(Exception):
    pass

class JwtTokenProvider:
    def __init__(
        self, 
        secret: str, 
        algorithm: str, 
        access_expires_minutes: int, 
        refresh_expires_days: int
    ):
        self._secret = secret
        self._algorithm = algorithm
        self._access_expires = timedelta(minutes=access_expires_minutes)
        self._refresh_expires = timedelta(days=refresh_expires_days)

    def generate_access_token(self, subject: str) -> str:
        return self._generate_token(subject, self._access_expires, token_type="access")

    def generate_refresh_token(self, subject: str) -> str:
        return self._generate_token(subject, self._refresh_expires, token_type="refresh")

    def decode_token(self, token: str) -> Dict[str, Any]:
        try:
            return jwt.decode(token, self._secret, algorithms=[self._algorithm])
        except jwt.ExpiredSignatureError as e:
            raise TokenExpiredError("Token has expired") from e
        except jwt.InvalidTokenError as e:
            raise InvalidTokenError(f"Invalid token: {e}") from e

    def _generate_token(self, subject: str, expires_delta: timedelta, token_type: str) -> str:
        now = datetime.now(timezone.utc)
        payload = {
            "sub": subject,
            "iat": now,
            "exp": now + expires_delta,
            "type": token_type
        }
        return jwt.encode(payload, self._secret, algorithm=self._algorithm)


================================================
FILE: domain/services/source_config_extractor.py
================================================
from typing import List, Dict, Any
from domain.entities.source_config import SourceConfig

class SourceConfigExtractor:
    """
    Извлекает плоский список конфигураций источников из иерархического JSON.
    Учитывает как глобальные настройки (defaults), так и переопределения в окружениях.
    """
    def extract(self, raw_config: Dict[str, Any]) -> List[SourceConfig]:
        sources = []
        
        defaults = raw_config.get("defaults", {})
        for s in defaults.get("sources", []):
            sources.append(self._map_to_entity(s))
            
        environments = raw_config.get("environments", {})
        for env_name, env_data in environments.items():
            for s in env_data.get("sources", []):
                sources.append(self._map_to_entity(s, env_name))
                
        return sources

    def _map_to_entity(self, data: Dict[str, Any], env_name: str = None) -> SourceConfig:
        return SourceConfig(
            name=data.get("name"),
            path=data.get("path", ""),
            excluded_dir=data.get("excluded_dir", ""),
            file_mask=data.get("file_mask", "*.xml"),
            excluded_template=data.get("excluded_template", "{filename}_excluded.{ext}")
        )


================================================
FILE: domain/value_objects/__init__.py
================================================
[Empty file]


================================================
FILE: domain/value_objects/comparison_dto.py
================================================
from dataclasses import dataclass
from typing import List, Dict, Any, Optional
from enum import Enum

class OperationType(str, Enum):
    ADD = "add"
    UPDATE = "update"
    DELETE = "delete"

@dataclass
class ComparisonOperation:
    op: OperationType
    data: Dict[str, Any]
    record_id: Optional[int] = None  # Обязателен для UPDATE и DELETE

@dataclass
class BatchUpdateRequest:
    list_id: int
    version: int
    operations: List[ComparisonOperation]

@dataclass
class FullSyncRequest:
    list_id: int
    version: int
    records: List[Dict[str, Any]]

@dataclass
class UpdateResult:
    success: bool
    new_version: Optional[int] = None
    error: Optional[str] = None
    data_persisted: bool = False


================================================
FILE: domain/value_objects/etag.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ETag:
    value: str

    def __str__(self) -> str:
        return self.value


================================================
FILE: domain/value_objects/exchange_action.py
================================================
from enum import Enum

class ExchangeAction(str, Enum):
    """Действие, выполняемое с файлом после успешного подтверждения (ACK) или отправки."""
    DELETE = "delete"
    MOVE = "move"


================================================
FILE: domain/value_objects/service_state.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceState:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: infrastructure/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/file_system/file_system_operator.py
================================================
import os
import time
from pathlib import Path
from domain.ports.file_system_operator import FileSystemOperator

class LocalFileSystemOperator(FileSystemOperator):
    """
    Обеспечивает безопасное удаление и перемещение файлов.
    Удаление выполняется атомарно через предварительное перемещение в директорию-корзину (.trash).
    """
    def __init__(self, trash_dir: str = "/opt/xmlfilter/.trash"):
        self._trash_dir = Path(trash_dir)
        self._trash_dir.mkdir(parents=True, exist_ok=True)

    def delete_file(self, file_path: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
        
        trash_path = self._trash_dir / f"{path.name}.{os.getpid()}.{int(time.time())}"
        os.replace(path, trash_path)
        os.unlink(trash_path)

    def move_file(self, file_path: str, destination_dir: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
            
        dest = Path(destination_dir)
        dest.mkdir(parents=True, exist_ok=True)
        dest_path = dest / path.name
        os.replace(path, dest_path)


================================================
FILE: infrastructure/network/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/network/prometheus_health_check_client.py
================================================
import requests
from domain.ports.health_check_client import HealthCheckClient

class PrometheusHealthCheckClient(HealthCheckClient):
    """Проверка живости сервиса через опрос эндпоинта метрик."""

    def __init__(self, metrics_url: str):
        self._metrics_url = metrics_url

    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        try:
            response = requests.get(self._metrics_url, timeout=timeout_seconds)
            return response.status_code == 200
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/network/rabbitmq_transport_gateway.py
================================================
import pika
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class RabbitMQTransportGateway(TransportGateway):
    """Публикация файлов в очередь RabbitMQ (AMQP)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        broker_url = profile.transport_config.get('broker_url')
        queue_name = profile.transport_config.get('queue_name')
        if not broker_url or not queue_name:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                file_content = f.read()
            
            params = pika.URLParameters(broker_url)
            connection = pika.BlockingConnection(params)
            channel = connection.channel()
            channel.queue_declare(queue=queue_name, durable=True)
            
            properties = pika.BasicProperties(
                headers={
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash, 
                    'file_name': Path(file.file_path).name
                },
                delivery_mode=2, # Персистентность сообщений
                content_type='application/xml'
            )
            
            channel.basic_publish(
                exchange='',
                routing_key=queue_name,
                body=file_content,
                properties=properties
            )
            connection.close()
            return True
        except pika.exceptions.AMQPError:
            return False


================================================
FILE: infrastructure/network/webhook_transport_gateway.py
================================================
import requests
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class WebhookTransportGateway(TransportGateway):
    """Отправка файлов через HTTP POST (multipart/form-data)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        url = profile.transport_config.get('url')
        if not url:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                files = {'file': (Path(file.file_path).name, f, 'application/xml')}
                data = {
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash
                }
                response = requests.post(url, data=data, files=files, timeout=15)
                return 200 <= response.status_code < 300
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/os/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/os/signal_sender.py
================================================
import os
import signal
from pathlib import Path

class SignalSender:
    def __init__(self, pid_file_path: Path):
        self._pid_file_path = pid_file_path

    def send_sigusr1(self) -> None:
        if not self._pid_file_path.exists():
            raise FileNotFoundError(f"PID file not found: {self._pid_file_path}")
        
        with open(self._pid_file_path, 'r') as f:
            pid_str = f.read().strip()
            
        if not pid_str:
            raise ValueError("PID file is empty")
            
        pid = int(pid_str)
        os.kill(pid, signal.SIGUSR1)


================================================
FILE: infrastructure/os/systemd_service_controller.py
================================================
import os
import signal
import subprocess
from pathlib import Path
from typing import Optional

from domain.ports.service_controller import ServiceController
from domain.value_objects.service_state import ServiceState

class SystemdServiceController(ServiceController):
    """Управление жизненным циклом сервиса через systemd и прямую отправку сигналов."""

    def __init__(self, pid_file: Path, service_name: str):
        self._pid_file = pid_file
        self._service_name = service_name

    def get_status(self) -> ServiceState:
        pid = self._read_pid()
        if pid is None:
            return ServiceState(is_active=False, pid=None, status_text="inactive (no pid file)")
        
        if self._is_pid_alive(pid):
            return ServiceState(is_active=True, pid=pid, status_text="active")
        else:
            return ServiceState(is_active=False, pid=pid, status_text="failed (stale pid file)")

    def reload(self) -> None:
        """Отправляет SIGHUP для транзакционной перезагрузки конфигурации."""
        pid = self._read_pid()
        if pid is None or not self._is_pid_alive(pid):
            raise RuntimeError("Service is not running. Cannot send SIGHUP.")
        
        os.kill(pid, signal.SIGHUP)

    def restart(self) -> None:
        """Инициирует полную перезагрузку через systemctl."""
        result = subprocess.run(
            ['systemctl', 'restart', self._service_name],
            capture_output=True, text=True
        )
        if result.returncode != 0:
            raise RuntimeError(f"systemctl restart failed: {result.stderr}")

    def _read_pid(self) -> Optional[int]:
        if not self._pid_file.exists():
            return None
        try:
            with open(self._pid_file, 'r') as f:
                return int(f.read().strip())
        except (ValueError, IOError):
            return None

    def _is_pid_alive(self, pid: int) -> bool:
        try:
            os.kill(pid, 0)
            return True
        except OSError:
            return False


================================================
FILE: infrastructure/scheduler/background_scheduler.py
================================================
import threading
import logging

class BackgroundScheduler:
    """
    Инкапсулирует фоновый поток для периодического запуска Use Case.
    Использует threading.Event для корректного завершения (graceful shutdown).
    """
    def __init__(self, use_case, interval_seconds: int = 10):
        self._use_case = use_case
        self._interval = interval_seconds
        self._stop_event = threading.Event()
        self._thread = None
        self._logger = logging.getLogger(__name__)

    def start(self):
        if self._thread and self._thread.is_alive():
            return
        self._stop_event.clear()
        self._thread = threading.Thread(target=self._run, daemon=True, name="PushDispatcher")
        self._thread.start()
        self._logger.info(f"Background scheduler started (interval: {self._interval}s)")

    def stop(self):
        self._stop_event.set()
        if self._thread:
            self._thread.join(timeout=5)
        self._logger.info("Background scheduler stopped")

    def _run(self):
        while not self._stop_event.is_set():
            try:
                count = self._use_case.execute()
                if count > 0:
                    self._logger.info(f"Push dispatcher processed {count} files")
            except Exception as e:
                self._logger.exception(f"Error in background dispatch loop: {e}")
            
            # Ожидание с возможностью прерывания через stop_event
            self._stop_event.wait(self._interval)


================================================
FILE: infrastructure/security/hmac_token_provider.py
================================================
import hmac
import hashlib
import json
import base64
import time
from domain.ports.token_provider import TokenProvider

class HmacTokenProvider(TokenProvider):
    """
    Генерация и валидация токенов на основе HMAC-SHA256.
    Используется для подписывания ссылок на скачивание и ACK-запросов.
    """
    def __init__(self, secret: str, ttl_seconds: int = 3600):
        self._secret = secret.encode('utf-8')
        self._ttl = ttl_seconds

    def generate_token(self, payload: dict) -> str:
        payload['exp'] = int(time.time()) + self._ttl
        data = json.dumps(payload, sort_keys=True).encode('utf-8')
        signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
        
        token_data = {
            'payload': base64.urlsafe_b64encode(data).decode('utf-8'),
            'signature': signature
        }
        return base64.urlsafe_b64encode(json.dumps(token_data).encode('utf-8')).decode('utf-8')

    def validate_token(self, token: str) -> dict:
        try:
            token_data = json.loads(base64.urlsafe_b64decode(token.encode('utf-8')))
            payload_b64 = token_data['payload']
            signature = token_data['signature']
            
            data = base64.urlsafe_b64decode(payload_b64.encode('utf-8'))
            expected_signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
            
            if not hmac.compare_digest(signature, expected_signature):
                raise ValueError("Invalid signature")
                
            payload = json.loads(data)
            if payload.get('exp', 0) < time.time():
                raise ValueError("Token expired")
                
            return payload
        except Exception as e:
            raise ValueError(f"Invalid token: {e}")


================================================
FILE: scripts/create_admin.py
================================================
import os
import bcrypt
from pathlib import Path
from dotenv import load_dotenv

from datasource.database import Database
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from domain.entities.user import User

def create_admin_user():
    load_dotenv()
    db_path = Path(os.getenv('DATABASE_PATH', './data/app.db'))
    
    # Инициализация БД и репозитория
    db = Database(db_path)
    user_repo = SqliteUserRepository(db)

    username = "admin"
    password = "admin"

    password_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password_bytes, salt).decode('utf-8')

    user = User(username=username, password_hash=hashed_password)
    user_repo.save_user(user)
    
    print(f"Пользователь '{username}' успешно создан/обновлен в SQLite.")
    print(f"База данных: {db_path.resolve()}")

if __name__ == "__main__":
    create_admin_user()


================================================
FILE: web/__init__.py
================================================
[Empty file]


================================================
FILE: web/app.py
================================================
import logging
import atexit
from flask import Flask, jsonify, render_template
from di.container import Container
from web.controller.auth_controller import AuthController, auth_bp
from web.controller.config_controller import ConfigController, config_bp
from web.controller.service_controller import ServiceController, service_bp
from web.controller.export_controller import ExportController, export_bp
from web.middleware.jwt_auth import create_jwt_middleware
from web.controller.comparison_controller import ComparisonController, comparison_bp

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
        get_config_use_case=container.get_configuration_use_case(),
        update_config_use_case=container.update_configuration_use_case()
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


================================================
FILE: web/controller/__init__.py
================================================
[Empty file]


================================================
FILE: web/controller/auth_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.authenticate_user import AuthenticateUserUseCase, AuthenticationError
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

auth_bp = Blueprint('auth', __name__, url_prefix='/api/v1/auth')

class AuthController:
    def __init__(self, authenticate_use_case: AuthenticateUserUseCase, jwt_provider: JwtTokenProvider):
        self._authenticate_use_case = authenticate_use_case
        self._jwt_provider = jwt_provider

    def register_routes(self):
        @auth_bp.route('/login', methods=['POST'])
        def login():
            data = request.get_json()
            if not data or 'username' not in data or 'password' not in data:
                return jsonify({"error": "Username and password are required"}), 400
            
            try:
                dto = self._authenticate_use_case.execute(data['username'], data['password'])
                return jsonify({
                    "access_token": dto.access_token,
                    "refresh_token": dto.refresh_token
                }), 200
            except AuthenticationError as e:
                return jsonify({"error": str(e)}), 401

        @auth_bp.route('/refresh', methods=['POST'])
        def refresh():
            data = request.get_json()
            if not data or 'refresh_token' not in data:
                return jsonify({"error": "Refresh token is required"}), 400
            
            try:
                payload = self._jwt_provider.decode_token(data['refresh_token'])
                if payload.get('type') != 'refresh':
                    return jsonify({"error": "Invalid token type"}), 401
                
                username = payload.get('sub')
                new_access = self._jwt_provider.generate_access_token(subject=username)
                new_refresh = self._jwt_provider.generate_refresh_token(subject=username)
                
                return jsonify({
                    "access_token": new_access,
                    "refresh_token": new_refresh
                }), 200
            except TokenExpiredError:
                return jsonify({"error": "Refresh token expired"}), 401
            except InvalidTokenError:
                return jsonify({"error": "Invalid refresh token"}), 401


================================================
FILE: web/controller/comparison_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.update_comparison_list import UpdateComparisonListOrchestrator
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase
from domain.ports.comparison_repository import ComparisonRepository
from domain.value_objects.comparison_dto import BatchUpdateRequest, ComparisonOperation, OperationType

comparison_bp = Blueprint('comparison', __name__, url_prefix='/api/v1/comparison')

class ComparisonController:
    def __init__(
        self,
        orchestrator: UpdateComparisonListOrchestrator,
        get_records_uc: GetComparisonRecordsUseCase,
        comparison_repo: ComparisonRepository
    ):
        self._orchestrator = orchestrator
        self._get_records_uc = get_records_uc
        self._comparison_repo = comparison_repo

    def register_routes(self):
        @comparison_bp.route('/lists', methods=['GET'])
        def get_lists():
            lists = self._comparison_repo.get_all_lists()
            return jsonify([
                {"id": l.id, "db_path": l.db_path, "serial_version": l.serial_version}
                for l in lists
            ]), 200

        @comparison_bp.route('/records/<int:list_id>', methods=['GET'])
        def get_records(list_id):
            records = self._get_records_uc.execute(list_id)
            return jsonify([
                {"id": r.id, "list_id": r.list_id, "data": r.data, "record_version": r.record_version}
                for r in records
            ]), 200

        @comparison_bp.route('/version/<int:list_id>', methods=['GET'])
        def get_version(list_id):
            lst = self._comparison_repo.get_list_by_id(list_id)
            if not lst:
                return jsonify({"error": "List not found"}), 404
            return jsonify({"list_id": list_id, "serial_version": lst.serial_version}), 200

        @comparison_bp.route('/batch', methods=['POST'])
        def apply_batch():
            data = request.get_json()
            if not data or 'list_id' not in data or 'operations' not in data:
                return jsonify({"error": "Invalid payload"}), 400

            try:
                operations = []
                for op_data in data['operations']:
                    op_type = OperationType(op_data['op'])
                    operations.append(ComparisonOperation(
                        op=op_type,
                        data=op_data.get('data', {}),
                        record_id=op_data.get('record_id')
                    ))
                
                batch_request = BatchUpdateRequest(
                    list_id=data['list_id'],
                    version=data.get('version', 0),
                    operations=operations
                )
            except (ValueError, KeyError) as e:
                return jsonify({"error": f"Invalid operation format: {str(e)}"}), 400

            result = self._orchestrator.execute(batch_request)
            
            if result.success:
                return jsonify({
                    "status": "success",
                    "new_version": result.new_version,
                    "message": result.error or "Applied successfully"
                }), 200
            else:
                return jsonify({"status": "failed", "error": result.error}), 400


================================================
FILE: web/controller/config_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from datasource.file_system.file_config_repository import ConfigConcurrencyError
from domain.services.config_validator import ConfigValidationError

config_bp = Blueprint('config', __name__, url_prefix='/api/v1/config')

class ConfigController:
    def __init__(self, get_config_use_case: GetConfigurationUseCase, update_config_use_case: UpdateConfigurationUseCase):
        self._get_config_use_case = get_config_use_case
        self._update_config_use_case = update_config_use_case

    def register_routes(self):
        @config_bp.route('', methods=['GET'])
        def get_config():
            dto = self._get_config_use_case.execute()
            response = jsonify(dto.config)
            response.headers['ETag'] = dto.etag
            return response, 200

        @config_bp.route('', methods=['PATCH'])
        def update_config():
            patch = request.get_json()
            if not isinstance(patch, list):
                return jsonify({"error": "Payload must be a JSON Patch array"}), 400
            
            base_etag = request.headers.get('If-Match')
            if not base_etag:
                return jsonify({"error": "If-Match header is required"}), 400
            
            try:
                dto = self._update_config_use_case.execute(patch, base_etag)
                response = jsonify(dto.config)
                response.headers['ETag'] = dto.etag
                return response, 200
            except ConfigConcurrencyError as e:
                return jsonify({"error": str(e)}), 409
            except ConfigValidationError as e:
                return jsonify({"error": str(e)}), 400
            except ValueError as e:
                return jsonify({"error": str(e)}), 409


================================================
FILE: web/controller/export_controller.py
================================================
from flask import Blueprint, request, jsonify, send_file
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction

export_bp = Blueprint('export', __name__, url_prefix='/api/v1/export')

class ExportController:
    def __init__(
        self,
        generate_manifest_uc: GenerateExportManifestUseCase,
        serve_file_uc: ServeFileByTokenUseCase,
        process_ack_uc: ProcessAcknowledgmentUseCase,
        export_config_repo: ExportConfigRepository
    ):
        self._generate_manifest_uc = generate_manifest_uc
        self._serve_file_uc = serve_file_uc
        self._process_ack_uc = process_ack_uc
        self._export_config_repo = export_config_repo

    def register_routes(self):
        # =====================================================================
        # Pull-модель: Манифест, Скачивание, Подтверждение (ACK)
        # =====================================================================

        @export_bp.route('/manifest', methods=['GET'])
        def get_manifest():
            """
            Возвращает список исключенных файлов и токены для их скачивания/ACK.
            Требует JWT-аутентификации.
            """
            dto = self._generate_manifest_uc.execute()
            files_data = [
                {
                    "file_path": f.file_path,
                    "source_name": f.source_name,
                    "size_bytes": f.size_bytes,
                    "file_hash": f.file_hash,
                    "download_token": f.download_token,
                    "ack_token": f.ack_token
                }
                for f in dto.files
            ]
            return jsonify({"files": files_data, "total_count": dto.total_count}), 200

        @export_bp.route('/download', methods=['GET'])
        def download_file():
            """
            Отдает файл по HMAC-токену.
            Не требует JWT-аутентификации (защищен самим фактом валидности токена).
            """
            token = request.args.get('token')
            if not token:
                return jsonify({"error": "Query parameter 'token' is required"}), 400
            
            try:
                file_path = self._serve_file_uc.execute(token)
                return send_file(file_path, as_attachment=True)
            except ValueError as e:
                return jsonify({"error": str(e)}), 401
            except FileNotFoundError:
                return jsonify({"error": "File not found or already processed"}), 404

        @export_bp.route('/ack', methods=['POST'])
        def acknowledge():
            """
            Подтверждение получения файла. Инициирует физическое удаление или перемещение.
            Не требует JWT-аутентификации.
            """
            token = None
            if request.is_json and 'token' in request.json:
                token = request.json['token']
            else:
                token = request.headers.get('X-ACK-Token')
            
            if not token:
                return jsonify({"error": "Token is required (in JSON body or X-ACK-Token header)"}), 400
                
            try:
                self._process_ack_uc.execute(token)
                return jsonify({"message": "Acknowledged successfully"}), 200
            except ValueError as e:
                return jsonify({"error": str(e)}), 401

        # =====================================================================
        # Управление профилями обмена (CRUD)
        # =====================================================================

        @export_bp.route('/profiles', methods=['GET'])
        def get_profiles():
            """Возвращает все настроенные профили обмена. Требует JWT."""
            profiles = self._export_config_repo.get_all_profiles()
            profiles_data = [
                {
                    "id": p.id,
                    "source_name": p.source_name,
                    "transport_type": p.transport_type,
                    "transport_config": p.transport_config,
                    "ack_action": p.ack_action.value
                }
                for p in profiles
            ]
            return jsonify(profiles_data), 200

        @export_bp.route('/profiles', methods=['POST'])
        def save_profile():
            """Создает или обновляет профиль обмена. Требует JWT."""
            data = request.get_json()
            if not data:
                return jsonify({"error": "Invalid JSON payload"}), 400
            
            try:
                action = ExchangeAction(data.get('ack_action', 'delete'))
            except ValueError:
                return jsonify({"error": f"Invalid ack_action. Allowed: {[e.value for e in ExchangeAction]}"}), 400

            profile = ExportProfile(
                id=data.get('id'),
                source_name=data.get('source_name'),
                transport_type=data.get('transport_type'),
                transport_config=data.get('transport_config', {}),
                ack_action=action
            )
            
            if not profile.source_name or not profile.transport_type:
                return jsonify({"error": "Fields 'source_name' and 'transport_type' are required"}), 400

            profile_id = self._export_config_repo.save_profile(profile)
            return jsonify({"id": profile_id, "message": "Profile saved successfully"}), 200

        @export_bp.route('/profiles/<int:profile_id>', methods=['DELETE'])
        def delete_profile(profile_id):
            """Удаляет профиль обмена. Требует JWT."""
            self._export_config_repo.delete_profile(profile_id)
            return jsonify({"message": "Profile deleted successfully"}), 200


================================================
FILE: web/controller/service_controller.py
================================================
from flask import Blueprint, jsonify
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase

service_bp = Blueprint('service', __name__, url_prefix='/api/v1/service')

class ServiceController:
    def __init__(self, get_status_use_case: GetServiceStatusUseCase, restart_use_case: RestartServiceUseCase):
        self._get_status_use_case = get_status_use_case
        self._restart_use_case = restart_use_case

    def register_routes(self):
        @service_bp.route('/status', methods=['GET'])
        def get_status():
            dto = self._get_status_use_case.execute()
            return jsonify({
                "is_active": dto.is_active,
                "pid": dto.pid,
                "status_text": dto.status_text
            }), 200

        @service_bp.route('/restart', methods=['POST'])
        def restart():
            try:
                self._restart_use_case.execute()
                return jsonify({"message": "Service restart initiated"}), 200
            except Exception as e:
                return jsonify({"error": str(e)}), 500


================================================
FILE: web/middleware/__init__.py
================================================
[Empty file]


================================================
FILE: web/middleware/jwt_auth.py
================================================
from flask import request, jsonify, g
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

def create_jwt_middleware(jwt_provider: JwtTokenProvider):
    def middleware():
        # 1. Исключаем публичные эндпоинты аутентификации
        if request.blueprint == 'auth':
            return None
            
        # 2. Исключаем эндпоинты обмена, защищенные HMAC-токенами
        if request.blueprint == 'export' and request.path in [
            '/api/v1/export/download', 
            '/api/v1/export/ack'
        ]:
            return None
            
        # 3. Проверка JWT для всех остальных защищенных эндпоинтов
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({"error": "Missing or invalid Authorization header"}), 401
        
        token = auth_header.split(' ')[1]
        try:
            payload = jwt_provider.decode_token(token)
            if payload.get('type') != 'access':
                return jsonify({"error": "Invalid token type"}), 401
            
            g.current_user = payload.get('sub')
        except TokenExpiredError:
            return jsonify({"error": "Token has expired"}), 401
        except InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401
            
        return None

    return middleware


================================================
FILE: web/static/css/style.css
================================================
/* Tabs */
.tabs { display: flex; background: #34495e; padding: 0 20px; }
.tab-btn { background: none; border: none; color: #bdc3c7; padding: 15px 20px; cursor: pointer; font-size: 1em; border-bottom: 3px solid transparent; }
.tab-btn.active { color: #fff; border-bottom: 3px solid #3498db; }
.tab-btn:hover { color: #fff; }

.tab-content { display: none; padding: 20px; }
.tab-content.active { display: block; }

.tab-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }

/* Tables */
table { width: 100%; border-collapse: collapse; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
th { background: #f8f9fa; font-weight: bold; }
tr:hover { background: #f1f1f1; }

/* Forms & Modals */
#profile-form-container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px; border: 1px solid #3498db; }
.form-actions { margin-top: 20px; display: flex; gap: 10px; justify-content: flex-end; }

/* Badges */
.badge { padding: 4px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; color: #fff; }
.badge-pull { background: #9b59b6; }
.badge-push { background: #e67e22; }
.badge-delete { background: #e74c3c; }
.badge-move { background: #2ecc71; }

textarea { width: 100%; font-family: monospace; font-size: 0.9em; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
#record-form-container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px; border: 1px solid #e67e22; }


================================================
FILE: web/static/js/api.js
================================================
class ApiClient {
    constructor() {
        this.baseUrl = '/api/v1';
        this.accessToken = localStorage.getItem('access_token');
    }

    setTokens(access, refresh) {
        this.accessToken = access;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
    }

    clearTokens() {
        this.accessToken = null;
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
        
        if (this.accessToken) {
            headers['Authorization'] = `Bearer ${this.accessToken}`;
        }

        try {
            const response = await fetch(url, { ...options, headers });
            
            if (response.status === 401) {
                // Попытка обновить токен
                const refreshed = await this._tryRefresh();
                if (refreshed) {
                    headers['Authorization'] = `Bearer ${this.accessToken}`;
                    return fetch(url, { ...options, headers });
                }
                throw new Error('Unauthorized');
            }
            return response;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async _tryRefresh() {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) return false;

        try {
            const res = await fetch(`${this.baseUrl}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh_token: refreshToken })
            });
            if (res.ok) {
                const data = await res.json();
                this.setTokens(data.access_token, data.refresh_token);
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }
}

export const api = new ApiClient();


================================================
FILE: web/static/js/comparison-api.js
================================================
import { api } from './api.js';

class ComparisonApiClient {
    async getLists() {
        const res = await api.request('/comparison/lists');
        if (!res.ok) throw new Error('Failed to fetch lists');
        return res.json();
    }

    async getRecords(listId) {
        const res = await api.request(`/comparison/records/${listId}`);
        if (!res.ok) throw new Error('Failed to fetch records');
        return res.json();
    }

    async getVersion(listId) {
        const res = await api.request(`/comparison/version/${listId}`);
        if (!res.ok) throw new Error('Failed to fetch version');
        return res.json();
    }

    async applyBatch(listId, version, operations) {
        const res = await api.request('/comparison/batch', {
            method: 'POST',
            body: JSON.stringify({ list_id: listId, version, operations })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || 'Batch apply failed');
        }
        return res.json();
    }
}

export const comparisonApi = new ComparisonApiClient();


================================================
FILE: web/static/js/comparison-manager.js
================================================
import { comparisonApi } from './comparison-api.js';

export class ComparisonManager {
    constructor() {
        this.listSelect = document.getElementById('comparison-list-select');
        this.recordsContainer = document.getElementById('comparison-records-container');
        this.formContainer = document.getElementById('record-form-container');
        this.form = document.getElementById('record-form');
        this.versionBadge = document.getElementById('current-version');
        
        this.currentListId = null;
        this.currentVersion = 0;

        this._bindEvents();
    }

    _bindEvents() {
        document.getElementById('btn-refresh-lists').addEventListener('click', () => this.loadLists());
        this.listSelect.addEventListener('change', (e) => this._onListSelected(e.target.value));
        
        document.getElementById('btn-cancel-record').addEventListener('click', () => this._hideForm());
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._saveRecord();
        });
    }

    async loadLists() {
        try {
            const lists = await comparisonApi.getLists();
            this.listSelect.innerHTML = '<option value="">-- Select List --</option>';
            lists.forEach(l => {
                const opt = document.createElement('option');
                opt.value = l.id;
                opt.textContent = `${l.db_path} (v${l.serial_version})`;
                this.listSelect.appendChild(opt);
            });
        } catch (e) {
            console.error(e);
        }
    }

    async _onListSelected(listId) {
        if (!listId) {
            this.recordsContainer.innerHTML = '';
            this.versionBadge.textContent = '';
            return;
        }
        this.currentListId = parseInt(listId);
        await this._loadRecords();
    }

    async _loadRecords() {
        this.recordsContainer.innerHTML = '<p>Loading...</p>';
        try {
            const [records, versionData] = await Promise.all([
                comparisonApi.getRecords(this.currentListId),
                comparisonApi.getVersion(this.currentListId)
            ]);
            
            this.currentVersion = versionData.serial_version;
            this.versionBadge.textContent = `Version: ${this.currentVersion}`;
            this._renderRecords(records);
        } catch (e) {
            this.recordsContainer.innerHTML = `<p class="error-msg">${e.message}</p>`;
        }
    }

    _renderRecords(records) {
        if (records.length === 0) {
            this.recordsContainer.innerHTML = '<p>No records found. <button class="btn-primary" onclick="window.comparisonManager.showAddForm()">Add First Record</button></p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>ID</th><th>Data (JSON)</th><th>Version</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const r of records) {
            const dataStr = JSON.stringify(r.data, null, 2);
            const preview = dataStr.length > 50 ? dataStr.substring(0, 50) + '...' : dataStr;
            
            html += `<tr>
                <td>${r.id}</td>
                <td><code title="${this._escapeHtml(dataStr)}">${this._escapeHtml(preview)}</code></td>
                <td>${r.record_version}</td>
                <td>
                    <button class="btn-warning" onclick="window.comparisonManager.showEditForm(${r.id}, '${this._escapeHtml(dataStr).replace(/'/g, "\\'")}')">Edit</button>
                    <button class="btn-danger" onclick="window.comparisonManager.deleteRecord(${r.id})">Delete</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        html += '<button class="btn-primary" style="margin-top:10px;" onclick="window.comparisonManager.showAddForm()">Add Record</button>';
        this.recordsContainer.innerHTML = html;
    }

    showAddForm() {
        document.getElementById('record-form-title').textContent = 'New Record';
        document.getElementById('record-id').value = '';
        document.getElementById('record-data').value = '{}';
        this.formContainer.classList.remove('hidden');
    }

    showEditForm(recordId, dataStr) {
        document.getElementById('record-form-title').textContent = `Edit Record #${recordId}`;
        document.getElementById('record-id').value = recordId;
        document.getElementById('record-data').value = dataStr;
        this.formContainer.classList.remove('hidden');
    }

    _hideForm() {
        this.formContainer.classList.add('hidden');
        this.form.reset();
    }

    async _saveRecord() {
        const recordId = document.getElementById('record-id').value;
        const dataStr = document.getElementById('record-data').value;
        
        let dataObj;
        try {
            dataObj = JSON.parse(dataStr);
        } catch (e) {
            alert('Invalid JSON format in Data field');
            return;
        }

        const operations = [];
        if (recordId) {
            operations.push({ op: 'update', record_id: parseInt(recordId), data: dataObj });
        } else {
            operations.push({ op: 'add', data: dataObj });
        }

        try {
            const result = await comparisonApi.applyBatch(this.currentListId, this.currentVersion, operations);
            alert(`Success! New version: ${result.new_version}. ${result.message || ''}`);
            this._hideForm();
            await this._loadRecords(); // Refresh table and version badge
        } catch (e) {
            alert('Error: ' + e.message);
        }
    }

    async deleteRecord(recordId) {
        if (!confirm('Delete this record?')) return;
        
        const operations = [{ op: 'delete', record_id: recordId }];
        try {
            await comparisonApi.applyBatch(this.currentListId, this.currentVersion, operations);
            await this._loadRecords();
        } catch (e) {
            alert('Error: ' + e.message);
        }
    }

    _escapeHtml(text) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}


================================================
FILE: web/static/js/export-api.js
================================================
import { api } from './api.js';

class ExportApiClient {
    // Profiles CRUD
    async getProfiles() {
        const res = await api.request('/export/profiles');
        if (!res.ok) throw new Error('Failed to fetch profiles');
        return res.json();
    }

    async saveProfile(profileData) {
        const res = await api.request('/export/profiles', {
            method: 'POST',
            body: JSON.stringify(profileData)
        });
        if (!res.ok) throw new Error('Failed to save profile');
        return res.json();
    }

    async deleteProfile(id) {
        const res = await api.request(`/export/profiles/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete profile');
    }

    // Manifest
    async getManifest() {
        const res = await api.request('/export/manifest');
        if (!res.ok) throw new Error('Failed to fetch manifest');
        return res.json();
    }

    async acknowledge(token) {
        const res = await api.request('/export/ack', {
            method: 'POST',
            body: JSON.stringify({ token })
        });
        if (!res.ok) throw new Error('Failed to send ACK');
    }
}

export const exportApi = new ExportApiClient();


================================================
FILE: web/static/js/export-manifest.js
================================================
import { exportApi } from './export-api.js';

export class ManifestManager {
    constructor() {
        this.container = document.getElementById('manifest-container');
        document.getElementById('btn-refresh-manifest').addEventListener('click', () => this.loadManifest());
    }

    async loadManifest() {
        this.container.innerHTML = '<p>Loading manifest...</p>';
        try {
            const data = await exportApi.getManifest();
            this._renderTable(data.files);
        } catch (e) {
            this.container.innerHTML = `<p class="error-msg">Failed to load manifest: ${e.message}</p>`;
        }
    }

    _renderTable(files) {
        if (!files || files.length === 0) {
            this.container.innerHTML = '<p>No excluded files found in monitored directories.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>File Path</th><th>Size</th><th>Hash</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const f of files) {
            const sizeKb = (f.size_bytes / 1024).toFixed(2);
            const downloadUrl = `/api/v1/export/download?token=${encodeURIComponent(f.download_token)}`;
            
            html += `<tr>
                <td>${f.source_name}</td>
                <td><code>${f.file_path}</code></td>
                <td>${sizeKb} KB</td>
                <td><code title="${f.file_hash}">${f.file_hash.substring(0, 8)}...</code></td>
                <td>
                    <a href="${downloadUrl}" target="_blank" class="btn-primary" style="text-decoration:none; display:inline-block; margin-right:5px;">Download</a>
                    <button class="btn-warning" onclick="window.manifestManager.acknowledge('${f.ack_token}')">ACK (Delete/Move)</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    async acknowledge(token) {
        if (!confirm('Confirm receipt? The file will be deleted or moved according to the profile.')) return;
        try {
            await exportApi.acknowledge(token);
            this.loadManifest(); // Refresh list
        } catch (e) {
            alert('ACK failed: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/export-profiles.js
================================================
import { exportApi } from './export-api.js';

export class ProfilesManager {
    constructor() {
        this.container = document.getElementById('profiles-container');
        this.formContainer = document.getElementById('profile-form-container');
        this.form = document.getElementById('profile-form');
        this._bindEvents();
    }

    _bindEvents() {
        document.getElementById('btn-add-profile').addEventListener('click', () => this._showForm());
        document.getElementById('btn-cancel-profile').addEventListener('click', () => this._hideForm());
        document.getElementById('profile-action').addEventListener('change', (e) => {
            document.getElementById('move-config').classList.toggle('hidden', e.target.value !== 'move');
        });
        document.getElementById('profile-transport').addEventListener('change', (e) => this._renderTransportFields(e.target.value));
        
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._saveProfile();
        });
    }

    async loadProfiles() {
        try {
            const profiles = await exportApi.getProfiles();
            this._renderTable(profiles);
        } catch (e) {
            console.error(e);
        }
    }

    _renderTable(profiles) {
        if (profiles.length === 0) {
            this.container.innerHTML = '<p>No transport profiles configured.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>Transport</th><th>ACK Action</th><th>Config</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const p of profiles) {
            const transportBadge = p.transport_type === 'pull' ? 'badge-pull' : 'badge-push';
            const actionBadge = p.ack_action === 'delete' ? 'badge-delete' : 'badge-move';
            
            html += `<tr>
                <td>${p.source_name}</td>
                <td><span class="badge ${transportBadge}">${p.transport_type.toUpperCase()}</span></td>
                <td><span class="badge ${actionBadge}">${p.ack_action.toUpperCase()}</span></td>
                <td><code>${JSON.stringify(p.transport_config)}</code></td>
                <td>
                    <button class="btn-danger" onclick="window.profilesManager.deleteProfile(${p.id})">Delete</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    _showForm(profile = null) {
        this.formContainer.classList.remove('hidden');
        document.getElementById('profile-id').value = profile ? profile.id : '';
        document.getElementById('profile-source').value = profile ? profile.source_name : '';
        document.getElementById('profile-transport').value = profile ? profile.transport_type : 'pull';
        document.getElementById('profile-action').value = profile ? profile.ack_action : 'delete';
        
        this._renderTransportFields(profile ? profile.transport_type : 'pull', profile ? profile.transport_config : {});
        
        if (profile && profile.ack_action === 'move') {
            document.getElementById('move-config').classList.remove('hidden');
            document.getElementById('profile-archive-dir').value = profile.transport_config.archive_dir || '';
        } else {
            document.getElementById('move-config').classList.add('hidden');
        }
    }

    _hideForm() {
        this.formContainer.classList.add('hidden');
        this.form.reset();
    }

    _renderTransportFields(type, config = {}) {
        const container = document.getElementById('transport-config-fields');
        container.innerHTML = '';

        if (type === 'webhook') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Webhook URL:</label>
                    <input type="text" id="cfg-url" value="${config.url || ''}" required>
                </div>`;
        } else if (type === 'rabbitmq') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Broker URL:</label>
                    <input type="text" id="cfg-broker" value="${config.broker_url || ''}" placeholder="amqp://guest:guest@localhost:5672/" required>
                </div>
                <div class="field-row">
                    <label>Queue Name:</label>
                    <input type="text" id="cfg-queue" value="${config.queue_name || ''}" required>
                </div>`;
        }
    }

    async _saveProfile() {
        const id = document.getElementById('profile-id').value;
        const source = document.getElementById('profile-source').value;
        const transport = document.getElementById('profile-transport').value;
        const action = document.getElementById('profile-action').value;
        
        let transportConfig = {};
        if (transport === 'webhook') {
            transportConfig.url = document.getElementById('cfg-url').value;
        } else if (transport === 'rabbitmq') {
            transportConfig.broker_url = document.getElementById('cfg-broker').value;
            transportConfig.queue_name = document.getElementById('cfg-queue').value;
        }
        
        if (action === 'move') {
            transportConfig.archive_dir = document.getElementById('profile-archive-dir').value;
        }

        const payload = {
            id: id ? parseInt(id) : null,
            source_name: source,
            transport_type: transport,
            transport_config: transportConfig,
            ack_action: action
        };

        try {
            await exportApi.saveProfile(payload);
            this._hideForm();
            this.loadProfiles();
        } catch (e) {
            alert('Error saving profile: ' + e.message);
        }
    }

    async deleteProfile(id) {
        if (!confirm('Delete this profile?')) return;
        try {
            await exportApi.deleteProfile(id);
            this.loadProfiles();
        } catch (e) {
            alert('Error deleting profile: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/main.js
================================================
import { UIController } from './ui.js';
import { api } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    // Проверка наличия токена при загрузке
    if (api.accessToken) {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
    }
    
    // Инициализация UI
    new UIController();
});


================================================
FILE: web/static/js/patch-generator.js
================================================
// Генерация JSON Patch (RFC 6902)
export function generatePatch(original, modified, basePath = '') {
    const patch = [];

    function compare(obj1, obj2, path) {
        if (obj1 === obj2) return;

        if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
            if (obj1 !== obj2) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        if (Array.isArray(obj1) && Array.isArray(obj2)) {
            // Упрощенная обработка массивов: пересоздание целиком при изменении
            // Для продакшена требуется более сложный алгоритм с diff'ом элементов
            if (JSON.stringify(obj1) !== JSON.stringify(obj2)) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        const keys1 = Object.keys(obj1);
        const keys2 = Object.keys(obj2);

        // Проверка удаленных ключей
        for (const key of keys1) {
            if (!keys2.includes(key)) {
                patch.push({ op: 'remove', path: `${path}/${escapeJsonPointer(key)}` });
            }
        }

        // Проверка добавленных и измененных ключей
        for (const key of keys2) {
            const newPath = `${path}/${escapeJsonPointer(key)}`;
            if (!keys1.includes(key)) {
                patch.push({ op: 'add', path: newPath, value: obj2[key] });
            } else {
                compare(obj1[key], obj2[key], newPath);
            }
        }
    }

    compare(original, modified, basePath);
    return patch;
}

function escapeJsonPointer(str) {
    return String(str).replace(/~/g, '~0').replace(/\//g, '~1');
}


================================================
FILE: web/static/js/schema-renderer.js
================================================
import { state } from './state.js';

// Упрощенный рендерер, адаптированный под структуру config.json
export class SchemaRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(config) {
        this.container.innerHTML = '';
        this.container.appendChild(this._renderObject(config, '', 'root'));
    }

    _renderObject(obj, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = title || 'Configuration';
        group.appendChild(header);

        for (const [key, value] of Object.entries(obj)) {
            const currentPath = path ? `${path}.${key}` : key;
            
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                // Рекурсия для вложенных объектов
                const subGroup = this._renderObject(value, currentPath, key);
                group.appendChild(subGroup);
            } else if (Array.isArray(value)) {
                group.appendChild(this._renderArray(value, currentPath, key));
            } else {
                group.appendChild(this._renderPrimitive(value, currentPath, key));
            }
        }
        return group;
    }

    _renderArray(arr, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = `${title} (Array)`;
        group.appendChild(header);

        const listContainer = document.createElement('div');
        
        arr.forEach((item, index) => {
            const itemPath = `${path}.${index}`;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'array-item';
            
            if (typeof item === 'object' && item !== null) {
                itemDiv.appendChild(this._renderObject(item, itemPath, `Item ${index}`));
            } else {
                itemDiv.appendChild(this._renderPrimitive(item, itemPath, `Item ${index}`));
            }

            const delBtn = document.createElement('button');
            delBtn.className = 'btn-danger';
            delBtn.textContent = 'Delete';
            delBtn.onclick = () => {
                // Удаление элемента из массива в state
                const currentArr = this._getValueByPath(state.currentConfig, path);
                currentArr.splice(index, 1);
                state.notify();
            };
            itemDiv.appendChild(delBtn);
            listContainer.appendChild(itemDiv);
        });

        group.appendChild(listContainer);

        const addBtn = document.createElement('button');
        addBtn.className = 'btn-add';
        addBtn.textContent = `Add ${title}`;
        addBtn.onclick = () => {
            const currentArr = this._getValueByPath(state.currentConfig, path);
            // Добавление пустого объекта или строки в зависимости от контекста
            currentArr.push({}); 
            state.notify();
        };
        group.appendChild(addBtn);

        return group;
    }

    _renderPrimitive(value, path, key) {
        const row = document.createElement('div');
        row.className = 'field-row';

        const label = document.createElement('label');
        label.textContent = key;
        row.appendChild(label);

        let input;
        if (typeof value === 'boolean') {
            input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = value;
            input.onchange = () => state.updateCurrentConfig(path, input.checked);
        } else if (typeof value === 'number') {
            input = document.createElement('input');
            input.type = 'number';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, Number(input.value));
        } else {
            input = document.createElement('input');
            input.type = 'text';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, input.value);
        }
        
        row.appendChild(input);
        return row;
    }

    _getValueByPath(obj, path) {
        return path.split('.').reduce((acc, part) => acc[part], obj);
    }
}


================================================
FILE: web/static/js/state.js
================================================
class AppState {
    constructor() {
        this.initialConfig = null;
        this.currentConfig = null;
        this.currentEtag = null;
        this.serviceStatus = { is_active: false, status_text: 'Unknown' };
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notify() {
        this.listeners.forEach(l => l(this));
    }

    setConfig(config, etag) {
        this.initialConfig = JSON.parse(JSON.stringify(config)); // Deep clone for snapshot
        this.currentConfig = config;
        this.currentEtag = etag;
        this.notify();
    }

    updateCurrentConfig(path, value) {
        // Упрощенное обновление по пути (например, "defaults.logging.level")
        const keys = path.split('.');
        let obj = this.currentConfig;
        for (let i = 0; i < keys.length - 1; i++) {
            obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = value;
        this.notify();
    }

    resetToInitial() {
        this.currentConfig = JSON.parse(JSON.stringify(this.initialConfig));
        this.notify();
    }

    setServiceStatus(status) {
        this.serviceStatus = status;
        this.notify();
    }
}

export const state = new AppState();


================================================
FILE: web/static/js/ui.js
================================================
import { api } from './api.js';
import { state } from './state.js';
import { generatePatch } from './patch-generator.js';
import { SchemaRenderer } from './schema-renderer.js';
import { ProfilesManager } from './export-profiles.js';
import { ManifestManager } from './export-manifest.js';
import { ComparisonManager } from './comparison-manager.js';

export class UIController {
    constructor() {
        this.renderer = new SchemaRenderer('config-editor-container');
        this.profilesManager = new ProfilesManager();
        this.manifestManager = new ManifestManager();
        this.comparisonManager = new ComparisonManager(); // Новый модуль
        
        // Экспорт в window для onclick handlers в HTML
        window.profilesManager = this.profilesManager;
        window.manifestManager = this.manifestManager;
        window.comparisonManager = this.comparisonManager; // Экспорт для onclick

        this._bindEvents();
        this._startStatusPolling();
        this._initTabs();
        
        state.subscribe(() => this._updateConfigView());
    }

    _initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const contents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-tab');
                document.getElementById(targetId).classList.add('active');

                // Ленивая загрузка данных при переключении вкладок
                if (targetId === 'profiles-tab') this.profilesManager.loadProfiles();
                if (targetId === 'manifest-tab') this.manifestManager.loadManifest();
            });
        });
    }

    _bindEvents() {
        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._handleLogin();
        });

        document.getElementById('btn-logout').addEventListener('click', () => {
            api.clearTokens();
            location.reload();
        });

        document.getElementById('btn-cancel').addEventListener('click', () => state.resetToInitial());
        document.getElementById('btn-save').addEventListener('click', async () => await this._handleSave());
        document.getElementById('btn-restart-service').addEventListener('click', async () => await this._handleRestart());
    }

    async _handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorEl = document.getElementById('auth-error');

        try {
            const res = await api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            if (res.ok) {
                const data = await res.json();
                api.setTokens(data.access_token, data.refresh_token);
                document.getElementById('auth-screen').classList.add('hidden');
                document.getElementById('app-screen').classList.remove('hidden');
                await this._loadConfig();
            } else {
                errorEl.textContent = 'Invalid credentials';
            }
        } catch (err) {
            errorEl.textContent = 'Connection error';
        }
    }

    async _loadConfig() {
        try {
            const res = await api.request('/config');
            if (res.ok) {
                const config = await res.json();
                const etag = res.headers.get('ETag');
                state.setConfig(config, etag);
            }
        } catch (err) {
            console.error('Failed to load config', err);
        }
    }

    async _handleSave() {
        const patch = generatePatch(state.initialConfig, state.currentConfig);
        if (patch.length === 0) {
            alert('No changes to save.');
            return;
        }

        try {
            const res = await api.request('/config', {
                method: 'PATCH',
                headers: { 'If-Match': state.currentEtag },
                body: JSON.stringify(patch)
            });

            if (res.ok) {
                const newConfig = await res.json();
                const newEtag = res.headers.get('ETag');
                state.setConfig(newConfig, newEtag);
                alert('Configuration saved and service reloaded.');
            } else if (res.status === 409) {
                alert('Conflict: Configuration was modified. Please reload.');
                await this._loadConfig();
            } else {
                const err = await res.json();
                alert(`Error: ${err.error}`);
            }
        } catch (err) {
            alert('Network error while saving.');
        }
    }

    async _handleRestart() {
        if (!confirm('Are you sure you want to restart the service?')) return;
        try {
            await api.request('/service/restart', { method: 'POST' });
            alert('Restart initiated.');
        } catch (err) {
            alert('Failed to restart service.');
        }
    }

    _startStatusPolling() {
        const poll = async () => {
            if (!api.accessToken) return;
            try {
                const res = await api.request('/service/status');
                if (res.ok) state.setServiceStatus(await res.json());
            } catch (e) { /* ignore */ }
        };
        poll();
        setInterval(poll, 5000);
    }

    _updateConfigView() {
        if (state.currentConfig) {
            this.renderer.render(state.currentConfig);
        }

        const statusEl = document.getElementById('service-status');
        const textEl = document.getElementById('status-text');
        const status = state.serviceStatus;
        
        statusEl.className = `status-indicator ${status.is_active ? 'active' : 'inactive'}`;
        textEl.textContent = `${status.status_text} (PID: ${status.pid || 'N/A'})`;
    }
}


================================================
FILE: web/templates/index.html
================================================
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>XmlFilter Management Console</title>
    <link rel="stylesheet" href="/static/css/style.css">
</head>
<body>
    <!-- Экран авторизации -->
    <div id="auth-screen" class="screen">
        <div class="auth-box">
            <h2>Authentication</h2>
            <form id="login-form">
                <input type="text" id="username" placeholder="Username" required>
                <input type="password" id="password" placeholder="Password" required>
                <button type="submit">Login</button>
                <p id="auth-error" class="error-msg"></p>
            </form>
        </div>
    </div>

    <!-- Основное приложение -->
    <div id="app-screen" class="screen hidden">
        <header>
            <h1>XmlFilter Management Console</h1>
            <div class="header-actions">
                <div id="service-status" class="status-indicator unknown" title="Unknown">
                    <span class="status-dot"></span> <span id="status-text">Unknown</span>
                </div>
                <button id="btn-restart-service" class="btn-warning">Restart Service</button>
                <button id="btn-logout" class="btn-secondary">Logout</button>
            </div>
        </header>
        
        <!-- Навигация (Табы) -->
        <nav class="tabs">
            <button class="tab-btn active" data-tab="config-tab">Configuration</button>
            <button class="tab-btn" data-tab="profiles-tab">Exchange Profiles</button>
            <button class="tab-btn" data-tab="manifest-tab">Exchange Manifest</button>
            <button class="tab-btn" data-tab="comparison-tab">Comparison Lists</button>
        </nav>

        <main>
            <!-- Вкладка 1: Конфигуратор -->
            <section id="config-tab" class="tab-content active">
                <div class="tab-header">
                    <h2>Service Configuration</h2>
                    <div>
                        <button id="btn-cancel" class="btn-secondary">Cancel Changes</button>
                        <button id="btn-save" class="btn-primary">Save & Reload</button>
                    </div>
                </div>
                <div id="config-editor-container"></div>
            </section>

            <!-- Вкладка 2: Профили обмена -->
            <section id="profiles-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Transport Profiles</h2>
                    <button id="btn-add-profile" class="btn-primary">Add Profile</button>
                </div>
                <div id="profiles-container"></div>
                
                <!-- Модальное окно / Форма для профиля -->
                <div id="profile-form-container" class="hidden">
                    <h3 id="profile-form-title">New Profile</h3>
                    <form id="profile-form">
                        <input type="hidden" id="profile-id">
                        <div class="field-row">
                            <label>Source Name:</label>
                            <select id="profile-source" required></select>
                        </div>
                        <div class="field-row">
                            <label>Transport Type:</label>
                            <select id="profile-transport" required>
                                <option value="pull">Pull (REST API)</option>
                                <option value="webhook">Push (Webhook)</option>
                                <option value="rabbitmq">Push (RabbitMQ)</option>
                            </select>
                        </div>
                        <div id="transport-config-fields"></div>
                        <div class="field-row">
                            <label>ACK Action:</label>
                            <select id="profile-action" required>
                                <option value="delete">Delete File</option>
                                <option value="move">Move to Archive</option>
                            </select>
                        </div>
                        <div id="move-config" class="hidden field-row">
                            <label>Archive Dir:</label>
                            <input type="text" id="profile-archive-dir" placeholder="/opt/xmlfilter/archive">
                        </div>
                        <div class="form-actions">
                            <button type="button" id="btn-cancel-profile" class="btn-secondary">Cancel</button>
                            <button type="submit" class="btn-primary">Save Profile</button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Вкладка 3: Манифест файлов -->
            <section id="manifest-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Excluded Files Manifest</h2>
                    <button id="btn-refresh-manifest" class="btn-secondary">Refresh</button>
                </div>
                <div id="manifest-container"></div>
            </section>

            <section id="comparison-tab" class="tab-content hidden">
    <div class="tab-header">
        <h2>Comparison Lists Management</h2>
        <button id="btn-refresh-lists" class="btn-secondary">Refresh</button>
    </div>
    
    <div class="field-row">
        <label>Select List:</label>
        <select id="comparison-list-select"></select>
        <span id="current-version" class="badge badge-pull"></span>
    </div>

    <div id="comparison-records-container"></div>

    <!-- Форма добавления/редактирования записи -->
    <div id="record-form-container" class="hidden">
        <h3 id="record-form-title">New Record</h3>
        <form id="record-form">
            <input type="hidden" id="record-id">
            <div class="field-row">
                <label>Data (JSON):</label>
                <textarea id="record-data" rows="6" placeholder='{"lname": "Иванов", "ndoc": "123"}' required></textarea>
            </div>
            <div class="form-actions">
                <button type="button" id="btn-cancel-record" class="btn-secondary">Cancel</button>
                <button type="submit" class="btn-primary">Save & Apply</button>
            </div>
        </form>
    </div>
</section>
        </main>
    </div>

    <script type="module" src="/static/js/main.js"></script>
</body>
</html>




================================================
FILE: requirements.txt
================================================
Flask==3.0.2
jsonschema==4.21.1
python-dotenv==1.0.1
PyJWT==2.8.0
bcrypt==4.1.2
requests==2.31.0
jsonpatch==1.33
pika==1.3.2
flasgger==0.9.7.1
connexion[swagger-ui]==2.14.2


================================================
FILE: schema.json
================================================
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "XmlFilter Service Configuration",
  "type": "object",
  "required": ["defaults", "environments"],
  "properties": {
    "defaults": {
      "type": "object",
      "required": ["logging", "sources"],
      "properties": {
        "logging": {
          "type": "object",
          "properties": {
            "level": { "type": "string", "enum": ["trace", "debug", "info", "warning", "error", "critical"] },
            "formatter": { "type": "string" },
            "max_file_size": { "type": "integer" }
          }
        },
        "sources": {
          "type": "object",
          "properties": {
            "file_mask": { "type": "string" },
            "processed_dir": { "type": "string" },
            "bad_dir": { "type": "string" },
            "excluded_dir": { "type": "string" },
            "temp_dir": { "type": "string" },
            "filtered_template": { "type": "string" },
            "excluded_template": { "type": "string" }
          }
        }
      }
    },
    "environments": {
      "type": "object",
      "additionalProperties": {
        "type": "object",
        "required": ["sources"],
        "properties": {
          "metrics_port": { "type": "integer" },
          "comparison_list": { "type": "string" },
          "logging": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["type", "level"],
              "properties": {
                "type": { "type": "string", "enum": ["console", "sync_file", "async_file"] },
                "level": { "type": "string" },
                "file": { "type": "string" },
                "formatter": { "type": "string" },
                "rotation": {
                  "type": "object",
                  "properties": {
                    "type": { "type": "string", "enum": ["size", "time", "circular"] },
                    "max_size_mb": { "type": "number" },
                    "max_archives": { "type": "integer" },
                    "interval_sec": { "type": "integer" },
                    "time_format": { "type": "string" }
                  }
                }
              }
            }
          },
          "sources": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["name", "type", "path", "file_mask", "processed_dir", "excluded_dir", "bad_dir", "enabled"],
              "properties": {
                "name": { "type": "string" },
                "type": { "type": "string", "enum": ["local", "ftp", "smb"] },
                "path": { "type": "string" },
                "file_mask": { "type": "string" },
                "processed_dir": { "type": "string" },
                "excluded_dir": { "type": "string" },
                "bad_dir": { "type": "string" },
                "temp_dir": { "type": "string" },
                "filtered_template": { "type": "string" },
                "excluded_template": { "type": "string" },
                "monitoring_strategy": { "type": "string", "enum": ["auto", "inotify", "polling"] },
                "filtering_enabled": { "type": "boolean" },
                "check_interval": { "type": "integer" },
                "enabled": { "type": "boolean" },
                "xml_filter": {
                  "type": "object",
                  "properties": {
                    "object_name": { "type": "string" },
                    "object_namespace_uri": { "type": "string" },
                    "record_count": {
                      "type": "object",
                      "properties": {
                        "path": { "type": "string" }
                      }
                    },
                    "auto_register_namespaces": { "type": "boolean" },
                    "logic_operator": { "type": "string", "enum": ["AND", "OR", "MAJORITY", "WEIGHTED"] },
                    "threshold": { "type": "number" },
                    "comparison_list": { "type": "string" },
                    "namespaces": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "required": ["prefix", "uri"],
                        "properties": {
                          "prefix": { "type": "string" },
                          "uri": { "type": "string" }
                        }
                      }
                    },
                    "criteria": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "required": ["path", "csv_column", "required", "weight"],
                        "properties": {
                          "path": { "type": "string" },
                          "csv_column": { "type": "string" },
                          "required": { "type": "boolean" },
                          "weight": { "type": "number" }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}


================================================
FILE: .env.example
================================================
# Пути к файлам (синхронизированы через Vagrant)
CONFIG_PATH=/opt/xmlfilter/config.json
BACKUP_DIR=/opt/xmlfilter/backups
USERS_FILE=/opt/xmlfilter/users.json
CONFIG_SCHEMA_PATH=/opt/xmlfilter/schema.json

# JWT конфигурация
JWT_SECRET=vagrant_dev_insecure_secret
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRES_MINUTES=60
JWT_REFRESH_TOKEN_EXPIRES_DAYS=30

# Параметры целевого сервиса
SERVICE_NAME=xmlfilter
# PID-файл перенесен в /tmp для избежания проблем с правами root в /var/run
SERVICE_PID_FILE=/tmp/xmlfilter.pid
SERVICE_METRICS_PORT=9090

# Путь к базе данных SQLite для хранения пользователей и профилей обмена
DATABASE_PATH=./data/app.db

# Настройки модуля обмена данными
EXPORT_TOKEN_TTL_SECONDS=3600
TRASH_DIR=/opt/xmlfilter/.trash

# Интервал (в секундах) для фонового сканирования и отправки файлов по Push-модели
PUSH_DISPATCH_INTERVAL_SECONDS=10


================================================
FILE: application/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/__init__.py
================================================
[Empty file]


================================================
FILE: application/dto/auth_dto.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class AuthResponseDTO:
    access_token: str
    refresh_token: str


================================================
FILE: application/dto/config_dto.py
================================================
from dataclasses import dataclass
from typing import Any, Dict

@dataclass(frozen=True)
class ConfigResponseDTO:
    config: Dict[str, Any]
    etag: str


================================================
FILE: application/dto/export_dto.py
================================================
from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class ExcludedFileDTO:
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str
    download_token: str
    ack_token: str

@dataclass(frozen=True)
class ExportManifestDTO:
    files: List[ExcludedFileDTO]
    total_count: int


================================================
FILE: application/dto/service_dto.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceStatusResponseDTO:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: application/use_cases/__init__.py
================================================
[Empty file]


================================================
FILE: application/use_cases/apply_comparison_batch.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from domain.services.comparison_version_validator import ComparisonVersionValidator
from domain.value_objects.comparison_dto import BatchUpdateRequest, UpdateResult
import logging

class ApplyComparisonBatchUseCase:
    def __init__(self, repo: ComparisonRepository, validator: ComparisonVersionValidator):
        self._repo = repo
        self._validator = validator
        self._logger = logging.getLogger(__name__)

    def execute(self, request: BatchUpdateRequest) -> UpdateResult:
        # 1. Валидация версии
        is_valid, error_msg = self._validator.validate(request.list_id, request.version)
        if not is_valid:
            return UpdateResult(success=False, error=error_msg)

        # 2. Применение пакета в транзакции
        try:
            self._repo.begin_transaction()
            
            for op in request.operations:
                if op.op == "add":
                    self._repo.add_record(request.list_id, op.data)
                elif op.op == "update":
                    if op.record_id is None:
                        raise ValueError("record_id is required for UPDATE operation")
                    self._repo.update_record(op.record_id, op.data)
                elif op.op == "delete":
                    if op.record_id is None:
                        raise ValueError("record_id is required for DELETE operation")
                    self._repo.delete_record(op.record_id)
                else:
                    raise ValueError(f"Unknown operation type: {op.op}")

            # 3. Инкремент глобальной версии
            new_version = self._repo.increment_list_version(request.list_id)
            
            self._repo.commit()
            self._logger.info(f"Batch applied successfully. List {request.list_id}, new version {new_version}")
            return UpdateResult(success=True, new_version=new_version, data_persisted=True)

        except Exception as e:
            self._repo.rollback()
            self._logger.error(f"Batch apply failed: {e}")
            return UpdateResult(success=False, error=str(e), data_persisted=False)


================================================
FILE: application/use_cases/authenticate_user.py
================================================
import bcrypt
from domain.ports.user_repository import UserRepository
from domain.services.jwt_provider import JwtTokenProvider
from application.dto.auth_dto import AuthResponseDTO

class AuthenticationError(Exception):
    pass

class AuthenticateUserUseCase:
    def __init__(self, user_repo: UserRepository, jwt_provider: JwtTokenProvider):
        self._user_repo = user_repo
        self._jwt_provider = jwt_provider

    def execute(self, username: str, password: str) -> AuthResponseDTO:
        user = self._user_repo.get_user(username)
        if user is None:
            raise AuthenticationError("Invalid username or password")

        # Проверка хеша пароля
        if not bcrypt.checkpw(password.encode('utf-8'), user.password_hash.encode('utf-8')):
            raise AuthenticationError("Invalid username or password")

        access_token = self._jwt_provider.generate_access_token(subject=username)
        refresh_token = self._jwt_provider.generate_refresh_token(subject=username)

        return AuthResponseDTO(access_token=access_token, refresh_token=refresh_token)


================================================
FILE: application/use_cases/dispatch_excluded_files.py
================================================
from typing import Dict
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.export_config_repository import ExportConfigRepository
from domain.ports.transport_gateway import TransportGateway
from domain.ports.file_system_operator import FileSystemOperator
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.value_objects.exchange_action import ExchangeAction

class DispatchExcludedFilesUseCase:
    """
    Сканирует директории, находит файлы, для которых настроен Push-транспорт,
    отправляет их и применяет политику пост-обработки (удаление/перемещение).
    """
    def __init__(
        self,
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository,
        export_config_repo: ExportConfigRepository,
        transport_gateways: Dict[str, TransportGateway],
        fs_operator: FileSystemOperator
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._excluded_files_repo = excluded_files_repo
        self._export_config_repo = export_config_repo
        self._transport_gateways = transport_gateways
        self._fs_operator = fs_operator

    def execute(self) -> int:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        excluded_files = self._excluded_files_repo.find_excluded_files(sources)
        
        dispatched_count = 0
        for ef in excluded_files:
            profile = self._export_config_repo.get_profile_by_source(ef.source_name)
            
            # Пропускаем файлы, для которых не настроен профиль или выбран Pull
            if not profile or profile.transport_type == 'pull':
                continue
                
            gateway = self._transport_gateways.get(profile.transport_type)
            if not gateway:
                continue
                
            # Попытка отправки
            if gateway.send(ef, profile):
                # Успешная отправка. Применяем политику post-обработки.
                if profile.ack_action == ExchangeAction.DELETE:
                    self._fs_operator.delete_file(ef.file_path)
                elif profile.ack_action == ExchangeAction.MOVE:
                    dest = profile.transport_config.get('archive_dir', '/opt/xmlfilter/archive')
                    self._fs_operator.move_file(ef.file_path, dest)
                dispatched_count += 1
                
        return dispatched_count


================================================
FILE: application/use_cases/generate_export_manifest.py
================================================
from domain.ports.config_repository import ConfigRepository
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.ports.token_provider import TokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from application.dto.export_dto import ExportManifestDTO, ExcludedFileDTO

class GenerateExportManifestUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository,
        source_extractor: SourceConfigExtractor,
        excluded_files_repo: ExcludedFilesRepository, 
        token_provider: TokenProvider
    ):
        self._config_repo = config_repo
        self._source_extractor = source_extractor
        self._repo = excluded_files_repo
        self._token_provider = token_provider

    def execute(self) -> ExportManifestDTO:
        raw_config, _ = self._config_repo.read_config()
        sources = self._source_extractor.extract(raw_config)
        
        excluded_files = self._repo.find_excluded_files(sources)
        
        manifest_files = []
        for ef in excluded_files:
            download_payload = {"action": "download", "file_path": ef.file_path, "hash": ef.file_hash}
            ack_payload = {"action": "ack", "file_path": ef.file_path, "hash": ef.file_hash, "source": ef.source_name}
            
            manifest_files.append(ExcludedFileDTO(
                file_path=ef.file_path,
                source_name=ef.source_name,
                size_bytes=ef.size_bytes,
                file_hash=ef.file_hash,
                download_token=self._token_provider.generate_token(download_payload),
                ack_token=self._token_provider.generate_token(ack_payload)
            ))
            
        return ExportManifestDTO(files=manifest_files, total_count=len(manifest_files))


================================================
FILE: application/use_cases/get_comparison_records.py
================================================
from typing import List
from domain.ports.comparison_repository import ComparisonRepository
from domain.entities.comparison_record import ComparisonRecord

class GetComparisonRecordsUseCase:
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo

    def execute(self, list_id: int) -> List[ComparisonRecord]:
        return self._repo.get_records(list_id, include_deleted=False)


================================================
FILE: application/use_cases/get_configuration.py
================================================
from domain.ports.config_repository import ConfigRepository
from application.dto.config_dto import ConfigResponseDTO

class GetConfigurationUseCase:
    def __init__(self, config_repo: ConfigRepository):
        self._config_repo = config_repo

    def execute(self) -> ConfigResponseDTO:
        config, etag = self._config_repo.read_config()
        return ConfigResponseDTO(config=config, etag=str(etag))


================================================
FILE: application/use_cases/get_service_status.py
================================================
from domain.ports.service_controller import ServiceController
from application.dto.service_dto import ServiceStatusResponseDTO

class GetServiceStatusUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> ServiceStatusResponseDTO:
        state = self._service_controller.get_status()
        return ServiceStatusResponseDTO(
            is_active=state.is_active,
            pid=state.pid,
            status_text=state.status_text
        )


================================================
FILE: application/use_cases/process_acknowledgment.py
================================================
from domain.ports.token_provider import TokenProvider
from domain.ports.file_system_operator import FileSystemOperator
from domain.ports.export_config_repository import ExportConfigRepository
from domain.value_objects.exchange_action import ExchangeAction

class ProcessAcknowledgmentUseCase:
    def __init__(
        self, 
        token_provider: TokenProvider, 
        fs_operator: FileSystemOperator,
        export_config_repo: ExportConfigRepository
    ):
        self._token_provider = token_provider
        self._fs_operator = fs_operator
        self._export_config_repo = export_config_repo

    def execute(self, token: str) -> None:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "ack":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        source_name = payload.get("source")
        
        if not file_path or not source_name:
            raise ValueError("Invalid payload")
            
        profile = self._export_config_repo.get_profile_by_source(source_name)
        
        # Если профиль не задан, по умолчанию удаляем файл, чтобы не засорять диск
        if not profile or profile.ack_action == ExchangeAction.DELETE:
            self._fs_operator.delete_file(file_path)
        elif profile.ack_action == ExchangeAction.MOVE:
            dest_dir = profile.transport_config.get("archive_dir", "/opt/xmlfilter/archive")
            self._fs_operator.move_file(file_path, dest_dir)


================================================
FILE: application/use_cases/restart_service.py
================================================
from domain.ports.service_controller import ServiceController

class RestartServiceUseCase:
    def __init__(self, service_controller: ServiceController):
        self._service_controller = service_controller

    def execute(self) -> None:
        self._service_controller.restart()


================================================
FILE: application/use_cases/serve_file_by_token.py
================================================
from pathlib import Path
from domain.ports.token_provider import TokenProvider

class ServeFileByTokenUseCase:
    def __init__(self, token_provider: TokenProvider):
        self._token_provider = token_provider

    def execute(self, token: str) -> str:
        payload = self._token_provider.validate_token(token)
        if payload.get("action") != "download":
            raise ValueError("Invalid token action")
            
        file_path = payload.get("file_path")
        if not file_path or not Path(file_path).exists():
            raise FileNotFoundError("File not found")
            
        return file_path


================================================
FILE: application/use_cases/update_comparison_list.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from infrastructure.os.signal_sender import SignalSender
from domain.value_objects.comparison_dto import BatchUpdateRequest, UpdateResult
from application.use_cases.apply_comparison_batch import ApplyComparisonBatchUseCase
import logging

class UpdateComparisonListOrchestrator:
    """
    Оркестратор: применяет изменения и инициирует Hot-Reload в C++-сервисе.
    """
    def __init__(
        self, 
        apply_batch_uc: ApplyComparisonBatchUseCase, 
        signal_sender: SignalSender
    ):
        self._apply_batch_uc = apply_batch_uc
        self._signal_sender = signal_sender
        self._logger = logging.getLogger(__name__)

    def execute(self, request: BatchUpdateRequest) -> UpdateResult:
        # 1. Применение изменений в SQLite
        apply_result = self._apply_batch_uc.execute(request)
        
        if not apply_result.success:
            return apply_result

        # 2. Отправка сигнала SIGUSR1 (только если данные успешно сохранены)
        try:
            self._signal_sender.send_sigusr1()
            self._logger.info("SIGUSR1 sent to C++ service.")
        except Exception as e:
            self._logger.error(f"Failed to send SIGUSR1: {e}")
            # Данные уже сохранены, но сигнал не отправлен.
            # Возвращаем успех с предупреждением, чтобы внешняя система знала, что данные в БД.
            return UpdateResult(
                success=True, 
                new_version=apply_result.new_version, 
                error=f"Data saved, but SIGUSR1 failed: {str(e)}",
                data_persisted=True
            )

        return apply_result


================================================
FILE: application/use_cases/update_configuration.py
================================================
import jsonpatch
from typing import List, Dict, Any
from domain.ports.config_repository import ConfigRepository
from domain.ports.service_controller import ServiceController
from domain.services.config_validator import ConfigValidator
from application.dto.config_dto import ConfigResponseDTO

class UpdateConfigurationUseCase:
    def __init__(
        self, 
        config_repo: ConfigRepository, 
        config_validator: ConfigValidator,
        service_controller: ServiceController
    ):
        self._config_repo = config_repo
        self._config_validator = config_validator
        self._service_controller = service_controller

    def execute(self, patch: List[Dict[str, Any]], base_etag: str) -> ConfigResponseDTO:
        # 1. Чтение текущей конфигурации и проверка ETag
        current_config, current_etag = self._config_repo.read_config()
        if str(current_etag) != base_etag:
            raise ValueError("Configuration has been modified by another user (ETag mismatch)")

        # 2. Применение JSON Patch
        patch_obj = jsonpatch.JsonPatch(patch)
        new_config = patch_obj.apply(current_config)

        # 3. Валидация результирующей конфигурации
        self._config_validator.validate(new_config)

        # 4. Атомарная запись
        new_etag = self._config_repo.write_config(new_config, current_etag)

        # 5. Перезагрузка сервиса (отправка SIGHUP)
        try:
            self._service_controller.reload()
        except Exception as e:
            # Логирование ошибки перезагрузки, но конфигурация уже сохранена
            pass 

        return ConfigResponseDTO(config=new_config, etag=str(new_etag))


================================================
FILE: application/use_cases/application/use_cases/sync_comparison_list.py
================================================
from domain.ports.comparison_repository import ComparisonRepository
from domain.value_objects.comparison_dto import FullSyncRequest, UpdateResult
import logging

class SyncComparisonListUseCase:
    """
    Полная синхронизация (AXFR). Заменяет все активные записи на предоставленные.
    Используется при рассинхронизации версий или первичной инициализации.
    """
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo
        self._logger = logging.getLogger(__name__)

    def execute(self, request: FullSyncRequest) -> UpdateResult:
        try:
            self._repo.begin_transaction()
            
            # Помечаем все текущие записи как удаленные (мягкое удаление)
            current_records = self._repo.get_records(request.list_id, include_deleted=False)
            for record in current_records:
                self._repo.delete_record(record.id)
            
            # Добавляем новые записи
            for data in request.records:
                self._repo.add_record(request.list_id, data)
                
            new_version = self._repo.increment_list_version(request.list_id)
            
            self._repo.commit()
            self._logger.info(f"Full sync completed. List {request.list_id}, new version {new_version}")
            return UpdateResult(success=True, new_version=new_version, data_persisted=True)

        except Exception as e:
            self._repo.rollback()
            self._logger.error(f"Full sync failed: {e}")
            return UpdateResult(success=False, error=str(e))


================================================
FILE: datasource/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/database.py
================================================
import sqlite3
from pathlib import Path

class Database:
    """Инкапсулирует подключение и инициализацию схемы SQLite."""
    
    def __init__(self, db_path: Path):
        self._db_path = db_path
        self._init_db()

    def _init_db(self):
        self._db_path.parent.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(self._db_path) as conn:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE NOT NULL,
                    password_hash TEXT NOT NULL
                )
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS export_profiles (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    source_name TEXT UNIQUE NOT NULL,
                    transport_type TEXT NOT NULL,
                    transport_config TEXT NOT NULL,
                    ack_action TEXT NOT NULL
                )
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS comparison_lists (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    db_path TEXT UNIQUE NOT NULL,
                    serial_version INTEGER NOT NULL DEFAULT 1,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            conn.execute("""
                CREATE TABLE IF NOT EXISTS comparison_records (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    list_id INTEGER NOT NULL,
                    data TEXT NOT NULL, -- JSON строка
                    record_version INTEGER NOT NULL DEFAULT 1,
                    is_deleted BOOLEAN NOT NULL DEFAULT 0,
                    FOREIGN KEY(list_id) REFERENCES comparison_lists(id)
                )
            """)
            conn.commit()

    def get_connection(self):
        conn = sqlite3.connect(self._db_path)
        conn.execute("PRAGMA journal_mode=WAL;")
        return sqlite3.connect(self._db_path)


================================================
FILE: datasource/file_system/__init__.py
================================================
[Empty file]


================================================
FILE: datasource/file_system/file_config_repository.py
================================================
import json
import hashlib
import os
import tempfile
import shutil
from pathlib import Path
from datetime import datetime
from typing import Tuple, Dict, Any

from domain.ports.config_repository import ConfigRepository
from domain.value_objects.etag import ETag

class ConfigConcurrencyError(Exception):
    """Исключение при конфликте версий (Optimistic Concurrency Control)."""
    pass

class FileConfigRepository(ConfigRepository):
    """Реализация репозитория конфигурации с атомарной записью и бэкапами."""

    def __init__(self, config_path: Path, backup_dir: Path):
        self._config_path = config_path
        self._backup_dir = backup_dir
        self._backup_dir.mkdir(parents=True, exist_ok=True)

    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        if not self._config_path.exists():
            return {}, ETag(self._compute_etag({}))
        
        with open(self._config_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        etag = self._compute_etag(data)
        return data, ETag(etag)

    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        # 1. Проверка конкурентного доступа (Optimistic Locking)
        current_data, current_etag = self.read_config()
        if str(current_etag) != str(expected_etag):
            raise ConfigConcurrencyError(
                f"ETag mismatch. Expected: {expected_etag}, Current: {current_etag}"
            )

        # 2. Создание резервной копии
        if self._config_path.exists():
            timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
            backup_name = f"{self._config_path.stem}-{timestamp}{self._config_path.suffix}"
            shutil.copy2(self._config_path, self._backup_dir / backup_name)

        # 3. Атомарная запись
        self._config_path.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._config_path.name + ".", 
            suffix=".tmp", 
            dir=str(self._config_path.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(config, f, ensure_ascii=False, indent=2)
                f.write("\n")
            os.replace(tmp_path, self._config_path)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

        # 4. Возврат нового ETag
        new_etag = self._compute_etag(config)
        return ETag(new_etag)

    def _compute_etag(self, data: Dict[str, Any]) -> str:
        raw = json.dumps(data, sort_keys=True, ensure_ascii=False).encode('utf-8')
        return hashlib.sha256(raw).hexdigest()


================================================
FILE: datasource/file_system/file_user_repository.py
================================================
import json
import fcntl
import tempfile
import os
from pathlib import Path
from typing import Optional, List, Dict
from contextlib import contextmanager

from domain.ports.user_repository import UserRepository
from domain.entities.user import User

class FileUserRepository(UserRepository):
    """Реализация репозитория пользователей с файловым хранилищем и блокировками."""

    def __init__(self, users_file: Path):
        self._users_file = users_file
        self._users_file.parent.mkdir(parents=True, exist_ok=True)
        if not self._users_file.exists():
            self._write_users_raw([])

    def get_user(self, username: str) -> Optional[User]:
        with self._lock_file(shared=True):
            users = self._read_users_raw()
            for u_data in users:
                if u_data.get("username") == username:
                    return User(username=u_data["username"], password_hash=u_data["password_hash"])
        return None

    def save_user(self, user: User) -> None:
        with self._lock_file(shared=False):
            users = self._read_users_raw()
            updated = False
            for i, u_data in enumerate(users):
                if u_data.get("username") == user.username:
                    users[i] = {"username": user.username, "password_hash": user.password_hash}
                    updated = True
                    break
            if not updated:
                users.append({"username": user.username, "password_hash": user.password_hash})
            
            self._write_users_raw(users, locked=True)

    def _read_users_raw(self) -> List[Dict[str, str]]:
        try:
            with open(self._users_file, 'r', encoding='utf-8') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []

    def _write_users_raw(self, users: List[Dict[str, str]], locked: bool = False) -> None:
        fd, tmp_path = tempfile.mkstemp(
            prefix=self._users_file.name + ".", 
            suffix=".tmp", 
            dir=str(self._users_file.parent)
        )
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as f:
                json.dump(users, f, ensure_ascii=False, indent=2)
            os.replace(tmp_path, self._users_file)
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

    @contextmanager
    def _lock_file(self, shared: bool):
        """Контекстный менеджер для файловой блокировки (fcntl)."""
        # Открываем файл для чтения/записи, чтобы получить файловый дескриптор для flock
        mode = 'r+' if self._users_file.exists() else 'w+'
        f = open(self._users_file, mode)
        try:
            lock_type = fcntl.LOCK_SH if shared else fcntl.LOCK_EX
            fcntl.flock(f.fileno(), lock_type)
            yield
        finally:
            fcntl.flock(f.fileno(), fcntl.LOCK_UN)
            f.close()


================================================
FILE: datasource/file_system/local_file_system_excluded_files_repository.py
================================================
import hashlib
import fnmatch
from pathlib import Path
from typing import List
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.entities.excluded_file import ExcludedFile
from domain.entities.source_config import SourceConfig

class LocalFileSystemExcludedFilesRepository(ExcludedFilesRepository):
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        excluded_files = []
        
        for source in sources:
            source_dir = Path(source.excluded_dir)
            if not source_dir.exists() or not source_dir.is_dir():
                continue
                
            # Генерация маски на основе прямой подстановки (дублирует логику C++-сервиса)
            mask = source.get_excluded_mask()
            
            for file_path in source_dir.rglob('*'):
                if file_path.is_file() and fnmatch.fnmatch(file_path.name, mask):
                    file_hash = self._compute_hash(file_path)
                    excluded_files.append(ExcludedFile(
                        file_path=str(file_path),
                        source_name=source.name,
                        size_bytes=file_path.stat().st_size,
                        file_hash=file_hash
                    ))
                    
        return excluded_files

    def _compute_hash(self, file_path: Path) -> str:
        sha256 = hashlib.sha256()
        with open(file_path, 'rb') as f:
            for chunk in iter(lambda: f.read(4096), b""):
                sha256.update(chunk)
        return sha256.hexdigest()


================================================
FILE: datasource/sqlite/sqlite_comparison_repository.py
================================================
import json
from typing import List, Optional
from datetime import datetime
from domain.ports.comparison_repository import ComparisonRepository
from domain.entities.comparison_list import ComparisonList
from domain.entities.comparison_record import ComparisonRecord
from datasource.database import Database

class SqliteComparisonRepository(ComparisonRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_list_by_id(self, list_id: int) -> Optional[ComparisonList]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, db_path, serial_version, updated_at FROM comparison_lists WHERE id = ?", 
                (list_id,)
            )
            row = cursor.fetchone()
            if row:
                return ComparisonList(
                    id=row[0], 
                    db_path=row[1], 
                    serial_version=row[2], 
                    updated_at=datetime.fromisoformat(row[3])
                )
        return None

    def get_records(self, list_id: int, include_deleted: bool = False) -> List[ComparisonRecord]:
        with self._db.get_connection() as conn:
            query = "SELECT id, list_id, data, record_version, is_deleted FROM comparison_records WHERE list_id = ?"
            if not include_deleted:
                query += " AND is_deleted = 0"
            
            cursor = conn.execute(query, (list_id,))
            records = []
            for row in cursor.fetchall():
                records.append(ComparisonRecord(
                    id=row[0],
                    list_id=row[1],
                    data=json.loads(row[2]),
                    record_version=row[3],
                    is_deleted=bool(row[4])
                ))
            return records

    def add_record(self, list_id: int, data: dict) -> int:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "INSERT INTO comparison_records (list_id, data, record_version) VALUES (?, ?, 1)",
                (list_id, json.dumps(data, ensure_ascii=False))
            )
            conn.commit()
            return cursor.lastrowid

    def update_record(self, record_id: int, new_data: dict) -> None:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_records SET data = ?, record_version = record_version + 1 WHERE id = ?",
                (json.dumps(new_data, ensure_ascii=False), record_id)
            )
            conn.commit()

    def delete_record(self, record_id: int) -> None:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_records SET is_deleted = 1, record_version = record_version + 1 WHERE id = ?",
                (record_id,)
            )
            conn.commit()

    def increment_list_version(self, list_id: int) -> int:
        with self._db.get_connection() as conn:
            conn.execute(
                "UPDATE comparison_lists SET serial_version = serial_version + 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                (list_id,)
            )
            conn.commit()
            
            cursor = conn.execute("SELECT serial_version FROM comparison_lists WHERE id = ?", (list_id,))
            return cursor.fetchone()[0]

    def begin_transaction(self) -> None:
        self._conn = self._db.get_connection()
        self._conn.execute("BEGIN TRANSACTION")

    def commit(self) -> None:
        if self._conn:
            self._conn.commit()
            self._conn.close()
            self._conn = None

    def rollback(self) -> None:
        if self._conn:
            self._conn.rollback()
            self._conn.close()
            self._conn = None

    def get_or_create_list(self, db_path: str) -> int:
        with self._db.get_connection() as conn:
            cursor = conn.execute("SELECT id FROM comparison_lists WHERE db_path = ?", (db_path,))
            row = cursor.fetchone()
            if row:
                return row[0]
            
            cursor = conn.execute(
                "INSERT INTO comparison_lists (db_path, serial_version) VALUES (?, 1)", 
                (db_path,)
            )
            conn.commit()
            return cursor.lastrowid

    def get_all_lists(self) -> List[ComparisonList]:
        with self._db.get_connection() as conn:
            cursor = conn.execute("SELECT id, db_path, serial_version, updated_at FROM comparison_lists")
            return [
                ComparisonList(
                    id=row[0], db_path=row[1], serial_version=row[2], 
                    updated_at=datetime.fromisoformat(row[3])
                )
                for row in cursor.fetchall()
            ]    


================================================
FILE: datasource/sqlite/sqlite_export_config_repository.py
================================================
import json
from typing import List, Optional
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction
from datasource.database import Database

class SqliteExportConfigRepository(ExportConfigRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles WHERE source_name = ?",
                (source_name,)
            )
            row = cursor.fetchone()
            return self._map_row_to_profile(row) if row else None

    def get_all_profiles(self) -> List[ExportProfile]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT id, source_name, transport_type, transport_config, ack_action FROM export_profiles"
            )
            return [self._map_row_to_profile(row) for row in cursor.fetchall()]

    def save_profile(self, profile: ExportProfile) -> int:
        config_json = json.dumps(profile.transport_config)
        with self._db.get_connection() as conn:
            if profile.id:
                conn.execute("""
                    UPDATE export_profiles 
                    SET source_name=?, transport_type=?, transport_config=?, ack_action=?
                    WHERE id=?
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value, profile.id))
                conn.commit()
                return profile.id
            else:
                cursor = conn.execute("""
                    INSERT INTO export_profiles (source_name, transport_type, transport_config, ack_action)
                    VALUES (?, ?, ?, ?)
                """, (profile.source_name, profile.transport_type, config_json, profile.ack_action.value))
                conn.commit()
                return cursor.lastrowid

    def delete_profile(self, profile_id: int) -> None:
        with self._db.get_connection() as conn:
            conn.execute("DELETE FROM export_profiles WHERE id = ?", (profile_id,))
            conn.commit()

    def _map_row_to_profile(self, row) -> ExportProfile:
        return ExportProfile(
            id=row[0],
            source_name=row[1],
            transport_type=row[2],
            transport_config=json.loads(row[3]),
            ack_action=ExchangeAction(row[4])
        )


================================================
FILE: datasource/sqlite/sqlite_user_repository.py
================================================
from typing import Optional
from domain.ports.user_repository import UserRepository
from domain.entities.user import User
from datasource.database import Database

class SqliteUserRepository(UserRepository):
    def __init__(self, db: Database):
        self._db = db

    def get_user(self, username: str) -> Optional[User]:
        with self._db.get_connection() as conn:
            cursor = conn.execute(
                "SELECT username, password_hash FROM users WHERE username = ?", 
                (username,)
            )
            row = cursor.fetchone()
            if row:
                return User(username=row[0], password_hash=row[1])
        return None

    def save_user(self, user: User) -> None:
        with self._db.get_connection() as conn:
            conn.execute("""
                INSERT INTO users (username, password_hash) VALUES (?, ?)
                ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash
            """, (user.username, user.password_hash))
            conn.commit()


================================================
FILE: di/__init__.py
================================================
[Empty file]


================================================
FILE: di/container.py
================================================
import json
import logging
from pathlib import Path
from typing import Optional, Dict

# Datasource
from datasource.env.env_reader import EnvReader
from datasource.database import Database
from datasource.file_system.file_config_repository import FileConfigRepository
from datasource.file_system.local_file_system_excluded_files_repository import LocalFileSystemExcludedFilesRepository
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from datasource.sqlite.sqlite_export_config_repository import SqliteExportConfigRepository
from datasource.sqlite.sqlite_comparison_repository import SqliteComparisonRepository

# Infrastructure
from infrastructure.os.systemd_service_controller import SystemdServiceController
from infrastructure.os.signal_sender import SignalSender
from infrastructure.network.prometheus_health_check_client import PrometheusHealthCheckClient
from infrastructure.security.hmac_token_provider import HmacTokenProvider
from infrastructure.file_system.file_system_operator import LocalFileSystemOperator
from infrastructure.network.webhook_transport_gateway import WebhookTransportGateway
from infrastructure.network.rabbitmq_transport_gateway import RabbitMQTransportGateway
from infrastructure.scheduler.background_scheduler import BackgroundScheduler

# Domain
from domain.services.config_validator import ConfigValidator
from domain.services.jwt_provider import JwtTokenProvider
from domain.services.source_config_extractor import SourceConfigExtractor
from domain.services.comparison_version_validator import ComparisonVersionValidator
from domain.ports.transport_gateway import TransportGateway

# Application (Use Cases)
from application.use_cases.authenticate_user import AuthenticateUserUseCase
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from application.use_cases.dispatch_excluded_files import DispatchExcludedFilesUseCase
from application.use_cases.apply_comparison_batch import ApplyComparisonBatchUseCase
from application.use_cases.sync_comparison_list import SyncComparisonListUseCase
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase
from application.use_cases.update_comparison_list import UpdateComparisonListOrchestrator

from web.controller.comparison_controller import ComparisonController, comparison_bp
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase


logger = logging.getLogger(__name__)

class Container:
    """
    Корень композиции (Composition Root).
    Инкапсулирует создание и связывание всех зависимостей приложения.
    """

    def __init__(self, env_file: Optional[Path] = None):
        # 1. Загрузка переменных окружения
        self._env_reader = EnvReader(env_file or Path('.env'))
        self._env_reader.load()

        # 2. Инициализация персистентного хранилища (SQLite)
        db_path = Path(self._env_reader.get('DATABASE_PATH', './data/app.db'))
        self._db = Database(db_path)

        # 3. Инициализация репозиториев (Datasource)
        self._config_repo = FileConfigRepository(
            config_path=Path(self._env_reader.get('CONFIG_PATH')),
            backup_dir=Path(self._env_reader.get('BACKUP_DIR'))
        )
        self._user_repo = SqliteUserRepository(self._db)
        self._export_config_repo = SqliteExportConfigRepository(self._db)
        self._excluded_files_repo = LocalFileSystemExcludedFilesRepository()
        self._comparison_repo = SqliteComparisonRepository(self._db)

        # 4. Инициализация инфраструктурных адаптеров
        self._service_controller = SystemdServiceController(
            pid_file=Path(self._env_reader.get('SERVICE_PID_FILE')),
            service_name=self._env_reader.get('SERVICE_NAME', 'xmlfilter')
        )
        self._signal_sender = SignalSender(
            pid_file_path=Path(self._env_reader.get('SERVICE_PID_FILE'))
        )
        
        metrics_port = self._env_reader.get('SERVICE_METRICS_PORT', '9090')
        self._health_check_client = PrometheusHealthCheckClient(
            metrics_url=f"http://localhost:{metrics_port}/metrics"
        )
        
        self._token_provider = HmacTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            ttl_seconds=int(self._env_reader.get('EXPORT_TOKEN_TTL_SECONDS', '3600'))
        )
        
        self._fs_operator = LocalFileSystemOperator(
            trash_dir=self._env_reader.get('TRASH_DIR', '/opt/xmlfilter/.trash')
        )

        # Инициализация шлюзов транспорта (Transport Gateways)
        self._transport_gateways: Dict[str, TransportGateway] = {
            'webhook': WebhookTransportGateway(),
            'rabbitmq': RabbitMQTransportGateway()
        }

        # 5. Инициализация доменных сервисов
        schema_path = Path(self._env_reader.get('CONFIG_SCHEMA_PATH'))
        with open(schema_path, 'r', encoding='utf-8') as f:
            schema = json.load(f)
            
        self._config_validator = ConfigValidator(schema=schema)
        
        self._jwt_provider = JwtTokenProvider(
            secret=self._env_reader.get('JWT_SECRET'),
            algorithm=self._env_reader.get('JWT_ALGORITHM', 'HS256'),
            access_expires_minutes=int(self._env_reader.get('JWT_ACCESS_TOKEN_EXPIRES_MINUTES', '15')),
            refresh_expires_days=int(self._env_reader.get('JWT_REFRESH_TOKEN_EXPIRES_DAYS', '7'))
        )
        
        self._source_extractor = SourceConfigExtractor()
        self._comparison_validator = ComparisonVersionValidator(self._comparison_repo)

    # =========================================================================
    # Фабрики Use Cases (Application Layer)
    # =========================================================================

    def authenticate_user_use_case(self) -> AuthenticateUserUseCase:
        return AuthenticateUserUseCase(self._user_repo, self._jwt_provider)

    def get_configuration_use_case(self) -> GetConfigurationUseCase:
        return GetConfigurationUseCase(self._config_repo)

    def update_configuration_use_case(self) -> UpdateConfigurationUseCase:
        return UpdateConfigurationUseCase(
            config_repo=self._config_repo,
            config_validator=self._config_validator,
            service_controller=self._service_controller
        )

    def get_service_status_use_case(self) -> GetServiceStatusUseCase:
        return GetServiceStatusUseCase(self._service_controller)

    def restart_service_use_case(self) -> RestartServiceUseCase:
        return RestartServiceUseCase(self._service_controller)

    def generate_export_manifest_use_case(self) -> GenerateExportManifestUseCase:
        return GenerateExportManifestUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            token_provider=self._token_provider
        )

    def serve_file_by_token_use_case(self) -> ServeFileByTokenUseCase:
        return ServeFileByTokenUseCase(self._token_provider)

    def process_acknowledgment_use_case(self) -> ProcessAcknowledgmentUseCase:
        return ProcessAcknowledgmentUseCase(
            token_provider=self._token_provider,
            fs_operator=self._fs_operator,
            export_config_repo=self._export_config_repo
        )

    def dispatch_excluded_files_use_case(self) -> DispatchExcludedFilesUseCase:
        return DispatchExcludedFilesUseCase(
            config_repo=self._config_repo,
            source_extractor=self._source_extractor,
            excluded_files_repo=self._excluded_files_repo,
            export_config_repo=self._export_config_repo,
            transport_gateways=self._transport_gateways,
            fs_operator=self._fs_operator
        )

    def apply_comparison_batch_use_case(self) -> ApplyComparisonBatchUseCase:
        return ApplyComparisonBatchUseCase(self._comparison_repo, self._comparison_validator)

    def sync_comparison_list_use_case(self) -> SyncComparisonListUseCase:
        return SyncComparisonListUseCase(self._comparison_repo)

    def get_comparison_records_use_case(self) -> GetComparisonRecordsUseCase:
        return GetComparisonRecordsUseCase(self._comparison_repo)

    def update_comparison_list_orchestrator(self) -> UpdateComparisonListOrchestrator:
        return UpdateComparisonListOrchestrator(
            apply_batch_uc=self.apply_comparison_batch_use_case(),
            signal_sender=self._signal_sender
        )

    def background_scheduler(self) -> BackgroundScheduler:
        interval = int(self._env_reader.get('PUSH_DISPATCH_INTERVAL_SECONDS', '10'))
        return BackgroundScheduler(
            use_case=self.dispatch_excluded_files_use_case(),
            interval_seconds=interval
        )

    # =========================================================================
    # Прямой доступ к компонентам для Web/Middleware слоя
    # =========================================================================

    @property
    def jwt_provider(self) -> JwtTokenProvider:
        """Предоставляет провайдер JWT для middleware аутентификации."""
        return self._jwt_provider

    @property
    def export_config_repository(self) -> SqliteExportConfigRepository:
        """Предоставляет репозиторий профилей обмена для контроллеров."""
        return self._export_config_repo

    @property
    def comparison_repository(self) -> SqliteComparisonRepository:
        """Предоставляет репозиторий списков сравнения для контроллеров."""
        return self._comparison_repo

    # Фабрики Use Cases
    def get_comparison_records_use_case(self) -> GetComparisonRecordsUseCase:
        return GetComparisonRecordsUseCase(self._comparison_repo)

    # Прямой доступ для Web
    @property
    def comparison_repository(self) -> SqliteComparisonRepository:
        return self._comparison_repo


================================================
FILE: docs/openapi/auth.yaml
================================================
paths:
  login:
    post:
      tags: [Authentication]
      summary: Первичная аутентификация
      operationId: loginUser
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [username, password]
              properties:
                username: { type: string, example: admin }
                password: { type: string, format: password }
      responses:
        '200':
          description: Успешная аутентификация.
          content:
            application/json:
              schema:
                $ref: 'components.yaml#/components/schemas/TokenResponse'
        '400':
          description: Ошибка валидации синтаксиса.
          content:
            application/json:
              schema: { $ref: 'components.yaml#/components/schemas/ErrorResponse' }
        '401':
          description: Неверные учетные данные.
          content:
            application/json:
              schema: { $ref: 'components.yaml#/components/schemas/ErrorResponse' }

  refresh:
    post:
      tags: [Authentication]
      summary: Пролонгация сессии
      operationId: refreshToken
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [refresh_token]
              properties:
                refresh_token: { type: string }
      responses:
        '200':
          description: Успешная пролонгация.
          content:
            application/json:
              schema:
                $ref: 'components.yaml#/components/schemas/TokenResponse'
        '401':
          description: Токен истек, отозван или имеет неверный тип.
          content:
            application/json:
              schema: { $ref: 'components.yaml#/components/schemas/ErrorResponse' }


================================================
FILE: docs/openapi/comparison.yaml
================================================
paths:
  lists:
    get:
      tags: [Comparison Lists]
      summary: Получение метаданных всех списков сравнения
      operationId: getComparisonLists
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Список метаданных.
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id: { type: integer }
                    db_path: { type: string }
                    serial_version: { type: integer, description: Глобальный номер версии (SOA Serial). }

  records:
    get:
      tags: [Comparison Lists]
      summary: Получение записей конкретного списка
      operationId: getComparisonRecords
      security: [{ BearerAuth: [] }]
      parameters:
        - name: list_id
          in: path
          required: true
          schema: { type: integer }
      responses:
        '200':
          description: Записи списка.
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id: { type: integer }
                    data: { type: object, description: Произвольный JSON-набор полей. }
                    record_version: { type: integer }

  version:
    get:
      tags: [Comparison Lists]
      summary: Получение текущей версии списка (для синхронизации)
      operationId: getComparisonVersion
      security: [{ BearerAuth: [] }]
      parameters:
        - name: list_id
          in: path
          required: true
          schema: { type: integer }
      responses:
        '200':
          description: Текущая версия.
          content:
            application/json:
              schema:
                type: object
                properties:
                  list_id: { type: integer }
                  serial_version: { type: integer }
        '404': { description: Список не найден. }

  batch:
    post:
      tags: [Comparison Lists]
      summary: Пакетное обновление записей (IXFR-аналог)
      description: >
        Применяет пакет операций (add/update/delete) в рамках одной транзакции SQLite.
        При успешном завершении отправляет сигнал SIGUSR1 в C++-сервис для Hot-Reload.
      operationId: applyComparisonBatch
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [list_id, version, operations]
              properties:
                list_id: { type: integer }
                version: { type: integer, description: Ожидаемая версия списка (защита от устаревших дельт). }
                operations:
                  type: array
                  items:
                    type: object
                    required: [op, data]
                    properties:
                      op: { type: string, enum: [add, update, delete] }
                      record_id: { type: integer, description: Обязателен для update и delete. }
                      data: { type: object, description: JSON-объект с произвольными полями. }
      responses:
        '200':
          description: Пакет применен, SIGUSR1 отправлен.
          content:
            application/json:
              schema:
                type: object
                properties:
                  status: { type: string, enum: [success] }
                  new_version: { type: integer }
        '400':
          description: Ошибка валидации, конфликт версий или откат транзакции.
          content:
            application/json:
              schema: { $ref: 'components.yaml#/components/schemas/ErrorResponse' }


================================================
FILE: docs/openapi/components.yaml
================================================
components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: JWT-токен (Access или Refresh)

  schemas:
    ErrorResponse:
      type: object
      required:
        - error
      properties:
        error:
          type: string
          description: Детерминированное текстовое описание причины отказа.
          
    TokenResponse:
      type: object
      required:
        - access_token
        - refresh_token
      properties:
        access_token:
          type: string
          description: Краткосрочный JWT для авторизации запросов.
        refresh_token:
          type: string
          description: Долгосрочный JWT для пролонгации сессии.


================================================
FILE: docs/openapi/config.yaml
================================================
paths:
  config:
    get:
      tags: [Configuration]
      summary: Получение текущей конфигурации
      operationId: getConfiguration
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Конфигурация прочитана.
          headers:
            ETag: { schema: { type: string }, description: Хеш состояния конфигурации. }
          content:
            application/json:
              schema: { type: object, description: Динамическая структура (config.json). }
        '401':
          description: Ошибка авторизации.
          
    patch:
      tags: [Configuration]
      summary: Частичное обновление конфигурации (JSON Patch)
      operationId: updateConfiguration
      security: [{ BearerAuth: [] }]
      parameters:
        - name: If-Match
          in: header
          required: true
          schema: { type: string }
          description: Значение ETag для предотвращения конфликтов (Optimistic Concurrency Control).
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: array
              items:
                type: object
                required: [op, path]
                properties:
                  op: { type: string, enum: [add, remove, replace, move, copy, test] }
                  path: { type: string, description: JSON Pointer (RFC 6901). }
                  value: { description: Новое значение. }
      responses:
        '200':
          description: Конфигурация обновлена, сигнал SIGHUP отправлен.
          headers:
            ETag: { schema: { type: string } }
        '400':
          description: Ошибка валидации JSON Schema или синтаксиса Patch.
        '412':
          description: Предусловие не выполнено (ETag mismatch).


================================================
FILE: docs/openapi/export.yaml
================================================
paths:
  profiles:
    get:
      tags: [Exchange]
      summary: Получение списка профилей экспорта
      operationId: getExportProfiles
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Список профилей.
          content:
            application/json:
              schema:
                type: array
                items: { type: object, description: Профиль транспорта (Webhook/RabbitMQ). }
                
    post:
      tags: [Exchange]
      summary: Создание или обновление профиля экспорта
      operationId: createExportProfile
      security: [{ BearerAuth: [] }]
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [source_name, transport_type, transport_config, ack_action]
              properties:
                source_name: { type: string }
                transport_type: { type: string, enum: [webhook, rabbitmq] }
                transport_config: { type: object }
                ack_action: { type: string, enum: [delete, move_to_archive] }
      responses:
        '201': { description: Профиль создан. }
        '400': { description: Ошибка валидации. }

  manifest:
    get:
      tags: [Exchange]
      summary: Генерация манифеста файлов для внешней системы
      operationId: generateManifest
      security: [{ BearerAuth: [] }]
      parameters:
        - name: source_name
          in: query
          required: true
          schema: { type: string }
      responses:
        '200':
          description: Манифест сгенерирован.
          content:
            application/json:
              schema:
                type: object
                properties:
                  files:
                    type: array
                    items:
                      type: object
                      properties:
                        filename: { type: string }
                        download_url: { type: string, format: uri }
                        hmac_signature: { type: string }

  download:
    get:
      tags: [Exchange]
      summary: Скачивание файла по HMAC-токену
      operationId: downloadFile
      parameters:
        - name: token
          in: path
          required: true
          schema: { type: string }
      responses:
        '200':
          description: Файл передан.
          content:
            application/octet-stream:
              schema: { type: string, format: binary }
        '401': { description: Токен истек или подделан. }
        '404': { description: Файл не найден. }

  ack:
    post:
      tags: [Exchange]
      summary: Подтверждение (ACK) обработки файла внешней системой
      operationId: processAcknowledgment
      parameters:
        - name: token
          in: query
          required: true
          schema: { type: string }
      responses:
        '200': { description: ACK принят, файл удален/архивирован. }
        '401': { description: Неверный токен. }


================================================
FILE: docs/openapi/openapi.yaml
================================================
openapi: 3.0.3
info:
  title: XmlFilter Control Plane API
  description: >
    REST API для управления конфигурацией C++-сервиса, списками сравнения 
    и маршрутизацией исключенных файлов.
  version: 1.0.0
  contact:
    name: Architecture Team

servers:
  - url: /api/v1
    description: Текущая версия API

paths:
  # Auth
  /auth/login:
    $ref: './auth.yaml#/paths/login'
  /auth/refresh:
    $ref: './auth.yaml#/paths/refresh'
    
  # Config
  /config:
    $ref: './config.yaml#/paths/config'
    
  # Service
  /service/status:
    $ref: './service.yaml#/paths/status'
  /service/restart:
    $ref: './service.yaml#/paths/restart'
    
  # Export
  /export/profiles:
    $ref: './export.yaml#/paths/profiles'
  /export/manifest:
    $ref: './export.yaml#/paths/manifest'
  /export/download/{token}:
    $ref: './export.yaml#/paths/download'
  /export/ack:
    $ref: './export.yaml#/paths/ack'
    
  # Comparison
  /comparison/lists:
    $ref: './comparison.yaml#/paths/lists'
  /comparison/records/{list_id}:
    $ref: './comparison.yaml#/paths/records'
  /comparison/version/{list_id}:
    $ref: './comparison.yaml#/paths/version'
  /comparison/batch:
    $ref: './comparison.yaml#/paths/batch'

components:
  $ref: './components.yaml'


================================================
FILE: docs/openapi/service.yaml
================================================
paths:
  status:
    get:
      tags: [Service Management]
      summary: Получение статуса C++-сервиса
      operationId: getServiceStatus
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Статус успешно получен.
          content:
            application/json:
              schema:
                type: object
                properties:
                  status: { type: string, enum: [running, stopped, error] }
                  pid: { type: integer, nullable: true }
                  uptime_seconds: { type: integer, nullable: true }
                  
  restart:
    post:
      tags: [Service Management]
      summary: Перезапуск C++-сервиса
      operationId: restartService
      security: [{ BearerAuth: [] }]
      responses:
        '200':
          description: Команда на перезапуск отправлена (systemctl restart).
        '500':
          description: Ошибка взаимодействия с systemd.


================================================
FILE: domain/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/__init__.py
================================================
[Empty file]


================================================
FILE: domain/entities/comparison_list.py
================================================
from dataclasses import dataclass
from typing import Optional
from datetime import datetime

@dataclass
class ComparisonList:
    """Метаданные списка сравнения (аналог зоны DNS)."""
    id: Optional[int]
    db_path: str  # Путь к SQLite-базе (используется для идентификации, хотя физически БД одна)
    serial_version: int  # Глобальный номер версии списка (SOA Serial)
    updated_at: datetime


================================================
FILE: domain/entities/comparison_record.py
================================================
from dataclasses import dataclass
from typing import Optional, Dict, Any

@dataclass
class ComparisonRecord:
    """Запись списка сравнения. Поле data хранит произвольный JSON."""
    id: Optional[int]
    list_id: int
    data: Dict[str, Any]  # Произвольный набор полей (например, {"lname": "Иванов", "ndoc": "123"})
    record_version: int
    is_deleted: bool = False


================================================
FILE: domain/entities/excluded_file.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ExcludedFile:
    """Метаданные файла, исключенного C++-сервисом."""
    file_path: str
    source_name: str
    size_bytes: int
    file_hash: str


================================================
FILE: domain/entities/export_profile.py
================================================
from dataclasses import dataclass
from typing import Dict, Any, Optional
from domain.value_objects.exchange_action import ExchangeAction

@dataclass
class ExportProfile:
    """Профиль обмена данными для конкретного источника."""
    id: Optional[int]
    source_name: str
    transport_type: str  # 'pull', 'webhook', 'rabbitmq'
    transport_config: Dict[str, Any]  # URL, параметры брокера и т.д.
    ack_action: ExchangeAction


================================================
FILE: domain/entities/source_config.py
================================================
from dataclasses import dataclass
import pathlib

@dataclass(frozen=True)
class SourceConfig:
    """
    Read-only представление источника данных, извлеченное из config.json.
    Инкапсулирует логику генерации маски для исключенных файлов.
    """
    name: str
    path: str
    excluded_dir: str
    file_mask: str
    excluded_template: str

    def get_excluded_mask(self) -> str:
        """
        Формирует glob-маску для поиска исключенных файлов.
        Основана на прямой подстановке file_mask в excluded_template,
        что полностью дублирует логику C++-сервиса (SourceConfig::applyTemplate).
        """
        p = pathlib.PurePath(self.file_mask)
        stem = p.stem
        ext = p.suffix.lstrip('.')
        
        mask = self.excluded_template
        mask = mask.replace("{filename}", stem)
        mask = mask.replace("{ext}", ext)
        
        return mask


================================================
FILE: domain/entities/user.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    username: str
    password_hash: str


================================================
FILE: domain/ports/__init__.py
================================================
[Empty file]


================================================
FILE: domain/ports/comparison_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.comparison_list import ComparisonList
from domain.entities.comparison_record import ComparisonRecord

class ComparisonRepository(ABC):
    @abstractmethod
    def get_list_by_id(self, list_id: int) -> Optional[ComparisonList]:
        pass

    @abstractmethod
    def get_records(self, list_id: int, include_deleted: bool = False) -> List[ComparisonRecord]:
        pass

    @abstractmethod
    def add_record(self, list_id: int, data: dict) -> int:
        pass

    @abstractmethod
    def update_record(self, record_id: int, new_data: dict) -> None:
        pass

    @abstractmethod
    def delete_record(self, record_id: int) -> None:
        pass

    @abstractmethod
    def increment_list_version(self, list_id: int) -> int:
        pass

    @abstractmethod
    def begin_transaction(self) -> None:
        pass

    @abstractmethod
    def commit(self) -> None:
        pass

    @abstractmethod
    def rollback(self) -> None:
        pass
    
    @abstractmethod
    def get_or_create_list(self, db_path: str) -> int:
        """Возвращает ID списка. Если список не существует, создает его с версией 1."""
        pass

    @abstractmethod
    def get_all_lists(self) -> List['ComparisonList']:
        pass


================================================
FILE: domain/ports/config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Any, Dict, Tuple
from domain.value_objects.etag import ETag

class ConfigRepository(ABC):
    @abstractmethod
    def read_config(self) -> Tuple[Dict[str, Any], ETag]:
        """Читает конфигурацию и возвращает её текущий ETag."""
        pass

    @abstractmethod
    def write_config(self, config: Dict[str, Any], expected_etag: ETag) -> ETag:
        """
        Атомарно записывает конфигурацию.
        Выбрасывает исключение при несовпадении expected_etag с актуальным (Optimistic Concurrency Control).
        Возвращает новый ETag записанной конфигурации.
        """
        pass


================================================
FILE: domain/ports/excluded_files_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List
from domain.entities.source_config import SourceConfig
from domain.entities.excluded_file import ExcludedFile

class ExcludedFilesRepository(ABC):
    @abstractmethod
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        pass


================================================
FILE: domain/ports/export_config_repository.py
================================================
from abc import ABC, abstractmethod
from typing import List, Optional
from domain.entities.export_profile import ExportProfile

class ExportConfigRepository(ABC):
    @abstractmethod
    def get_profile_by_source(self, source_name: str) -> Optional[ExportProfile]:
        pass

    @abstractmethod
    def get_all_profiles(self) -> List[ExportProfile]:
        pass

    @abstractmethod
    def save_profile(self, profile: ExportProfile) -> int:
        pass

    @abstractmethod
    def delete_profile(self, profile_id: int) -> None:
        pass


================================================
FILE: domain/ports/file_system_operator.py
================================================
from abc import ABC, abstractmethod

class FileSystemOperator(ABC):
    @abstractmethod
    def delete_file(self, file_path: str) -> None:
        pass

    @abstractmethod
    def move_file(self, file_path: str, destination_dir: str) -> None:
        pass


================================================
FILE: domain/ports/health_check_client.py
================================================
from abc import ABC, abstractmethod

class HealthCheckClient(ABC):
    @abstractmethod
    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        """
        Опрашивает эндпоинт метрик/статуса целевого сервиса.
        Возвращает True, если сервис отвечает успешно в рамках таймаута.
        """
        pass


================================================
FILE: domain/ports/service_controller.py
================================================
from abc import ABC, abstractmethod
from domain.value_objects.service_state import ServiceState

class ServiceController(ABC):
    @abstractmethod
    def get_status(self) -> ServiceState:
        """Возвращает текущее состояние процесса сервиса."""
        pass

    @abstractmethod
    def reload(self) -> None:
        """Отправляет сигнал SIGHUP для перечитывания конфигурации без остановки."""
        pass

    @abstractmethod
    def restart(self) -> None:
        """Инициирует полную перезагрузку сервиса."""
        pass


================================================
FILE: domain/ports/token_provider.py
================================================
from abc import ABC, abstractmethod
from typing import Dict, Any

class TokenProvider(ABC):
    @abstractmethod
    def generate_token(self, payload: Dict[str, Any]) -> str:
        pass

    @abstractmethod
    def validate_token(self, token: str) -> Dict[str, Any]:
        pass


================================================
FILE: domain/ports/transport_gateway.py
================================================
from abc import ABC, abstractmethod
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class TransportGateway(ABC):
    """Абстракция для отправки файлов во внешние системы (Push-модель)."""
    @abstractmethod
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        """
        Отправляет файл или его метаданные согласно конфигурации профиля.
        Возвращает True в случае успешной доставки (или подтверждения брокером).
        """
        pass


================================================
FILE: domain/ports/user_repository.py
================================================
from abc import ABC, abstractmethod
from typing import Optional
from domain.entities.user import User

class UserRepository(ABC):
    @abstractmethod
    def get_user(self, username: str) -> Optional[User]:
        pass

    @abstractmethod
    def save_user(self, user: User) -> None:
        pass


================================================
FILE: domain/services/__init__.py
================================================
[Empty file]


================================================
FILE: domain/services/comparison_version_validator.py
================================================
from domain.ports.comparison_repository import ComparisonRepository

class ComparisonVersionValidator:
    def __init__(self, repo: ComparisonRepository):
        self._repo = repo

    def validate(self, list_id: int, requested_version: int) -> tuple[bool, str]:
        current_list = self._repo.get_list_by_id(list_id)
        if not current_list:
            return False, f"List with id {list_id} not found"
            
        current_version = current_list.serial_version
        
        if requested_version < current_version:
            return False, f"Stale version: requested {requested_version}, current {current_version}"
        
        if requested_version == current_version:
            return False, f"Duplicate version: {requested_version}"
        
        if requested_version > current_version + 1:
            return False, f"Version gap: requested {requested_version}, current {current_version}. Full sync required."
        
        return True, ""


================================================
FILE: domain/services/config_validator.py
================================================
import jsonschema
from typing import Any, Dict

class ConfigValidationError(Exception):
    """Исключение, возникающее при несоответствии конфигурации JSON Schema."""
    pass

class ConfigValidator:
    def __init__(self, schema: Dict[str, Any]):
        self._schema = schema

    def validate(self, config: Dict[str, Any]) -> None:
        try:
            jsonschema.validate(instance=config, schema=self._schema)
        except jsonschema.ValidationError as e:
            raise ConfigValidationError(f"Configuration validation failed: {e.message}") from e
        except jsonschema.SchemaError as e:
            raise ConfigValidationError(f"Invalid JSON Schema: {e.message}") from e


================================================
FILE: domain/services/jwt_provider.py
================================================
import jwt
from datetime import datetime, timedelta, timezone
from typing import Any, Dict

class TokenExpiredError(Exception):
    pass

class InvalidTokenError(Exception):
    pass

class JwtTokenProvider:
    def __init__(
        self, 
        secret: str, 
        algorithm: str, 
        access_expires_minutes: int, 
        refresh_expires_days: int
    ):
        self._secret = secret
        self._algorithm = algorithm
        self._access_expires = timedelta(minutes=access_expires_minutes)
        self._refresh_expires = timedelta(days=refresh_expires_days)

    def generate_access_token(self, subject: str) -> str:
        return self._generate_token(subject, self._access_expires, token_type="access")

    def generate_refresh_token(self, subject: str) -> str:
        return self._generate_token(subject, self._refresh_expires, token_type="refresh")

    def decode_token(self, token: str) -> Dict[str, Any]:
        try:
            return jwt.decode(token, self._secret, algorithms=[self._algorithm])
        except jwt.ExpiredSignatureError as e:
            raise TokenExpiredError("Token has expired") from e
        except jwt.InvalidTokenError as e:
            raise InvalidTokenError(f"Invalid token: {e}") from e

    def _generate_token(self, subject: str, expires_delta: timedelta, token_type: str) -> str:
        now = datetime.now(timezone.utc)
        payload = {
            "sub": subject,
            "iat": now,
            "exp": now + expires_delta,
            "type": token_type
        }
        return jwt.encode(payload, self._secret, algorithm=self._algorithm)


================================================
FILE: domain/services/source_config_extractor.py
================================================
from typing import List, Dict, Any
from domain.entities.source_config import SourceConfig

class SourceConfigExtractor:
    """
    Извлекает плоский список конфигураций источников из иерархического JSON.
    Учитывает как глобальные настройки (defaults), так и переопределения в окружениях.
    """
    def extract(self, raw_config: Dict[str, Any]) -> List[SourceConfig]:
        sources = []
        
        defaults = raw_config.get("defaults", {})
        for s in defaults.get("sources", []):
            sources.append(self._map_to_entity(s))
            
        environments = raw_config.get("environments", {})
        for env_name, env_data in environments.items():
            for s in env_data.get("sources", []):
                sources.append(self._map_to_entity(s, env_name))
                
        return sources

    def _map_to_entity(self, data: Dict[str, Any], env_name: str = None) -> SourceConfig:
        return SourceConfig(
            name=data.get("name"),
            path=data.get("path", ""),
            excluded_dir=data.get("excluded_dir", ""),
            file_mask=data.get("file_mask", "*.xml"),
            excluded_template=data.get("excluded_template", "{filename}_excluded.{ext}")
        )


================================================
FILE: domain/value_objects/__init__.py
================================================
[Empty file]


================================================
FILE: domain/value_objects/comparison_dto.py
================================================
from dataclasses import dataclass
from typing import List, Dict, Any, Optional
from enum import Enum

class OperationType(str, Enum):
    ADD = "add"
    UPDATE = "update"
    DELETE = "delete"

@dataclass
class ComparisonOperation:
    op: OperationType
    data: Dict[str, Any]
    record_id: Optional[int] = None  # Обязателен для UPDATE и DELETE

@dataclass
class BatchUpdateRequest:
    list_id: int
    version: int
    operations: List[ComparisonOperation]

@dataclass
class FullSyncRequest:
    list_id: int
    version: int
    records: List[Dict[str, Any]]

@dataclass
class UpdateResult:
    success: bool
    new_version: Optional[int] = None
    error: Optional[str] = None
    data_persisted: bool = False


================================================
FILE: domain/value_objects/etag.py
================================================
from dataclasses import dataclass

@dataclass(frozen=True)
class ETag:
    value: str

    def __str__(self) -> str:
        return self.value


================================================
FILE: domain/value_objects/exchange_action.py
================================================
from enum import Enum

class ExchangeAction(str, Enum):
    """Действие, выполняемое с файлом после успешного подтверждения (ACK) или отправки."""
    DELETE = "delete"
    MOVE = "move"


================================================
FILE: domain/value_objects/service_state.py
================================================
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class ServiceState:
    is_active: bool
    pid: Optional[int]
    status_text: str


================================================
FILE: infrastructure/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/file_system/file_system_operator.py
================================================
import os
import time
from pathlib import Path
from domain.ports.file_system_operator import FileSystemOperator

class LocalFileSystemOperator(FileSystemOperator):
    """
    Обеспечивает безопасное удаление и перемещение файлов.
    Удаление выполняется атомарно через предварительное перемещение в директорию-корзину (.trash).
    """
    def __init__(self, trash_dir: str = "/opt/xmlfilter/.trash"):
        self._trash_dir = Path(trash_dir)
        self._trash_dir.mkdir(parents=True, exist_ok=True)

    def delete_file(self, file_path: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
        
        trash_path = self._trash_dir / f"{path.name}.{os.getpid()}.{int(time.time())}"
        os.replace(path, trash_path)
        os.unlink(trash_path)

    def move_file(self, file_path: str, destination_dir: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
            
        dest = Path(destination_dir)
        dest.mkdir(parents=True, exist_ok=True)
        dest_path = dest / path.name
        os.replace(path, dest_path)


================================================
FILE: infrastructure/network/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/network/prometheus_health_check_client.py
================================================
import requests
from domain.ports.health_check_client import HealthCheckClient

class PrometheusHealthCheckClient(HealthCheckClient):
    """Проверка живости сервиса через опрос эндпоинта метрик."""

    def __init__(self, metrics_url: str):
        self._metrics_url = metrics_url

    def is_healthy(self, timeout_seconds: int = 5) -> bool:
        try:
            response = requests.get(self._metrics_url, timeout=timeout_seconds)
            return response.status_code == 200
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/network/rabbitmq_transport_gateway.py
================================================
import pika
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class RabbitMQTransportGateway(TransportGateway):
    """Публикация файлов в очередь RabbitMQ (AMQP)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        broker_url = profile.transport_config.get('broker_url')
        queue_name = profile.transport_config.get('queue_name')
        if not broker_url or not queue_name:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                file_content = f.read()
            
            params = pika.URLParameters(broker_url)
            connection = pika.BlockingConnection(params)
            channel = connection.channel()
            channel.queue_declare(queue=queue_name, durable=True)
            
            properties = pika.BasicProperties(
                headers={
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash, 
                    'file_name': Path(file.file_path).name
                },
                delivery_mode=2, # Персистентность сообщений
                content_type='application/xml'
            )
            
            channel.basic_publish(
                exchange='',
                routing_key=queue_name,
                body=file_content,
                properties=properties
            )
            connection.close()
            return True
        except pika.exceptions.AMQPError:
            return False


================================================
FILE: infrastructure/network/webhook_transport_gateway.py
================================================
import requests
from pathlib import Path
from domain.ports.transport_gateway import TransportGateway
from domain.entities.excluded_file import ExcludedFile
from domain.entities.export_profile import ExportProfile

class WebhookTransportGateway(TransportGateway):
    """Отправка файлов через HTTP POST (multipart/form-data)."""
    
    def send(self, file: ExcludedFile, profile: ExportProfile) -> bool:
        url = profile.transport_config.get('url')
        if not url:
            return False
        
        try:
            with open(file.file_path, 'rb') as f:
                files = {'file': (Path(file.file_path).name, f, 'application/xml')}
                data = {
                    'source_name': file.source_name, 
                    'file_hash': file.file_hash
                }
                response = requests.post(url, data=data, files=files, timeout=15)
                return 200 <= response.status_code < 300
        except requests.RequestException:
            return False


================================================
FILE: infrastructure/os/__init__.py
================================================
[Empty file]


================================================
FILE: infrastructure/os/signal_sender.py
================================================
import os
import signal
from pathlib import Path

class SignalSender:
    def __init__(self, pid_file_path: Path):
        self._pid_file_path = pid_file_path

    def send_sigusr1(self) -> None:
        if not self._pid_file_path.exists():
            raise FileNotFoundError(f"PID file not found: {self._pid_file_path}")
        
        with open(self._pid_file_path, 'r') as f:
            pid_str = f.read().strip()
            
        if not pid_str:
            raise ValueError("PID file is empty")
            
        pid = int(pid_str)
        os.kill(pid, signal.SIGUSR1)


================================================
FILE: infrastructure/os/systemd_service_controller.py
================================================
import os
import signal
import subprocess
from pathlib import Path
from typing import Optional

from domain.ports.service_controller import ServiceController
from domain.value_objects.service_state import ServiceState

class SystemdServiceController(ServiceController):
    """Управление жизненным циклом сервиса через systemd и прямую отправку сигналов."""

    def __init__(self, pid_file: Path, service_name: str):
        self._pid_file = pid_file
        self._service_name = service_name

    def get_status(self) -> ServiceState:
        pid = self._read_pid()
        if pid is None:
            return ServiceState(is_active=False, pid=None, status_text="inactive (no pid file)")
        
        if self._is_pid_alive(pid):
            return ServiceState(is_active=True, pid=pid, status_text="active")
        else:
            return ServiceState(is_active=False, pid=pid, status_text="failed (stale pid file)")

    def reload(self) -> None:
        """Отправляет SIGHUP для транзакционной перезагрузки конфигурации."""
        pid = self._read_pid()
        if pid is None or not self._is_pid_alive(pid):
            raise RuntimeError("Service is not running. Cannot send SIGHUP.")
        
        os.kill(pid, signal.SIGHUP)

    def restart(self) -> None:
        """Инициирует полную перезагрузку через systemctl."""
        result = subprocess.run(
            ['systemctl', 'restart', self._service_name],
            capture_output=True, text=True
        )
        if result.returncode != 0:
            raise RuntimeError(f"systemctl restart failed: {result.stderr}")

    def _read_pid(self) -> Optional[int]:
        if not self._pid_file.exists():
            return None
        try:
            with open(self._pid_file, 'r') as f:
                return int(f.read().strip())
        except (ValueError, IOError):
            return None

    def _is_pid_alive(self, pid: int) -> bool:
        try:
            os.kill(pid, 0)
            return True
        except OSError:
            return False


================================================
FILE: infrastructure/scheduler/background_scheduler.py
================================================
import threading
import logging

class BackgroundScheduler:
    """
    Инкапсулирует фоновый поток для периодического запуска Use Case.
    Использует threading.Event для корректного завершения (graceful shutdown).
    """
    def __init__(self, use_case, interval_seconds: int = 10):
        self._use_case = use_case
        self._interval = interval_seconds
        self._stop_event = threading.Event()
        self._thread = None
        self._logger = logging.getLogger(__name__)

    def start(self):
        if self._thread and self._thread.is_alive():
            return
        self._stop_event.clear()
        self._thread = threading.Thread(target=self._run, daemon=True, name="PushDispatcher")
        self._thread.start()
        self._logger.info(f"Background scheduler started (interval: {self._interval}s)")

    def stop(self):
        self._stop_event.set()
        if self._thread:
            self._thread.join(timeout=5)
        self._logger.info("Background scheduler stopped")

    def _run(self):
        while not self._stop_event.is_set():
            try:
                count = self._use_case.execute()
                if count > 0:
                    self._logger.info(f"Push dispatcher processed {count} files")
            except Exception as e:
                self._logger.exception(f"Error in background dispatch loop: {e}")
            
            # Ожидание с возможностью прерывания через stop_event
            self._stop_event.wait(self._interval)


================================================
FILE: infrastructure/security/hmac_token_provider.py
================================================
import hmac
import hashlib
import json
import base64
import time
from domain.ports.token_provider import TokenProvider

class HmacTokenProvider(TokenProvider):
    """
    Генерация и валидация токенов на основе HMAC-SHA256.
    Используется для подписывания ссылок на скачивание и ACK-запросов.
    """
    def __init__(self, secret: str, ttl_seconds: int = 3600):
        self._secret = secret.encode('utf-8')
        self._ttl = ttl_seconds

    def generate_token(self, payload: dict) -> str:
        payload['exp'] = int(time.time()) + self._ttl
        data = json.dumps(payload, sort_keys=True).encode('utf-8')
        signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
        
        token_data = {
            'payload': base64.urlsafe_b64encode(data).decode('utf-8'),
            'signature': signature
        }
        return base64.urlsafe_b64encode(json.dumps(token_data).encode('utf-8')).decode('utf-8')

    def validate_token(self, token: str) -> dict:
        try:
            token_data = json.loads(base64.urlsafe_b64decode(token.encode('utf-8')))
            payload_b64 = token_data['payload']
            signature = token_data['signature']
            
            data = base64.urlsafe_b64decode(payload_b64.encode('utf-8'))
            expected_signature = hmac.new(self._secret, data, hashlib.sha256).hexdigest()
            
            if not hmac.compare_digest(signature, expected_signature):
                raise ValueError("Invalid signature")
                
            payload = json.loads(data)
            if payload.get('exp', 0) < time.time():
                raise ValueError("Token expired")
                
            return payload
        except Exception as e:
            raise ValueError(f"Invalid token: {e}")


================================================
FILE: scripts/create_admin.py
================================================
import os
import bcrypt
from pathlib import Path
from dotenv import load_dotenv

from datasource.database import Database
from datasource.sqlite.sqlite_user_repository import SqliteUserRepository
from domain.entities.user import User

def create_admin_user():
    load_dotenv()
    db_path = Path(os.getenv('DATABASE_PATH', './data/app.db'))
    
    # Инициализация БД и репозитория
    db = Database(db_path)
    user_repo = SqliteUserRepository(db)

    username = "admin"
    password = "admin"

    password_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password_bytes, salt).decode('utf-8')

    user = User(username=username, password_hash=hashed_password)
    user_repo.save_user(user)
    
    print(f"Пользователь '{username}' успешно создан/обновлен в SQLite.")
    print(f"База данных: {db_path.resolve()}")

if __name__ == "__main__":
    create_admin_user()


================================================
FILE: web/__init__.py
================================================
[Empty file]


================================================
FILE: web/app.py
================================================
import logging
import atexit
from flask import Flask, jsonify, render_template
from di.container import Container
from web.controller.auth_controller import AuthController, auth_bp
from web.controller.config_controller import ConfigController, config_bp
from web.controller.service_controller import ServiceController, service_bp
from web.controller.export_controller import ExportController, export_bp
from web.middleware.jwt_auth import create_jwt_middleware
from web.controller.comparison_controller import ComparisonController, comparison_bp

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
        get_config_use_case=container.get_configuration_use_case(),
        update_config_use_case=container.update_configuration_use_case()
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
    
    swagger_config = {
        "headers": [],
        "specs": [
            {
                "endpoint": "apispec",
                "route": "/apispec.json",
                "rule_filter": lambda rule: True,
                "model_filter": lambda tag: True,
            }
        ],
        "static_url_path": "/flasgger_static",
        "swagger_ui": True,
        "specs_route": "/apidocs/"
    }
    
    swagger_template = {
        "info": {
            "title": "XmlFilter Control Plane API",
            "description": "REST API для управления конфигурацией, списками сравнения и обменом данными.",
            "version": "1.0.0"
        },
        "securityDefinitions": {
            "Bearer": {
                "type": "apiKey",
                "name": "Authorization",
                "in": "header",
                "description": "JWT Authorization header. Example: 'Bearer {token}'"
            }
        },
        "security": [{"Bearer": []}]
    }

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


================================================
FILE: web/controller/__init__.py
================================================
[Empty file]


================================================
FILE: web/controller/auth_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.authenticate_user import AuthenticateUserUseCase, AuthenticationError
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

auth_bp = Blueprint('auth', __name__, url_prefix='/api/v1/auth')

class AuthController:
    def __init__(self, authenticate_use_case: AuthenticateUserUseCase, jwt_provider: JwtTokenProvider):
        self._authenticate_use_case = authenticate_use_case
        self._jwt_provider = jwt_provider

    def register_routes(self):
        @auth_bp.route('/login', methods=['POST'])
        def login():
            data = request.get_json()
            if not data or 'username' not in data or 'password' not in data:
                return jsonify({"error": "Username and password are required"}), 400
            
            try:
                dto = self._authenticate_use_case.execute(data['username'], data['password'])
                return jsonify({
                    "access_token": dto.access_token,
                    "refresh_token": dto.refresh_token
                }), 200
            except AuthenticationError as e:
                return jsonify({"error": str(e)}), 401

        @auth_bp.route('/refresh', methods=['POST'])
        def refresh():
            data = request.get_json()
            if not data or 'refresh_token' not in data:
                return jsonify({"error": "Refresh token is required"}), 400
            
            try:
                payload = self._jwt_provider.decode_token(data['refresh_token'])
                if payload.get('type') != 'refresh':
                    return jsonify({"error": "Invalid token type"}), 401
                
                username = payload.get('sub')
                new_access = self._jwt_provider.generate_access_token(subject=username)
                new_refresh = self._jwt_provider.generate_refresh_token(subject=username)
                
                return jsonify({
                    "access_token": new_access,
                    "refresh_token": new_refresh
                }), 200
            except TokenExpiredError:
                return jsonify({"error": "Refresh token expired"}), 401
            except InvalidTokenError:
                return jsonify({"error": "Invalid refresh token"}), 401


================================================
FILE: web/controller/comparison_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.update_comparison_list import UpdateComparisonListOrchestrator
from application.use_cases.get_comparison_records import GetComparisonRecordsUseCase
from domain.ports.comparison_repository import ComparisonRepository
from domain.value_objects.comparison_dto import BatchUpdateRequest, ComparisonOperation, OperationType

comparison_bp = Blueprint('comparison', __name__, url_prefix='/api/v1/comparison')

class ComparisonController:
    def __init__(
        self,
        orchestrator: UpdateComparisonListOrchestrator,
        get_records_uc: GetComparisonRecordsUseCase,
        comparison_repo: ComparisonRepository
    ):
        self._orchestrator = orchestrator
        self._get_records_uc = get_records_uc
        self._comparison_repo = comparison_repo

    def register_routes(self):
        @comparison_bp.route('/lists', methods=['GET'])
        def get_lists():
            lists = self._comparison_repo.get_all_lists()
            return jsonify([
                {"id": l.id, "db_path": l.db_path, "serial_version": l.serial_version}
                for l in lists
            ]), 200

        @comparison_bp.route('/records/<int:list_id>', methods=['GET'])
        def get_records(list_id):
            records = self._get_records_uc.execute(list_id)
            return jsonify([
                {"id": r.id, "list_id": r.list_id, "data": r.data, "record_version": r.record_version}
                for r in records
            ]), 200

        @comparison_bp.route('/version/<int:list_id>', methods=['GET'])
        def get_version(list_id):
            lst = self._comparison_repo.get_list_by_id(list_id)
            if not lst:
                return jsonify({"error": "List not found"}), 404
            return jsonify({"list_id": list_id, "serial_version": lst.serial_version}), 200

        @comparison_bp.route('/batch', methods=['POST'])
        def apply_batch():
            data = request.get_json()
            if not data or 'list_id' not in data or 'operations' not in data:
                return jsonify({"error": "Invalid payload"}), 400

            try:
                operations = []
                for op_data in data['operations']:
                    op_type = OperationType(op_data['op'])
                    operations.append(ComparisonOperation(
                        op=op_type,
                        data=op_data.get('data', {}),
                        record_id=op_data.get('record_id')
                    ))
                
                batch_request = BatchUpdateRequest(
                    list_id=data['list_id'],
                    version=data.get('version', 0),
                    operations=operations
                )
            except (ValueError, KeyError) as e:
                return jsonify({"error": f"Invalid operation format: {str(e)}"}), 400

            result = self._orchestrator.execute(batch_request)
            
            if result.success:
                return jsonify({
                    "status": "success",
                    "new_version": result.new_version,
                    "message": result.error or "Applied successfully"
                }), 200
            else:
                return jsonify({"status": "failed", "error": result.error}), 400


================================================
FILE: web/controller/config_controller.py
================================================
from flask import Blueprint, request, jsonify
from application.use_cases.get_configuration import GetConfigurationUseCase
from application.use_cases.update_configuration import UpdateConfigurationUseCase
from datasource.file_system.file_config_repository import ConfigConcurrencyError
from domain.services.config_validator import ConfigValidationError

config_bp = Blueprint('config', __name__, url_prefix='/api/v1/config')

class ConfigController:
    def __init__(self, get_config_use_case: GetConfigurationUseCase, update_config_use_case: UpdateConfigurationUseCase):
        self._get_config_use_case = get_config_use_case
        self._update_config_use_case = update_config_use_case

    def register_routes(self):
        @config_bp.route('', methods=['GET'])
        def get_config():
            dto = self._get_config_use_case.execute()
            response = jsonify(dto.config)
            response.headers['ETag'] = dto.etag
            return response, 200

        @config_bp.route('', methods=['PATCH'])
        def update_config():
            patch = request.get_json()
            if not isinstance(patch, list):
                return jsonify({"error": "Payload must be a JSON Patch array"}), 400
            
            base_etag = request.headers.get('If-Match')
            if not base_etag:
                return jsonify({"error": "If-Match header is required"}), 400
            
            try:
                dto = self._update_config_use_case.execute(patch, base_etag)
                response = jsonify(dto.config)
                response.headers['ETag'] = dto.etag
                return response, 200
            except ConfigConcurrencyError as e:
                return jsonify({"error": str(e)}), 409
            except ConfigValidationError as e:
                return jsonify({"error": str(e)}), 400
            except ValueError as e:
                return jsonify({"error": str(e)}), 409


================================================
FILE: web/controller/export_controller.py
================================================
from flask import Blueprint, request, jsonify, send_file
from application.use_cases.generate_export_manifest import GenerateExportManifestUseCase
from application.use_cases.serve_file_by_token import ServeFileByTokenUseCase
from application.use_cases.process_acknowledgment import ProcessAcknowledgmentUseCase
from domain.ports.export_config_repository import ExportConfigRepository
from domain.entities.export_profile import ExportProfile
from domain.value_objects.exchange_action import ExchangeAction

export_bp = Blueprint('export', __name__, url_prefix='/api/v1/export')

class ExportController:
    def __init__(
        self,
        generate_manifest_uc: GenerateExportManifestUseCase,
        serve_file_uc: ServeFileByTokenUseCase,
        process_ack_uc: ProcessAcknowledgmentUseCase,
        export_config_repo: ExportConfigRepository
    ):
        self._generate_manifest_uc = generate_manifest_uc
        self._serve_file_uc = serve_file_uc
        self._process_ack_uc = process_ack_uc
        self._export_config_repo = export_config_repo

    def register_routes(self):
        # =====================================================================
        # Pull-модель: Манифест, Скачивание, Подтверждение (ACK)
        # =====================================================================

        @export_bp.route('/manifest', methods=['GET'])
        def get_manifest():
            """
            Возвращает список исключенных файлов и токены для их скачивания/ACK.
            Требует JWT-аутентификации.
            """
            dto = self._generate_manifest_uc.execute()
            files_data = [
                {
                    "file_path": f.file_path,
                    "source_name": f.source_name,
                    "size_bytes": f.size_bytes,
                    "file_hash": f.file_hash,
                    "download_token": f.download_token,
                    "ack_token": f.ack_token
                }
                for f in dto.files
            ]
            return jsonify({"files": files_data, "total_count": dto.total_count}), 200

        @export_bp.route('/download', methods=['GET'])
        def download_file():
            """
            Отдает файл по HMAC-токену.
            Не требует JWT-аутентификации (защищен самим фактом валидности токена).
            """
            token = request.args.get('token')
            if not token:
                return jsonify({"error": "Query parameter 'token' is required"}), 400
            
            try:
                file_path = self._serve_file_uc.execute(token)
                return send_file(file_path, as_attachment=True)
            except ValueError as e:
                return jsonify({"error": str(e)}), 401
            except FileNotFoundError:
                return jsonify({"error": "File not found or already processed"}), 404

        @export_bp.route('/ack', methods=['POST'])
        def acknowledge():
            """
            Подтверждение получения файла. Инициирует физическое удаление или перемещение.
            Не требует JWT-аутентификации.
            """
            token = None
            if request.is_json and 'token' in request.json:
                token = request.json['token']
            else:
                token = request.headers.get('X-ACK-Token')
            
            if not token:
                return jsonify({"error": "Token is required (in JSON body or X-ACK-Token header)"}), 400
                
            try:
                self._process_ack_uc.execute(token)
                return jsonify({"message": "Acknowledged successfully"}), 200
            except ValueError as e:
                return jsonify({"error": str(e)}), 401

        # =====================================================================
        # Управление профилями обмена (CRUD)
        # =====================================================================

        @export_bp.route('/profiles', methods=['GET'])
        def get_profiles():
            """Возвращает все настроенные профили обмена. Требует JWT."""
            profiles = self._export_config_repo.get_all_profiles()
            profiles_data = [
                {
                    "id": p.id,
                    "source_name": p.source_name,
                    "transport_type": p.transport_type,
                    "transport_config": p.transport_config,
                    "ack_action": p.ack_action.value
                }
                for p in profiles
            ]
            return jsonify(profiles_data), 200

        @export_bp.route('/profiles', methods=['POST'])
        def save_profile():
            """Создает или обновляет профиль обмена. Требует JWT."""
            data = request.get_json()
            if not data:
                return jsonify({"error": "Invalid JSON payload"}), 400
            
            try:
                action = ExchangeAction(data.get('ack_action', 'delete'))
            except ValueError:
                return jsonify({"error": f"Invalid ack_action. Allowed: {[e.value for e in ExchangeAction]}"}), 400

            profile = ExportProfile(
                id=data.get('id'),
                source_name=data.get('source_name'),
                transport_type=data.get('transport_type'),
                transport_config=data.get('transport_config', {}),
                ack_action=action
            )
            
            if not profile.source_name or not profile.transport_type:
                return jsonify({"error": "Fields 'source_name' and 'transport_type' are required"}), 400

            profile_id = self._export_config_repo.save_profile(profile)
            return jsonify({"id": profile_id, "message": "Profile saved successfully"}), 200

        @export_bp.route('/profiles/<int:profile_id>', methods=['DELETE'])
        def delete_profile(profile_id):
            """Удаляет профиль обмена. Требует JWT."""
            self._export_config_repo.delete_profile(profile_id)
            return jsonify({"message": "Profile deleted successfully"}), 200


================================================
FILE: web/controller/service_controller.py
================================================
from flask import Blueprint, jsonify
from application.use_cases.get_service_status import GetServiceStatusUseCase
from application.use_cases.restart_service import RestartServiceUseCase

service_bp = Blueprint('service', __name__, url_prefix='/api/v1/service')

class ServiceController:
    def __init__(self, get_status_use_case: GetServiceStatusUseCase, restart_use_case: RestartServiceUseCase):
        self._get_status_use_case = get_status_use_case
        self._restart_use_case = restart_use_case

    def register_routes(self):
        @service_bp.route('/status', methods=['GET'])
        def get_status():
            dto = self._get_status_use_case.execute()
            return jsonify({
                "is_active": dto.is_active,
                "pid": dto.pid,
                "status_text": dto.status_text
            }), 200

        @service_bp.route('/restart', methods=['POST'])
        def restart():
            try:
                self._restart_use_case.execute()
                return jsonify({"message": "Service restart initiated"}), 200
            except Exception as e:
                return jsonify({"error": str(e)}), 500


================================================
FILE: web/middleware/__init__.py
================================================
[Empty file]


================================================
FILE: web/middleware/jwt_auth.py
================================================
from flask import request, jsonify, g
from domain.services.jwt_provider import JwtTokenProvider, TokenExpiredError, InvalidTokenError

def create_jwt_middleware(jwt_provider: JwtTokenProvider):
    def middleware():
        # 1. Исключаем публичные эндпоинты аутентификации
        if request.blueprint == 'auth':
            return None
            
        # 2. Исключаем эндпоинты обмена, защищенные HMAC-токенами
        if request.blueprint == 'export' and request.path in [
            '/api/v1/export/download', 
            '/api/v1/export/ack'
        ]:
            return None
            
        # 3. Проверка JWT для всех остальных защищенных эндпоинтов
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({"error": "Missing or invalid Authorization header"}), 401
        
        token = auth_header.split(' ')[1]
        try:
            payload = jwt_provider.decode_token(token)
            if payload.get('type') != 'access':
                return jsonify({"error": "Invalid token type"}), 401
            
            g.current_user = payload.get('sub')
        except TokenExpiredError:
            return jsonify({"error": "Token has expired"}), 401
        except InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401
            
        return None

    return middleware


================================================
FILE: web/static/css/style.css
================================================
/* Tabs */
.tabs { display: flex; background: #34495e; padding: 0 20px; }
.tab-btn { background: none; border: none; color: #bdc3c7; padding: 15px 20px; cursor: pointer; font-size: 1em; border-bottom: 3px solid transparent; }
.tab-btn.active { color: #fff; border-bottom: 3px solid #3498db; }
.tab-btn:hover { color: #fff; }

.tab-content { display: none; padding: 20px; }
.tab-content.active { display: block; }

.tab-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }

/* Tables */
table { width: 100%; border-collapse: collapse; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
th { background: #f8f9fa; font-weight: bold; }
tr:hover { background: #f1f1f1; }

/* Forms & Modals */
#profile-form-container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px; border: 1px solid #3498db; }
.form-actions { margin-top: 20px; display: flex; gap: 10px; justify-content: flex-end; }

/* Badges */
.badge { padding: 4px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; color: #fff; }
.badge-pull { background: #9b59b6; }
.badge-push { background: #e67e22; }
.badge-delete { background: #e74c3c; }
.badge-move { background: #2ecc71; }

textarea { width: 100%; font-family: monospace; font-size: 0.9em; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
#record-form-container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-top: 20px; border: 1px solid #e67e22; }


================================================
FILE: web/static/js/api.js
================================================
class ApiClient {
    constructor() {
        this.baseUrl = '/api/v1';
        this.accessToken = localStorage.getItem('access_token');
    }

    setTokens(access, refresh) {
        this.accessToken = access;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
    }

    clearTokens() {
        this.accessToken = null;
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
        
        if (this.accessToken) {
            headers['Authorization'] = `Bearer ${this.accessToken}`;
        }

        try {
            const response = await fetch(url, { ...options, headers });
            
            if (response.status === 401) {
                // Попытка обновить токен
                const refreshed = await this._tryRefresh();
                if (refreshed) {
                    headers['Authorization'] = `Bearer ${this.accessToken}`;
                    return fetch(url, { ...options, headers });
                }
                throw new Error('Unauthorized');
            }
            return response;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async _tryRefresh() {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) return false;

        try {
            const res = await fetch(`${this.baseUrl}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh_token: refreshToken })
            });
            if (res.ok) {
                const data = await res.json();
                this.setTokens(data.access_token, data.refresh_token);
                return true;
            }
        } catch (e) { /* ignore */ }
        return false;
    }
}

export const api = new ApiClient();


================================================
FILE: web/static/js/comparison-api.js
================================================
import { api } from './api.js';

class ComparisonApiClient {
    async getLists() {
        const res = await api.request('/comparison/lists');
        if (!res.ok) throw new Error('Failed to fetch lists');
        return res.json();
    }

    async getRecords(listId) {
        const res = await api.request(`/comparison/records/${listId}`);
        if (!res.ok) throw new Error('Failed to fetch records');
        return res.json();
    }

    async getVersion(listId) {
        const res = await api.request(`/comparison/version/${listId}`);
        if (!res.ok) throw new Error('Failed to fetch version');
        return res.json();
    }

    async applyBatch(listId, version, operations) {
        const res = await api.request('/comparison/batch', {
            method: 'POST',
            body: JSON.stringify({ list_id: listId, version, operations })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || 'Batch apply failed');
        }
        return res.json();
    }
}

export const comparisonApi = new ComparisonApiClient();


================================================
FILE: web/static/js/comparison-manager.js
================================================
import { comparisonApi } from './comparison-api.js';

export class ComparisonManager {
    constructor() {
        this.listSelect = document.getElementById('comparison-list-select');
        this.recordsContainer = document.getElementById('comparison-records-container');
        this.formContainer = document.getElementById('record-form-container');
        this.form = document.getElementById('record-form');
        this.versionBadge = document.getElementById('current-version');
        
        this.currentListId = null;
        this.currentVersion = 0;

        this._bindEvents();
    }

    _bindEvents() {
        document.getElementById('btn-refresh-lists').addEventListener('click', () => this.loadLists());
        this.listSelect.addEventListener('change', (e) => this._onListSelected(e.target.value));
        
        document.getElementById('btn-cancel-record').addEventListener('click', () => this._hideForm());
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._saveRecord();
        });
    }

    async loadLists() {
        try {
            const lists = await comparisonApi.getLists();
            this.listSelect.innerHTML = '<option value="">-- Select List --</option>';
            lists.forEach(l => {
                const opt = document.createElement('option');
                opt.value = l.id;
                opt.textContent = `${l.db_path} (v${l.serial_version})`;
                this.listSelect.appendChild(opt);
            });
        } catch (e) {
            console.error(e);
        }
    }

    async _onListSelected(listId) {
        if (!listId) {
            this.recordsContainer.innerHTML = '';
            this.versionBadge.textContent = '';
            return;
        }
        this.currentListId = parseInt(listId);
        await this._loadRecords();
    }

    async _loadRecords() {
        this.recordsContainer.innerHTML = '<p>Loading...</p>';
        try {
            const [records, versionData] = await Promise.all([
                comparisonApi.getRecords(this.currentListId),
                comparisonApi.getVersion(this.currentListId)
            ]);
            
            this.currentVersion = versionData.serial_version;
            this.versionBadge.textContent = `Version: ${this.currentVersion}`;
            this._renderRecords(records);
        } catch (e) {
            this.recordsContainer.innerHTML = `<p class="error-msg">${e.message}</p>`;
        }
    }

    _renderRecords(records) {
        if (records.length === 0) {
            this.recordsContainer.innerHTML = '<p>No records found. <button class="btn-primary" onclick="window.comparisonManager.showAddForm()">Add First Record</button></p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>ID</th><th>Data (JSON)</th><th>Version</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const r of records) {
            const dataStr = JSON.stringify(r.data, null, 2);
            const preview = dataStr.length > 50 ? dataStr.substring(0, 50) + '...' : dataStr;
            
            html += `<tr>
                <td>${r.id}</td>
                <td><code title="${this._escapeHtml(dataStr)}">${this._escapeHtml(preview)}</code></td>
                <td>${r.record_version}</td>
                <td>
                    <button class="btn-warning" onclick="window.comparisonManager.showEditForm(${r.id}, '${this._escapeHtml(dataStr).replace(/'/g, "\\'")}')">Edit</button>
                    <button class="btn-danger" onclick="window.comparisonManager.deleteRecord(${r.id})">Delete</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        html += '<button class="btn-primary" style="margin-top:10px;" onclick="window.comparisonManager.showAddForm()">Add Record</button>';
        this.recordsContainer.innerHTML = html;
    }

    showAddForm() {
        document.getElementById('record-form-title').textContent = 'New Record';
        document.getElementById('record-id').value = '';
        document.getElementById('record-data').value = '{}';
        this.formContainer.classList.remove('hidden');
    }

    showEditForm(recordId, dataStr) {
        document.getElementById('record-form-title').textContent = `Edit Record #${recordId}`;
        document.getElementById('record-id').value = recordId;
        document.getElementById('record-data').value = dataStr;
        this.formContainer.classList.remove('hidden');
    }

    _hideForm() {
        this.formContainer.classList.add('hidden');
        this.form.reset();
    }

    async _saveRecord() {
        const recordId = document.getElementById('record-id').value;
        const dataStr = document.getElementById('record-data').value;
        
        let dataObj;
        try {
            dataObj = JSON.parse(dataStr);
        } catch (e) {
            alert('Invalid JSON format in Data field');
            return;
        }

        const operations = [];
        if (recordId) {
            operations.push({ op: 'update', record_id: parseInt(recordId), data: dataObj });
        } else {
            operations.push({ op: 'add', data: dataObj });
        }

        try {
            const result = await comparisonApi.applyBatch(this.currentListId, this.currentVersion, operations);
            alert(`Success! New version: ${result.new_version}. ${result.message || ''}`);
            this._hideForm();
            await this._loadRecords(); // Refresh table and version badge
        } catch (e) {
            alert('Error: ' + e.message);
        }
    }

    async deleteRecord(recordId) {
        if (!confirm('Delete this record?')) return;
        
        const operations = [{ op: 'delete', record_id: recordId }];
        try {
            await comparisonApi.applyBatch(this.currentListId, this.currentVersion, operations);
            await this._loadRecords();
        } catch (e) {
            alert('Error: ' + e.message);
        }
    }

    _escapeHtml(text) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}


================================================
FILE: web/static/js/export-api.js
================================================
import { api } from './api.js';

class ExportApiClient {
    // Profiles CRUD
    async getProfiles() {
        const res = await api.request('/export/profiles');
        if (!res.ok) throw new Error('Failed to fetch profiles');
        return res.json();
    }

    async saveProfile(profileData) {
        const res = await api.request('/export/profiles', {
            method: 'POST',
            body: JSON.stringify(profileData)
        });
        if (!res.ok) throw new Error('Failed to save profile');
        return res.json();
    }

    async deleteProfile(id) {
        const res = await api.request(`/export/profiles/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete profile');
    }

    // Manifest
    async getManifest() {
        const res = await api.request('/export/manifest');
        if (!res.ok) throw new Error('Failed to fetch manifest');
        return res.json();
    }

    async acknowledge(token) {
        const res = await api.request('/export/ack', {
            method: 'POST',
            body: JSON.stringify({ token })
        });
        if (!res.ok) throw new Error('Failed to send ACK');
    }
}

export const exportApi = new ExportApiClient();


================================================
FILE: web/static/js/export-manifest.js
================================================
import { exportApi } from './export-api.js';

export class ManifestManager {
    constructor() {
        this.container = document.getElementById('manifest-container');
        document.getElementById('btn-refresh-manifest').addEventListener('click', () => this.loadManifest());
    }

    async loadManifest() {
        this.container.innerHTML = '<p>Loading manifest...</p>';
        try {
            const data = await exportApi.getManifest();
            this._renderTable(data.files);
        } catch (e) {
            this.container.innerHTML = `<p class="error-msg">Failed to load manifest: ${e.message}</p>`;
        }
    }

    _renderTable(files) {
        if (!files || files.length === 0) {
            this.container.innerHTML = '<p>No excluded files found in monitored directories.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>File Path</th><th>Size</th><th>Hash</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const f of files) {
            const sizeKb = (f.size_bytes / 1024).toFixed(2);
            const downloadUrl = `/api/v1/export/download?token=${encodeURIComponent(f.download_token)}`;
            
            html += `<tr>
                <td>${f.source_name}</td>
                <td><code>${f.file_path}</code></td>
                <td>${sizeKb} KB</td>
                <td><code title="${f.file_hash}">${f.file_hash.substring(0, 8)}...</code></td>
                <td>
                    <a href="${downloadUrl}" target="_blank" class="btn-primary" style="text-decoration:none; display:inline-block; margin-right:5px;">Download</a>
                    <button class="btn-warning" onclick="window.manifestManager.acknowledge('${f.ack_token}')">ACK (Delete/Move)</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    async acknowledge(token) {
        if (!confirm('Confirm receipt? The file will be deleted or moved according to the profile.')) return;
        try {
            await exportApi.acknowledge(token);
            this.loadManifest(); // Refresh list
        } catch (e) {
            alert('ACK failed: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/export-profiles.js
================================================
import { exportApi } from './export-api.js';

export class ProfilesManager {
    constructor() {
        this.container = document.getElementById('profiles-container');
        this.formContainer = document.getElementById('profile-form-container');
        this.form = document.getElementById('profile-form');
        this._bindEvents();
    }

    _bindEvents() {
        document.getElementById('btn-add-profile').addEventListener('click', () => this._showForm());
        document.getElementById('btn-cancel-profile').addEventListener('click', () => this._hideForm());
        document.getElementById('profile-action').addEventListener('change', (e) => {
            document.getElementById('move-config').classList.toggle('hidden', e.target.value !== 'move');
        });
        document.getElementById('profile-transport').addEventListener('change', (e) => this._renderTransportFields(e.target.value));
        
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._saveProfile();
        });
    }

    async loadProfiles() {
        try {
            const profiles = await exportApi.getProfiles();
            this._renderTable(profiles);
        } catch (e) {
            console.error(e);
        }
    }

    _renderTable(profiles) {
        if (profiles.length === 0) {
            this.container.innerHTML = '<p>No transport profiles configured.</p>';
            return;
        }

        let html = `<table>
            <thead><tr><th>Source</th><th>Transport</th><th>ACK Action</th><th>Config</th><th>Actions</th></tr></thead>
            <tbody>`;
        
        for (const p of profiles) {
            const transportBadge = p.transport_type === 'pull' ? 'badge-pull' : 'badge-push';
            const actionBadge = p.ack_action === 'delete' ? 'badge-delete' : 'badge-move';
            
            html += `<tr>
                <td>${p.source_name}</td>
                <td><span class="badge ${transportBadge}">${p.transport_type.toUpperCase()}</span></td>
                <td><span class="badge ${actionBadge}">${p.ack_action.toUpperCase()}</span></td>
                <td><code>${JSON.stringify(p.transport_config)}</code></td>
                <td>
                    <button class="btn-danger" onclick="window.profilesManager.deleteProfile(${p.id})">Delete</button>
                </td>
            </tr>`;
        }
        html += '</tbody></table>';
        this.container.innerHTML = html;
    }

    _showForm(profile = null) {
        this.formContainer.classList.remove('hidden');
        document.getElementById('profile-id').value = profile ? profile.id : '';
        document.getElementById('profile-source').value = profile ? profile.source_name : '';
        document.getElementById('profile-transport').value = profile ? profile.transport_type : 'pull';
        document.getElementById('profile-action').value = profile ? profile.ack_action : 'delete';
        
        this._renderTransportFields(profile ? profile.transport_type : 'pull', profile ? profile.transport_config : {});
        
        if (profile && profile.ack_action === 'move') {
            document.getElementById('move-config').classList.remove('hidden');
            document.getElementById('profile-archive-dir').value = profile.transport_config.archive_dir || '';
        } else {
            document.getElementById('move-config').classList.add('hidden');
        }
    }

    _hideForm() {
        this.formContainer.classList.add('hidden');
        this.form.reset();
    }

    _renderTransportFields(type, config = {}) {
        const container = document.getElementById('transport-config-fields');
        container.innerHTML = '';

        if (type === 'webhook') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Webhook URL:</label>
                    <input type="text" id="cfg-url" value="${config.url || ''}" required>
                </div>`;
        } else if (type === 'rabbitmq') {
            container.innerHTML = `
                <div class="field-row">
                    <label>Broker URL:</label>
                    <input type="text" id="cfg-broker" value="${config.broker_url || ''}" placeholder="amqp://guest:guest@localhost:5672/" required>
                </div>
                <div class="field-row">
                    <label>Queue Name:</label>
                    <input type="text" id="cfg-queue" value="${config.queue_name || ''}" required>
                </div>`;
        }
    }

    async _saveProfile() {
        const id = document.getElementById('profile-id').value;
        const source = document.getElementById('profile-source').value;
        const transport = document.getElementById('profile-transport').value;
        const action = document.getElementById('profile-action').value;
        
        let transportConfig = {};
        if (transport === 'webhook') {
            transportConfig.url = document.getElementById('cfg-url').value;
        } else if (transport === 'rabbitmq') {
            transportConfig.broker_url = document.getElementById('cfg-broker').value;
            transportConfig.queue_name = document.getElementById('cfg-queue').value;
        }
        
        if (action === 'move') {
            transportConfig.archive_dir = document.getElementById('profile-archive-dir').value;
        }

        const payload = {
            id: id ? parseInt(id) : null,
            source_name: source,
            transport_type: transport,
            transport_config: transportConfig,
            ack_action: action
        };

        try {
            await exportApi.saveProfile(payload);
            this._hideForm();
            this.loadProfiles();
        } catch (e) {
            alert('Error saving profile: ' + e.message);
        }
    }

    async deleteProfile(id) {
        if (!confirm('Delete this profile?')) return;
        try {
            await exportApi.deleteProfile(id);
            this.loadProfiles();
        } catch (e) {
            alert('Error deleting profile: ' + e.message);
        }
    }
}


================================================
FILE: web/static/js/main.js
================================================
import { UIController } from './ui.js';
import { api } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    // Проверка наличия токена при загрузке
    if (api.accessToken) {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
    }
    
    // Инициализация UI
    new UIController();
});


================================================
FILE: web/static/js/patch-generator.js
================================================
// Генерация JSON Patch (RFC 6902)
export function generatePatch(original, modified, basePath = '') {
    const patch = [];

    function compare(obj1, obj2, path) {
        if (obj1 === obj2) return;

        if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
            if (obj1 !== obj2) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        if (Array.isArray(obj1) && Array.isArray(obj2)) {
            // Упрощенная обработка массивов: пересоздание целиком при изменении
            // Для продакшена требуется более сложный алгоритм с diff'ом элементов
            if (JSON.stringify(obj1) !== JSON.stringify(obj2)) {
                patch.push({ op: 'replace', path: path, value: obj2 });
            }
            return;
        }

        const keys1 = Object.keys(obj1);
        const keys2 = Object.keys(obj2);

        // Проверка удаленных ключей
        for (const key of keys1) {
            if (!keys2.includes(key)) {
                patch.push({ op: 'remove', path: `${path}/${escapeJsonPointer(key)}` });
            }
        }

        // Проверка добавленных и измененных ключей
        for (const key of keys2) {
            const newPath = `${path}/${escapeJsonPointer(key)}`;
            if (!keys1.includes(key)) {
                patch.push({ op: 'add', path: newPath, value: obj2[key] });
            } else {
                compare(obj1[key], obj2[key], newPath);
            }
        }
    }

    compare(original, modified, basePath);
    return patch;
}

function escapeJsonPointer(str) {
    return String(str).replace(/~/g, '~0').replace(/\//g, '~1');
}


================================================
FILE: web/static/js/schema-renderer.js
================================================
import { state } from './state.js';

// Упрощенный рендерер, адаптированный под структуру config.json
export class SchemaRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(config) {
        this.container.innerHTML = '';
        this.container.appendChild(this._renderObject(config, '', 'root'));
    }

    _renderObject(obj, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = title || 'Configuration';
        group.appendChild(header);

        for (const [key, value] of Object.entries(obj)) {
            const currentPath = path ? `${path}.${key}` : key;
            
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                // Рекурсия для вложенных объектов
                const subGroup = this._renderObject(value, currentPath, key);
                group.appendChild(subGroup);
            } else if (Array.isArray(value)) {
                group.appendChild(this._renderArray(value, currentPath, key));
            } else {
                group.appendChild(this._renderPrimitive(value, currentPath, key));
            }
        }
        return group;
    }

    _renderArray(arr, path, title) {
        const group = document.createElement('div');
        group.className = 'field-group';
        
        const header = document.createElement('h3');
        header.textContent = `${title} (Array)`;
        group.appendChild(header);

        const listContainer = document.createElement('div');
        
        arr.forEach((item, index) => {
            const itemPath = `${path}.${index}`;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'array-item';
            
            if (typeof item === 'object' && item !== null) {
                itemDiv.appendChild(this._renderObject(item, itemPath, `Item ${index}`));
            } else {
                itemDiv.appendChild(this._renderPrimitive(item, itemPath, `Item ${index}`));
            }

            const delBtn = document.createElement('button');
            delBtn.className = 'btn-danger';
            delBtn.textContent = 'Delete';
            delBtn.onclick = () => {
                // Удаление элемента из массива в state
                const currentArr = this._getValueByPath(state.currentConfig, path);
                currentArr.splice(index, 1);
                state.notify();
            };
            itemDiv.appendChild(delBtn);
            listContainer.appendChild(itemDiv);
        });

        group.appendChild(listContainer);

        const addBtn = document.createElement('button');
        addBtn.className = 'btn-add';
        addBtn.textContent = `Add ${title}`;
        addBtn.onclick = () => {
            const currentArr = this._getValueByPath(state.currentConfig, path);
            // Добавление пустого объекта или строки в зависимости от контекста
            currentArr.push({}); 
            state.notify();
        };
        group.appendChild(addBtn);

        return group;
    }

    _renderPrimitive(value, path, key) {
        const row = document.createElement('div');
        row.className = 'field-row';

        const label = document.createElement('label');
        label.textContent = key;
        row.appendChild(label);

        let input;
        if (typeof value === 'boolean') {
            input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = value;
            input.onchange = () => state.updateCurrentConfig(path, input.checked);
        } else if (typeof value === 'number') {
            input = document.createElement('input');
            input.type = 'number';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, Number(input.value));
        } else {
            input = document.createElement('input');
            input.type = 'text';
            input.value = value;
            input.onchange = () => state.updateCurrentConfig(path, input.value);
        }
        
        row.appendChild(input);
        return row;
    }

    _getValueByPath(obj, path) {
        return path.split('.').reduce((acc, part) => acc[part], obj);
    }
}


================================================
FILE: web/static/js/state.js
================================================
class AppState {
    constructor() {
        this.initialConfig = null;
        this.currentConfig = null;
        this.currentEtag = null;
        this.serviceStatus = { is_active: false, status_text: 'Unknown' };
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notify() {
        this.listeners.forEach(l => l(this));
    }

    setConfig(config, etag) {
        this.initialConfig = JSON.parse(JSON.stringify(config)); // Deep clone for snapshot
        this.currentConfig = config;
        this.currentEtag = etag;
        this.notify();
    }

    updateCurrentConfig(path, value) {
        // Упрощенное обновление по пути (например, "defaults.logging.level")
        const keys = path.split('.');
        let obj = this.currentConfig;
        for (let i = 0; i < keys.length - 1; i++) {
            obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = value;
        this.notify();
    }

    resetToInitial() {
        this.currentConfig = JSON.parse(JSON.stringify(this.initialConfig));
        this.notify();
    }

    setServiceStatus(status) {
        this.serviceStatus = status;
        this.notify();
    }
}

export const state = new AppState();


================================================
FILE: web/static/js/ui.js
================================================
import { api } from './api.js';
import { state } from './state.js';
import { generatePatch } from './patch-generator.js';
import { SchemaRenderer } from './schema-renderer.js';
import { ProfilesManager } from './export-profiles.js';
import { ManifestManager } from './export-manifest.js';
import { ComparisonManager } from './comparison-manager.js';

export class UIController {
    constructor() {
        this.renderer = new SchemaRenderer('config-editor-container');
        this.profilesManager = new ProfilesManager();
        this.manifestManager = new ManifestManager();
        this.comparisonManager = new ComparisonManager(); // Новый модуль
        
        // Экспорт в window для onclick handlers в HTML
        window.profilesManager = this.profilesManager;
        window.manifestManager = this.manifestManager;
        window.comparisonManager = this.comparisonManager; // Экспорт для onclick

        this._bindEvents();
        this._startStatusPolling();
        this._initTabs();
        
        state.subscribe(() => this._updateConfigView());
    }

    _initTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const contents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-tab');
                document.getElementById(targetId).classList.add('active');

                // Ленивая загрузка данных при переключении вкладок
                if (targetId === 'profiles-tab') this.profilesManager.loadProfiles();
                if (targetId === 'manifest-tab') this.manifestManager.loadManifest();
            });
        });
    }

    _bindEvents() {
        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this._handleLogin();
        });

        document.getElementById('btn-logout').addEventListener('click', () => {
            api.clearTokens();
            location.reload();
        });

        document.getElementById('btn-cancel').addEventListener('click', () => state.resetToInitial());
        document.getElementById('btn-save').addEventListener('click', async () => await this._handleSave());
        document.getElementById('btn-restart-service').addEventListener('click', async () => await this._handleRestart());
    }

    async _handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorEl = document.getElementById('auth-error');

        try {
            const res = await api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            if (res.ok) {
                const data = await res.json();
                api.setTokens(data.access_token, data.refresh_token);
                document.getElementById('auth-screen').classList.add('hidden');
                document.getElementById('app-screen').classList.remove('hidden');
                await this._loadConfig();
            } else {
                errorEl.textContent = 'Invalid credentials';
            }
        } catch (err) {
            errorEl.textContent = 'Connection error';
        }
    }

    async _loadConfig() {
        try {
            const res = await api.request('/config');
            if (res.ok) {
                const config = await res.json();
                const etag = res.headers.get('ETag');
                state.setConfig(config, etag);
            }
        } catch (err) {
            console.error('Failed to load config', err);
        }
    }

    async _handleSave() {
        const patch = generatePatch(state.initialConfig, state.currentConfig);
        if (patch.length === 0) {
            alert('No changes to save.');
            return;
        }

        try {
            const res = await api.request('/config', {
                method: 'PATCH',
                headers: { 'If-Match': state.currentEtag },
                body: JSON.stringify(patch)
            });

            if (res.ok) {
                const newConfig = await res.json();
                const newEtag = res.headers.get('ETag');
                state.setConfig(newConfig, newEtag);
                alert('Configuration saved and service reloaded.');
            } else if (res.status === 409) {
                alert('Conflict: Configuration was modified. Please reload.');
                await this._loadConfig();
            } else {
                const err = await res.json();
                alert(`Error: ${err.error}`);
            }
        } catch (err) {
            alert('Network error while saving.');
        }
    }

    async _handleRestart() {
        if (!confirm('Are you sure you want to restart the service?')) return;
        try {
            await api.request('/service/restart', { method: 'POST' });
            alert('Restart initiated.');
        } catch (err) {
            alert('Failed to restart service.');
        }
    }

    _startStatusPolling() {
        const poll = async () => {
            if (!api.accessToken) return;
            try {
                const res = await api.request('/service/status');
                if (res.ok) state.setServiceStatus(await res.json());
            } catch (e) { /* ignore */ }
        };
        poll();
        setInterval(poll, 5000);
    }

    _updateConfigView() {
        if (state.currentConfig) {
            this.renderer.render(state.currentConfig);
        }

        const statusEl = document.getElementById('service-status');
        const textEl = document.getElementById('status-text');
        const status = state.serviceStatus;
        
        statusEl.className = `status-indicator ${status.is_active ? 'active' : 'inactive'}`;
        textEl.textContent = `${status.status_text} (PID: ${status.pid || 'N/A'})`;
    }
}


================================================
FILE: web/templates/index.html
================================================
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>XmlFilter Management Console</title>
    <link rel="stylesheet" href="/static/css/style.css">
</head>
<body>
    <!-- Экран авторизации -->
    <div id="auth-screen" class="screen">
        <div class="auth-box">
            <h2>Authentication</h2>
            <form id="login-form">
                <input type="text" id="username" placeholder="Username" required>
                <input type="password" id="password" placeholder="Password" required>
                <button type="submit">Login</button>
                <p id="auth-error" class="error-msg"></p>
            </form>
        </div>
    </div>

    <!-- Основное приложение -->
    <div id="app-screen" class="screen hidden">
        <header>
            <h1>XmlFilter Management Console</h1>
            <div class="header-actions">
                <div id="service-status" class="status-indicator unknown" title="Unknown">
                    <span class="status-dot"></span> <span id="status-text">Unknown</span>
                </div>
                <button id="btn-restart-service" class="btn-warning">Restart Service</button>
                <button id="btn-logout" class="btn-secondary">Logout</button>
            </div>
        </header>
        
        <!-- Навигация (Табы) -->
        <nav class="tabs">
            <button class="tab-btn active" data-tab="config-tab">Configuration</button>
            <button class="tab-btn" data-tab="profiles-tab">Exchange Profiles</button>
            <button class="tab-btn" data-tab="manifest-tab">Exchange Manifest</button>
            <button class="tab-btn" data-tab="comparison-tab">Comparison Lists</button>
        </nav>

        <main>
            <!-- Вкладка 1: Конфигуратор -->
            <section id="config-tab" class="tab-content active">
                <div class="tab-header">
                    <h2>Service Configuration</h2>
                    <div>
                        <button id="btn-cancel" class="btn-secondary">Cancel Changes</button>
                        <button id="btn-save" class="btn-primary">Save & Reload</button>
                    </div>
                </div>
                <div id="config-editor-container"></div>
            </section>

            <!-- Вкладка 2: Профили обмена -->
            <section id="profiles-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Transport Profiles</h2>
                    <button id="btn-add-profile" class="btn-primary">Add Profile</button>
                </div>
                <div id="profiles-container"></div>
                
                <!-- Модальное окно / Форма для профиля -->
                <div id="profile-form-container" class="hidden">
                    <h3 id="profile-form-title">New Profile</h3>
                    <form id="profile-form">
                        <input type="hidden" id="profile-id">
                        <div class="field-row">
                            <label>Source Name:</label>
                            <select id="profile-source" required></select>
                        </div>
                        <div class="field-row">
                            <label>Transport Type:</label>
                            <select id="profile-transport" required>
                                <option value="pull">Pull (REST API)</option>
                                <option value="webhook">Push (Webhook)</option>
                                <option value="rabbitmq">Push (RabbitMQ)</option>
                            </select>
                        </div>
                        <div id="transport-config-fields"></div>
                        <div class="field-row">
                            <label>ACK Action:</label>
                            <select id="profile-action" required>
                                <option value="delete">Delete File</option>
                                <option value="move">Move to Archive</option>
                            </select>
                        </div>
                        <div id="move-config" class="hidden field-row">
                            <label>Archive Dir:</label>
                            <input type="text" id="profile-archive-dir" placeholder="/opt/xmlfilter/archive">
                        </div>
                        <div class="form-actions">
                            <button type="button" id="btn-cancel-profile" class="btn-secondary">Cancel</button>
                            <button type="submit" class="btn-primary">Save Profile</button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Вкладка 3: Манифест файлов -->
            <section id="manifest-tab" class="tab-content hidden">
                <div class="tab-header">
                    <h2>Excluded Files Manifest</h2>
                    <button id="btn-refresh-manifest" class="btn-secondary">Refresh</button>
                </div>
                <div id="manifest-container"></div>
            </section>

            <section id="comparison-tab" class="tab-content hidden">
    <div class="tab-header">
        <h2>Comparison Lists Management</h2>
        <button id="btn-refresh-lists" class="btn-secondary">Refresh</button>
    </div>
    
    <div class="field-row">
        <label>Select List:</label>
        <select id="comparison-list-select"></select>
        <span id="current-version" class="badge badge-pull"></span>
    </div>

    <div id="comparison-records-container"></div>

    <!-- Форма добавления/редактирования записи -->
    <div id="record-form-container" class="hidden">
        <h3 id="record-form-title">New Record</h3>
        <form id="record-form">
            <input type="hidden" id="record-id">
            <div class="field-row">
                <label>Data (JSON):</label>
                <textarea id="record-data" rows="6" placeholder='{"lname": "Иванов", "ndoc": "123"}' required></textarea>
            </div>
            <div class="form-actions">
                <button type="button" id="btn-cancel-record" class="btn-secondary">Cancel</button>
                <button type="submit" class="btn-primary">Save & Apply</button>
            </div>
        </form>
    </div>
</section>
        </main>
    </div>

    <script type="module" src="/static/js/main.js"></script>
</body>
</html>

