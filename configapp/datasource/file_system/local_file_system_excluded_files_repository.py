import hashlib
import fnmatch
import logging
from pathlib import Path
from typing import List
from domain.ports.excluded_files_repository import ExcludedFilesRepository
from domain.entities.excluded_file import ExcludedFile
from domain.entities.source_config import SourceConfig

logger = logging.getLogger(__name__)

class LocalFileSystemExcludedFilesRepository(ExcludedFilesRepository):
    def find_excluded_files(self, sources: List[SourceConfig]) -> List[ExcludedFile]:
        excluded_files = []
        
        for source in sources:
            source_dir = Path(source.excluded_dir)
            logger.info(f"Scanning source '{source.name}': dir={source_dir}, mask={source.get_excluded_mask()}")
            
            if not source_dir.exists() or not source_dir.is_dir():
                logger.warning(f"Directory does not exist or is not a directory: {source_dir}")
                continue
            
            mask = source.get_excluded_mask()
            file_count = 0
            
            for file_path in source_dir.rglob('*'):
                if file_path.is_file() and fnmatch.fnmatch(file_path.name, mask):
                    file_hash = self._compute_hash(file_path)
                    excluded_files.append(ExcludedFile(
                        file_path=str(file_path),
                        source_name=source.name,
                        size_bytes=file_path.stat().st_size,
                        file_hash=file_hash
                    ))
                    file_count += 1
            
            logger.info(f"Found {file_count} excluded files for source '{source.name}'")
        
        logger.info(f"Total excluded files found: {len(excluded_files)}")
        return excluded_files

    def _compute_hash(self, file_path: Path) -> str:
        sha256 = hashlib.sha256()
        with open(file_path, 'rb') as f:
            for chunk in iter(lambda: f.read(4096), b""):
                sha256.update(chunk)
        return sha256.hexdigest()