# Примеры настройки логгинга в проекте (новый)

## 1. Консольный вывод (ConsoleSink)

### 1.1. Минимальная конфигурация (значения по умолчанию)
```json
{
  "type": "console"
}
```
*Эквивалент:* уровень `info`, форматтер `text`, цвета включены.

### 1.2. Консоль с явным уровнем и форматтером
```json
{
  "type": "console",
  "level": "debug",
  "formatter": "text"
}
```

### 1.3. Консоль с JSON-форматтером (для piping в jq/ELK)
```json
{
  "type": "console",
  "level": "warning",
  "formatter": "json"
}
```

### 1.4. Консоль с XML-форматтером
```json
{
  "type": "console",
  "level": "error",
  "formatter": "xml"
}
```

---

## 2. Синхронная запись в файл (FileSink)

### 2.1. Минимальная конфигурация (без ротации)
```json
{
  "type": "sync_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "info",
  "formatter": "text"
}
```

### 2.2. Синхронный файл с ротацией по размеру
```json
{
  "type": "sync_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "debug",
  "formatter": "text",
  "rotation": {
    "type": "size",
    "max_size_mb": 50,
    "max_archives": 10
  }
}
```
*Поведение:* при достижении 50 МБ файл переименовывается в `service.log.1`, `service.log.2` и т.д. Хранится не более 10 архивов; самые старые удаляются автоматически.

### 2.3. Синхронный файл с ротацией по времени
```json
{
  "type": "sync_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "info",
  "formatter": "json",
  "rotation": {
    "type": "time",
    "interval_sec": 86400,
    "time_format": "%Y%m%d_%H%M%S"
  }
}
```
*Поведение:* каждые 24 часа (86400 секунд) текущий файл переименовывается с суффиксом даты, например `service.log.20250717_000000`.

### 2.4. Синхронный файл с циклической ротацией
```json
{
  "type": "sync_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "trace",
  "formatter": "text",
  "rotation": {
    "type": "circular",
    "max_size_mb": 10,
    "max_archives": 5
  }
}
```
*Поведение:* 5 слотов (`service.log.0` ... `service.log.4`). При достижении 10 МБ запись переходит в следующий слот по модулю 5, перезаписывая самый старый.

---

## 3. Асинхронная запись в файл (AsyncFileSink)

### 3.1. Минимальная конфигурация (без ротации, параметры батчинга по умолчанию)
```json
{
  "type": "async_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "info",
  "formatter": "text"
}
```
*Параметры по умолчанию:* `max_batch_size = 64 КБ`, `flush_interval = 100 мс`.

### 3.2. Асинхронный файл с ротацией по размеру и NDJSON
```json
{
  "type": "async_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "debug",
  "formatter": "json",
  "rotation": {
    "type": "size",
    "max_size_mb": 100,
    "max_archives": 20
  }
}
```

### 3.3. Асинхронный файл с ротацией по времени и NDXML
```json
{
  "type": "async_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "info",
  "formatter": "xml",
  "rotation": {
    "type": "time",
    "interval_sec": 3600,
    "time_format": "%Y%m%d_%H"
  }
}
```
*Поведение:* ротация каждый час.

### 3.4. Асинхронный файл с циклической ротацией
```json
{
  "type": "async_file",
  "file": "/var/log/xmlfilter/service.log",
  "level": "warning",
  "formatter": "text",
  "rotation": {
    "type": "circular",
    "max_size_mb": 5,
    "max_archives": 3
  }
}
```

---

## 4. Комбинированные конфигурации (несколько синков)

### 4.1. Консоль + асинхронный файл (типичная production-конфигурация)
```json
"logging": [
  {
    "type": "console",
    "level": "info",
    "formatter": "text"
  },
  {
    "type": "async_file",
    "file": "/var/log/xmlfilter/service.log",
    "level": "debug",
    "formatter": "json",
    "rotation": {
      "type": "size",
      "max_size_mb": 50,
      "max_archives": 10
    }
  }
]
```

### 4.2. Консоль (только ошибки) + синхронный файл (полный лог) + асинхронный файл (JSON для ELK)
```json
"logging": [
  {
    "type": "console",
    "level": "error",
    "formatter": "text"
  },
  {
    "type": "sync_file",
    "file": "/var/log/xmlfilter/debug.log",
    "level": "trace",
    "formatter": "text",
    "rotation": {
      "type": "circular",
      "max_size_mb": 20,
      "max_archives": 3
    }
  },
  {
    "type": "async_file",
    "file": "/var/log/xmlfilter/service.json.log",
    "level": "info",
    "formatter": "json",
    "rotation": {
      "type": "size",
      "max_size_mb": 100,
      "max_archives": 30
    }
  }
]
```

### 4.3. Два асинхронных файла с разными уровнями (разделение по критичности)
```json
"logging": [
  {
    "type": "async_file",
    "file": "/var/log/xmlfilter/all.log",
    "level": "debug",
    "formatter": "text",
    "rotation": {
      "type": "size",
      "max_size_mb": 50,
      "max_archives": 5
    }
  },
  {
    "type": "async_file",
    "file": "/var/log/xmlfilter/errors.log",
    "level": "error",
    "formatter": "json",
    "rotation": {
      "type": "time",
      "interval_sec": 86400,
      "time_format": "%Y%m%d"
    }
  }
]
```

---

## 5. Миграция текущей конфигурации

Текущая секция в `config.json`:
```json
"logging": [
  {
    "type": "async_file",
    "level": "debug",
    "file": "/host/logs/xmlfilter.log",
    "rotated": true,
    "max_file_size": 10485760
  },
  {
    "type": "console",
    "level": "info"
  }
]
```

Эквивалент в новом формате:
```json
"logging": [
  {
    "type": "async_file",
    "level": "debug",
    "file": "/host/logs/xmlfilter.log",
    "formatter": "text",
    "rotation": {
      "type": "size",
      "max_size_mb": 10,
      "max_archives": 5
    }
  },
  {
    "type": "console",
    "level": "info",
    "formatter": "text"
  }
]
```

**Удалённые устаревшие поля:** `"rotated"`, `"max_file_size"`.
**Добавленные поля:** `"formatter"`, вложенный объект `"rotation"`.

---

## 6. Справочная таблица всех допустимых значений

| Поле | Допустимые значения | Обязательность |
|---|---|---|
| `type` | `"console"`, `"sync_file"`, `"async_file"` | Обязательно |
| `level` | `"trace"`, `"debug"`, `"info"`, `"warning"`, `"error"`, `"critical"` | Опционально (по умолчанию `"info"`) |
| `formatter` | `"text"`, `"json"`, `"xml"` | Опционально (по умолчанию `"text"`) |
| `file` | Любой валидный путь | Обязательно для `sync_file` и `async_file` |
| `rotation.type` | `"size"`, `"time"`, `"circular"` | Опционально (отсутствие = без ротации) |
| `rotation.max_size_mb` | Целое число > 0 | Обязательно для `size` и `circular` |
| `rotation.max_archives` | Целое число > 0 | Обязательно для `size` и `circular` |
| `rotation.interval_sec` | Целое число > 0 | Обязательно для `time` |
| `rotation.time_format` | Строка формата `strftime` | Обязательно для `time` |