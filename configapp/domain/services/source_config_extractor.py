from typing import List, Dict, Any
from domain.entities.source_config import SourceConfig

class SourceConfigExtractor:
    """
    Извлекает плоский список конфигураций источников из иерархического JSON.
    Объединяет глобальные настройки (defaults.sources) с переопределениями в окружениях.
    """
    def extract(self, raw_config: Dict[str, Any]) -> List[SourceConfig]:
        sources = []
        defaults = raw_config.get("defaults", {})
        # defaults.sources - это СЛОВАРЬ с настройками по умолчанию, а не массив
        default_sources_config = defaults.get("sources", {})
        if not isinstance(default_sources_config, dict):
            default_sources_config = {}
        
        environments = raw_config.get("environments", {})
        for env_name, env_data in environments.items():
            # env_data.sources - это МАССИВ конкретных источников
            for source_data in env_data.get("sources", []):
                # Объединяем дефолтные настройки с конкретными (конкретные имеют приоритет)
                merged = {**default_sources_config, **source_data}
                sources.append(self._map_to_entity(merged, env_name))
        
        return sources

    def _map_to_entity(self, data: Dict[str, Any], env_name: str = None) -> SourceConfig:
        return SourceConfig(
            name=data.get("name"),
            path=data.get("path", ""),
            excluded_dir=data.get("excluded_dir", ""),
            file_mask=data.get("file_mask", "*.xml"),
            excluded_template=data.get("excluded_template", "{filename}_excluded.{ext}")
        )