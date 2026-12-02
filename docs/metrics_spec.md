### 1. Границы гистограмм (Histogram Buckets)
Единый набор границ применяется ко всем метрикам типа `Histogram` (`xml_processing_duration_seconds` и `source_{name}_processing_duration_seconds`):
`{0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 30.0, 60.0, 120.0, 300.0}`
*(Покрывает диапазон от 10 мс до 5 минут, что с запасом перекрывает требование ТЗ по обработке файлов >3 Гб).*

---

### 2. Финальный состав метрик

#### А. Общие (Агрегированные) метрики
Регистрируются один раз в `ServiceController` / `Master`.

| Имя метрики | Тип | Описание |
| :--- | :--- | :--- |
| `xml_files_processed_total` | Counter | Общее количество успешно обработанных файлов. |
| `xml_files_failed_total` | Counter | Общее количество файлов с ошибками (сумма всех типов ошибок). |
| `xml_records_processed_total` | Counter | Общее количество обработанных записей (элементов XML). |
| `xml_records_matched_total` | Counter | Общее количество записей, прошедших фильтрацию (совпавших с шаблонами). |
| `xml_bytes_processed_total` | Counter | Общий объем обработанных данных (в байтах). |
| `xml_comparison_templates_count` | Gauge | Текущее количество шаблонов в файле(ах) сравнения. |
| `active_workers_count` | Gauge | Текущее количество активных потоков-воркеров. |
| `xml_processing_duration_seconds` | Histogram | Общее распределение времени обработки одного файла. |
| `xml_processing_duration_avg_seconds` | Gauge | Скользящее среднее время обработки (для быстрого алертинга). |

#### Б. Детализированные (Пер-источниковые) метрики
Регистрируются в `Master` для каждого `enabled` источника. Префикс: `source_{name}_` (где `{name}` берется из `config.json`).

| Имя метрики (шаблон) | Тип | Описание |
| :--- | :--- | :--- |
| `source_{name}_files_processed_total` | Counter | Количество успешно обработанных файлов источником. |
| `source_{name}_files_failed_total` | Counter | Общее количество ошибок для источника. |
| `source_{name}_files_failed_parse_total` | Counter | Количество ошибок парсинга/валидации XML. |
| `source_{name}_files_failed_write_total` | Counter | Количество ошибок записи в исходящие директории. |
| `source_{name}_records_processed_total` | Counter | Количество обработанных записей источником. |
| `source_{name}_records_matched_total` | Counter | Количество записей, совпавших с шаблонами. |
| `source_{name}_bytes_processed_total` | Counter | Объем обработанных данных (байты) источником. |
| `source_{name}_comparison_templates_count` | Gauge | Количество шаблонов, используемых данным источником. |
| `source_{name}_worker_state` | Gauge | Состояние потока: `0` (ожидание), `1` (файл в обработке). |
| `source_{name}_last_file_processed_timestamp_seconds` | Gauge | Unix-timestamp (секунды) момента завершения обработки последнего файла. |
| `source_{name}_processing_duration_seconds` | Histogram | Распределение времени обработки для источника. |
| `source_{name}_processing_duration_avg_seconds` | Gauge | Скользящее среднее время обработки для источника. |

---

### 3. Вычисление `idle_duration` на стороне PromQL

Вместо хранения постоянно инкрементирующегося значения простоя, C++-код лишь один раз обновляет Gauge `source_{name}_last_file_processed_timestamp_seconds` в момент завершения обработки файла (вызов `gauge->Set(std::chrono::system_clock::to_time_t(...))`).

**PromQL-запрос для дашборда (Idle Duration):**
```promql
time() - source_{name}_last_file_processed_timestamp_seconds
```
*Преимущество:* Если поток завис или сервис остановился, метрика перестает обновляться, и PromQL корректно покажет растущее время простоя без необходимости синхронизации часов или фоновых таймеров в C++.

---

### 4. Переход к генерации кода интеграции

Спецификация метрик утверждена и зафиксирована. Архитектура взаимодействия (кэширование дескрипторов в `Master`, составной нейминг через `source.name`, двухуровневая агрегация) готова к реализации.

Следующим шагом является генерация кода интеграции `stc::metrics` в приложение. Предлагаю начать с модификации точки композиции и ядра бизнес-логики:
1. **`ServiceController`**: Интеграция `IMetricsRegistry`, регистрация общих метрик, передача дескрипторов.
2. **`Master`**: Создание кэша детализированных метрик на основе `SourceConfig`, логика `GetOrCreate...`, инъекция в воркеры.
3. **`Worker` / `SourceProcessor`**: Внедрение lock-free вызовов `Increment()` и `Observe()` на «горячем пути», включая обновление `worker_state` и `last_file_processed_timestamp`.