import os
import shutil
import uuid
from pathlib import Path
from domain.ports.file_system_operator import FileSystemOperator

class LocalFileSystemOperator(FileSystemOperator):
    """
    Обеспечивает безопасное удаление и перемещение файлов.
    Удаление выполняется атомарно через предварительное перемещение в директорию-корзину (.trash).
    """
    def __init__(self, trash_dir: str):
        self._trash_dir = Path(trash_dir)
        self._trash_dir.mkdir(parents=True, exist_ok=True)

    def delete_file(self, file_path: str):
        path = Path(file_path)
        if not path.exists():
            return
        
        # Генерация уникального имени для предотвращения коллизий
        trash_path = self._trash_dir / f"{path.name}.{os.getpid()}.{uuid.uuid4().hex}"
        
        try:
            # Попытка атомарного перемещения (работает в пределах одной файловой системы)
            os.replace(path, trash_path)
        except OSError as e:
            if e.errno == 18:  # Invalid cross-device link (характерно для синхронизированных папок Vagrant)
                # Fallback: копирование с последующим удалением источника
                shutil.move(str(path), str(trash_path))
            else:
                raise

    def move_file(self, file_path: str, destination_dir: str) -> None:
        path = Path(file_path)
        if not path.exists():
            return
            
        dest = Path(destination_dir)
        dest.mkdir(parents=True, exist_ok=True)
        dest_path = dest / path.name
        os.replace(path, dest_path)