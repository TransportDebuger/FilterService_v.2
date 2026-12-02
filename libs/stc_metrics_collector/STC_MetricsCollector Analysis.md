# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/libs/stc_metrics_collector
Files analyzed: 40

Estimated tokens: 57.9k

## Directory Structure

Directory structure:
└── stc_metrics_collector/
    ├── README.md
    ├── CMakeLists.txt
    ├── Doxyfile
    ├── docs/
    │   ├── classes/
    │   │   ├── AtomicCounter.dox
    │   │   ├── AtomicGauge.dox
    │   │   ├── AtomicHistogram.dox
    │   │   ├── ICounter.dox
    │   │   ├── IExporterVisitor.dox
    │   │   ├── IGauge.dox
    │   │   ├── IHistogram.dox
    │   │   ├── IMetric.dox
    │   │   ├── IMetricsRegistry.dox
    │   │   ├── MetricsRegistry.dox
    │   │   └── PrometheusExporter.dox
    │   ├── examples/
    │   │   ├── page_example_basic_integration.dox
    │   │   ├── page_example_multithreaded_collection.dox
    │   │   ├── page_example_noop_metrics.dox
    │   │   └── page_example_prometheus_export.dox
    │   ├── functions/
    │   │   ├── AtomicHistogram_Observe.dox
    │   │   ├── ICounter_Increment.dox
    │   │   ├── IExporterVisitor_function.dox
    │   │   ├── IGauge_functions.dox
    │   │   ├── iHistogram_Observe.dox
    │   │   ├── IMetricsRegistry.dox
    │   │   └── PrometheusExporter.dox
    │   ├── groups/
    │   │   └── groups_metrics.dox
    │   └── pages/
    │       ├── page_metrics_arch.dox
    │       ├── page_metrics_build.dox
    │       ├── page_metrics_integration.dox
    │       └── page_metrics_testing.dox
    ├── include/
    │   └── stc/
    │       └── metrics/
    │           ├── imetric.hpp
    │           ├── imetrics_registry.hpp
    │           ├── metrics_registry.hpp
    │           ├── noop_metrics.hpp
    │           └── prometheus_exporter.hpp
    ├── src/
    │   ├── metrics_registry.cpp
    │   └── prometheus_exporter.cpp
    └── tests/
        ├── CMakeLists.txt
        ├── metrics_registry_test.cpp
        └── prometheus_exporter_test.cpp


## Files Content

================================================
FILE: README.md
================================================
# stc::metrics

Высокопроизводительная, потокобезопасная инфраструктурная библиотека для сбора и экспорта телеметрии в приложениях на C++20. 

Библиотека спроектирована с упором на отсутствие глобального состояния (синглтонов), строгое следование паттерну Dependency Injection (DI) и минимизацию накладных расходов на «горячем пути» (hot path) многопоточных приложений.

## Ключевые архитектурные особенности

* **Lock-Free примитивы:** Атомарные счетчики, датчики и гистограммы используют `std::memory_order_relaxed`, что предотвращает избыточные барьеры памяти и конфликты кэш-линий (cache-line bouncing).
* **Разделение фаз:** Строгое разделение однопоточной фазы регистрации (валидация, аллокации) и многопоточной фазы сбора (O(1) доступ к атомарным ячейкам без поиска по строкам).
* **Паттерн Visitor:** Интерфейсы примитивов изолированы от механизмов сериализации. Экспорт делегирован инфраструктурному слою (`PrometheusExporter`).
* **Null Object Pattern:** Предоставляется `NoOpMetricsRegistry` и набор заглушек, которые компилятор элиминирует в `nop`, гарантируя нулевые накладные расходы (Zero Overhead) при отключении метрик без использования `#ifdef`.
* **Кроссплатформенность:** В отличие от `stc::signals`, библиотека использует исключительно стандартную библиотеку C++20 и не имеет привязок к Linux-specific API.
* **Отсутствие внешних зависимостей:** Продакшен-код не требует сторонних библиотек. GoogleTest подключается исключительно для сборки тестов.

## Интеграция в основной проект

Для подключения рекомендуется использовать механизм `FetchContent`. 
**Важно:** Согласно принципу SSOT и во избежание конфликтов версий GoogleTest, а также засорения графа целей основного проекта, необходимо принудительно отключить сборку тестов и санитайзеров библиотеки до вызова `FetchContent_MakeAvailable`.

```cmake
include(FetchContent)

# Изоляция специализированных сборок stc::metrics
set(STC_METRICS_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_METRICS_ENABLE_SANITIZERS OFF CACHE BOOL "" FORCE)
set(STC_METRICS_ENABLE_COVERAGE OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
    stc_metrics
    GIT_REPOSITORY https://path/to/stc_metrics.git
    GIT_TAG        main
)
FetchContent_MakeAvailable(stc_metrics)

# Линковка с бизнес-логикой
target_link_libraries(my_business_target PRIVATE stc::metrics)
```

## Быстрый старт

Регистрация метрик происходит в точке композиции (Composition Root), а дескрипторы передаются в бизнес-компоненты через конструкторы.

```cpp
#include <stc/metrics/metrics_registry.hpp>
#include <stc/metrics/prometheus_exporter.hpp>

// 1. Инициализация (однопоточный контекст)
auto registry = std::make_shared<stc::metrics::MetricsRegistry>();
auto counter = registry->RegisterCounter("requests_total", "Total processed requests");
auto histogram = registry->RegisterHistogram("duration_seconds", "Request latency", {0.1, 0.5, 1.0});

// 2. Сбор данных (многопоточный контекст, lock-free)
// Вызывается из пула рабочих потоков
counter->Increment(1.0); 
histogram->Observe(0.25);

// 3. Экспорт (Pull-модель, по запросу HTTP-сервера)
std::string payload = stc::metrics::ExportToPrometheus(*registry, "my_service");
```

## Система сборки и верификация

Библиотека предоставляет набор агрегированных CMake-целей для комплексной верификации кода. 

| Цель | Описание |
|------|----------|
| `linter-test` | Последовательный запуск `clang-format` (Google Style, `--Werror`) и `cppcheck`. Завершается ошибкой, если инструменты не найдены. |
| `unit-test` | Конфигурирует изолированную сборку с флагом `--coverage`, компилирует тесты и запускает `ctest`. |
| `mem-test` | Двухэтапная проверка: сборка с AddressSanitizer/UBSan, затем прогон тестов через `valgrind --leak-check=full`. |
| `gcov-report` | Генерация HTML-отчета о покрытии кода с помощью `lcov` и `genhtml`. |
| `test-all` | Последовательный запуск `linter-test`, `unit-test`, `mem-test` и `gcov-report`. |
| `docs` | Генерация API-документации через Doxygen. |

Для запуска полного цикла локальной верификации перед коммитом:
```bash
cmake -B build -S .
cmake --build build --target test-all
```

## Документация

Исчерпывающая техническая документация, включая архитектурные обоснования, сценарные примеры использования и диаграммы классов, генерируется с помощью Doxygen:

```bash
cmake --build build --target docs
```
Результат будет доступен в `build/docs/html/index.html`. 
Альтернативно, статические файлы расположены в директории `docs/` (согласно иерархии `DOC_STYLEGUIDE.md`).




================================================
FILE: CMakeLists.txt
================================================
cmake_minimum_required(VERSION 3.20)
project(stc_metrics VERSION 1.0.0 LANGUAGES CXX)

# ==============================================================================
# Глобальные настройки и стандарт C++20
# ==============================================================================
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Опции для специализированных сборок
option(STC_METRICS_ENABLE_COVERAGE "Enable code coverage flags (--coverage)" OFF)
option(STC_METRICS_ENABLE_SANITIZERS "Enable Address and UndefinedBehavior Sanitizers" OFF)
option(STC_METRICS_BUILD_TESTS "Build unit tests for stc_metrics" ON)

# ==============================================================================
# Определение цели библиотеки
# ==============================================================================
set(STC_METRICS_SOURCES
    src/metrics_registry.cpp
    src/prometheus_exporter.cpp
)

add_library(stc_metrics STATIC ${STC_METRICS_SOURCES})
add_library(stc::metrics ALIAS stc_metrics)

# ==============================================================================
# Применение флагов специализированных сборок
# ==============================================================================
if(STC_METRICS_ENABLE_COVERAGE)
    target_compile_options(stc_metrics PRIVATE --coverage -O0 -g -fprofile-arcs -ftest-coverage)
    target_link_options(stc_metrics PUBLIC --coverage)
endif()

if(STC_METRICS_ENABLE_SANITIZERS)
    target_compile_options(stc_metrics PRIVATE -fsanitize=address,undefined -fno-omit-frame-pointer -O0 -g)
    target_link_options(stc_metrics PUBLIC -fsanitize=address,undefined)
endif()

# ==============================================================================
# Директории включения и зависимости
# ==============================================================================
target_include_directories(stc_metrics
    PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<INSTALL_INTERFACE:include>
)

# stc::metrics использует только стандартную библиотеку C++ (std::atomic, std::vector и т.д.)
# и не требует явной линковки с POSIX-потоками или специфичными API ОС.

# ==============================================================================
# Конфигурация тестирования (Google Test)
# ==============================================================================
if(STC_METRICS_BUILD_TESTS)
    enable_testing()
    include(FetchContent)
    FetchContent_Declare(
        googletest
        GIT_REPOSITORY https://github.com/google/googletest.git
        GIT_TAG        v1.14.0
    )
    set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
    FetchContent_MakeAvailable(googletest)
    
    add_subdirectory(tests)
endif()

# ==============================================================================
# Правила установки (для переиспользования в других проектах)
# ==============================================================================
include(GNUInstallDirs)

install(TARGETS stc_metrics
    EXPORT stc_metrics_targets
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)

install(DIRECTORY include/stc
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)

install(EXPORT stc_metrics_targets
    FILE stc_metrics_targets.cmake
    NAMESPACE stc::
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/stc_metrics
)

if(STC_METRICS_BUILD_TESTS)
# ==============================================================================
# Сбор списка исходных файлов для линтеров
# ==============================================================================
file(GLOB_RECURSE STC_METRICS_LINT_FILES
    ${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp
    ${CMAKE_CURRENT_SOURCE_DIR}/include/stc/metrics/*.hpp
)

# ==============================================================================
# 1. LINTER-TEST (Проверка стиля и статический анализ)
# ==============================================================================
find_program(CLANG_FORMAT_BIN clang-format)
find_program(CPPCHECK_BIN cppcheck)

if(NOT CLANG_FORMAT_BIN)
    add_custom_target(format-check COMMAND ${CMAKE_COMMAND} -E false COMMENT "FATAL: clang-format not found")
else()
    add_custom_target(format-check
        COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_METRICS_LINT_FILES}
        COMMENT "Running clang-format (Google Style)..."
    )
endif()

if(NOT CPPCHECK_BIN)
    add_custom_target(cppcheck-test COMMAND ${CMAKE_COMMAND} -E false COMMENT "FATAL: cppcheck not found")
else()
    add_custom_target(cppcheck-test
        COMMAND ${CPPCHECK_BIN} --enable=warning,style,performance,portability
                --std=c++20 --error-exitcode=1 --inline-suppr
                -i${CMAKE_CURRENT_BINARY_DIR}
                ${STC_METRICS_LINT_FILES}
        COMMENT "Running cppcheck static analysis..."
    )
endif()

add_custom_target(linter-test
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: clang-format ==="
    COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_METRICS_LINT_FILES}
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: cppcheck ==="
    COMMAND ${CPPCHECK_BIN} --enable=warning,style,performance,portability --std=c++20 --error-exitcode=1 --inline-suppr -i${CMAKE_CURRENT_BINARY_DIR} ${STC_METRICS_LINT_FILES}
    COMMENT "=== Running linter checks sequentially ==="
)

# ==============================================================================
# 2. UNIT-TEST (Сборка с покрытием и запуск)
# ==============================================================================
add_custom_target(unit-test
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
            -DSTC_METRICS_ENABLE_COVERAGE=ON -DSTC_METRICS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --target metrics_registry_test prometheus_exporter_test
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --output-on-failure
    COMMENT "=== Building with coverage and running Unit Tests ==="
)

# ==============================================================================
# 3. MEM-TEST (Sanitizers + Valgrind)
# ==============================================================================
add_custom_target(mem-test
    # --- Этап 1: Sanitizers ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: Running Sanitizers [ASan/UBSan] ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build
            -DSTC_METRICS_ENABLE_SANITIZERS=ON -DSTC_METRICS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --target metrics_registry_test prometheus_exporter_test
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --output-on-failure
    
    # --- Этап 2: Valgrind ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: Running Valgrind ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
            -DSTC_METRICS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build --target metrics_registry_test prometheus_exporter_test
    
    COMMAND valgrind --leak-check=full --show-leak-kinds=definite,indirect,possible --error-exitcode=1
            ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build/tests/metrics_registry_test
    COMMAND valgrind --leak-check=full --show-leak-kinds=definite,indirect,possible --error-exitcode=1
            ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build/tests/prometheus_exporter_test
    COMMENT "=== Running Memory Tests [Sanitizers + Valgrind] ==="
)

# ==============================================================================
# 4. GCOV-REPORT (Генерация отчета о покрытии)
# ==============================================================================
find_program(LCOV_BIN lcov)
find_program(GENHTML_BIN genhtml)

if(NOT LCOV_BIN OR NOT GENHTML_BIN)
    add_custom_target(gcov-report COMMAND ${CMAKE_COMMAND} -E false COMMENT "FATAL: lcov or genhtml not found.")
else()
    add_custom_target(gcov-report
        COMMAND ${LCOV_BIN} --directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --zerocounters
        COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target unit-test
        COMMAND ${LCOV_BIN} --capture --directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
                --output-file ${CMAKE_CURRENT_BINARY_DIR}/coverage.info
        COMMAND ${LCOV_BIN} --remove ${CMAKE_CURRENT_BINARY_DIR}/coverage.info
                '/usr/*' '*/third_party/*' '*/tests/*' '*/gtest/*' '*/include/*'
                --output-file ${CMAKE_CURRENT_BINARY_DIR}/coverage.info.cleaned
        COMMAND ${GENHTML_BIN} ${CMAKE_CURRENT_BINARY_DIR}/coverage.info.cleaned
                --output-directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_report
        COMMAND ${CMAKE_COMMAND} -E echo "Coverage report generated at: ${CMAKE_CURRENT_BINARY_DIR}/coverage_report/index.html"
        COMMENT "=== Generating Coverage Report ==="
    )
endif()

# ==============================================================================
# 5. TEST-ALL (Последовательный запуск всех видов тестов)
# ==============================================================================
add_custom_target(test-all
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    COMMAND ${CMAKE_COMMAND} -E echo "=== RUNNING FULL TEST SUITE [ALL] ==="
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    COMMAND ${CMAKE_COMMAND} -E echo "[1/4] Linters..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target linter-test
    COMMAND ${CMAKE_COMMAND} -E echo "[2/4] Unit Tests and Coverage..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target unit-test
    COMMAND ${CMAKE_COMMAND} -E echo "[3/4] Memory Tests..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target mem-test
    COMMAND ${CMAKE_COMMAND} -E echo "[4/4] Coverage Report..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target gcov-report
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    COMMAND ${CMAKE_COMMAND} -E echo "=== ALL TESTS COMPLETED SUCCESSFULLY ==="
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
)

# ==============================================================================
# 6. DOCS (Генерация документации Doxygen)
# ==============================================================================
find_package(Doxygen)
if(DOXYGEN_FOUND)
    set(DOXYFILE_PATH ${CMAKE_CURRENT_SOURCE_DIR}/Doxyfile)
    add_custom_target(docs
        COMMAND ${DOXYGEN_EXECUTABLE} ${DOXYFILE_PATH}
        WORKING_DIRECTORY ${CMAKE_CURRENT_SOURCE_DIR}
        COMMENT "Generating API documentation with Doxygen..."
        VERBATIM
    )
else()
    add_custom_target(docs
        COMMAND ${CMAKE_COMMAND} -E false
        COMMENT "FATAL: Doxygen not found. Please install Doxygen to generate documentation."
    )
endif()

endif()


================================================
FILE: Doxyfile
================================================
# Doxyfile 1.9.1

# This file describes the settings to be used by the documentation system
# doxygen (www.doxygen.org) for a project.
#
# All text after a double hash (##) is considered a comment and is placed in
# front of the TAG it is preceding.
#
# All text after a single hash (#) is considered a comment and will be ignored.
# The format is:
# TAG = value [value, ...]
# For lists, items can also be appended using:
# TAG += value [value, ...]
# Values that contain spaces should be placed between quotes (\" \").

#---------------------------------------------------------------------------
# Project related configuration options
#---------------------------------------------------------------------------

# This tag specifies the encoding used for all characters in the configuration
# file that follow. The default is UTF-8 which is also the encoding used for all
# text before the first occurrence of this tag. Doxygen uses libiconv (or the
# iconv built into libc) for the transcoding. See
# https://www.gnu.org/software/libiconv/ for the list of possible encodings.
# The default value is: UTF-8.

DOXYFILE_ENCODING      = UTF-8

# The PROJECT_NAME tag is a single word (or a sequence of words surrounded by
# double-quotes, unless you are using Doxywizard) that should identify the
# project for which the documentation is generated. This name is used in the
# title of most generated pages and in a few other places.
# The default value is: My Project.

PROJECT_NAME           = "STC: Metrics collector library project"

# The PROJECT_NUMBER tag can be used to enter a project or revision number. This
# could be handy for archiving the generated documentation or if some version
# control system is used.

PROJECT_NUMBER         =  CPP1

# Using the PROJECT_BRIEF tag one can provide an optional one line description
# for a project that appears at the top of each page and should give viewer a
# quick idea about the purpose of the project. Keep the description short.

PROJECT_BRIEF          = 

# With the PROJECT_LOGO tag one can specify a logo or an icon that is included
# in the documentation. The maximum height of the logo should not exceed 55
# pixels and the maximum width should not exceed 200 pixels. Doxygen will copy
# the logo to the output directory.

PROJECT_LOGO           =

# The OUTPUT_DIRECTORY tag is used to specify the (relative or absolute) path
# into which the generated documentation will be written. If a relative path is
# entered, it will be relative to the location where doxygen was started. If
# left blank the current directory will be used.

OUTPUT_DIRECTORY       = ./doc

# If the CREATE_SUBDIRS tag is set to YES then doxygen will create 4096 sub-
# directories (in 2 levels) under the output directory of each output format and
# will distribute the generated files over these directories. Enabling this
# option can be useful when feeding doxygen a huge amount of source files, where
# putting all generated files in the same directory would otherwise causes
# performance problems for the file system.
# The default value is: NO.

CREATE_SUBDIRS         = NO

# If the ALLOW_UNICODE_NAMES tag is set to YES, doxygen will allow non-ASCII
# characters to appear in the names of generated files. If set to NO, non-ASCII
# characters will be escaped, for example _xE3_x81_x84 will be used for Unicode
# U+3044.
# The default value is: NO.

ALLOW_UNICODE_NAMES    = NO

# The OUTPUT_LANGUAGE tag is used to specify the language in which all
# documentation generated by doxygen is written. Doxygen will use this
# information to generate all constant output in the proper language.
# Possible values are: Afrikaans, Arabic, Armenian, Brazilian, Catalan, Chinese,
# Chinese-Traditional, Croatian, Czech, Danish, Dutch, English (United States),
# Esperanto, Farsi (Persian), Finnish, French, German, Greek, Hungarian,
# Indonesian, Italian, Japanese, Japanese-en (Japanese with English messages),
# Korean, Korean-en (Korean with English messages), Latvian, Lithuanian,
# Macedonian, Norwegian, Persian (Farsi), Polish, Portuguese, Romanian, Russian,
# Serbian, Serbian-Cyrillic, Slovak, Slovene, Spanish, Swedish, Turkish,
# Ukrainian and Vietnamese.
# The default value is: English.

OUTPUT_LANGUAGE        = Russian

# The OUTPUT_TEXT_DIRECTION tag is used to specify the direction in which all
# documentation generated by doxygen is written. Doxygen will use this
# information to generate all generated output in the proper direction.
# Possible values are: None, LTR, RTL and Context.
# The default value is: None.

OUTPUT_TEXT_DIRECTION  = None

# If the BRIEF_MEMBER_DESC tag is set to YES, doxygen will include brief member
# descriptions after the members that are listed in the file and class
# documentation (similar to Javadoc). Set to NO to disable this.
# The default value is: YES.

BRIEF_MEMBER_DESC      = YES

# If the REPEAT_BRIEF tag is set to YES, doxygen will prepend the brief
# description of a member or function before the detailed description
#
# Note: If both HIDE_UNDOC_MEMBERS and BRIEF_MEMBER_DESC are set to NO, the
# brief descriptions will be completely suppressed.
# The default value is: YES.

REPEAT_BRIEF           = YES

# This tag implements a quasi-intelligent brief description abbreviator that is
# used to form the text in various listings. Each string in this list, if found
# as the leading text of the brief description, will be stripped from the text
# and the result, after processing the whole list, is used as the annotated
# text. Otherwise, the brief description is used as-is. If left blank, the
# following values are used ($name is automatically replaced with the name of
# the entity):The $name class, The $name widget, The $name file, is, provides,
# specifies, contains, represents, a, an and the.

ABBREVIATE_BRIEF       = "The $name class" \
                         "The $name widget" \
                         "The $name file" \
                         is \
                         provides \
                         specifies \
                         contains \
                         represents \
                         a \
                         an \
                         the

# If the ALWAYS_DETAILED_SEC and REPEAT_BRIEF tags are both set to YES then
# doxygen will generate a detailed section even if there is only a brief
# description.
# The default value is: NO.

ALWAYS_DETAILED_SEC    = NO

# If the INLINE_INHERITED_MEMB tag is set to YES, doxygen will show all
# inherited members of a class in the documentation of that class as if those
# members were ordinary class members. Constructors, destructors and assignment
# operators of the base classes will not be shown.
# The default value is: NO.

INLINE_INHERITED_MEMB  = NO

# If the FULL_PATH_NAMES tag is set to YES, doxygen will prepend the full path
# before files name in the file list and in the header files. If set to NO the
# shortest path that makes the file name unique will be used
# The default value is: YES.

FULL_PATH_NAMES        = YES

# The STRIP_FROM_PATH tag can be used to strip a user-defined part of the path.
# Stripping is only done if one of the specified strings matches the left-hand
# part of the path. The tag can be used to show relative paths in the file list.
# If left blank the directory from which doxygen is run is used as the path to
# strip.
#
# Note that you can specify absolute paths here, but also relative paths, which
# will be relative from the directory where doxygen is started.
# This tag requires that the tag FULL_PATH_NAMES is set to YES.

STRIP_FROM_PATH        =

# The STRIP_FROM_INC_PATH tag can be used to strip a user-defined part of the
# path mentioned in the documentation of a class, which tells the reader which
# header file to include in order to use a class. If left blank only the name of
# the header file containing the class definition is used. Otherwise one should
# specify the list of include paths that are normally passed to the compiler
# using the -I flag.

STRIP_FROM_INC_PATH    =

# If the SHORT_NAMES tag is set to YES, doxygen will generate much shorter (but
# less readable) file names. This can be useful is your file systems doesn't
# support long names like on DOS, Mac, or CD-ROM.
# The default value is: NO.

SHORT_NAMES            = NO

# If the JAVADOC_AUTOBRIEF tag is set to YES then doxygen will interpret the
# first line (until the first dot) of a Javadoc-style comment as the brief
# description. If set to NO, the Javadoc-style will behave just like regular Qt-
# style comments (thus requiring an explicit @brief command for a brief
# description.)
# The default value is: NO.

JAVADOC_AUTOBRIEF      = NO

# If the JAVADOC_BANNER tag is set to YES then doxygen will interpret a line
# such as
# /***************
# as being the beginning of a Javadoc-style comment "banner". If set to NO, the
# Javadoc-style will behave just like regular comments and it will not be
# interpreted by doxygen.
# The default value is: NO.

JAVADOC_BANNER         = NO

# If the QT_AUTOBRIEF tag is set to YES then doxygen will interpret the first
# line (until the first dot) of a Qt-style comment as the brief description. If
# set to NO, the Qt-style will behave just like regular Qt-style comments (thus
# requiring an explicit \brief command for a brief description.)
# The default value is: NO.

QT_AUTOBRIEF           = NO

# The MULTILINE_CPP_IS_BRIEF tag can be set to YES to make doxygen treat a
# multi-line C++ special comment block (i.e. a block of //! or /// comments) as
# a brief description. This used to be the default behavior. The new default is
# to treat a multi-line C++ comment block as a detailed description. Set this
# tag to YES if you prefer the old behavior instead.
#
# Note that setting this tag to YES also means that rational rose comments are
# not recognized any more.
# The default value is: NO.

MULTILINE_CPP_IS_BRIEF = NO

# By default Python docstrings are displayed as preformatted text and doxygen's
# special commands cannot be used. By setting PYTHON_DOCSTRING to NO the
# doxygen's special commands can be used and the contents of the docstring
# documentation blocks is shown as doxygen documentation.
# The default value is: YES.

PYTHON_DOCSTRING       = NO

# If the INHERIT_DOCS tag is set to YES then an undocumented member inherits the
# documentation from any documented member that it re-implements.
# The default value is: YES.

INHERIT_DOCS           = YES

# If the SEPARATE_MEMBER_PAGES tag is set to YES then doxygen will produce a new
# page for each member. If set to NO, the documentation of a member will be part
# of the file/class/namespace that contains it.
# The default value is: NO.

SEPARATE_MEMBER_PAGES  = YES

# The TAB_SIZE tag can be used to set the number of spaces in a tab. Doxygen
# uses this value to replace tabs by spaces in code fragments.
# Minimum value: 1, maximum value: 16, default value: 4.

TAB_SIZE               = 4

# This tag can be used to specify a number of aliases that act as commands in
# the documentation. An alias has the form:
# name=value
# For example adding
# "sideeffect=@par Side Effects:\n"
# will allow you to put the command \sideeffect (or @sideeffect) in the
# documentation, which will result in a user-defined paragraph with heading
# "Side Effects:". You can put \n's in the value part of an alias to insert
# newlines (in the resulting output). You can put ^^ in the value part of an
# alias to insert a newline as if a physical newline was in the original file.
# When you need a literal { or } or , in the value part of an alias you have to
# escape them by means of a backslash (\), this can lead to conflicts with the
# commands \{ and \} for these it is advised to use the version @{ and @} or use
# a double escape (\\{ and \\})

ALIASES                =

# Set the OPTIMIZE_OUTPUT_FOR_C tag to YES if your project consists of C sources
# only. Doxygen will then generate output that is more tailored for C. For
# instance, some of the names that are used will be different. The list of all
# members will be omitted, etc.
# The default value is: NO.

OPTIMIZE_OUTPUT_FOR_C  = YES

# Set the OPTIMIZE_OUTPUT_JAVA tag to YES if your project consists of Java or
# Python sources only. Doxygen will then generate output that is more tailored
# for that language. For instance, namespaces will be presented as packages,
# qualified scopes will look different, etc.
# The default value is: NO.

OPTIMIZE_OUTPUT_JAVA   = NO

# Set the OPTIMIZE_FOR_FORTRAN tag to YES if your project consists of Fortran
# sources. Doxygen will then generate output that is tailored for Fortran.
# The default value is: NO.

OPTIMIZE_FOR_FORTRAN   = NO

# Set the OPTIMIZE_OUTPUT_VHDL tag to YES if your project consists of VHDL
# sources. Doxygen will then generate output that is tailored for VHDL.
# The default value is: NO.

OPTIMIZE_OUTPUT_VHDL   = NO

# Set the OPTIMIZE_OUTPUT_SLICE tag to YES if your project consists of Slice
# sources only. Doxygen will then generate output that is more tailored for that
# language. For instance, namespaces will be presented as modules, types will be
# separated into more groups, etc.
# The default value is: NO.

OPTIMIZE_OUTPUT_SLICE  = NO

# Doxygen selects the parser to use depending on the extension of the files it
# parses. With this tag you can assign which parser to use for a given
# extension. Doxygen has a built-in mapping, but you can override or extend it
# using this tag. The format is ext=language, where ext is a file extension, and
# language is one of the parsers supported by doxygen: IDL, Java, JavaScript,
# Csharp (C#), C, C++, D, PHP, md (Markdown), Objective-C, Python, Slice, VHDL,
# Fortran (fixed format Fortran: FortranFixed, free formatted Fortran:
# FortranFree, unknown formatted Fortran: Fortran. In the later case the parser
# tries to guess whether the code is fixed or free formatted code, this is the
# default for Fortran type files). For instance to make doxygen treat .inc files
# as Fortran files (default is PHP), and .f files as C (default is Fortran),
# use: inc=Fortran f=C.
#
# Note: For files without extension you can use no_extension as a placeholder.
#
# Note that for custom extensions you also need to set FILE_PATTERNS otherwise
# the files are not read by doxygen. When specifying no_extension you should add
# * to the FILE_PATTERNS.
#
# Note see also the list of default file extension mappings.

EXTENSION_MAPPING      =

# If the MARKDOWN_SUPPORT tag is enabled then doxygen pre-processes all comments
# according to the Markdown format, which allows for more readable
# documentation. See https://daringfireball.net/projects/markdown/ for details.
# The output of markdown processing is further processed by doxygen, so you can
# mix doxygen, HTML, and XML commands with Markdown formatting. Disable only in
# case of backward compatibilities issues.
# The default value is: YES.

MARKDOWN_SUPPORT       = YES

# When the TOC_INCLUDE_HEADINGS tag is set to a non-zero value, all headings up
# to that level are automatically included in the table of contents, even if
# they do not have an id attribute.
# Note: This feature currently applies only to Markdown headings.
# Minimum value: 0, maximum value: 99, default value: 5.
# This tag requires that the tag MARKDOWN_SUPPORT is set to YES.

TOC_INCLUDE_HEADINGS   = 5

# When enabled doxygen tries to link words that correspond to documented
# classes, or namespaces to their corresponding documentation. Such a link can
# be prevented in individual cases by putting a % sign in front of the word or
# globally by setting AUTOLINK_SUPPORT to NO.
# The default value is: YES.

AUTOLINK_SUPPORT       = YES

# If you use STL classes (i.e. std::string, std::vector, etc.) but do not want
# to include (a tag file for) the STL sources as input, then you should set this
# tag to YES in order to let doxygen match functions declarations and
# definitions whose arguments contain STL classes (e.g. func(std::string);
# versus func(std::string) {}). This also make the inheritance and collaboration
# diagrams that involve STL classes more complete and accurate.
# The default value is: NO.

BUILTIN_STL_SUPPORT    = NO

# If you use Microsoft's C++/CLI language, you should set this option to YES to
# enable parsing support.
# The default value is: NO.

CPP_CLI_SUPPORT        = NO

# Set the SIP_SUPPORT tag to YES if your project consists of sip (see:
# https://www.riverbankcomputing.com/software/sip/intro) sources only. Doxygen
# will parse them like normal C++ but will assume all classes use public instead
# of private inheritance when no explicit protection keyword is present.
# The default value is: NO.

SIP_SUPPORT            = NO

# For Microsoft's IDL there are propget and propput attributes to indicate
# getter and setter methods for a property. Setting this option to YES will make
# doxygen to replace the get and set methods by a property in the documentation.
# This will only work if the methods are indeed getting or setting a simple
# type. If this is not the case, or you want to show the methods anyway, you
# should set this option to NO.
# The default value is: YES.

IDL_PROPERTY_SUPPORT   = YES

# If member grouping is used in the documentation and the DISTRIBUTE_GROUP_DOC
# tag is set to YES then doxygen will reuse the documentation of the first
# member in the group (if any) for the other members of the group. By default
# all members of a group must be documented explicitly.
# The default value is: NO.

DISTRIBUTE_GROUP_DOC   = NO

# If one adds a struct or class to a group and this option is enabled, then also
# any nested class or struct is added to the same group. By default this option
# is disabled and one has to add nested compounds explicitly via \ingroup.
# The default value is: NO.

GROUP_NESTED_COMPOUNDS = NO

# Set the SUBGROUPING tag to YES to allow class member groups of the same type
# (for instance a group of public functions) to be put as a subgroup of that
# type (e.g. under the Public Functions section). Set it to NO to prevent
# subgrouping. Alternatively, this can be done per class using the
# \nosubgrouping command.
# The default value is: YES.

SUBGROUPING            = YES

# When the INLINE_GROUPED_CLASSES tag is set to YES, classes, structs and unions
# are shown inside the group in which they are included (e.g. using \ingroup)
# instead of on a separate page (for HTML and Man pages) or section (for LaTeX
# and RTF).
#
# Note that this feature does not work in combination with
# SEPARATE_MEMBER_PAGES.
# The default value is: NO.

INLINE_GROUPED_CLASSES = NO

# When the INLINE_SIMPLE_STRUCTS tag is set to YES, structs, classes, and unions
# with only public data fields or simple typedef fields will be shown inline in
# the documentation of the scope in which they are defined (i.e. file,
# namespace, or group documentation), provided this scope is documented. If set
# to NO, structs, classes, and unions are shown on a separate page (for HTML and
# Man pages) or section (for LaTeX and RTF).
# The default value is: NO.

INLINE_SIMPLE_STRUCTS  = NO

# When TYPEDEF_HIDES_STRUCT tag is enabled, a typedef of a struct, union, or
# enum is documented as struct, union, or enum with the name of the typedef. So
# typedef struct TypeS {} TypeT, will appear in the documentation as a struct
# with name TypeT. When disabled the typedef will appear as a member of a file,
# namespace, or class. And the struct will be named TypeS. This can typically be
# useful for C code in case the coding convention dictates that all compound
# types are typedef'ed and only the typedef is referenced, never the tag name.
# The default value is: NO.

TYPEDEF_HIDES_STRUCT   = NO

# The size of the symbol lookup cache can be set using LOOKUP_CACHE_SIZE. This
# cache is used to resolve symbols given their name and scope. Since this can be
# an expensive process and often the same symbol appears multiple times in the
# code, doxygen keeps a cache of pre-resolved symbols. If the cache is too small
# doxygen will become slower. If the cache is too large, memory is wasted. The
# cache size is given by this formula: 2^(16+LOOKUP_CACHE_SIZE). The valid range
# is 0..9, the default is 0, corresponding to a cache size of 2^16=65536
# symbols. At the end of a run doxygen will report the cache usage and suggest
# the optimal cache size from a speed point of view.
# Minimum value: 0, maximum value: 9, default value: 0.

LOOKUP_CACHE_SIZE      = 0

# The NUM_PROC_THREADS specifies the number threads doxygen is allowed to use
# during processing. When set to 0 doxygen will based this on the number of
# cores available in the system. You can set it explicitly to a value larger
# than 0 to get more control over the balance between CPU load and processing
# speed. At this moment only the input processing can be done using multiple
# threads. Since this is still an experimental feature the default is set to 1,
# which efficively disables parallel processing. Please report any issues you
# encounter. Generating dot graphs in parallel is controlled by the
# DOT_NUM_THREADS setting.
# Minimum value: 0, maximum value: 32, default value: 1.

NUM_PROC_THREADS       = 1

#---------------------------------------------------------------------------
# Build related configuration options
#---------------------------------------------------------------------------

# If the EXTRACT_ALL tag is set to YES, doxygen will assume all entities in
# documentation are documented, even if no documentation was available. Private
# class members and static file members will be hidden unless the
# EXTRACT_PRIVATE respectively EXTRACT_STATIC tags are set to YES.
# Note: This will also disable the warnings about undocumented members that are
# normally produced when WARNINGS is set to YES.
# The default value is: NO.

EXTRACT_ALL            = YES

# If the EXTRACT_PRIVATE tag is set to YES, all private members of a class will
# be included in the documentation.
# The default value is: NO.

EXTRACT_PRIVATE        = YES

# If the EXTRACT_PRIV_VIRTUAL tag is set to YES, documented private virtual
# methods of a class will be included in the documentation.
# The default value is: NO.

EXTRACT_PRIV_VIRTUAL   = NO

# If the EXTRACT_PACKAGE tag is set to YES, all members with package or internal
# scope will be included in the documentation.
# The default value is: NO.

EXTRACT_PACKAGE        = NO

# If the EXTRACT_STATIC tag is set to YES, all static members of a file will be
# included in the documentation.
# The default value is: NO.

EXTRACT_STATIC         = YES

# If the EXTRACT_LOCAL_CLASSES tag is set to YES, classes (and structs) defined
# locally in source files will be included in the documentation. If set to NO,
# only classes defined in header files are included. Does not have any effect
# for Java sources.
# The default value is: YES.

EXTRACT_LOCAL_CLASSES  = YES

# This flag is only useful for Objective-C code. If set to YES, local methods,
# which are defined in the implementation section but not in the interface are
# included in the documentation. If set to NO, only methods in the interface are
# included.
# The default value is: NO.

EXTRACT_LOCAL_METHODS  = NO

# If this flag is set to YES, the members of anonymous namespaces will be
# extracted and appear in the documentation as a namespace called
# 'anonymous_namespace{file}', where file will be replaced with the base name of
# the file that contains the anonymous namespace. By default anonymous namespace
# are hidden.
# The default value is: NO.

EXTRACT_ANON_NSPACES   = NO

# If this flag is set to YES, the name of an unnamed parameter in a declaration
# will be determined by the corresponding definition. By default unnamed
# parameters remain unnamed in the output.
# The default value is: YES.

RESOLVE_UNNAMED_PARAMS = YES

# If the HIDE_UNDOC_MEMBERS tag is set to YES, doxygen will hide all
# undocumented members inside documented classes or files. If set to NO these
# members will be included in the various overviews, but no documentation
# section is generated. This option has no effect if EXTRACT_ALL is enabled.
# The default value is: NO.

HIDE_UNDOC_MEMBERS     = NO

# If the HIDE_UNDOC_CLASSES tag is set to YES, doxygen will hide all
# undocumented classes that are normally visible in the class hierarchy. If set
# to NO, these classes will be included in the various overviews. This option
# has no effect if EXTRACT_ALL is enabled.
# The default value is: NO.

HIDE_UNDOC_CLASSES     = NO

# If the HIDE_FRIEND_COMPOUNDS tag is set to YES, doxygen will hide all friend
# declarations. If set to NO, these declarations will be included in the
# documentation.
# The default value is: NO.

HIDE_FRIEND_COMPOUNDS  = NO

# If the HIDE_IN_BODY_DOCS tag is set to YES, doxygen will hide any
# documentation blocks found inside the body of a function. If set to NO, these
# blocks will be appended to the function's detailed documentation block.
# The default value is: NO.

HIDE_IN_BODY_DOCS      = NO

# The INTERNAL_DOCS tag determines if documentation that is typed after a
# \internal command is included. If the tag is set to NO then the documentation
# will be excluded. Set it to YES to include the internal documentation.
# The default value is: NO.

INTERNAL_DOCS          = YES

# With the correct setting of option CASE_SENSE_NAMES doxygen will better be
# able to match the capabilities of the underlying filesystem. In case the
# filesystem is case sensitive (i.e. it supports files in the same directory
# whose names only differ in casing), the option must be set to YES to properly
# deal with such files in case they appear in the input. For filesystems that
# are not case sensitive the option should be be set to NO to properly deal with
# output files written for symbols that only differ in casing, such as for two
# classes, one named CLASS and the other named Class, and to also support
# references to files without having to specify the exact matching casing. On
# Windows (including Cygwin) and MacOS, users should typically set this option
# to NO, whereas on Linux or other Unix flavors it should typically be set to
# YES.
# The default value is: system dependent.

CASE_SENSE_NAMES       = YES

# If the HIDE_SCOPE_NAMES tag is set to NO then doxygen will show members with
# their full class and namespace scopes in the documentation. If set to YES, the
# scope will be hidden.
# The default value is: NO.

HIDE_SCOPE_NAMES       = NO

# If the HIDE_COMPOUND_REFERENCE tag is set to NO (default) then doxygen will
# append additional text to a page's title, such as Class Reference. If set to
# YES the compound reference will be hidden.
# The default value is: NO.

HIDE_COMPOUND_REFERENCE= NO

# If the SHOW_INCLUDE_FILES tag is set to YES then doxygen will put a list of
# the files that are included by a file in the documentation of that file.
# The default value is: YES.

SHOW_INCLUDE_FILES     = YES

# If the SHOW_GROUPED_MEMB_INC tag is set to YES then Doxygen will add for each
# grouped member an include statement to the documentation, telling the reader
# which file to include in order to use the member.
# The default value is: NO.

SHOW_GROUPED_MEMB_INC  = NO

# If the FORCE_LOCAL_INCLUDES tag is set to YES then doxygen will list include
# files with double quotes in the documentation rather than with sharp brackets.
# The default value is: NO.

FORCE_LOCAL_INCLUDES   = NO

# If the INLINE_INFO tag is set to YES then a tag [inline] is inserted in the
# documentation for inline members.
# The default value is: YES.

INLINE_INFO            = YES

# If the SORT_MEMBER_DOCS tag is set to YES then doxygen will sort the
# (detailed) documentation of file and class members alphabetically by member
# name. If set to NO, the members will appear in declaration order.
# The default value is: YES.

SORT_MEMBER_DOCS       = YES

# If the SORT_BRIEF_DOCS tag is set to YES then doxygen will sort the brief
# descriptions of file, namespace and class members alphabetically by member
# name. If set to NO, the members will appear in declaration order. Note that
# this will also influence the order of the classes in the class list.
# The default value is: NO.

SORT_BRIEF_DOCS        = NO

# If the SORT_MEMBERS_CTORS_1ST tag is set to YES then doxygen will sort the
# (brief and detailed) documentation of class members so that constructors and
# destructors are listed first. If set to NO the constructors will appear in the
# respective orders defined by SORT_BRIEF_DOCS and SORT_MEMBER_DOCS.
# Note: If SORT_BRIEF_DOCS is set to NO this option is ignored for sorting brief
# member documentation.
# Note: If SORT_MEMBER_DOCS is set to NO this option is ignored for sorting
# detailed member documentation.
# The default value is: NO.

SORT_MEMBERS_CTORS_1ST = NO

# If the SORT_GROUP_NAMES tag is set to YES then doxygen will sort the hierarchy
# of group names into alphabetical order. If set to NO the group names will
# appear in their defined order.
# The default value is: NO.

SORT_GROUP_NAMES       = NO

# If the SORT_BY_SCOPE_NAME tag is set to YES, the class list will be sorted by
# fully-qualified names, including namespaces. If set to NO, the class list will
# be sorted only by class name, not including the namespace part.
# Note: This option is not very useful if HIDE_SCOPE_NAMES is set to YES.
# Note: This option applies only to the class list, not to the alphabetical
# list.
# The default value is: NO.

SORT_BY_SCOPE_NAME     = NO

# If the STRICT_PROTO_MATCHING option is enabled and doxygen fails to do proper
# type resolution of all parameters of a function it will reject a match between
# the prototype and the implementation of a member function even if there is
# only one candidate or it is obvious which candidate to choose by doing a
# simple string match. By disabling STRICT_PROTO_MATCHING doxygen will still
# accept a match between prototype and implementation in such cases.
# The default value is: NO.

STRICT_PROTO_MATCHING  = NO

# The GENERATE_TODOLIST tag can be used to enable (YES) or disable (NO) the todo
# list. This list is created by putting \todo commands in the documentation.
# The default value is: YES.

GENERATE_TODOLIST      = YES

# The GENERATE_TESTLIST tag can be used to enable (YES) or disable (NO) the test
# list. This list is created by putting \test commands in the documentation.
# The default value is: YES.

GENERATE_TESTLIST      = YES

# The GENERATE_BUGLIST tag can be used to enable (YES) or disable (NO) the bug
# list. This list is created by putting \bug commands in the documentation.
# The default value is: YES.

GENERATE_BUGLIST       = YES

# The GENERATE_DEPRECATEDLIST tag can be used to enable (YES) or disable (NO)
# the deprecated list. This list is created by putting \deprecated commands in
# the documentation.
# The default value is: YES.

GENERATE_DEPRECATEDLIST= YES

# The ENABLED_SECTIONS tag can be used to enable conditional documentation
# sections, marked by \if <section_label> ... \endif and \cond <section_label>
# ... \endcond blocks.

ENABLED_SECTIONS       =

# The MAX_INITIALIZER_LINES tag determines the maximum number of lines that the
# initial value of a variable or macro / define can have for it to appear in the
# documentation. If the initializer consists of more lines than specified here
# it will be hidden. Use a value of 0 to hide initializers completely. The
# appearance of the value of individual variables and macros / defines can be
# controlled using \showinitializer or \hideinitializer command in the
# documentation regardless of this setting.
# Minimum value: 0, maximum value: 10000, default value: 30.

MAX_INITIALIZER_LINES  = 30

# Set the SHOW_USED_FILES tag to NO to disable the list of files generated at
# the bottom of the documentation of classes and structs. If set to YES, the
# list will mention the files that were used to generate the documentation.
# The default value is: YES.

SHOW_USED_FILES        = YES

# Set the SHOW_FILES tag to NO to disable the generation of the Files page. This
# will remove the Files entry from the Quick Index and from the Folder Tree View
# (if specified).
# The default value is: YES.

SHOW_FILES             = YES

# Set the SHOW_NAMESPACES tag to NO to disable the generation of the Namespaces
# page. This will remove the Namespaces entry from the Quick Index and from the
# Folder Tree View (if specified).
# The default value is: YES.

SHOW_NAMESPACES        = YES

# The FILE_VERSION_FILTER tag can be used to specify a program or script that
# doxygen should invoke to get the current version for each file (typically from
# the version control system). Doxygen will invoke the program by executing (via
# popen()) the command command input-file, where command is the value of the
# FILE_VERSION_FILTER tag, and input-file is the name of an input file provided
# by doxygen. Whatever the program writes to standard output is used as the file
# version. For an example see the documentation.

FILE_VERSION_FILTER    =

# The LAYOUT_FILE tag can be used to specify a layout file which will be parsed
# by doxygen. The layout file controls the global structure of the generated
# output files in an output format independent way. To create the layout file
# that represents doxygen's defaults, run doxygen with the -l option. You can
# optionally specify a file name after the option, if omitted DoxygenLayout.xml
# will be used as the name of the layout file.
#
# Note that if you run doxygen from a directory containing a file called
# DoxygenLayout.xml, doxygen will parse it automatically even if the LAYOUT_FILE
# tag is left empty.

LAYOUT_FILE            =

# The CITE_BIB_FILES tag can be used to specify one or more bib files containing
# the reference definitions. This must be a list of .bib files. The .bib
# extension is automatically appended if omitted. This requires the bibtex tool
# to be installed. See also https://en.wikipedia.org/wiki/BibTeX for more info.
# For LaTeX the style of the bibliography can be controlled using
# LATEX_BIB_STYLE. To use this feature you need bibtex and perl available in the
# search path. See also \cite for info how to create references.

CITE_BIB_FILES         =

#---------------------------------------------------------------------------
# Configuration options related to warning and progress messages
#---------------------------------------------------------------------------

# The QUIET tag can be used to turn on/off the messages that are generated to
# standard output by doxygen. If QUIET is set to YES this implies that the
# messages are off.
# The default value is: NO.

QUIET                  = NO

# The WARNINGS tag can be used to turn on/off the warning messages that are
# generated to standard error (stderr) by doxygen. If WARNINGS is set to YES
# this implies that the warnings are on.
#
# Tip: Turn warnings on while writing the documentation.
# The default value is: YES.

WARNINGS               = YES

# If the WARN_IF_UNDOCUMENTED tag is set to YES then doxygen will generate
# warnings for undocumented members. If EXTRACT_ALL is set to YES then this flag
# will automatically be disabled.
# The default value is: YES.

WARN_IF_UNDOCUMENTED   = YES

# If the WARN_IF_DOC_ERROR tag is set to YES, doxygen will generate warnings for
# potential errors in the documentation, such as not documenting some parameters
# in a documented function, or documenting parameters that don't exist or using
# markup commands wrongly.
# The default value is: YES.

WARN_IF_DOC_ERROR      = YES

# This WARN_NO_PARAMDOC option can be enabled to get warnings for functions that
# are documented, but have no documentation for their parameters or return
# value. If set to NO, doxygen will only warn about wrong or incomplete
# parameter documentation, but not about the absence of documentation. If
# EXTRACT_ALL is set to YES then this flag will automatically be disabled.
# The default value is: NO.

WARN_NO_PARAMDOC       = NO

# If the WARN_AS_ERROR tag is set to YES then doxygen will immediately stop when
# a warning is encountered. If the WARN_AS_ERROR tag is set to FAIL_ON_WARNINGS
# then doxygen will continue running as if WARN_AS_ERROR tag is set to NO, but
# at the end of the doxygen process doxygen will return with a non-zero status.
# Possible values are: NO, YES and FAIL_ON_WARNINGS.
# The default value is: NO.

WARN_AS_ERROR          = NO

# The WARN_FORMAT tag determines the format of the warning messages that doxygen
# can produce. The string should contain the $file, $line, and $text tags, which
# will be replaced by the file and line number from which the warning originated
# and the warning text. Optionally the format may contain $version, which will
# be replaced by the version of the file (if it could be obtained via
# FILE_VERSION_FILTER)
# The default value is: $file:$line: $text.

WARN_FORMAT            = "$file:$line: $text"

# The WARN_LOGFILE tag can be used to specify a file to which warning and error
# messages should be written. If left blank the output is written to standard
# error (stderr).

WARN_LOGFILE           =

#---------------------------------------------------------------------------
# Configuration options related to the input files
#---------------------------------------------------------------------------

# The INPUT tag is used to specify the files and/or directories that contain
# documented source files. You may enter file names like myfile.cpp or
# directories like /usr/src/myproject. Separate the files or directories with
# spaces. See also FILE_PATTERNS and EXTENSION_MAPPING
# Note: If this tag is empty the current directory is searched.

INPUT                  = .

# This tag can be used to specify the character encoding of the source files
# that doxygen parses. Internally doxygen uses the UTF-8 encoding. Doxygen uses
# libiconv (or the iconv built into libc) for the transcoding. See the libiconv
# documentation (see:
# https://www.gnu.org/software/libiconv/) for the list of possible encodings.
# The default value is: UTF-8.

INPUT_ENCODING         = UTF-8

# If the value of the INPUT tag contains directories, you can use the
# FILE_PATTERNS tag to specify one or more wildcard patterns (like *.cpp and
# *.h) to filter out the source-files in the directories.
#
# Note that for custom extensions or not directly supported extensions you also
# need to set EXTENSION_MAPPING for the extension otherwise the files are not
# read by doxygen.
#
# Note the list of default checked file patterns might differ from the list of
# default file extension mappings.
#
# If left blank the following patterns are tested:*.c, *.cc, *.cxx, *.cpp,
# *.c++, *.java, *.ii, *.ixx, *.ipp, *.i++, *.inl, *.idl, *.ddl, *.odl, *.h,
# *.hh, *.hxx, *.hpp, *.h++, *.cs, *.d, *.php, *.php4, *.php5, *.phtml, *.inc,
# *.m, *.markdown, *.md, *.mm, *.dox (to be provided as doxygen C comment),
# *.py, *.pyw, *.f90, *.f95, *.f03, *.f08, *.f18, *.f, *.for, *.vhd, *.vhdl,
# *.ucf, *.qsf and *.ice.

FILE_PATTERNS          = *.c \
                         *.cc \
                         *.cxx \
                         *.cpp \
                         *.c++ \
                         *.java \
                         *.ii \
                         *.ixx \
                         *.ipp \
                         *.i++ \
                         *.inl \
                         *.idl \
                         *.ddl \
                         *.odl \
                         *.h \
                         *.hh \
                         *.hxx \
                         *.hpp \
                         *.h++ \
                         *.cs \
                         *.d \
                         *.php \
                         *.php4 \
                         *.php5 \
                         *.phtml \
                         *.inc \
                         *.m \
                         *.markdown \
                         *.md \
                         *.mm \
                         *.dox \
                         *.py \
                         *.pyw \
                         *.f90 \
                         *.f95 \
                         *.f03 \
                         *.f08 \
                         *.f18 \
                         *.f \
                         *.for \
                         *.vhd \
                         *.vhdl \
                         *.ucf \
                         *.qsf \
                         *.ice

# The RECURSIVE tag can be used to specify whether or not subdirectories should
# be searched for input files as well.
# The default value is: NO.

RECURSIVE              = YES

# The EXCLUDE tag can be used to specify files and/or directories that should be
# excluded from the INPUT source files. This way you can easily exclude a
# subdirectory from a directory tree whose root is specified with the INPUT tag.
#
# Note that relative paths are relative to the directory from which doxygen is
# run.

EXCLUDE                =

# The EXCLUDE_SYMLINKS tag can be used to select whether or not files or
# directories that are symbolic links (a Unix file system feature) are excluded
# from the input.
# The default value is: NO.

EXCLUDE_SYMLINKS       = NO

# If the value of the INPUT tag contains directories, you can use the
# EXCLUDE_PATTERNS tag to specify one or more wildcard patterns to exclude
# certain files from those directories.
#
# Note that the wildcards are matched against the file with absolute path, so to
# exclude all test directories for example use the pattern */test/*

EXCLUDE_PATTERNS       = *_test.cpp *_test.hpp */build/*

# The EXCLUDE_SYMBOLS tag can be used to specify one or more symbol names
# (namespaces, classes, functions, etc.) that should be excluded from the
# output. The symbol name can be a fully qualified name, a word, or if the
# wildcard * is used, a substring. Examples: ANamespace, AClass,
# AClass::ANamespace, ANamespace::*Test
#
# Note that the wildcards are matched against the file with absolute path, so to
# exclude all test directories use the pattern */test/*

EXCLUDE_SYMBOLS        =

# The EXAMPLE_PATH tag can be used to specify one or more files or directories
# that contain example code fragments that are included (see the \include
# command).

EXAMPLE_PATH           =

# If the value of the EXAMPLE_PATH tag contains directories, you can use the
# EXAMPLE_PATTERNS tag to specify one or more wildcard pattern (like *.cpp and
# *.h) to filter out the source-files in the directories. If left blank all
# files are included.

EXAMPLE_PATTERNS       = *

# If the EXAMPLE_RECURSIVE tag is set to YES then subdirectories will be
# searched for input files to be used with the \include or \dontinclude commands
# irrespective of the value of the RECURSIVE tag.
# The default value is: NO.

EXAMPLE_RECURSIVE      = NO

# The IMAGE_PATH tag can be used to specify one or more files or directories
# that contain images that are to be included in the documentation (see the
# \image command).

IMAGE_PATH             =

# The INPUT_FILTER tag can be used to specify a program that doxygen should
# invoke to filter for each input file. Doxygen will invoke the filter program
# by executing (via popen()) the command:
#
# <filter> <input-file>
#
# where <filter> is the value of the INPUT_FILTER tag, and <input-file> is the
# name of an input file. Doxygen will then use the output that the filter
# program writes to standard output. If FILTER_PATTERNS is specified, this tag
# will be ignored.
#
# Note that the filter must not add or remove lines; it is applied before the
# code is scanned, but not when the output code is generated. If lines are added
# or removed, the anchors will not be placed correctly.
#
# Note that for custom extensions or not directly supported extensions you also
# need to set EXTENSION_MAPPING for the extension otherwise the files are not
# properly processed by doxygen.

INPUT_FILTER           =

# The FILTER_PATTERNS tag can be used to specify filters on a per file pattern
# basis. Doxygen will compare the file name with each pattern and apply the
# filter if there is a match. The filters are a list of the form: pattern=filter
# (like *.cpp=my_cpp_filter). See INPUT_FILTER for further information on how
# filters are used. If the FILTER_PATTERNS tag is empty or if none of the
# patterns match the file name, INPUT_FILTER is applied.
#
# Note that for custom extensions or not directly supported extensions you also
# need to set EXTENSION_MAPPING for the extension otherwise the files are not
# properly processed by doxygen.

FILTER_PATTERNS        =

# If the FILTER_SOURCE_FILES tag is set to YES, the input filter (if set using
# INPUT_FILTER) will also be used to filter the input files that are used for
# producing the source files to browse (i.e. when SOURCE_BROWSER is set to YES).
# The default value is: NO.

FILTER_SOURCE_FILES    = NO

# The FILTER_SOURCE_PATTERNS tag can be used to specify source filters per file
# pattern. A pattern will override the setting for FILTER_PATTERN (if any) and
# it is also possible to disable source filtering for a specific pattern using
# *.ext= (so without naming a filter).
# This tag requires that the tag FILTER_SOURCE_FILES is set to YES.

FILTER_SOURCE_PATTERNS = 

# If the USE_MDFILE_AS_MAINPAGE tag refers to the name of a markdown file that
# is part of the input, its contents will be placed on the main page
# (index.html). This can be useful if you have a project on for instance GitHub
# and want to reuse the introduction page also for the doxygen output.

USE_MDFILE_AS_MAINPAGE = ./README.md

#---------------------------------------------------------------------------
# Configuration options related to source browsing
#---------------------------------------------------------------------------

# If the SOURCE_BROWSER tag is set to YES then a list of source files will be
# generated. Documented entities will be cross-referenced with these sources.
#
# Note: To get rid of all source code in the generated output, make sure that
# also VERBATIM_HEADERS is set to NO.
# The default value is: NO.

SOURCE_BROWSER         = NO

# Setting the INLINE_SOURCES tag to YES will include the body of functions,
# classes and enums directly into the documentation.
# The default value is: NO.

INLINE_SOURCES         = NO

# Setting the STRIP_CODE_COMMENTS tag to YES will instruct doxygen to hide any
# special comment blocks from generated source code fragments. Normal C, C++ and
# Fortran comments will always remain visible.
# The default value is: YES.

STRIP_CODE_COMMENTS    = YES

# If the REFERENCED_BY_RELATION tag is set to YES then for each documented
# entity all documented functions referencing it will be listed.
# The default value is: NO.

REFERENCED_BY_RELATION = NO

# If the REFERENCES_RELATION tag is set to YES then for each documented function
# all documented entities called/used by that function will be listed.
# The default value is: NO.

REFERENCES_RELATION    = NO

# If the REFERENCES_LINK_SOURCE tag is set to YES and SOURCE_BROWSER tag is set
# to YES then the hyperlinks from functions in REFERENCES_RELATION and
# REFERENCED_BY_RELATION lists will link to the source code. Otherwise they will
# link to the documentation.
# The default value is: YES.

REFERENCES_LINK_SOURCE = YES

# If SOURCE_TOOLTIPS is enabled (the default) then hovering a hyperlink in the
# source code will show a tooltip with additional information such as prototype,
# brief description and links to the definition and documentation. Since this
# will make the HTML file larger and loading of large files a bit slower, you
# can opt to disable this feature.
# The default value is: YES.
# This tag requires that the tag SOURCE_BROWSER is set to YES.

SOURCE_TOOLTIPS        = YES

# If the USE_HTAGS tag is set to YES then the references to source code will
# point to the HTML generated by the htags(1) tool instead of doxygen built-in
# source browser. The htags tool is part of GNU's global source tagging system
# (see https://www.gnu.org/software/global/global.html). You will need version
# 4.8.6 or higher.
#
# To use it do the following:
# - Install the latest version of global
# - Enable SOURCE_BROWSER and USE_HTAGS in the configuration file
# - Make sure the INPUT points to the root of the source tree
# - Run doxygen as normal
#
# Doxygen will invoke htags (and that will in turn invoke gtags), so these
# tools must be available from the command line (i.e. in the search path).
#
# The result: instead of the source browser generated by doxygen, the links to
# source code will now point to the output of htags.
# The default value is: NO.
# This tag requires that the tag SOURCE_BROWSER is set to YES.

USE_HTAGS              = NO

# If the VERBATIM_HEADERS tag is set the YES then doxygen will generate a
# verbatim copy of the header file for each class for which an include is
# specified. Set to NO to disable this.
# See also: Section \class.
# The default value is: YES.

VERBATIM_HEADERS       = YES

# If the CLANG_ASSISTED_PARSING tag is set to YES then doxygen will use the
# clang parser (see:
# http://clang.llvm.org/) for more accurate parsing at the cost of reduced
# performance. This can be particularly helpful with template rich C++ code for
# which doxygen's built-in parser lacks the necessary type information.
# Note: The availability of this option depends on whether or not doxygen was
# generated with the -Duse_libclang=ON option for CMake.
# The default value is: NO.

CLANG_ASSISTED_PARSING = NO

# If clang assisted parsing is enabled and the CLANG_ADD_INC_PATHS tag is set to
# YES then doxygen will add the directory of each input to the include path.
# The default value is: YES.

CLANG_ADD_INC_PATHS    = YES

# If clang assisted parsing is enabled you can provide the compiler with command
# line options that you would normally use when invoking the compiler. Note that
# the include paths will already be set by doxygen for the files and directories
# specified with INPUT and INCLUDE_PATH.
# This tag requires that the tag CLANG_ASSISTED_PARSING is set to YES.

CLANG_OPTIONS          =

# If clang assisted parsing is enabled you can provide the clang parser with the
# path to the directory containing a file called compile_commands.json. This
# file is the compilation database (see:
# http://clang.llvm.org/docs/HowToSetupToolingForLLVM.html) containing the
# options used when the source files were built. This is equivalent to
# specifying the -p option to a clang tool, such as clang-check. These options
# will then be passed to the parser. Any options specified with CLANG_OPTIONS
# will be added as well.
# Note: The availability of this option depends on whether or not doxygen was
# generated with the -Duse_libclang=ON option for CMake.

CLANG_DATABASE_PATH    =

#---------------------------------------------------------------------------
# Configuration options related to the alphabetical class index
#---------------------------------------------------------------------------

# If the ALPHABETICAL_INDEX tag is set to YES, an alphabetical index of all
# compounds will be generated. Enable this if the project contains a lot of
# classes, structs, unions or interfaces.
# The default value is: YES.

ALPHABETICAL_INDEX     = YES

# In case all classes in a project start with a common prefix, all classes will
# be put under the same header in the alphabetical index. The IGNORE_PREFIX tag
# can be used to specify a prefix (or a list of prefixes) that should be ignored
# while generating the index headers.
# This tag requires that the tag ALPHABETICAL_INDEX is set to YES.

IGNORE_PREFIX          =

#---------------------------------------------------------------------------
# Configuration options related to the HTML output
#---------------------------------------------------------------------------

# If the GENERATE_HTML tag is set to YES, doxygen will generate HTML output
# The default value is: YES.

GENERATE_HTML          = YES

# The HTML_OUTPUT tag is used to specify where the HTML docs will be put. If a
# relative path is entered the value of OUTPUT_DIRECTORY will be put in front of
# it.
# The default directory is: html.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_OUTPUT            = html

# The HTML_FILE_EXTENSION tag can be used to specify the file extension for each
# generated HTML page (for example: .htm, .php, .asp).
# The default value is: .html.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_FILE_EXTENSION    = .html

# The HTML_HEADER tag can be used to specify a user-defined HTML header file for
# each generated HTML page. If the tag is left blank doxygen will generate a
# standard header.
#
# To get valid HTML the header file that includes any scripts and style sheets
# that doxygen needs, which is dependent on the configuration options used (e.g.
# the setting GENERATE_TREEVIEW). It is highly recommended to start with a
# default header using
# doxygen -w html new_header.html new_footer.html new_stylesheet.css
# YourConfigFile
# and then modify the file new_header.html. See also section "Doxygen usage"
# for information on how to generate the default header that doxygen normally
# uses.
# Note: The header is subject to change so you typically have to regenerate the
# default header when upgrading to a newer version of doxygen. For a description
# of the possible markers and block names see the documentation.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_HEADER            =

# The HTML_FOOTER tag can be used to specify a user-defined HTML footer for each
# generated HTML page. If the tag is left blank doxygen will generate a standard
# footer. See HTML_HEADER for more information on how to generate a default
# footer and what special commands can be used inside the footer. See also
# section "Doxygen usage" for information on how to generate the default footer
# that doxygen normally uses.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_FOOTER            =

# The HTML_STYLESHEET tag can be used to specify a user-defined cascading style
# sheet that is used by each HTML page. It can be used to fine-tune the look of
# the HTML output. If left blank doxygen will generate a default style sheet.
# See also section "Doxygen usage" for information on how to generate the style
# sheet that doxygen normally uses.
# Note: It is recommended to use HTML_EXTRA_STYLESHEET instead of this tag, as
# it is more robust and this tag (HTML_STYLESHEET) will in the future become
# obsolete.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_STYLESHEET        =

# The HTML_EXTRA_STYLESHEET tag can be used to specify additional user-defined
# cascading style sheets that are included after the standard style sheets
# created by doxygen. Using this option one can overrule certain style aspects.
# This is preferred over using HTML_STYLESHEET since it does not replace the
# standard style sheet and is therefore more robust against future updates.
# Doxygen will copy the style sheet files to the output directory.
# Note: The order of the extra style sheet files is of importance (e.g. the last
# style sheet in the list overrules the setting of the previous ones in the
# list). For an example see the documentation.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_EXTRA_STYLESHEET  =

# The HTML_EXTRA_FILES tag can be used to specify one or more extra images or
# other source files which should be copied to the HTML output directory. Note
# that these files will be copied to the base HTML output directory. Use the
# $relpath^ marker in the HTML_HEADER and/or HTML_FOOTER files to load these
# files. In the HTML_STYLESHEET file, use the file name only. Also note that the
# files will be copied as-is; there are no commands or markers available.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_EXTRA_FILES       =

# The HTML_COLORSTYLE_HUE tag controls the color of the HTML output. Doxygen
# will adjust the colors in the style sheet and background images according to
# this color. Hue is specified as an angle on a colorwheel, see
# https://en.wikipedia.org/wiki/Hue for more information. For instance the value
# 0 represents red, 60 is yellow, 120 is green, 180 is cyan, 240 is blue, 300
# purple, and 360 is red again.
# Minimum value: 0, maximum value: 359, default value: 220.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_COLORSTYLE_HUE    = 220

# The HTML_COLORSTYLE_SAT tag controls the purity (or saturation) of the colors
# in the HTML output. For a value of 0 the output will use grayscales only. A
# value of 255 will produce the most vivid colors.
# Minimum value: 0, maximum value: 255, default value: 100.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_COLORSTYLE_SAT    = 100

# The HTML_COLORSTYLE_GAMMA tag controls the gamma correction applied to the
# luminance component of the colors in the HTML output. Values below 100
# gradually make the output lighter, whereas values above 100 make the output
# darker. The value divided by 100 is the actual gamma applied, so 80 represents
# a gamma of 0.8, The value 220 represents a gamma of 2.2, and 100 does not
# change the gamma.
# Minimum value: 40, maximum value: 240, default value: 80.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_COLORSTYLE_GAMMA  = 80

# If the HTML_TIMESTAMP tag is set to YES then the footer of each generated HTML
# page will contain the date and time when the page was generated. Setting this
# to YES can help to show when doxygen was last run and thus if the
# documentation is up to date.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_TIMESTAMP         = NO

# If the HTML_DYNAMIC_MENUS tag is set to YES then the generated HTML
# documentation will contain a main index with vertical navigation menus that
# are dynamically created via JavaScript. If disabled, the navigation index will
# consists of multiple levels of tabs that are statically embedded in every HTML
# page. Disable this option to support browsers that do not have JavaScript,
# like the Qt help browser.
# The default value is: YES.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_DYNAMIC_MENUS     = YES

# If the HTML_DYNAMIC_SECTIONS tag is set to YES then the generated HTML
# documentation will contain sections that can be hidden and shown after the
# page has loaded.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_DYNAMIC_SECTIONS  = NO

# With HTML_INDEX_NUM_ENTRIES one can control the preferred number of entries
# shown in the various tree structured indices initially; the user can expand
# and collapse entries dynamically later on. Doxygen will expand the tree to
# such a level that at most the specified number of entries are visible (unless
# a fully collapsed tree already exceeds this amount). So setting the number of
# entries 1 will produce a full collapsed tree by default. 0 is a special value
# representing an infinite number of entries and will result in a full expanded
# tree by default.
# Minimum value: 0, maximum value: 9999, default value: 100.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_INDEX_NUM_ENTRIES = 100

# If the GENERATE_DOCSET tag is set to YES, additional index files will be
# generated that can be used as input for Apple's Xcode 3 integrated development
# environment (see:
# https://developer.apple.com/xcode/), introduced with OSX 10.5 (Leopard). To
# create a documentation set, doxygen will generate a Makefile in the HTML
# output directory. Running make will produce the docset in that directory and
# running make install will install the docset in
# ~/Library/Developer/Shared/Documentation/DocSets so that Xcode will find it at
# startup. See https://developer.apple.com/library/archive/featuredarticles/Doxy
# genXcode/_index.html for more information.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

GENERATE_DOCSET        = NO

# This tag determines the name of the docset feed. A documentation feed provides
# an umbrella under which multiple documentation sets from a single provider
# (such as a company or product suite) can be grouped.
# The default value is: Doxygen generated docs.
# This tag requires that the tag GENERATE_DOCSET is set to YES.

DOCSET_FEEDNAME        = "Doxygen generated docs"

# This tag specifies a string that should uniquely identify the documentation
# set bundle. This should be a reverse domain-name style string, e.g.
# com.mycompany.MyDocSet. Doxygen will append .docset to the name.
# The default value is: org.doxygen.Project.
# This tag requires that the tag GENERATE_DOCSET is set to YES.

DOCSET_BUNDLE_ID       = org.doxygen.Project

# The DOCSET_PUBLISHER_ID tag specifies a string that should uniquely identify
# the documentation publisher. This should be a reverse domain-name style
# string, e.g. com.mycompany.MyDocSet.documentation.
# The default value is: org.doxygen.Publisher.
# This tag requires that the tag GENERATE_DOCSET is set to YES.

DOCSET_PUBLISHER_ID    = org.doxygen.Publisher

# The DOCSET_PUBLISHER_NAME tag identifies the documentation publisher.
# The default value is: Publisher.
# This tag requires that the tag GENERATE_DOCSET is set to YES.

DOCSET_PUBLISHER_NAME  = Publisher

# If the GENERATE_HTMLHELP tag is set to YES then doxygen generates three
# additional HTML index files: index.hhp, index.hhc, and index.hhk. The
# index.hhp is a project file that can be read by Microsoft's HTML Help Workshop
# (see:
# https://www.microsoft.com/en-us/download/details.aspx?id=21138) on Windows.
#
# The HTML Help Workshop contains a compiler that can convert all HTML output
# generated by doxygen into a single compiled HTML file (.chm). Compiled HTML
# files are now used as the Windows 98 help format, and will replace the old
# Windows help format (.hlp) on all Windows platforms in the future. Compressed
# HTML files also contain an index, a table of contents, and you can search for
# words in the documentation. The HTML workshop also contains a viewer for
# compressed HTML files.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

GENERATE_HTMLHELP      = NO

# The CHM_FILE tag can be used to specify the file name of the resulting .chm
# file. You can add a path in front of the file if the result should not be
# written to the html output directory.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

CHM_FILE               =

# The HHC_LOCATION tag can be used to specify the location (absolute path
# including file name) of the HTML help compiler (hhc.exe). If non-empty,
# doxygen will try to run the HTML help compiler on the generated index.hhp.
# The file has to be specified with full path.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

HHC_LOCATION           =

# The GENERATE_CHI flag controls if a separate .chi index file is generated
# (YES) or that it should be included in the main .chm file (NO).
# The default value is: NO.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

GENERATE_CHI           = NO

# The CHM_INDEX_ENCODING is used to encode HtmlHelp index (hhk), content (hhc)
# and project file content.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

CHM_INDEX_ENCODING     =

# The BINARY_TOC flag controls whether a binary table of contents is generated
# (YES) or a normal table of contents (NO) in the .chm file. Furthermore it
# enables the Previous and Next buttons.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

BINARY_TOC             = NO

# The TOC_EXPAND flag can be set to YES to add extra items for group members to
# the table of contents of the HTML help documentation and to the tree view.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTMLHELP is set to YES.

TOC_EXPAND             = NO

# If the GENERATE_QHP tag is set to YES and both QHP_NAMESPACE and
# QHP_VIRTUAL_FOLDER are set, an additional index file will be generated that
# can be used as input for Qt's qhelpgenerator to generate a Qt Compressed Help
# (.qch) of the generated HTML documentation.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

GENERATE_QHP           = NO

# If the QHG_LOCATION tag is specified, the QCH_FILE tag can be used to specify
# the file name of the resulting .qch file. The path specified is relative to
# the HTML output folder.
# This tag requires that the tag GENERATE_QHP is set to YES.

QCH_FILE               =

# The QHP_NAMESPACE tag specifies the namespace to use when generating Qt Help
# Project output. For more information please see Qt Help Project / Namespace
# (see:
# https://doc.qt.io/archives/qt-4.8/qthelpproject.html#namespace).
# The default value is: org.doxygen.Project.
# This tag requires that the tag GENERATE_QHP is set to YES.

QHP_NAMESPACE          = org.doxygen.Project

# The QHP_VIRTUAL_FOLDER tag specifies the namespace to use when generating Qt
# Help Project output. For more information please see Qt Help Project / Virtual
# Folders (see:
# https://doc.qt.io/archives/qt-4.8/qthelpproject.html#virtual-folders).
# The default value is: doc.
# This tag requires that the tag GENERATE_QHP is set to YES.

QHP_VIRTUAL_FOLDER     = doc

# If the QHP_CUST_FILTER_NAME tag is set, it specifies the name of a custom
# filter to add. For more information please see Qt Help Project / Custom
# Filters (see:
# https://doc.qt.io/archives/qt-4.8/qthelpproject.html#custom-filters).
# This tag requires that the tag GENERATE_QHP is set to YES.

QHP_CUST_FILTER_NAME   =

# The QHP_CUST_FILTER_ATTRS tag specifies the list of the attributes of the
# custom filter to add. For more information please see Qt Help Project / Custom
# Filters (see:
# https://doc.qt.io/archives/qt-4.8/qthelpproject.html#custom-filters).
# This tag requires that the tag GENERATE_QHP is set to YES.

QHP_CUST_FILTER_ATTRS  =

# The QHP_SECT_FILTER_ATTRS tag specifies the list of the attributes this
# project's filter section matches. Qt Help Project / Filter Attributes (see:
# https://doc.qt.io/archives/qt-4.8/qthelpproject.html#filter-attributes).
# This tag requires that the tag GENERATE_QHP is set to YES.

QHP_SECT_FILTER_ATTRS  =

# The QHG_LOCATION tag can be used to specify the location (absolute path
# including file name) of Qt's qhelpgenerator. If non-empty doxygen will try to
# run qhelpgenerator on the generated .qhp file.
# This tag requires that the tag GENERATE_QHP is set to YES.

QHG_LOCATION           =

# If the GENERATE_ECLIPSEHELP tag is set to YES, additional index files will be
# generated, together with the HTML files, they form an Eclipse help plugin. To
# install this plugin and make it available under the help contents menu in
# Eclipse, the contents of the directory containing the HTML and XML files needs
# to be copied into the plugins directory of eclipse. The name of the directory
# within the plugins directory should be the same as the ECLIPSE_DOC_ID value.
# After copying Eclipse needs to be restarted before the help appears.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

GENERATE_ECLIPSEHELP   = NO

# A unique identifier for the Eclipse help plugin. When installing the plugin
# the directory name containing the HTML and XML files should also have this
# name. Each documentation set should have its own identifier.
# The default value is: org.doxygen.Project.
# This tag requires that the tag GENERATE_ECLIPSEHELP is set to YES.

ECLIPSE_DOC_ID         = org.doxygen.Project

# If you want full control over the layout of the generated HTML pages it might
# be necessary to disable the index and replace it with your own. The
# DISABLE_INDEX tag can be used to turn on/off the condensed index (tabs) at top
# of each HTML page. A value of NO enables the index and the value YES disables
# it. Since the tabs in the index contain the same information as the navigation
# tree, you can set this option to YES if you also set GENERATE_TREEVIEW to YES.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

DISABLE_INDEX          = YES

# The GENERATE_TREEVIEW tag is used to specify whether a tree-like index
# structure should be generated to display hierarchical information. If the tag
# value is set to YES, a side panel will be generated containing a tree-like
# index structure (just like the one that is generated for HTML Help). For this
# to work a browser that supports JavaScript, DHTML, CSS and frames is required
# (i.e. any modern browser). Windows users are probably better off using the
# HTML help feature. Via custom style sheets (see HTML_EXTRA_STYLESHEET) one can
# further fine-tune the look of the index. As an example, the default style
# sheet generated by doxygen has an example that shows how to put an image at
# the root of the tree instead of the PROJECT_NAME. Since the tree basically has
# the same information as the tab index, you could consider setting
# DISABLE_INDEX to YES when enabling this option.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

GENERATE_TREEVIEW      = YES

# The ENUM_VALUES_PER_LINE tag can be used to set the number of enum values that
# doxygen will group on one line in the generated HTML documentation.
#
# Note that a value of 0 will completely suppress the enum values from appearing
# in the overview section.
# Minimum value: 0, maximum value: 20, default value: 4.
# This tag requires that the tag GENERATE_HTML is set to YES.

ENUM_VALUES_PER_LINE   = 4

# If the treeview is enabled (see GENERATE_TREEVIEW) then this tag can be used
# to set the initial width (in pixels) of the frame in which the tree is shown.
# Minimum value: 0, maximum value: 1500, default value: 250.
# This tag requires that the tag GENERATE_HTML is set to YES.

TREEVIEW_WIDTH         = 250

# If the EXT_LINKS_IN_WINDOW option is set to YES, doxygen will open links to
# external symbols imported via tag files in a separate window.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

EXT_LINKS_IN_WINDOW    = NO

# If the HTML_FORMULA_FORMAT option is set to svg, doxygen will use the pdf2svg
# tool (see https://github.com/dawbarton/pdf2svg) or inkscape (see
# https://inkscape.org) to generate formulas as SVG images instead of PNGs for
# the HTML output. These images will generally look nicer at scaled resolutions.
# Possible values are: png (the default) and svg (looks nicer but requires the
# pdf2svg or inkscape tool).
# The default value is: png.
# This tag requires that the tag GENERATE_HTML is set to YES.

HTML_FORMULA_FORMAT    = png

# Use this tag to change the font size of LaTeX formulas included as images in
# the HTML documentation. When you change the font size after a successful
# doxygen run you need to manually remove any form_*.png images from the HTML
# output directory to force them to be regenerated.
# Minimum value: 8, maximum value: 50, default value: 10.
# This tag requires that the tag GENERATE_HTML is set to YES.

FORMULA_FONTSIZE       = 10

# Use the FORMULA_TRANSPARENT tag to determine whether or not the images
# generated for formulas are transparent PNGs. Transparent PNGs are not
# supported properly for IE 6.0, but are supported on all modern browsers.
#
# Note that when changing this option you need to delete any form_*.png files in
# the HTML output directory before the changes have effect.
# The default value is: YES.
# This tag requires that the tag GENERATE_HTML is set to YES.

FORMULA_TRANSPARENT    = YES

# The FORMULA_MACROFILE can contain LaTeX \newcommand and \renewcommand commands
# to create new LaTeX commands to be used in formulas as building blocks. See
# the section "Including formulas" for details.

FORMULA_MACROFILE      =

# Enable the USE_MATHJAX option to render LaTeX formulas using MathJax (see
# https://www.mathjax.org) which uses client side JavaScript for the rendering
# instead of using pre-rendered bitmaps. Use this if you do not have LaTeX
# installed or if you want to formulas look prettier in the HTML output. When
# enabled you may also need to install MathJax separately and configure the path
# to it using the MATHJAX_RELPATH option.
# The default value is: NO.
# This tag requires that the tag GENERATE_HTML is set to YES.

USE_MATHJAX            = YES

# When MathJax is enabled you can set the default output format to be used for
# the MathJax output. See the MathJax site (see:
# http://docs.mathjax.org/en/v2.7-latest/output.html) for more details.
# Possible values are: HTML-CSS (which is slower, but has the best
# compatibility), NativeMML (i.e. MathML) and SVG.
# The default value is: HTML-CSS.
# This tag requires that the tag USE_MATHJAX is set to YES.

MATHJAX_FORMAT         = HTML-CSS

# When MathJax is enabled you need to specify the location relative to the HTML
# output directory using the MATHJAX_RELPATH option. The destination directory
# should contain the MathJax.js script. For instance, if the mathjax directory
# is located at the same level as the HTML output directory, then
# MATHJAX_RELPATH should be ../mathjax. The default value points to the MathJax
# Content Delivery Network so you can quickly see the result without installing
# MathJax. However, it is strongly recommended to install a local copy of
# MathJax from https://www.mathjax.org before deployment.
# The default value is: https://cdn.jsdelivr.net/npm/mathjax@2.
# This tag requires that the tag USE_MATHJAX is set to YES.

MATHJAX_RELPATH        = https://cdn.jsdelivr.net/npm/mathjax@2

# The MATHJAX_EXTENSIONS tag can be used to specify one or more MathJax
# extension names that should be enabled during MathJax rendering. For example
# MATHJAX_EXTENSIONS = TeX/AMSmath TeX/AMSsymbols
# This tag requires that the tag USE_MATHJAX is set to YES.

MATHJAX_EXTENSIONS     = TeX/AMSmath TeX/AMSsymbols

# The MATHJAX_CODEFILE tag can be used to specify a file with javascript pieces
# of code that will be used on startup of the MathJax code. See the MathJax site
# (see:
# http://docs.mathjax.org/en/v2.7-latest/output.html) for more details. For an
# example see the documentation.
# This tag requires that the tag USE_MATHJAX is set to YES.

MATHJAX_CODEFILE       =

# When the SEARCHENGINE tag is enabled doxygen will generate a search box for
# the HTML output. The underlying search engine uses javascript and DHTML and
# should work on any modern browser. Note that when using HTML help
# (GENERATE_HTMLHELP), Qt help (GENERATE_QHP), or docsets (GENERATE_DOCSET)
# there is already a search function so this one should typically be disabled.
# For large projects the javascript based search engine can be slow, then
# enabling SERVER_BASED_SEARCH may provide a better solution. It is possible to
# search using the keyboard; to jump to the search box use <access key> + S
# (what the <access key> is depends on the OS and browser, but it is typically
# <CTRL>, <ALT>/<option>, or both). Inside the search box use the <cursor down
# key> to jump into the search results window, the results can be navigated
# using the <cursor keys>. Press <Enter> to select an item or <escape> to cancel
# the search. The filter options can be selected when the cursor is inside the
# search box by pressing <Shift>+<cursor down>. Also here use the <cursor keys>
# to select a filter and <Enter> or <escape> to activate or cancel the filter
# option.
# The default value is: YES.
# This tag requires that the tag GENERATE_HTML is set to YES.

SEARCHENGINE           = YES

# When the SERVER_BASED_SEARCH tag is enabled the search engine will be
# implemented using a web server instead of a web client using JavaScript. There
# are two flavors of web server based searching depending on the EXTERNAL_SEARCH
# setting. When disabled, doxygen will generate a PHP script for searching and
# an index file used by the script. When EXTERNAL_SEARCH is enabled the indexing
# and searching needs to be provided by external tools. See the section
# "External Indexing and Searching" for details.
# The default value is: NO.
# This tag requires that the tag SEARCHENGINE is set to YES.

SERVER_BASED_SEARCH    = NO

# When EXTERNAL_SEARCH tag is enabled doxygen will no longer generate the PHP
# script for searching. Instead the search results are written to an XML file
# which needs to be processed by an external indexer. Doxygen will invoke an
# external search engine pointed to by the SEARCHENGINE_URL option to obtain the
# search results.
#
# Doxygen ships with an example indexer (doxyindexer) and search engine
# (doxysearch.cgi) which are based on the open source search engine library
# Xapian (see:
# https://xapian.org/).
#
# See the section "External Indexing and Searching" for details.
# The default value is: NO.
# This tag requires that the tag SEARCHENGINE is set to YES.

EXTERNAL_SEARCH        = NO

# The SEARCHENGINE_URL should point to a search engine hosted by a web server
# which will return the search results when EXTERNAL_SEARCH is enabled.
#
# Doxygen ships with an example indexer (doxyindexer) and search engine
# (doxysearch.cgi) which are based on the open source search engine library
# Xapian (see:
# https://xapian.org/). See the section "External Indexing and Searching" for
# details.
# This tag requires that the tag SEARCHENGINE is set to YES.

SEARCHENGINE_URL       =

# When SERVER_BASED_SEARCH and EXTERNAL_SEARCH are both enabled the unindexed
# search data is written to a file for indexing by an external tool. With the
# SEARCHDATA_FILE tag the name of this file can be specified.
# The default file is: searchdata.xml.
# This tag requires that the tag SEARCHENGINE is set to YES.

SEARCHDATA_FILE        = searchdata.xml

# When SERVER_BASED_SEARCH and EXTERNAL_SEARCH are both enabled the
# EXTERNAL_SEARCH_ID tag can be used as an identifier for the project. This is
# useful in combination with EXTRA_SEARCH_MAPPINGS to search through multiple
# projects and redirect the results back to the right project.
# This tag requires that the tag SEARCHENGINE is set to YES.

EXTERNAL_SEARCH_ID     =

# The EXTRA_SEARCH_MAPPINGS tag can be used to enable searching through doxygen
# projects other than the one defined by this configuration file, but that are
# all added to the same external search index. Each project needs to have a
# unique id set via EXTERNAL_SEARCH_ID. The search mapping then maps the id of
# to a relative location where the documentation can be found. The format is:
# EXTRA_SEARCH_MAPPINGS = tagname1=loc1 tagname2=loc2 ...
# This tag requires that the tag SEARCHENGINE is set to YES.

EXTRA_SEARCH_MAPPINGS  =

#---------------------------------------------------------------------------
# Configuration options related to the LaTeX output
#---------------------------------------------------------------------------

# If the GENERATE_LATEX tag is set to YES, doxygen will generate LaTeX output.
# The default value is: YES.

GENERATE_LATEX         = NO

# The LATEX_OUTPUT tag is used to specify where the LaTeX docs will be put. If a
# relative path is entered the value of OUTPUT_DIRECTORY will be put in front of
# it.
# The default directory is: latex.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_OUTPUT           = latex

# The LATEX_CMD_NAME tag can be used to specify the LaTeX command name to be
# invoked.
#
# Note that when not enabling USE_PDFLATEX the default is latex when enabling
# USE_PDFLATEX the default is pdflatex and when in the later case latex is
# chosen this is overwritten by pdflatex. For specific output languages the
# default can have been set differently, this depends on the implementation of
# the output language.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_CMD_NAME         =

# The MAKEINDEX_CMD_NAME tag can be used to specify the command name to generate
# index for LaTeX.
# Note: This tag is used in the Makefile / make.bat.
# See also: LATEX_MAKEINDEX_CMD for the part in the generated output file
# (.tex).
# The default file is: makeindex.
# This tag requires that the tag GENERATE_LATEX is set to YES.

MAKEINDEX_CMD_NAME     = makeindex

# The LATEX_MAKEINDEX_CMD tag can be used to specify the command name to
# generate index for LaTeX. In case there is no backslash (\) as first character
# it will be automatically added in the LaTeX code.
# Note: This tag is used in the generated output file (.tex).
# See also: MAKEINDEX_CMD_NAME for the part in the Makefile / make.bat.
# The default value is: makeindex.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_MAKEINDEX_CMD    = makeindex

# If the COMPACT_LATEX tag is set to YES, doxygen generates more compact LaTeX
# documents. This may be useful for small projects and may help to save some
# trees in general.
# The default value is: NO.
# This tag requires that the tag GENERATE_LATEX is set to YES.

COMPACT_LATEX          = NO

# The PAPER_TYPE tag can be used to set the paper type that is used by the
# printer.
# Possible values are: a4 (210 x 297 mm), letter (8.5 x 11 inches), legal (8.5 x
# 14 inches) and executive (7.25 x 10.5 inches).
# The default value is: a4.
# This tag requires that the tag GENERATE_LATEX is set to YES.

PAPER_TYPE             = a4

# The EXTRA_PACKAGES tag can be used to specify one or more LaTeX package names
# that should be included in the LaTeX output. The package can be specified just
# by its name or with the correct syntax as to be used with the LaTeX
# \usepackage command. To get the times font for instance you can specify :
# EXTRA_PACKAGES=times or EXTRA_PACKAGES={times}
# To use the option intlimits with the amsmath package you can specify:
# EXTRA_PACKAGES=[intlimits]{amsmath}
# If left blank no extra packages will be included.
# This tag requires that the tag GENERATE_LATEX is set to YES.

EXTRA_PACKAGES         =

# The LATEX_HEADER tag can be used to specify a personal LaTeX header for the
# generated LaTeX document. The header should contain everything until the first
# chapter. If it is left blank doxygen will generate a standard header. See
# section "Doxygen usage" for information on how to let doxygen write the
# default header to a separate file.
#
# Note: Only use a user-defined header if you know what you are doing! The
# following commands have a special meaning inside the header: $title,
# $datetime, $date, $doxygenversion, $projectname, $projectnumber,
# $projectbrief, $projectlogo. Doxygen will replace $title with the empty
# string, for the replacement values of the other commands the user is referred
# to HTML_HEADER.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_HEADER           =

# The LATEX_FOOTER tag can be used to specify a personal LaTeX footer for the
# generated LaTeX document. The footer should contain everything after the last
# chapter. If it is left blank doxygen will generate a standard footer. See
# LATEX_HEADER for more information on how to generate a default footer and what
# special commands can be used inside the footer.
#
# Note: Only use a user-defined footer if you know what you are doing!
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_FOOTER           =

# The LATEX_EXTRA_STYLESHEET tag can be used to specify additional user-defined
# LaTeX style sheets that are included after the standard style sheets created
# by doxygen. Using this option one can overrule certain style aspects. Doxygen
# will copy the style sheet files to the output directory.
# Note: The order of the extra style sheet files is of importance (e.g. the last
# style sheet in the list overrules the setting of the previous ones in the
# list).
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_EXTRA_STYLESHEET =

# The LATEX_EXTRA_FILES tag can be used to specify one or more extra images or
# other source files which should be copied to the LATEX_OUTPUT output
# directory. Note that the files will be copied as-is; there are no commands or
# markers available.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_EXTRA_FILES      =

# If the PDF_HYPERLINKS tag is set to YES, the LaTeX that is generated is
# prepared for conversion to PDF (using ps2pdf or pdflatex). The PDF file will
# contain links (just like the HTML output) instead of page references. This
# makes the output suitable for online browsing using a PDF viewer.
# The default value is: YES.
# This tag requires that the tag GENERATE_LATEX is set to YES.

PDF_HYPERLINKS         = YES

# If the USE_PDFLATEX tag is set to YES, doxygen will use the engine as
# specified with LATEX_CMD_NAME to generate the PDF file directly from the LaTeX
# files. Set this option to YES, to get a higher quality PDF documentation.
#
# See also section LATEX_CMD_NAME for selecting the engine.
# The default value is: YES.
# This tag requires that the tag GENERATE_LATEX is set to YES.

USE_PDFLATEX           = YES

# If the LATEX_BATCHMODE tag is set to YES, doxygen will add the \batchmode
# command to the generated LaTeX files. This will instruct LaTeX to keep running
# if errors occur, instead of asking the user for help. This option is also used
# when generating formulas in HTML.
# The default value is: NO.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_BATCHMODE        = NO

# If the LATEX_HIDE_INDICES tag is set to YES then doxygen will not include the
# index chapters (such as File Index, Compound Index, etc.) in the output.
# The default value is: NO.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_HIDE_INDICES     = NO

# If the LATEX_SOURCE_CODE tag is set to YES then doxygen will include source
# code with syntax highlighting in the LaTeX output.
#
# Note that which sources are shown also depends on other settings such as
# SOURCE_BROWSER.
# The default value is: NO.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_SOURCE_CODE      = NO

# The LATEX_BIB_STYLE tag can be used to specify the style to use for the
# bibliography, e.g. plainnat, or ieeetr. See
# https://en.wikipedia.org/wiki/BibTeX and \cite for more info.
# The default value is: plain.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_BIB_STYLE        = plain

# If the LATEX_TIMESTAMP tag is set to YES then the footer of each generated
# page will contain the date and time when the page was generated. Setting this
# to NO can help when comparing the output of multiple runs.
# The default value is: NO.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_TIMESTAMP        = NO

# The LATEX_EMOJI_DIRECTORY tag is used to specify the (relative or absolute)
# path from which the emoji images will be read. If a relative path is entered,
# it will be relative to the LATEX_OUTPUT directory. If left blank the
# LATEX_OUTPUT directory will be used.
# This tag requires that the tag GENERATE_LATEX is set to YES.

LATEX_EMOJI_DIRECTORY  =

#---------------------------------------------------------------------------
# Configuration options related to the RTF output
#---------------------------------------------------------------------------

# If the GENERATE_RTF tag is set to YES, doxygen will generate RTF output. The
# RTF output is optimized for Word 97 and may not look too pretty with other RTF
# readers/editors.
# The default value is: NO.

GENERATE_RTF           = NO

# The RTF_OUTPUT tag is used to specify where the RTF docs will be put. If a
# relative path is entered the value of OUTPUT_DIRECTORY will be put in front of
# it.
# The default directory is: rtf.
# This tag requires that the tag GENERATE_RTF is set to YES.

RTF_OUTPUT             = rtf

# If the COMPACT_RTF tag is set to YES, doxygen generates more compact RTF
# documents. This may be useful for small projects and may help to save some
# trees in general.
# The default value is: NO.
# This tag requires that the tag GENERATE_RTF is set to YES.

COMPACT_RTF            = NO

# If the RTF_HYPERLINKS tag is set to YES, the RTF that is generated will
# contain hyperlink fields. The RTF file will contain links (just like the HTML
# output) instead of page references. This makes the output suitable for online
# browsing using Word or some other Word compatible readers that support those
# fields.
#
# Note: WordPad (write) and others do not support links.
# The default value is: NO.
# This tag requires that the tag GENERATE_RTF is set to YES.

RTF_HYPERLINKS         = NO

# Load stylesheet definitions from file. Syntax is similar to doxygen's
# configuration file, i.e. a series of assignments. You only have to provide
# replacements, missing definitions are set to their default value.
#
# See also section "Doxygen usage" for information on how to generate the
# default style sheet that doxygen normally uses.
# This tag requires that the tag GENERATE_RTF is set to YES.

RTF_STYLESHEET_FILE    =

# Set optional variables used in the generation of an RTF document. Syntax is
# similar to doxygen's configuration file. A template extensions file can be
# generated using doxygen -e rtf extensionFile.
# This tag requires that the tag GENERATE_RTF is set to YES.

RTF_EXTENSIONS_FILE    =

# If the RTF_SOURCE_CODE tag is set to YES then doxygen will include source code
# with syntax highlighting in the RTF output.
#
# Note that which sources are shown also depends on other settings such as
# SOURCE_BROWSER.
# The default value is: NO.
# This tag requires that the tag GENERATE_RTF is set to YES.

RTF_SOURCE_CODE        = NO

#---------------------------------------------------------------------------
# Configuration options related to the man page output
#---------------------------------------------------------------------------

# If the GENERATE_MAN tag is set to YES, doxygen will generate man pages for
# classes and files.
# The default value is: NO.

GENERATE_MAN           = NO

# The MAN_OUTPUT tag is used to specify where the man pages will be put. If a
# relative path is entered the value of OUTPUT_DIRECTORY will be put in front of
# it. A directory man3 will be created inside the directory specified by
# MAN_OUTPUT.
# The default directory is: man.
# This tag requires that the tag GENERATE_MAN is set to YES.

MAN_OUTPUT             = man

# The MAN_EXTENSION tag determines the extension that is added to the generated
# man pages. In case the manual section does not start with a number, the number
# 3 is prepended. The dot (.) at the beginning of the MAN_EXTENSION tag is
# optional.
# The default value is: .3.
# This tag requires that the tag GENERATE_MAN is set to YES.

MAN_EXTENSION          = .3

# The MAN_SUBDIR tag determines the name of the directory created within
# MAN_OUTPUT in which the man pages are placed. If defaults to man followed by
# MAN_EXTENSION with the initial . removed.
# This tag requires that the tag GENERATE_MAN is set to YES.

MAN_SUBDIR             =

# If the MAN_LINKS tag is set to YES and doxygen generates man output, then it
# will generate one additional man file for each entity documented in the real
# man page(s). These additional files only source the real man page, but without
# them the man command would be unable to find the correct page.
# The default value is: NO.
# This tag requires that the tag GENERATE_MAN is set to YES.

MAN_LINKS              = NO

#---------------------------------------------------------------------------
# Configuration options related to the XML output
#---------------------------------------------------------------------------

# If the GENERATE_XML tag is set to YES, doxygen will generate an XML file that
# captures the structure of the code including all documentation.
# The default value is: NO.

GENERATE_XML           = NO

# The XML_OUTPUT tag is used to specify where the XML pages will be put. If a
# relative path is entered the value of OUTPUT_DIRECTORY will be put in front of
# it.
# The default directory is: xml.
# This tag requires that the tag GENERATE_XML is set to YES.

XML_OUTPUT             = xml

# If the XML_PROGRAMLISTING tag is set to YES, doxygen will dump the program
# listings (including syntax highlighting and cross-referencing information) to
# the XML output. Note that enabling this will significantly increase the size
# of the XML output.
# The default value is: YES.
# This tag requires that the tag GENERATE_XML is set to YES.

XML_PROGRAMLISTING     = YES

# If the XML_NS_MEMB_FILE_SCOPE tag is set to YES, doxygen will include
# namespace members in file scope as well, matching the HTML output.
# The default value is: NO.
# This tag requires that the tag GENERATE_XML is set to YES.

XML_NS_MEMB_FILE_SCOPE = NO

#---------------------------------------------------------------------------
# Configuration options related to the DOCBOOK output
#---------------------------------------------------------------------------

# If the GENERATE_DOCBOOK tag is set to YES, doxygen will generate Docbook files
# that can be used to generate PDF.
# The default value is: NO.

GENERATE_DOCBOOK       = NO

# The DOCBOOK_OUTPUT tag is used to specify where the Docbook pages will be put.
# If a relative path is entered the value of OUTPUT_DIRECTORY will be put in
# front of it.
# The default directory is: docbook.
# This tag requires that the tag GENERATE_DOCBOOK is set to YES.

DOCBOOK_OUTPUT         = docbook

# If the DOCBOOK_PROGRAMLISTING tag is set to YES, doxygen will include the
# program listings (including syntax highlighting and cross-referencing
# information) to the DOCBOOK output. Note that enabling this will significantly
# increase the size of the DOCBOOK output.
# The default value is: NO.
# This tag requires that the tag GENERATE_DOCBOOK is set to YES.

DOCBOOK_PROGRAMLISTING = NO

#---------------------------------------------------------------------------
# Configuration options for the AutoGen Definitions output
#---------------------------------------------------------------------------

# If the GENERATE_AUTOGEN_DEF tag is set to YES, doxygen will generate an
# AutoGen Definitions (see http://autogen.sourceforge.net/) file that captures
# the structure of the code including all documentation. Note that this feature
# is still experimental and incomplete at the moment.
# The default value is: NO.

GENERATE_AUTOGEN_DEF   = NO

#---------------------------------------------------------------------------
# Configuration options related to the Perl module output
#---------------------------------------------------------------------------

# If the GENERATE_PERLMOD tag is set to YES, doxygen will generate a Perl module
# file that captures the structure of the code including all documentation.
#
# Note that this feature is still experimental and incomplete at the moment.
# The default value is: NO.

GENERATE_PERLMOD       = NO

# If the PERLMOD_LATEX tag is set to YES, doxygen will generate the necessary
# Makefile rules, Perl scripts and LaTeX code to be able to generate PDF and DVI
# output from the Perl module output.
# The default value is: NO.
# This tag requires that the tag GENERATE_PERLMOD is set to YES.

PERLMOD_LATEX          = NO

# If the PERLMOD_PRETTY tag is set to YES, the Perl module output will be nicely
# formatted so it can be parsed by a human reader. This is useful if you want to
# understand what is going on. On the other hand, if this tag is set to NO, the
# size of the Perl module output will be much smaller and Perl will parse it
# just the same.
# The default value is: YES.
# This tag requires that the tag GENERATE_PERLMOD is set to YES.

PERLMOD_PRETTY         = YES

# The names of the make variables in the generated doxyrules.make file are
# prefixed with the string contained in PERLMOD_MAKEVAR_PREFIX. This is useful
# so different doxyrules.make files included by the same Makefile don't
# overwrite each other's variables.
# This tag requires that the tag GENERATE_PERLMOD is set to YES.

PERLMOD_MAKEVAR_PREFIX =

#---------------------------------------------------------------------------
# Configuration options related to the preprocessor
#---------------------------------------------------------------------------

# If the ENABLE_PREPROCESSING tag is set to YES, doxygen will evaluate all
# C-preprocessor directives found in the sources and include files.
# The default value is: YES.

ENABLE_PREPROCESSING   = YES

# If the MACRO_EXPANSION tag is set to YES, doxygen will expand all macro names
# in the source code. If set to NO, only conditional compilation will be
# performed. Macro expansion can be done in a controlled way by setting
# EXPAND_ONLY_PREDEF to YES.
# The default value is: NO.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

MACRO_EXPANSION        = NO

# If the EXPAND_ONLY_PREDEF and MACRO_EXPANSION tags are both set to YES then
# the macro expansion is limited to the macros specified with the PREDEFINED and
# EXPAND_AS_DEFINED tags.
# The default value is: NO.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

EXPAND_ONLY_PREDEF     = NO

# If the SEARCH_INCLUDES tag is set to YES, the include files in the
# INCLUDE_PATH will be searched if a #include is found.
# The default value is: YES.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

SEARCH_INCLUDES        = YES

# The INCLUDE_PATH tag can be used to specify one or more directories that
# contain include files that are not input files but should be processed by the
# preprocessor.
# This tag requires that the tag SEARCH_INCLUDES is set to YES.

INCLUDE_PATH           =

# You can use the INCLUDE_FILE_PATTERNS tag to specify one or more wildcard
# patterns (like *.h and *.hpp) to filter out the header-files in the
# directories. If left blank, the patterns specified with FILE_PATTERNS will be
# used.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

INCLUDE_FILE_PATTERNS  =

# The PREDEFINED tag can be used to specify one or more macro names that are
# defined before the preprocessor is started (similar to the -D option of e.g.
# gcc). The argument of the tag is a list of macros of the form: name or
# name=definition (no spaces). If the definition and the "=" are omitted, "=1"
# is assumed. To prevent a macro definition from being undefined via #undef or
# recursively expanded use the := operator instead of the = operator.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

PREDEFINED             =

# If the MACRO_EXPANSION and EXPAND_ONLY_PREDEF tags are set to YES then this
# tag can be used to specify a list of macro names that should be expanded. The
# macro definition that is found in the sources will be used. Use the PREDEFINED
# tag if you want to use a different macro definition that overrules the
# definition found in the source code.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

EXPAND_AS_DEFINED      =

# If the SKIP_FUNCTION_MACROS tag is set to YES then doxygen's preprocessor will
# remove all references to function-like macros that are alone on a line, have
# an all uppercase name, and do not end with a semicolon. Such function macros
# are typically used for boiler-plate code, and will confuse the parser if not
# removed.
# The default value is: YES.
# This tag requires that the tag ENABLE_PREPROCESSING is set to YES.

SKIP_FUNCTION_MACROS   = YES

#---------------------------------------------------------------------------
# Configuration options related to external references
#---------------------------------------------------------------------------

# The TAGFILES tag can be used to specify one or more tag files. For each tag
# file the location of the external documentation should be added. The format of
# a tag file without this location is as follows:
# TAGFILES = file1 file2 ...
# Adding location for the tag files is done as follows:
# TAGFILES = file1=loc1 "file2 = loc2" ...
# where loc1 and loc2 can be relative or absolute paths or URLs. See the
# section "Linking to external documentation" for more information about the use
# of tag files.
# Note: Each tag file must have a unique name (where the name does NOT include
# the path). If a tag file is not located in the directory in which doxygen is
# run, you must also specify the path to the tagfile here.

TAGFILES               =

# When a file name is specified after GENERATE_TAGFILE, doxygen will create a
# tag file that is based on the input files it reads. See section "Linking to
# external documentation" for more information about the usage of tag files.

GENERATE_TAGFILE       =

# If the ALLEXTERNALS tag is set to YES, all external class will be listed in
# the class index. If set to NO, only the inherited external classes will be
# listed.
# The default value is: NO.

ALLEXTERNALS           = NO

# If the EXTERNAL_GROUPS tag is set to YES, all external groups will be listed
# in the modules index. If set to NO, only the current project's groups will be
# listed.
# The default value is: YES.

EXTERNAL_GROUPS        = YES

# If the EXTERNAL_PAGES tag is set to YES, all external pages will be listed in
# the related pages index. If set to NO, only the current project's pages will
# be listed.
# The default value is: YES.

EXTERNAL_PAGES         = YES

#---------------------------------------------------------------------------
# Configuration options related to the dot tool
#---------------------------------------------------------------------------

# If the CLASS_DIAGRAMS tag is set to YES, doxygen will generate a class diagram
# (in HTML and LaTeX) for classes with base or super classes. Setting the tag to
# NO turns the diagrams off. Note that this option also works with HAVE_DOT
# disabled, but it is recommended to install and use dot, since it yields more
# powerful graphs.
# The default value is: YES.

CLASS_DIAGRAMS         = YES

# You can include diagrams made with dia in doxygen documentation. Doxygen will
# then run dia to produce the diagram and insert it in the documentation. The
# DIA_PATH tag allows you to specify the directory where the dia binary resides.
# If left empty dia is assumed to be found in the default search path.

DIA_PATH               =

# If set to YES the inheritance and collaboration graphs will hide inheritance
# and usage relations if the target is undocumented or is not a class.
# The default value is: YES.

HIDE_UNDOC_RELATIONS   = YES

# If you set the HAVE_DOT tag to YES then doxygen will assume the dot tool is
# available from the path. This tool is part of Graphviz (see:
# http://www.graphviz.org/), a graph visualization toolkit from AT&T and Lucent
# Bell Labs. The other options in this section have no effect if this option is
# set to NO
# The default value is: YES.

HAVE_DOT               = YES

# The DOT_NUM_THREADS specifies the number of dot invocations doxygen is allowed
# to run in parallel. When set to 0 doxygen will base this on the number of
# processors available in the system. You can set it explicitly to a value
# larger than 0 to get control over the balance between CPU load and processing
# speed.
# Minimum value: 0, maximum value: 32, default value: 0.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_NUM_THREADS        = 0

# When you want a differently looking font in the dot files that doxygen
# generates you can specify the font name using DOT_FONTNAME. You need to make
# sure dot is able to find the font, which can be done by putting it in a
# standard location or by setting the DOTFONTPATH environment variable or by
# setting DOT_FONTPATH to the directory containing the font.
# The default value is: Helvetica.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_FONTNAME           = Helvetica

# The DOT_FONTSIZE tag can be used to set the size (in points) of the font of
# dot graphs.
# Minimum value: 4, maximum value: 24, default value: 10.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_FONTSIZE           = 10

# By default doxygen will tell dot to use the default font as specified with
# DOT_FONTNAME. If you specify a different font using DOT_FONTNAME you can set
# the path where dot can find it using this tag.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_FONTPATH           =

# If the CLASS_GRAPH tag is set to YES then doxygen will generate a graph for
# each documented class showing the direct and indirect inheritance relations.
# Setting this tag to YES will force the CLASS_DIAGRAMS tag to NO.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

CLASS_GRAPH            = YES

# If the COLLABORATION_GRAPH tag is set to YES then doxygen will generate a
# graph for each documented class showing the direct and indirect implementation
# dependencies (inheritance, containment, and class references variables) of the
# class with other documented classes.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

COLLABORATION_GRAPH    = YES

# If the GROUP_GRAPHS tag is set to YES then doxygen will generate a graph for
# groups, showing the direct groups dependencies.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

GROUP_GRAPHS           = YES

# If the UML_LOOK tag is set to YES, doxygen will generate inheritance and
# collaboration diagrams in a style similar to the OMG's Unified Modeling
# Language.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

UML_LOOK               = YES

# If the UML_LOOK tag is enabled, the fields and methods are shown inside the
# class node. If there are many fields or methods and many nodes the graph may
# become too big to be useful. The UML_LIMIT_NUM_FIELDS threshold limits the
# number of items for each type to make the size more manageable. Set this to 0
# for no limit. Note that the threshold may be exceeded by 50% before the limit
# is enforced. So when you set the threshold to 10, up to 15 fields may appear,
# but if the number exceeds 15, the total amount of fields shown is limited to
# 10.
# Minimum value: 0, maximum value: 100, default value: 10.
# This tag requires that the tag UML_LOOK is set to YES.

UML_LIMIT_NUM_FIELDS   = 10

# If the DOT_UML_DETAILS tag is set to NO, doxygen will show attributes and
# methods without types and arguments in the UML graphs. If the DOT_UML_DETAILS
# tag is set to YES, doxygen will add type and arguments for attributes and
# methods in the UML graphs. If the DOT_UML_DETAILS tag is set to NONE, doxygen
# will not generate fields with class member information in the UML graphs. The
# class diagrams will look similar to the default class diagrams but using UML
# notation for the relationships.
# Possible values are: NO, YES and NONE.
# The default value is: NO.
# This tag requires that the tag UML_LOOK is set to YES.

DOT_UML_DETAILS        = YES

# The DOT_WRAP_THRESHOLD tag can be used to set the maximum number of characters
# to display on a single line. If the actual line length exceeds this threshold
# significantly it will wrapped across multiple lines. Some heuristics are apply
# to avoid ugly line breaks.
# Minimum value: 0, maximum value: 1000, default value: 17.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_WRAP_THRESHOLD     = 17

# If the TEMPLATE_RELATIONS tag is set to YES then the inheritance and
# collaboration graphs will show the relations between templates and their
# instances.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

TEMPLATE_RELATIONS     = NO

# If the INCLUDE_GRAPH, ENABLE_PREPROCESSING and SEARCH_INCLUDES tags are set to
# YES then doxygen will generate a graph for each documented file showing the
# direct and indirect include dependencies of the file with other documented
# files.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

INCLUDE_GRAPH          = YES

# If the INCLUDED_BY_GRAPH, ENABLE_PREPROCESSING and SEARCH_INCLUDES tags are
# set to YES then doxygen will generate a graph for each documented file showing
# the direct and indirect include dependencies of the file with other documented
# files.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

INCLUDED_BY_GRAPH      = YES

# If the CALL_GRAPH tag is set to YES then doxygen will generate a call
# dependency graph for every global function or class method.
#
# Note that enabling this option will significantly increase the time of a run.
# So in most cases it will be better to enable call graphs for selected
# functions only using the \callgraph command. Disabling a call graph can be
# accomplished by means of the command \hidecallgraph.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

CALL_GRAPH             = YES

# If the CALLER_GRAPH tag is set to YES then doxygen will generate a caller
# dependency graph for every global function or class method.
#
# Note that enabling this option will significantly increase the time of a run.
# So in most cases it will be better to enable caller graphs for selected
# functions only using the \callergraph command. Disabling a caller graph can be
# accomplished by means of the command \hidecallergraph.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

CALLER_GRAPH           = YES

# If the GRAPHICAL_HIERARCHY tag is set to YES then doxygen will graphical
# hierarchy of all classes instead of a textual one.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

GRAPHICAL_HIERARCHY    = YES

# If the DIRECTORY_GRAPH tag is set to YES then doxygen will show the
# dependencies a directory has on other directories in a graphical way. The
# dependency relations are determined by the #include relations between the
# files in the directories.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

DIRECTORY_GRAPH        = YES

# The DOT_IMAGE_FORMAT tag can be used to set the image format of the images
# generated by dot. For an explanation of the image formats see the section
# output formats in the documentation of the dot tool (Graphviz (see:
# http://www.graphviz.org/)).
# Note: If you choose svg you need to set HTML_FILE_EXTENSION to xhtml in order
# to make the SVG files visible in IE 9+ (other browsers do not have this
# requirement).
# Possible values are: png, png:cairo, png:cairo:cairo, png:cairo:gd, png:gd,
# png:gd:gd, jpg, jpg:cairo, jpg:cairo:gd, jpg:gd, jpg:gd:gd, gif, gif:cairo,
# gif:cairo:gd, gif:gd, gif:gd:gd, svg, png:gd, png:gd:gd, png:cairo,
# png:cairo:gd, png:cairo:cairo, png:cairo:gdiplus, png:gdiplus and
# png:gdiplus:gdiplus.
# The default value is: png.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_IMAGE_FORMAT       = png

# If DOT_IMAGE_FORMAT is set to svg, then this option can be set to YES to
# enable generation of interactive SVG images that allow zooming and panning.
#
# Note that this requires a modern browser other than Internet Explorer. Tested
# and working are Firefox, Chrome, Safari, and Opera.
# Note: For IE 9+ you need to set HTML_FILE_EXTENSION to xhtml in order to make
# the SVG files visible. Older versions of IE do not have SVG support.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

INTERACTIVE_SVG        = YES

# The DOT_PATH tag can be used to specify the path where the dot tool can be
# found. If left blank, it is assumed the dot tool can be found in the path.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_PATH               =

# The DOTFILE_DIRS tag can be used to specify one or more directories that
# contain dot files that are included in the documentation (see the \dotfile
# command).
# This tag requires that the tag HAVE_DOT is set to YES.

DOTFILE_DIRS           =

# The MSCFILE_DIRS tag can be used to specify one or more directories that
# contain msc files that are included in the documentation (see the \mscfile
# command).

MSCFILE_DIRS           =

# The DIAFILE_DIRS tag can be used to specify one or more directories that
# contain dia files that are included in the documentation (see the \diafile
# command).

DIAFILE_DIRS           =

# When using plantuml, the PLANTUML_JAR_PATH tag should be used to specify the
# path where java can find the plantuml.jar file. If left blank, it is assumed
# PlantUML is not used or called during a preprocessing step. Doxygen will
# generate a warning when it encounters a \startuml command in this case and
# will not generate output for the diagram.

PLANTUML_JAR_PATH      =

# When using plantuml, the PLANTUML_CFG_FILE tag can be used to specify a
# configuration file for plantuml.

PLANTUML_CFG_FILE      =

# When using plantuml, the specified paths are searched for files specified by
# the !include statement in a plantuml block.

PLANTUML_INCLUDE_PATH  =

# The DOT_GRAPH_MAX_NODES tag can be used to set the maximum number of nodes
# that will be shown in the graph. If the number of nodes in a graph becomes
# larger than this value, doxygen will truncate the graph, which is visualized
# by representing a node as a red box. Note that doxygen if the number of direct
# children of the root node in a graph is already larger than
# DOT_GRAPH_MAX_NODES then the graph will not be shown at all. Also note that
# the size of a graph can be further restricted by MAX_DOT_GRAPH_DEPTH.
# Minimum value: 0, maximum value: 10000, default value: 50.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_GRAPH_MAX_NODES    = 50

# The MAX_DOT_GRAPH_DEPTH tag can be used to set the maximum depth of the graphs
# generated by dot. A depth value of 3 means that only nodes reachable from the
# root by following a path via at most 3 edges will be shown. Nodes that lay
# further from the root node will be omitted. Note that setting this option to 1
# or 2 may greatly reduce the computation time needed for large code bases. Also
# note that the size of a graph can be further restricted by
# DOT_GRAPH_MAX_NODES. Using a depth of 0 means no depth restriction.
# Minimum value: 0, maximum value: 1000, default value: 0.
# This tag requires that the tag HAVE_DOT is set to YES.

MAX_DOT_GRAPH_DEPTH    = 0

# Set the DOT_TRANSPARENT tag to YES to generate images with a transparent
# background. This is disabled by default, because dot on Windows does not seem
# to support this out of the box.
#
# Warning: Depending on the platform used, enabling this option may lead to
# badly anti-aliased labels on the edges of a graph (i.e. they become hard to
# read).
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_TRANSPARENT        = NO

# Set the DOT_MULTI_TARGETS tag to YES to allow dot to generate multiple output
# files in one run (i.e. multiple -o and -T options on the command line). This
# makes dot run faster, but since only newer versions of dot (>1.8.10) support
# this, this feature is disabled by default.
# The default value is: NO.
# This tag requires that the tag HAVE_DOT is set to YES.

DOT_MULTI_TARGETS      = NO

# If the GENERATE_LEGEND tag is set to YES doxygen will generate a legend page
# explaining the meaning of the various boxes and arrows in the dot generated
# graphs.
# The default value is: YES.
# This tag requires that the tag HAVE_DOT is set to YES.

GENERATE_LEGEND        = YES

# If the DOT_CLEANUP tag is set to YES, doxygen will remove the intermediate
# files that are used to generate the various graphs.
#
# Note: This setting is not only used for dot files but also for msc and
# plantuml temporary files.
# The default value is: YES.

DOT_CLEANUP            = YES



================================================
FILE: docs/classes/AtomicCounter.dox
================================================
[Binary file]


================================================
FILE: docs/classes/AtomicGauge.dox
================================================
[Binary file]


================================================
FILE: docs/classes/AtomicHistogram.dox
================================================
/**
@class stc::metrics::AtomicHistogram metrics_registry.hpp "stc/metrics/metrics_registry.hpp"

@par Гарантии потокобезопасности и производительности (Lock-Free)
Класс реализует потокобезопасное добавление наблюдений без использования механизмов 
взаимной блокировки (`std::mutex`). Использование массива `std::atomic<uint64_t>` 
для бакетов и `std::atomic<double>` для суммы в сочетании с `std::memory_order_relaxed` 
является оптимальным выбором. Для операций инкремента требуется исключительно гарантия 
атомарности самого изменения значения; строгая синхронизация с другими переменными 
памяти (memory barriers) не нужна. Это предотвращает деградацию производительности 
на «горячем пути» (hot path) и минимизирует конфликты кэш-линий в многопроцессорных системах.

@par Управление памятью и локальность кэша
Массив счетчиков бакетов аллоцируется как единый непрерывный блок памяти через 
`std::unique_ptr<std::atomic<uint64_t>[]>`. Это обеспечивает высокую локальность 
кэша (cache locality) при выполнении бинарного поиска границы и последующем 
инкременте счетчика, что критически важно для высокой пропускной способности 
при интенсивном потоке наблюдений.

@par Defensive Programming и валидация на этапе инициализации
Конструктор строго валидирует входной массив `boundaries`: он не должен быть пустым 
и должен быть строго отсортирован по возрастанию. Это архитектурное решение переносит 
вычислительные затраты на проверку инвариантов из многопоточного «горячего пути» 
(метод `Observe`) в однопоточную фазу инициализации (принцип Fail-Fast). Метод 
`Observe` полагается на то, что границы уже валидны, и выполняет только бинарный 
поиск (`std::upper_bound`) и атомарные инкременты.

@par Независимые счетчики бакетов vs Кумулятивность
Класс хранит количество попаданий в каждый интервал независимо (не кумулятивно). 
Это сделано намеренно: независимые инкременты максимально эффективны и потокобезопасны. 
Обязанность преобразования независимых счетчиков в кумулятивные (накопительные) значения, 
требуемые спецификацией Prometheus, возложена на инфраструктурный слой 
(`PrometheusExporter`), который выполняет линейный проход с накоплением суммы 
только в момент редкой операции экспорта, не влияя на производительность сбора.

@par Принцип разделения интерфейсов (ISP) и отсутствие геттеров в IHistogram
Методы `GetBoundaries`, `GetBuckets`, `GetCount` и `GetSum` намеренно отсутствуют 
в базовом интерфейсе `IHistogram`. Бизнес-логике не требуется анализировать 
распределение значений «на лету». Эти геттеры предоставлены исключительно для 
инфраструктурного слоя (`PrometheusExporter`), который использует `dynamic_cast` 
к `AtomicHistogram` в момент сериализации снимка состояния. Такое разделение 
защищает архитектуру от случайной зависимости бизнес-кода от внутренней структуры 
статистической модели.
*/


================================================
FILE: docs/classes/ICounter.dox
================================================
/**
@class stc::metrics::ICounter

@par Семантика монотонности и инвариант неотрицательности
Интерфейс `ICounter` определяет контракт для метрик, значения которых могут только 
возрастать. Единственное допустимое состояние сброса — это обнуление при перезапуске 
процесса. Параметр `value` строго ограничен условием `value >= 0`. Передача отрицательных 
значений является нарушением инварианта монотонности.

@par Обоснование типа данных (double вместо uint64_t)
Несмотря на то, что счетчики часто используются для подсчета дискретных событий 
(количество запросов, обработанных файлов), интерфейс намеренно использует тип `double`. 
Это обеспечивает универсальность примитива: один и тот же интерфейс может применяться 
как для инкремента на единицу (`counter->Increment()`), так и для аккумулирования 
непрерывных величин, таких как объем переданных байт, суммарное время выполнения или 
финансовые транзакции, где дробная часть критична.

@par Отсутствие методов чтения (Interface Segregation Principle)
Интерфейс намеренно не предоставляет методов для чтения текущего значения (например, 
`GetValue()` или `Value()`). Это архитектурное решение защищает бизнес-логику от 
случайной зависимости от внутреннего состояния метрик и предотвращает использование 
счетчиков в качестве флагов синхронизации между потоками. Чтение значений должно быть 
делегировано исключительно инфраструктурному слою в момент сериализации.

@par Контракт реализации и обязательства экспортеров
Интерфейс `ICounter` определяет исключительно семантику монотонного накопления, 
оставаясь агностичным к форматам передачи данных. Это разделяет ответственность 
между реализацией примитива и механизмом его сериализации:
1. **Обязательства реализатора (Producer):** Любой класс, наследующий `ICounter`, 
   обязан гарантировать, что его внутреннее состояние может только возрастать. 
   Сброс значения допустим исключительно при перезапуске процесса. Попытки передать 
   отрицательные значения в `Increment` должны обрабатываться согласно принципу 
   Defensive Programming (например, немедленный выброс `std::invalid_argument`).
2. **Обязательства экспортера (Consumer/Visitor):** При разработке новых экспортеров 
   (реализаций `IExporterVisitor`) для специфичных систем мониторинга, именно экспорт 
   берет на себя ответственность за адаптацию имен метрик к требованиям целевого протокола. 
   Например, если целевая система (как Prometheus) требует обязательного суффикса `_total` 
   для счетчиков, логика его проверки и добавления должна быть инкапсулирована внутри 
   метода `Visit` конкретного экспортера, чтобы не засорять базовый интерфейс и его 
   атомарные реализации деталями сетевого формата.

@par Контракт потокобезопасности
Интерфейс `ICounter` накладывает строгое обязательство на любую свою реализацию: 
метод `Increment` обязан быть потокобезопасным (thread-safe). Это означает, что 
одновременные вызовы метода из множества потоков не должны приводить к гонкам данных 
(data race), потере обновлений или неопределенному поведению. 

Архитектура библиотеки требует, чтобы реализация обеспечивала эту безопасность 
без использования тяжелых механизмов взаимной блокировки (таких как `std::mutex`), 
чтобы избежать деградации производительности на «горячем пути» (hot path) сбора 
метрик. Конкретный механизм достижения потокобезопасности (например, атомарные 
операции, lock-free структуры данных или специфичные аппаратные инструкции) остается 
на усмотрение реализатора и намеренно не раскрывается в базовом интерфейсе.

*/


================================================
FILE: docs/classes/IExporterVisitor.dox
================================================
/**
@class stc::metrics::IExporterVisitor

@par Архитектурная роль: Паттерн Visitor и разделение ответственности
Интерфейс `IExporterVisitor` инкапсулирует алгоритм сериализации метрик в конкретный 
формат передачи данных (например, Prometheus Text Exposition, OpenTelemetry OTLP, 
StatsD). Использование паттерна Visitor позволяет отделить механизм обхода и хранения 
метрик (инкапсулированный в `IMetricsRegistry`) от механизма их форматирования. 
Это обеспечивает принцип открытости/закрытости (OCP): добавление поддержки новой 
системы мониторинга требует исключительно создания нового класса-экспортера, 
наследующего `IExporterVisitor`, без модификации ядра библиотеки или классов метрик.

@par Передача метаданных (name, help)
Методы `Visit` принимают метаданные метрики (`name` и `help`) в виде явных параметров, 
а не извлекают их из объекта метрики. Это архитектурное решение продиктовано принципом 
единственной ответственности (SRP) и оптимизацией памяти: атомарные примитивы 
(`ICounter`, `IGauge`, `IHistogram`) предназначены исключительно для lock-free сбора 
данных на «горячем пути» и не должны хранить строковые данные или требовать аллокаций 
памяти. Метаданные централизованно управляются реестром и передаются экспортеру 
в момент формирования снимка состояния.

@par Контракт реализатора (Экспортера)
Любой класс, реализующий `IExporterVisitor`, обязан:
1. Корректно интерпретировать переданные метаданные (`name`, `help`) в соответствии 
   с синтаксисом целевого протокола (например, экранировать спецсимволы, добавлять 
   обязательные суффиксы или префиксы неймспейса).
2. Извлекать текущие значения из переданных константных ссылок на метрики 
   (`const ICounter&`, `const IGauge&`, `const IHistogram&`). Поскольку интерфейсы 
   примитивов намеренно не содержат публичных геттеров (принцип ISP), реализация 
   экспортера обязана использовать механизмы приведения типов (например, `dynamic_cast`) 
   к конкретным атомарным реализациям для безопасного чтения значений.
3. Обеспечивать потокобезопасность операции чтения значений из атомарных примитивов, 
   полагаясь на гарантии, предоставляемые их конкретными реализациями.
*/


================================================
FILE: docs/classes/IGauge.dox
================================================
[Binary file]


================================================
FILE: docs/classes/IHistogram.dox
================================================
[Binary file]


================================================
FILE: docs/classes/IMetric.dox
================================================
/**
@class stc::metrics::IMetric

@par Архитектурная роль: Полиморфное хранилище
Класс `IMetric` намеренно является минималистичным маркерным интерфейсом, содержащим исключительно виртуальный деструктор. 
Это необходимо для того, чтобы реестр (`MetricsRegistry`) мог хранить разнородные примитивы (`AtomicCounter`, `AtomicGauge`, 
`AtomicHistogram`) в едином контейнере (например, `std::vector<std::shared_ptr<IMetric>>`), обеспечивая безопасное 
уничтожение объектов через базовый указатель без утечек памяти.

@par Разрыв циклических зависимостей (Forward Declaration)
Опережающее объявление `class IExporterVisitor;` в начале файла является критическим архитектурным решением. 
Оно позволяет объявить метод `Accept` (в производных интерфейсах, если таковые потребуются) или использовать 
указатели на посетителя, не включая заголовок `iexporter_visitor.hpp`. Это предотвращает циклические зависимости 
между абстракциями метрик и механизмами их экспорта, ускоряя время компиляции и соблюдая принцип инверсии зависимостей (DIP).

@par Принцип разделения интерфейсов (ISP)
Базовый интерфейс `IMetric` и его производные (`ICounter`, `IGauge`, `IHistogram`) намеренно не содержат методов 
чтения значений (например, `GetValue()`). Это защищает бизнес-логику от зависимости от внутреннего состояния метрик. 
Чтение значений делегировано исключительно инфраструктурному слою (`PrometheusExporter`), который использует 
`dynamic_cast` для безопасного приведения типов и извлечения атомарных данных, сохраняя интерфейсы примитивов 
максимально узкими и ориентированными только на запись (инкремент, наблюдение).
*/


================================================
FILE: docs/classes/IMetricsRegistry.dox
================================================
/**
@class stc::metrics::IMetricsRegistry imetrics_registry.hpp "stc/metrics/imetrics_registry.hpp"

@par Архитектурная роль: Фабрика и Агрегатор
Интерфейс `IMetricsRegistry` определяет контракт для фабрики и агрегатора метрик. 
Он предоставляет механизмы для создания примитивов (`ICounter`, `IGauge`, `IHistogram`) 
и их централизованного хранения для последующего обхода механизмами сериализации. 
Архитектура подразумевает, что взаимодействие с методами регистрации происходит 
на этапе инициализации, тогда как на этапе выполнения (hot path) бизнес-код 
использует полученные дескрипторы напрямую, минуя реестр, для обеспечения 
максимальной производительности и отсутствия конкуренции за ресурсы.

@par Разделение фаз: Registration vs Collection
Интерфейс строго разделяет две фазы жизненного цикла метрик:
1. **Фаза регистрации:** Методы `RegisterCounter`, `RegisterGauge` и `RegisterHistogram` 
   предназначены для начальной настройки. Реализация обязана гарантировать уникальность 
   имен метрик и валидность входных данных (например, строгую сортировку бакетов 
   для гистограммы). Поскольку регистрация происходит до начала активной многопоточной 
   обработки, реализация может использовать любые механизмы синхронизации и структуры 
   данных для обеспечения этих гарантий (принцип Fail-Fast).
2. **Фаза сбора:** Возвращаемые дескрипторы передаются в бизнес-компоненты. Все 
   последующие операции изменения состояния выполняются через эти дескрипторы без 
   обращения к реестру, что исключает поиск по строковым ключам и блокировки на 
   уровне хранилища.

@par Гарантии жизненного цикла и безопасность памяти
Методы регистрации возвращают умные указатели (`std::shared_ptr`). Это архитектурное 
требование гарантирует, что базовый объект метрики не будет уничтожен до тех пор, 
пока вызывающий код удерживает ссылку на дескриптор. Данный механизм предотвращает 
ошибки невалидной памяти (Use-After-Free) в сценариях, где время жизни бизнес-компонента 
может превышать время жизни реестра, или при динамической переконфигурации сервиса.

@par Инкапсуляция структуры хранения (AcceptVisitor)
Метод `AcceptVisitor` реализует паттерн Visitor, позволяя механизмам экспорта обойти 
все зарегистрированные метрики. Интерфейс намеренно скрывает внутреннюю структуру 
хранения метрик от экспортера. Посетитель получает строго типизированные вызовы 
методов `Visit` с метаданными (`name`, `help`) и константными ссылками на интерфейсы 
примитивов. Это обеспечивает принцип открытости/закрытости (OCP): добавление новых 
форматов экспорта требует исключительно создания новых классов-посетителей, не 
затрагивая код реестра.
*/


================================================
FILE: docs/classes/MetricsRegistry.dox
================================================
[Binary file]


================================================
FILE: docs/classes/PrometheusExporter.dox
================================================
/**
@class stc::metrics::PrometheusExporter prometheus_exporter.hpp "stc/metrics/prometheus_exporter.hpp"

@par Соответствие спецификации Prometheus Text Exposition Format
Класс инкапсулирует логику преобразования атомарных значений в строгий текстовый формат, 
требующийся серверами мониторинга (Prometheus, VictoriaMetrics, Grafana Agent). 
Реализация гарантирует соблюдение следующих правил:
1. **Блоки HELP и TYPE:** Каждая метрика предваряется комментариями `# HELP` и `# TYPE`.
2. **Автоматическая коррекция суффиксов:** Согласно спецификации, имена счетчиков (Counter) 
   обязаны иметь суффикс `_total`. Метод `Visit` для `ICounter` автоматически проверяет имя 
   и добавляет суффикс, если он отсутствует, предотвращая ошибки валидации на стороне сервера.
3. **Кумулятивность бакетов гистограммы:** Спецификация требует, чтобы значения в строках 
   `le="..."` были накопительными (cumulative). Поскольку `AtomicHistogram` хранит количество 
   попаданий в каждый независимый интервал, метод `Visit` выполняет линейный проход с 
   накоплением суммы (`cumulative += buckets[i]`) перед записью в поток.
4. **Бакет +Inf:** Последняя строка гистограммы всегда содержит `le="+Inf"`, значение которой 
   строго равно общему количеству наблюдений (`_count`).

@par Разделение ответственности и отсутствие сетевых зависимостей
`PrometheusExporter` реализует интерфейс `IExporterVisitor` и работает исключительно с 
`std::ostream`. Он не содержит кода для работы с HTTP, сокетами или файловыми системами. 
Это обеспечивает принцип единственной ответственности (SRP): библиотека отвечает только 
за сериализацию снимка (snapshot) состояния, а транспортный уровень (например, HTTP-сервер 
в `ServiceController`) отвечает за передачу этих данных по сети.

@par Безопасная работа с NoOp-заглушками
Методы `Visit` используют `dynamic_cast` для приведения к конкретным типам (`AtomicCounter`, 
`AtomicGauge`, `AtomicHistogram`). Если в реестр была инжектирована `NoOpMetricsRegistry`, 
возвращающая заглушки, `dynamic_cast` вернет `nullptr`. В этом случае экспорт корректно 
игнорирует метрику, не генерируя мусорный вывод и не вызывая исключений.
*/


================================================
FILE: docs/examples/page_example_basic_integration.dox
================================================
/**
@page page_example_basic_integration Example: Базовая интеграция и Dependency Injection

На данной странице демонстрируется паттерн инициализации подсистемы метрик в точке 
композиции (Composition Root) и инъекции дескрипторов в бизнес-компоненты. 
Архитектура `stc::metrics` категорически отвергает использование глобальных синглтонов, 
обеспечивая 100% тестируемость бизнес-логики и гибкость конфигурации.

@section example_init Инициализация в Composition Root
Создание реестра, регистрация метрик и передача дескрипторов происходят исключительно 
на этапе инициализации сервиса (в `ServiceController`). Бизнес-код не знает о существовании 
конкретного реестра или формата экспорта.

@code{.cpp}
#include <stc/metrics/metrics_registry.hpp>
#include <stc/metrics/noop_metrics.hpp>
#include "master.hpp"

class ServiceController {
    std::shared_ptr<stc::metrics::IMetricsRegistry> metrics_registry_;
    std::unique_ptr<Master> master_;

public:
    void Initialize(bool enable_metrics) {
        // 1. Выбор реализации реестра (DIP)
        if (enable_metrics) {
            metrics_registry_ = std::make_shared<stc::metrics::MetricsRegistry>();
        } else {
            // Инжекция заглушки с нулевыми накладными расходами (Null Object Pattern)
            metrics_registry_ = std::make_shared<stc::metrics::NoOpMetricsRegistry>();
        }

        // 2. Фаза регистрации (вызывается один раз при старте, однопоточный контекст)
        auto files_processed = metrics_registry_->RegisterCounter(
            "xml_files_processed_total", "Total number of successfully processed XML files");
        
        auto active_workers = metrics_registry_->RegisterGauge(
            "active_workers_count", "Current number of active worker threads");
        
        auto processing_duration = metrics_registry_->RegisterHistogram(
            "xml_processing_duration_seconds", "Time spent parsing and filtering XML",
            {0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0});

        // 3. Инъекция дескрипторов в бизнес-логику
        master_ = std::make_unique<Master>(
            metrics_registry_, files_processed, active_workers, processing_duration);
    }
};
@endcode

@section example_worker Использование в бизнес-компонентах
Бизнес-компоненты (например, `Worker`) принимают в конструктор только интерфейсы 
примитивов (`ICounter`, `IGauge`, `IHistogram`). Это гарантирует, что компоненты 
зависят от абстракций, а не от деталей реализации (принцип инверсии зависимостей - DIP).

@code{.cpp}
#include <stc/metrics/imetric.hpp>
#include <memory>

class Worker {
    std::shared_ptr<stc::metrics::ICounter> files_processed_;
    std::shared_ptr<stc::metrics::IHistogram> processing_duration_;

public:
    // Конструктор принимает только интерфейсы примитивов
    Worker(std::shared_ptr<stc::metrics::ICounter> counter,
           std::shared_ptr<stc::metrics::IHistogram> histogram)
        : files_processed_(std::move(counter))
        , processing_duration_(std::move(histogram)) {}

    void ProcessFile(const std::string& path) {
        auto start_time = std::chrono::steady_clock::now();
        
        // ... бизнес-логика обработки файла ...
        
        auto end_time = std::chrono::steady_clock::now();
        double duration = std::chrono::duration<double>(end_time - start_time).count();

        // Lock-free инкремент и наблюдение. 
        // Отсутствие поиска по строковым ключам гарантирует O(1) доступ.
        files_processed_->Increment(1.0);
        processing_duration_->Observe(duration);
    }
};
@endcode

@par Архитектурные гарантии
1. **Отказ от синглтонов**: Экземпляр реестра создается явно и контролируется временем 
   жизни `ServiceController`. Это позволяет запускать несколько изолированных инстансов 
   метрик в рамках одного процесса (например, для юнит-тестов или специфичных подсистем).
2. **Разделение фаз (Registration vs Collection)**: Строковые имена метрик и их описание 
   (`help`) используются только в фазе инициализации. На «горячем пути» (hot path) 
   бизнес-код оперирует исключительно типизированными дескрипторами (`std::shared_ptr<ICounter>`), 
   что исключает накладные расходы на хэширование и поиск.
3. **Тестируемость и Zero Overhead**: При передаче `NoOpMetricsRegistry` в бизнес-компоненты, 
   вызовы `Increment()` и `Observe()` превращаются компилятором в пустые инструкции (`nop`). 
   Это позволяет полностью отключить сбор метрик в отладочных или легковесных сборках без 
   внесения условных ветвлений (`if (metrics_enabled)`) в исходный код бизнес-логики.
*/


================================================
FILE: docs/examples/page_example_multithreaded_collection.dox
================================================
/**
@page page_example_multithreaded_collection Example: Многопоточный сбор данных на «горячем пути»

Страница демонстрирует паттерн безопасного и высокопроизводительного сбора метрик 
из множества параллельных потоков выполнения. Архитектура `stc::metrics` гарантирует 
отсутствие гонок данных (data race) и взаимных блокировок (deadlock) при конкурентном 
доступе к примитивам, что критически важно для обработки потоков событий в реальном времени.

@section example_worker_impl Реализация бизнес-потока
Бизнес-компонент (`Worker`) принимает дескрипторы метрик на этапе конструирования. 
Внутри цикла обработки событий вызываются методы `Increment` и `Observe`. 
Обратите внимание на отсутствие каких-либо механизмов синхронизации (мьютексов, 
атомарных циклов CAS) в бизнес-коде: вся ответственность за потокобезопасность 
делегирована инфраструктурному слою (`AtomicCounter`, `AtomicHistogram`).

@code{.cpp}
#include <stc/metrics/imetric.hpp>
#include <chrono>
#include <stop_token>

class Worker {
    std::shared_ptr<stc::metrics::ICounter> files_processed_;
    std::shared_ptr<stc::metrics::IHistogram> processing_duration_;

public:
    Worker(std::shared_ptr<stc::metrics::ICounter> counter,
           std::shared_ptr<stc::metrics::IHistogram> histogram)
        : files_processed_(std::move(counter))
        , processing_duration_(std::move(histogram)) {}

    // Точка входа для потока обработки. 
    // std::stop_token обеспечивает кооперативное завершение (C++20).
    void Run(std::stop_token stoken) {
        while (!stoken.stop_requested()) {
            auto start_time = std::chrono::steady_clock::now();
            
            // ... Имитация бизнес-логики (чтение, парсинг, фильтрация XML) ...
            
            auto end_time = std::chrono::steady_clock::now();
            double duration_sec = std::chrono::duration<double>(end_time - start_time).count();

            // ======================================================================
            // «ГОРЯЧИЙ ПУТЬ» (HOT PATH)
            // ======================================================================
            // 1. Lock-free инкремент счетчика.
            //    Внутри вызывается std::atomic::fetch_add с memory_order_relaxed.
            files_processed_->Increment(1.0);

            // 2. Lock-free наблюдение для гистограммы.
            //    Внутри выполняется бинарный поиск (O(log N)) и атомарные инкременты 
            //    бакета, общего счетчика и суммы.
            processing_duration_->Observe(duration_sec);
        }
    }
};
@endcode

@section example_thread_management Запуск и управление жизненным циклом
Для управления пулом потоков используется `std::jthread` (стандарт C++20). 
Это гарантирует автоматическое присоединение (join) потоков при уничтожении 
контейнера `workers_`, предотвращая утечки ресурсов и неопределенное поведение 
(detached threads) при graceful shutdown сервиса.

@code{.cpp}
#include <thread>
#include <vector>
#include <memory>

class Master {
    std::vector<std::jthread> workers_;
    std::unique_ptr<Worker> worker_logic_;

public:
    Master(std::shared_ptr<stc::metrics::ICounter> counter,
           std::shared_ptr<stc::metrics::IHistogram> histogram) 
    {
        // Логика воркера создается один раз и разделяется между потоками 
        // (или создаются отдельные инстансы, в зависимости от бизнес-требований).
        worker_logic_ = std::make_unique<Worker>(std::move(counter), std::move(histogram));
    }

    void StartPool(size_t thread_count) {
        workers_.reserve(thread_count);
        for (size_t i = 0; i < thread_count; ++i) {
            // std::jthread автоматически передает std::stop_token в лямбду
            workers_.emplace_back([this](std::stop_token stoken) {
                worker_logic_->Run(stoken);
            });
        }
    }

    void StopPool() {
        // Запрос на остановку всех потоков.
        for (auto& t : workers_) {
            t.request_stop();
        }
        // Деструктор std::jthread автоматически вызовет join() для каждого потока,
        // ожидая завершения текущей итерации цикла Run().
    }
};
@endcode

@par Архитектурные гарантии производительности и безопасности
1. **Отсутствие поиска по строкам (Zero Lookup)**: На «горячем пути» не происходит 
   хэширования строк или поиска метрик в `std::unordered_map`. Дескрипторы 
   (`std::shared_ptr<ICounter>`) разрешаются один раз при инициализации и передаются 
   по значению (копируется указатель), что обеспечивает `O(1)` доступ к атомарным ячейкам памяти.
2. **Минимизация конфликтов кэш-линий (Cache-Line Bouncing)**: Использование 
   `std::memory_order_relaxed` в атомарных операциях предотвращает избыточные 
   барьеры памяти (memory barriers). Для монотонных счетчиков и гистограмм строгая 
   синхронизация с другими переменными состояния не требуется, что критически важно 
   для сохранения линейного масштабирования на многопроцессорных системах (NUMA).
3. **Безопасность прерывания (Cooperative Cancellation)**: Интеграция `std::jthread` 
   и `std::stop_token` позволяет потоку завершить текущую операцию обработки файла 
   и корректно записать финальные метрики перед выходом, избегая обрыва данных 
   (torn reads) на стороне сервера мониторинга.
*/


================================================
FILE: docs/examples/page_example_noop_metrics.dox
================================================
[Binary file]


================================================
FILE: docs/examples/page_example_prometheus_export.dox
================================================
[Binary file]


================================================
FILE: docs/functions/AtomicHistogram_Observe.dox
================================================
/**
@fn void stc::metrics::AtomicHistogram::Observe(double value)

@par Алгоритмическая эффективность на «горячем пути»
Метод спроектирован для минимизации накладных расходов при интенсивном потоке вызовов из множества потоков. 
Классификация значения по бакетам выполняется с помощью `std::upper_bound`, что обеспечивает логарифмическую 
сложность поиска O(log N), где N — количество границ. Это значительно эффективнее линейного прохода, 
особенно при большом количестве бакетов (например, стандартные 8-10 границ Prometheus).

@par Lock-Free синхронизация и порядок памяти
После определения индекса бакета метод выполняет три независимые атомарные операции:
1. Инкремент счетчика конкретного бакета (`buckets_[index].fetch_add`).
2. Инкремент общего счетчика наблюдений (`count_.fetch_add`).
3. Добавление значения к общей сумме (`sum_.fetch_add`).

Все операции используют `std::memory_order_relaxed`. Для задач сбора метрик строгая синхронизация 
(memory barriers) с другими переменными состояния приложения не требуется. Достаточно гарантии 
атомарности самих операций изменения, что предотвращает гонки данных (data race) и минимизирует 
конфликты кэш-линий (cache-line bouncing) между ядрами процессора.

@par Отсутствие валидации входных данных (Trade-off)
В отличие от фазы инициализации, метод `Observe` не выполняет проверок на корректность значения 
`value` (например, на `std::isnan` или `std::isinf`). Добавление таких проверок в каждый вызов 
привело бы к измеримой деградации производительности на «горячем пути». Архитектурное решение 
перекладывает ответственность за фильтрацию некорректных данных (например, отрицательного времени 
выполнения или NaN) на вызывающий бизнес-код до момента вызова `Observe`.

@par Локальность кэша
Массив атомарных счетчиков `buckets_` аллоцирован как единый непрерывный блок памяти 
(`std::unique_ptr<std::atomic<uint64_t>[]>`). Это обеспечивает высокую локальность кэша (cache locality) 
при обращении к элементам массива после бинарного поиска, что критически важно для высокой 
пропускной способности в многопоточной среде.
*/


================================================
FILE: docs/functions/ICounter_Increment.dox
================================================
/**
@fn void stc::metrics::ICounter::Increment(double value)

@par Семантический инвариант монотонности
Метод накладывает строгое ограничение на изменение состояния: значение счетчика может 
только возрастать. Сброс значения допустим исключительно при перезапуске процесса 
(инициализации нового экземпляра). Это фундаментальное свойство счетчиков в системах 
мониторинга (например, Prometheus), позволяющее серверам мониторинга корректно вычислять 
производные метрики (скорость изменения, rate) без учета перезапусков приложения.

@par Обоснование типа данных (double вместо uint64_t)
Несмотря на то, что счетчики часто используются для подсчета дискретных событий 
(количество обработанных файлов, HTTP-запросов), интерфейс намеренно использует тип `double`. 
Это обеспечивает универсальность примитива: один и тот же интерфейс может применяться 
как для инкремента на единицу (`counter->Increment()`), так и для аккумулирования 
непрерывных величин, таких как объем переданных байт, суммарное время выполнения или 
финансовые транзакции, где дробная часть или большие значения критичны.

@par Гарантии потокобезопасности и производительности
Любая реализация данного метода обязана обеспечивать потокобезопасность (thread-safety) 
без использования тяжелых механизмов взаимной блокировки (таких как `std::mutex`). 
Для монотонно возрастающих счетчиков строгая синхронизация с другими переменными памяти 
не требуется: достаточно гарантии атомарности самой операции изменения значения, что 
предотвращает деградацию производительности на «горячем пути» (hot path) сбора метрик 
в многопоточной среде.

@par Defensive Programming и обработка ошибок
Реализация обязана применять принцип Defensive Programming при валидации входных данных. 
Попытка передать отрицательное значение (`value < 0.0`) является нарушением инварианта 
монотонности.

@par Обязательства экспортера (Visitor)
Сам интерфейс `ICounter` остается агностичным к форматам передачи данных. Однако при 
разработке механизмов сериализации (реализаций `IExporterVisitor`), именно экспорт берет 
на себя ответственность за адаптацию имен метрик к требованиям целевого протокола. 
Например, спецификация Prometheus Text Exposition Format требует, чтобы имена счетчиков 
при экспорте имели суффикс `_total` (например, `xml_files_processed_total`). Логика 
проверки и автоматического добавления этого суффикса должна быть инкапсулирована внутри 
конкретного экспортера, чтобы не засорять базовый интерфейс и его атомарные реализации 
деталями сетевого формата.
*/


================================================
FILE: docs/functions/IExporterVisitor_function.dox
================================================
/**
@fn void stc::metrics::IExporterVisitor::Visit(std::string_view name, std::string_view help, const ICounter& counter)
@brief Посещает и сериализует счетчик.

@par Семантика метода
Метод вызывается реестром метрик для каждой зарегистрированной метрики типа Counter 
в момент формирования снимка состояния. Реализация обязана сформировать текстовое 
или бинарное представление счетчика, используя переданные метаданные и текущее 
значение, инкапсулированное в объекте `counter`.

@par Обработка метаданных
Параметры `name` и `help` передаются в исходном виде, в котором они были зарегистрированы. 
Реализация экспортера берет на себя ответственность за адаптацию имени метрики к 
требованиям целевого протокола. Например, если целевая система требует обязательного 
суффикса `_total` для счетчиков или специфичного форматирования строки `help`, 
эта логика должна быть инкапсулирована внутри данного метода.

@par Извлечение значения
Поскольку интерфейс `ICounter` не предоставляет публичных методов чтения значений, 
реализация `Visit` обязана привести константную ссылку `counter` к конкретной 
атомарной реализации (например, с использованием `dynamic_cast`), чтобы получить 
доступ к методу чтения атомарного значения. Если приведение типов завершилось 
неудачей (например, была передана NoOp-заглушка или Mock-объект для тестов), 
реализация обязана корректно обработать эту ситуацию (например, пропустить сериализацию 
или записать нулевое значение), не генерируя исключений.

---

@fn void stc::metrics::IExporterVisitor::Visit(std::string_view name, std::string_view help, const IGauge& gauge)
@brief Посещает и сериализует датчик.

@par Семантика метода
Метод вызывается реестром для каждой зарегистрированной метрики типа Gauge. 
В отличие от счетчиков, значение датчика может быть произвольным (включая 
отрицательные числа), и реализация экспортера обязана корректно отформатировать 
его в соответствии с синтаксисом целевого протокола (например, сохранить дробную 
часть или специфичное представление для NaN/Inf, если это допустимо форматом).

@par Отсутствие обязательных суффиксов
В большинстве систем мониторинга (включая Prometheus) метрики типа Gauge не требуют 
добавления обязательных суффиксов к имени. Реализация экспортера должна учитывать 
эту семантическую разницу между Counter и Gauge при формировании итогового имени 
метрики на основе параметра `name`.

@par Извлечение значения
Аналогично методу `Visit` для `ICounter`, реализация обязана привести ссылку `gauge` 
к конкретной атомарной реализации для безопасного чтения текущего значения. 
Обработка случаев, когда приведение типов невозможно (NoOp/Mock объекты), 
должна быть безопасной и не приводить к падению процесса.

---

@fn void stc::metrics::IExporterVisitor::Visit(std::string_view name, std::string_view help, const IHistogram& histogram)
@brief Посещает и сериализует гистограмму.

@par Семантика метода
Метод вызывается реестром для каждой зарегистрированной метрики типа Histogram. 
Гистограмма является составной метрикой: она включает в себя массив бакетов, 
общее количество наблюдений и общую сумму значений. Реализация экспортера обязана 
извлечь все эти компоненты и отформатировать их в соответствии с требованиями 
целевого протокола.

@par Агрегация и кумулятивность
Некоторые протоколы (например, Prometheus) требуют, чтобы значения бакетов 
гистограммы были кумулятивными (накопительными). Поскольку атомарная реализация 
гистограммы хранит количество попаданий в каждый независимый интервал, 
реализация метода `Visit` обязана выполнить линейный проход по бакетам с 
накоплением суммы перед записью в выходной поток. 

@par Извлечение составного состояния
Для сериализации гистограммы реализация `Visit` обязана привести ссылку `histogram` 
к конкретной атомарной реализации. Это необходимо для получения доступа к массиву 
границ бакетов, массиву атомарных счетчиков бакетов, общему счетчику наблюдений 
и общей сумме значений. Обработка случаев, когда приведение типов невозможно 
(NoOp/Mock объекты), должна быть безопасной.
*/


================================================
FILE: docs/functions/IGauge_functions.dox
================================================
/**
@fn void stc::metrics::IGauge::Set(double value)
@brief Устанавливает абсолютное значение метрики.

@par Семантика абсолютного присваивания
Метод устанавливает текущее значение метрики в абсолютное значение `value`, 
полностью игнорируя и перезаписывая предыдущее состояние. Это критично для метрик, 
которые отражают моментальный снимок состояния системы (например, текущий размер 
очереди или количество активных потоков), где относительные изменения неприменимы 
или ненадежны (например, при перезапуске воркеров).

@par Гарантии потокобезопасности и атомарность
Реализация обязана обеспечить атомарность операции записи. Если один поток вызывает 
`Set`, а другой одновременно вызывает `Increment` или `Decrement`, итоговое значение 
должно быть либо результатом `Set`, либо результатом модификации (в зависимости от 
порядка выполнения инструкций), но состояние метрики никогда не должно быть повреждено 
(data race). Архитектура библиотеки требует, чтобы реализация обеспечивала эту 
безопасность без использования тяжелых механизмов взаимной блокировки (таких как 
`std::mutex`), чтобы избежать деградации производительности на «горячем пути».

@par Отсутствие исключений
Метод не выбрасывает исключений и принимает любые значения типа `double`, включая 
отрицательные числа. Использование специальных значений (NaN, Inf) не рекомендуется 
во избежание ошибок парсинга на стороне сервера мониторинга.

---

@fn void stc::metrics::IGauge::Increment(double value)
@brief Увеличивает значение метрики.

@par Семантика относительного изменения
Метод атомарно увеличивает текущее значение метрики на заданную величину `value`. 
В отличие от `ICounter::Increment`, здесь допускается передача отрицательных значений, 
что фактически эквивалентно декременту. Это обеспечивает гибкость при реализации 
бизнес-логики, где дельта может быть как положительной, так и отрицательной.

@par Гарантии потокобезопасности
Операция должна быть потокобезопасной. Реализация обязана гарантировать, что 
параллельные вызовы `Increment` из множества потоков не приведут к потере 
обновлений (lost updates) и сохранят математическую корректность итоговой суммы. 
Конкретный механизм достижения потокобезопасности (атомарные операции, lock-free 
структуры) остается на усмотрение реализатора.

@par Отсутствие валидации входных данных
В отличие от счетчиков, метод не проверяет знак параметра `value` и не выбрасывает 
исключений. Ответственность за корректность передаваемых дельт лежит на вызывающем коде.

---

@fn void stc::metrics::IGauge::Decrement(double value)
@brief Уменьшает значение метрики.

@par Семантика уменьшения значения
Метод атомарно уменьшает текущее значение метрики на заданную величину `value`. 
Является семантическим антиподом `Increment` и предназначен для улучшения читаемости 
бизнес-кода, когда логика подразумевает именно уменьшение ресурса (например, 
закрытие соединения, удаление элемента из очереди, освобождение памяти).

@par Эквивалентность и атомарность
С точки зрения контракта, `Decrement(x)` эквивалентно `Increment(-x)`. Реализация 
обязана обеспечить потокобезопасность и отсутствие гонок данных при одновременном 
изменении метрики из разных потоков, соблюдая те же гарантии атомарности, что и 
для метода `Increment`.

@par Отсутствие ограничений на итоговое значение
Метод не проверяет, не станет ли итоговое значение отрицательным. Если бизнес-логика 
требует, чтобы значение не уходило ниже нуля (например, количество активных соединений), 
ответственность за проверку состояния или использование специализированных механизмов 
синхронизации (например, атомарного цикла CAS) лежит на вызывающем коде.
*/


================================================
FILE: docs/functions/iHistogram_Observe.dox
================================================
/**
@fn void stc::metrics::IHistogram::Observe(double value)
@brief Добавляет новое наблюдение в гистограмму.

@par Семантика классификации и наблюдения
Метод принимает произвольное значение типа `double` и классифицирует его в 
соответствии с границами бакетов, заданными при регистрации метрики. Если значение 
меньше или равно верхней границе бакета, оно инкрементирует счетчик этого бакета. 
Если значение превышает все явно заданные границы, оно инкрементирует счетчик 
последнего (бесконечного) бакета.

@par Атомарность и согласованность обновлений
Реализация обязана гарантировать, что операция наблюдения является атомарной с 
точки зрения итоговой статистики. Это означает, что инкремент счетчика конкретного 
бакета, инкремент общего счетчика наблюдений и добавление значения к общей сумме 
должны происходить без вмешательства других потоков, которые могут привести к 
рассогласованию этих трех величин. 

@par Отсутствие исключений и валидации
Метод не выбрасывает исключений и принимает любые значения типа `double`, включая 
отрицательные числа и специальные значения (NaN, Inf). Ответственность за 
фильтрацию некорректных данных (например, отрицательного времени выполнения) 
лежит на вызывающем коде до вызова `Observe`. Использование специальных значений 
(NaN, Inf) не рекомендуется во избежание ошибок парсинга на стороне сервера 
мониторинга.

@par Гарантии производительности
Процесс классификации значения (поиск нужного бакета) и обновления атомарных 
счетчиков не должен использовать механизмы взаимной блокировки (мьютексы). 
Конкретный алгоритм поиска (например, бинарный поиск по отсортированному массиву 
границ) и механизмы обеспечения атомарности остаются на усмотрение реализатора, 
но обязаны обеспечивать минимально возможные накладные расходы для сохранения 
высокой пропускной способности на «горячем пути».
*/


================================================
FILE: docs/functions/IMetricsRegistry.dox
================================================
/**
@fn std::shared_ptr<stc::metrics::ICounter> stc::metrics::IMetricsRegistry::RegisterCounter(std::string_view name, std::string_view help)
@brief Регистрирует новый счетчик.

@par Семантика и валидация
Метод создает новый экземпляр счетчика и связывает его с переданными метаданными (`name`, `help`). 
Реализация обязана провести строгую валидацию входных данных: имя не должно быть пустым 
и должно быть уникальным в пределах данного экземпляра реестра. При нарушении этих инвариантов 
метод обязан синхронно выбросить `std::invalid_argument`, предотвращая регистрацию некорректных 
метрик и сигнализируя об ошибке конфигурации на этапе инициализации (принцип Fail-Fast).

@par Возвращаемый дескриптор
Возвращаемый `std::shared_ptr<ICounter>` является единственным каналом взаимодействия 
бизнес-кода с созданной метрикой. Дескриптор гарантирует потокобезопасность операций 
инкремента и обеспечивает корректный порядок уничтожения базового объекта метрики.

---

@fn std::shared_ptr<stc::metrics::IGauge> stc::metrics::IMetricsRegistry::RegisterGauge(std::string_view name, std::string_view help)
@brief Регистрирует новый датчик.

@par Семантика и валидация
Аналогично `RegisterCounter`, метод создает экземпляр датчика. Валидация уникальности 
имени и непустоты строки является обязательной. В отличие от счетчиков, для датчиков 
не действуют инварианты монотонности, однако правила нейминга и уникальности остаются 
неизменными.

@par Возвращаемый дескриптор
Возвращаемый `std::shared_ptr<IGauge>` предоставляет бизнес-коду доступ к операциям 
`Set`, `Increment` и `Decrement`. Использование умного указателя гарантирует, что 
базовый объект метрики останется валидным на протяжении всего времени жизни 
бизнес-компонента, владеющего дескриптором.

---

@fn std::shared_ptr<stc::metrics::IHistogram> stc::metrics::IMetricsRegistry::RegisterHistogram(std::string_view name, std::string_view help, std::vector<double> buckets)
@brief Регистрирует новую гистограмму.

@par Семантика и строгая валидация конфигурации
Метод создает экземпляр гистограммы с заданными границами бакетов. Реализация обязана 
провести расширенную валидацию параметра `buckets`:
1. Массив не должен быть пустым.
2. Элементы должны быть строго отсортированы по возрастанию.
Нарушение этих условий делает невозможным корректное распределение наблюдений по бакетам, 
поэтому метод обязан выбросить `std::invalid_argument` до создания экземпляра метрики.

@par Неизменяемость конфигурации
Границы бакетов, переданные при регистрации, фиксируются на весь жизненный цикл 
гистограммы. Внешние системы мониторинга используют эти фиксированные границы 
для агрегирования данных от множества инстансов сервиса. Изменение границ после 
регистрации не поддерживается и потребует создания новой метрики.

@par Возвращаемый дескриптор
Возвращаемый `std::shared_ptr<IHistogram>` предоставляет доступ к методу `Observe`. 
Гарантии жизненного цикла аналогичны другим примитивам: базовый объект метрики 
(включая его внутреннюю структуру бакетов) не будет уничтожен, пока дескриптор 
удерживается бизнес-кодом.

---

@fn void stc::metrics::IMetricsRegistry::AcceptVisitor(IExporterVisitor& visitor) const
@brief Позволяет экспортеру обойти все зарегистрированные метрики.

@par Архитектурная роль в паттерне Visitor
Метод инкапсулирует внутреннюю структуру хранения метрик и реализует механизм 
двойной диспетчеризации, необходимый для паттерна Visitor. Реестр последовательно 
передает каждую зарегистрированную метрику (вместе с её метаданными `name` и `help`) 
методам `Visit` переданного экспортера. 

@par Разделение ответственности (DIP)
Интерфейс `IMetricsRegistry` не знает о форматах сериализации, а экспортер не знает 
о том, как метрики хранятся в памяти. Такое разделение позволяет независимо развивать 
подсистему сбора метрик и подсистему их экспорта, полностью соответствуя принципу 
инверсии зависимостей (DIP).

@par Потокобезопасность снимка состояния
Реализация метода обязана гарантировать, что обход метрик и передача ссылок на них 
в экспортер происходят консистентно. Хотя сами операции чтения значений из примитивов 
выполняются экспортером позже и независимо, реестр должен обеспечить, что в момент 
обхода ни одна метрика не будет удалена или физически уничтожена (что гарантируется 
использованием `std::shared_ptr` внутри реестра).
*/


================================================
FILE: docs/functions/PrometheusExporter.dox
================================================
/**
@fn void stc::metrics::PrometheusExporter::Visit(std::string_view name, std::string_view help, const ICounter& counter)
@brief Посещает и сериализует счетчик.

@par Автоматическая коррекция суффиксов
Согласно спецификации Prometheus Text Exposition Format, имена счетчиков (Counter) обязаны 
иметь суффикс `_total`. Метод проверяет имя метрики и автоматически добавляет этот суффикс, 
если он отсутствует. Это предотвращает ошибки валидации на стороне сервера мониторинга и 
избавляет пользователя библиотеки от необходимости помнить об этом соглашении.

@par Извлечение значения
Метод использует `dynamic_cast` для приведения ссылки `counter` к типу `AtomicCounter`. 
Если приведение успешно, считывается атомарное значение и форматируется в выходной поток 
с предваряющими директивами `# HELP` и `# TYPE`. В случае неудачи (NoOp/Mock объект) 
операция безопасно игнорируется.

---

@fn void stc::metrics::PrometheusExporter::Visit(std::string_view name, std::string_view help, const IGauge& gauge)
@brief Посещает и сериализует датчик.

@par Отсутствие обязательных суффиксов
В отличие от счетчиков, метрики типа Gauge не требуют добавления обязательных суффиксов 
к имени. Метод выводит имя метрики и ее текущее значение в исходном виде, предваряя их 
директивой `# TYPE ... gauge`.

@par Извлечение значения
Аналогично счетчику, метод использует `dynamic_cast` к `AtomicGauge` для безопасного чтения 
текущего значения. Обработка случаев, когда приведение типов невозможно, выполняется 
без генерации исключений.

---

@fn void stc::metrics::PrometheusExporter::Visit(std::string_view name, std::string_view help, const IHistogram& histogram)
@brief Посещает и сериализует гистограмму.

@par Преобразование в кумулятивные бакеты
Спецификация Prometheus требует, чтобы значения в строках `le="..."` были кумулятивными 
(накопительными). Поскольку атомарная реализация гистограммы (`AtomicHistogram`) хранит 
количество попаданий в каждый независимый интервал, метод выполняет линейный проход по 
массиву бакетов с накоплением суммы (`cumulative += buckets[i]`) перед записью в выходной поток.

@par Формирование полной статистики
Помимо кумулятивных бакетов, метод извлекает и записывает:
1. Последний бакет `le="+Inf"`, значение которого строго равно общему количеству наблюдений.
2. Общую сумму всех наблюдаемых значений (`_sum`).
3. Общее количество наблюдений (`_count`).
Все значения считываются атомарно с `std::memory_order_relaxed` в момент вызова.
*/


================================================
FILE: docs/groups/groups_metrics.dox
================================================
/**
@defgroup grp_metrics Инфраструктура сбора и экспорта метрик
@brief Потокобезопасные lock-free примитивы и механизмы сериализации для систем мониторинга.
@{
    @class stc::metrics::IMetric
    @class stc::metrics::ICounter
    @class stc::metrics::IGauge
    @class stc::metrics::IHistogram
    @class stc::metrics::IExporterVisitor
    @class stc::metrics::IMetricsRegistry
    @class stc::metrics::MetricsRegistry
    @class stc::metrics::AtomicCounter
    @class stc::metrics::AtomicGauge
    @class stc::metrics::AtomicHistogram
    @class stc::metrics::NoOpMetricsRegistry
    @class stc::metrics::PrometheusExporter
@}
*/


================================================
FILE: docs/pages/page_metrics_arch.dox
================================================
/**
@page page_metrics_arch Архитектура библиотеки stc::metrics

Библиотека `stc::metrics` спроектирована как высокопроизводительный, потокобезопасный 
инфраструктурный слой для сбора и экспорта телеметрии. Архитектура базируется на принципах 
Dependency Injection (DI), разделения ответственности (SRP) и инверсии зависимостей (DIP). 
Глобальное состояние и синглтоны полностью исключены из графа зависимостей.

@section arch_phases Разделение фаз: Registration vs Collection
Жизненный цикл метрики строго разделен на две фазы, что позволяет оптимизировать 
производительность на «горячем пути» (hot path):
1. **Фаза регистрации (Immutable Registration):** Происходит однократно на этапе 
   инициализации сервиса (в Composition Root). В этой фазе выполняются аллокации памяти, 
   валидация входных данных (например, проверка сортировки бакетов гистограммы) и проверка 
   уникальности имен. Допустимо использование тяжелых структур данных и механизмов синхронизации.
2. **Фаза сбора (Lock-free Collection):** Бизнес-код оперирует исключительно типизированными 
   дескрипторами (`std::shared_ptr<ICounter>` и т.д.). Все операции инкремента и наблюдения 
   выполняются без захвата мьютексов и поиска по строковым ключам, обеспечивая `O(1)` доступ 
   к атомарным ячейкам памяти.

@section arch_visitor Паттерн Visitor и Interface Segregation
Интерфейсы примитивов (`ICounter`, `IGauge`, `IHistogram`) намеренно не содержат методов 
чтения значений (геттеров). Это защищает бизнес-логику от зависимости от внутреннего 
состояния метрик и предотвращает использование счетчиков в качестве примитивов синхронизации.
Чтение значений делегировано исключительно инфраструктурному слою (`PrometheusExporter`), 
который реализует паттерн Visitor. Экспортер использует `dynamic_cast` для безопасного 
приведения к конкретным атомарным реализациям и извлечения значений.
Метаданные метрик (`name`, `help`) централизованно хранятся в `MetricsRegistry`, что 
позволяет атомарным примитивам не нести накладных расходов на хранение строк.

@section arch_memory Lock-Free гарантии и модель памяти
Атомарные реализации (`AtomicCounter`, `AtomicGauge`, `AtomicHistogram`) используют 
`std::memory_order_relaxed` для всех операций изменения состояния. Для монотонных счетчиков 
и гистограмм строгая синхронизация с другими переменными памяти не требуется. Это предотвращает 
избыточные барьеры памяти (memory barriers) и минимизирует конфликты кэш-линий (cache-line 
bouncing) в многопроцессорных системах, обеспечивая линейное масштабирование при росте 
числа потоков.

@section arch_noop Null Object Pattern
Для полного отключения сбора метрик (например, в отладочных сборках или легковесных инстансах) 
предоставляется `NoOpMetricsRegistry` и набор заглушек (`NoOpCounter`, `NoOpGauge`, `NoOpHistogram`). 
Методы заглушек являются пустыми inline-функциями, которые компилятор элиминирует на этапе 
оптимизации, гарантируя нулевые накладные расходы (Zero Overhead) без использования 
препроцессорных директив (`#ifdef`) или условных ветвлений в бизнес-коде.

@section arch_diagram Диаграмма классов
@dot
digraph metrics_arch {
    rankdir=TB;
    splines=ortho;
    node [shape=record, fontname="Helvetica", fontsize=10];
    edge [fontname="Helvetica", fontsize=9];

    // Interfaces
    IMetric [label="«interface»\nIMetric"];
    ICounter [label="«interface»\nICounter"];
    IGauge [label="«interface»\nIGauge"];
    IHistogram [label="«interface»\nIHistogram"];
    IExporterVisitor [label="«interface»\nIExporterVisitor"];
    IMetricsRegistry [label="«interface»\nIMetricsRegistry"];

    // Atomic Implementations
    AtomicCounter [label="AtomicCounter"];
    AtomicGauge [label="AtomicGauge"];
    AtomicHistogram [label="AtomicHistogram"];
    MetricsRegistry [label="MetricsRegistry"];

    // NoOp Implementations
    NoOpCounter [label="NoOpCounter"];
    NoOpGauge [label="NoOpGauge"];
    NoOpHistogram [label="NoOpHistogram"];
    NoOpMetricsRegistry [label="NoOpMetricsRegistry"];

    // Exporter
    PrometheusExporter [label="PrometheusExporter"];

    // Layout alignment
    {rank=same; IMetric; IExporterVisitor; IMetricsRegistry;}
    {rank=same; ICounter; IGauge; IHistogram;}
    {rank=same; AtomicCounter; AtomicGauge; AtomicHistogram; MetricsRegistry; PrometheusExporter;}
    {rank=same; NoOpCounter; NoOpGauge; NoOpHistogram; NoOpMetricsRegistry;}

    // Inheritance
    ICounter -> IMetric [arrowhead=empty];
    IGauge -> IMetric [arrowhead=empty];
    IHistogram -> IMetric [arrowhead=empty];
    
    AtomicCounter -> ICounter [arrowhead=empty];
    AtomicGauge -> IGauge [arrowhead=empty];
    AtomicHistogram -> IHistogram [arrowhead=empty];
    
    NoOpCounter -> ICounter [arrowhead=empty];
    NoOpGauge -> IGauge [arrowhead=empty];
    NoOpHistogram -> IHistogram [arrowhead=empty];
    
    MetricsRegistry -> IMetricsRegistry [arrowhead=empty];
    NoOpMetricsRegistry -> IMetricsRegistry [arrowhead=empty];
    PrometheusExporter -> IExporterVisitor [arrowhead=empty];

    // Composition / Usage
    MetricsRegistry -> IMetric [label="stores", constraint=false, style=dashed];
    MetricsRegistry -> IExporterVisitor [label="accepts", constraint=false, style=dashed];
}
@enddot
*/


================================================
FILE: docs/pages/page_metrics_build.dox
================================================
/**
@page page_metrics_build Система сборки и интеграция stc::metrics

Библиотека `stc::metrics` использует систему сборки CMake (минимальная версия 3.20). 
Архитектура сборки спроектирована таким образом, чтобы обеспечить полную изоляцию 
специализированных сборок (покрытие, санитайзеры) от основной логики, а также 
предоставить исчерпывающий набор целей для непрерывной интеграции (CI/CD).

@section build_deps Зависимости и стандарт
Библиотека написана с использованием стандарта C++20 (обязателен для `std::jthread` 
и атомарных операций). `stc::metrics` не имеет внешних зависимостей на уровне 
продакшен-кода: используется исключительно стандартная библиотека C++. 
Зависимость от GoogleTest возникает исключительно при включенной опции 
`STC_METRICS_BUILD_TESTS` и управляется через механизм `FetchContent`.

@section build_targets Кастомные цели сборки
В корневом `CMakeLists.txt` определен набор агрегированных целей, обеспечивающих 
комплексную верификацию кода:

- <b>linter-test</b>: Последовательный запуск `clang-format` (стиль Google, режим 
  `--dry-run --Werror`) и `cppcheck` (флаги `--enable=warning,style,performance,portability 
  --std=c++20`). Завершается с ошибкой (Fail-Fast), если инструменты не найдены в системе.
- <b>unit-test</b>: Конфигурирует изолированную сборку в директории `coverage_build` 
  с включенным флагом `STC_METRICS_ENABLE_COVERAGE=ON`. Компилирует цели 
  `metrics_registry_test` и `prometheus_exporter_test`, после чего запускает `ctest`.
- <b>mem-test</b>: Двухэтапная проверка памяти. 
  <i>Этап 1:</i> Сборка в `sanitizer_build` с флагом `STC_METRICS_ENABLE_SANITIZERS=ON` 
  (AddressSanitizer, UndefinedBehaviorSanitizer) и запуск тестов. 
  <i>Этап 2:</i> Сборка в `valgrind_build` и последовательный прогон обоих тестовых 
  бинарных файлов через `valgrind --leak-check=full`.
- <b>gcov-report</b>: Инкапсулирует вызов `unit-test`, затем с помощью `lcov` собирает 
  данные покрытия, очищает их от системных заголовков и тестов, и генерирует HTML-отчет 
  через `genhtml` в директорию `coverage_report`.
- <b>test-all</b>: Агрегирует последовательный вызов `linter-test`, `unit-test`, 
  `mem-test` и `gcov-report`. Предназначена для локального запуска полного цикла 
  верификации перед коммитом.
- <b>docs</b>: Генерация API-документации с помощью Doxygen. Завершается с ошибкой, 
  если `Doxygen` не найден в системе.

@section build_integration Интеграция в основной проект
Для подключения `stc::metrics` к основному сервису рекомендуется использовать 
`FetchContent`. Согласно принципу SSOT и во избежание конфликтов версий GoogleTest, 
а также засорения графа целей основного проекта, необходимо принудительно отключать 
сборку тестов и санитайзеров библиотеки.

@code{.cmake}
include(FetchContent)

# Принудительное отключение тестов и санитайзеров библиотеки stc::metrics
set(STC_METRICS_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_METRICS_ENABLE_SANITIZERS OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
    stc_metrics
    GIT_REPOSITORY https://path/to/stc_metrics.git
    GIT_TAG        main
)
FetchContent_MakeAvailable(stc_metrics)

# Линковка с бизнес-кодом (использование алиаса stc::metrics)
target_link_libraries(my_business_target PRIVATE stc::metrics)
@endcode

@section build_install Установка и экспорт
Библиотека поддерживает стандартный механизм установки CMake (`GNUInstallDirs`). 
При выполнении `make install` заголовочные файлы, статическая библиотека и 
CMake-экспортные файлы (`stc_metrics_targets.cmake`) сохраняются в стандартные 
системные директории. Это позволяет подключать `stc::metrics` к другим проектам 
не только через `FetchContent`, но и через `find_package(stc_metrics)`.
*/


================================================
FILE: docs/pages/page_metrics_integration.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_metrics_testing.dox
================================================
/**
@page page_metrics_testing Стратегия тестирования и верификации stc::metrics

Тестовая инфраструктура библиотеки `stc::metrics` базируется на фреймворке GoogleTest (v1.14.0) 
и утилите CTest. Архитектура тестов разделена на три независимых вектора верификации: 
логическая корректность и Defensive Programming, потокобезопасность lock-free примитивов 
и строгое соответствие формату сериализации.

@section testing_structure Структура тестового набора
Исходный код тестов расположен в директории `tests/` и разделен на две изолированные цели 
для обеспечения параллельного выполнения и локализации сбоев:

1. <b>metrics_registry_test</b>: Верификация ядра библиотеки.
   - <i>Defensive Programming:</i> Проверка генерации `std::invalid_argument` при регистрации 
     метрик с дублирующимися именами, пустыми строками или невалидными массивами границ 
     гистограммы (неотсортированными или пустыми).
   - <i>Математическая корректность:</i> Проверка бинарного поиска и распределения наблюдений 
     по независимым бакетам `AtomicHistogram`.
   - <i>Concurrency Test:</i> Многопоточные стресс-тесты с использованием `std::jthread` (C++20). 
     Пул потоков одновременно выполняет инкременты `AtomicCounter` и вызовы `Observe` 
     для `AtomicHistogram`. Тесты верифицируют итоговые суммы и количества на отсутствие 
     гонок данных (data race) и потерянных обновлений (lost updates) при использовании 
     `std::memory_order_relaxed`.
   - <i>NoOp верификация:</i> Подтверждение того, что вызовы методов `NoOp`-заглушек 
     не генерируют исключений и не приводят к аллокациям памяти.

2. <b>prometheus_exporter_test</b>: Верификация слоя сериализации.
   - <i>Соответствие спецификации:</i> Проверка генерации директив `# HELP` и `# TYPE`.
   - <i>Автоматическая коррекция:</i> Подтверждение добавления суффикса `_total` к именам 
     счетчиков, если он отсутствует.
   - <i>Кумулятивность гистограмм:</i> Строгая проверка преобразования независимых атомарных 
     счетчиков бакетов в накопительные (cumulative) значения, требуемые Prometheus. 
     Проверка формирования финального бакета `le="+Inf"`, а также полей `_sum` и `_count`.
   - <i>Обработка префиксов и NoOp:</i> Проверка конкатенации неймспейса и подтверждение 
     того, что `dynamic_cast` к `NoOp`-объектам возвращает `nullptr`, что приводит 
     к безопасному игнорированию таких метрик при экспорте.

@section testing_memory Анализ памяти и неопределенного поведения
Для выявления скрытых дефектов, не проявляющихся при стандартном выполнении, используется 
цель `mem-test`, инкапсулирующая двухэтапную проверку:
- <b>Этап 1 (Sanitizers):</b> Сборка с флагами `-fsanitize=address,undefined`. AddressSanitizer (ASan) 
  выявляет обращения к освобожденной памяти (Use-After-Free) и переполнения буферов. 
  UndefinedBehaviorSanitizer (UBSan) фиксирует нарушения стандарта C++ (например, 
  переполнение знаковых целых или некорректное приведение типов).
- <b>Этап 2 (Valgrind):</b> Запуск тестовых бинарных файлов под управлением `valgrind --leak-check=full`. 
  Инструмент верифицирует корректность работы умных указателей (`std::shared_ptr`, 
  `std::unique_ptr<std::atomic<...>[]>`) и гарантирует отсутствие утечек памяти 
  (memory leaks) при уничтожении реестра и экспортера.

@section testing_coverage Метрики покрытия кода
Цель `gcov-report` обеспечивает генерацию HTML-отчета о покрытии с использованием `lcov` и `genhtml`. 
Отчет очищается от системных заголовков, файлов фреймворка GoogleTest и самих тестовых `.cpp` файлов.
Благодаря элиминации мертвого кода (удалению неиспользуемых методов `Accept` из атомарных классов) 
и исчерпывающему набору сценариев, ядро библиотеки (`metrics_registry.cpp`, `prometheus_exporter.cpp`) 
достигает показателя <b>100% покрытия</b> как по строкам, так и по функциям.

@section testing_execution Запуск верификации
Для локального запуска полного цикла верификации перед фиксацией изменений используется 
агрегированная цель `test-all`:

@code{.bash}
# Запуск всех этапов: линтеры, unit-тесты, анализ памяти, генерация отчета о покрытии
cmake --build build --target test-all
@endcode

Для изолированного запуска только многопоточных и логических тестов:
@code{.bash}
cmake --build build --target unit-test
ctest --test-dir build/coverage_build --output-on-failure
@endcode
*/


================================================
FILE: include/stc/metrics/imetric.hpp
================================================
/**
@file imetric.hpp
@brief Базовые интерфейсы метрик и паттерн Visitor для сериализации.
*/
#pragma once

#include <string>
#include <string_view>
#include <vector>

namespace stc::metrics {

/// Опережающее объявление посетителя для разрыва циклических зависимостей
/// заголовков.
class IExporterVisitor;

/**
@class IMetric
@brief Базовый полиморфный интерфейс для любой метрики. Позволяет реестру
хранить разнородные метрики в едином контейнере.
*/
class IMetric {
 public:
  /// @brief Виртуальный деструктор для безопасного удаления производных классов
  /// через базовый указатель.
  virtual ~IMetric() = default;
};

/**
@class ICounter
@brief Интерфейс монотонно возрастающего счетчика.
*/
class ICounter : public IMetric {
 public:
  /**
  @brief Увеличивает значение счетчика.
  @param[in] value Значение для инкремента (должно быть >= 0).
  */
  virtual void Increment(double value = 1.0) = 0;
};

/**
@class IGauge
@brief Интерфейс метрики, значение которой может увеличиваться и уменьшаться.
*/
class IGauge : public IMetric {
 public:
  /**
  @brief Устанавливает абсолютное значение метрики.
  @param[in] value Новое значение.
  */
  virtual void Set(double value) = 0;

  /**
  @brief Увеличивает значение метрики.
  @param[in] value Значение для инкремента.
  */
  virtual void Increment(double value) = 0;

  /**
  @brief Уменьшает значение метрики.
  @param[in] value Значение для декремента.
  */
  virtual void Decrement(double value) = 0;
};

/**
@class IHistogram
@brief Интерфейс метрики для оценки распределения значений по бакетам.
*/
class IHistogram : public IMetric {
 public:
  /**
  @brief Добавляет новое наблюдение в гистограмму.
  @param[in] value Наблюдаемое значение.
  */
  virtual void Observe(double value) = 0;
};

/**
@class IExporterVisitor
@brief Интерфейс посетителя (экспортера) для сериализации метрик.
*/
class IExporterVisitor {
 public:
  virtual ~IExporterVisitor() = default;

  /**
  @brief Посещает счетчик.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] counter Ссылка на счетчик.
  */
  virtual void Visit(std::string_view name, std::string_view help,
                     const ICounter& counter) = 0;

  /**
  @brief Посещает датчик.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] gauge Ссылка на датчик.
  */
  virtual void Visit(std::string_view name, std::string_view help,
                     const IGauge& gauge) = 0;

  /**
  @brief Посещает гистограмму.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] histogram Ссылка на гистограмму.
  */
  virtual void Visit(std::string_view name, std::string_view help,
                     const IHistogram& histogram) = 0;
};

}  // namespace stc::metrics


================================================
FILE: include/stc/metrics/imetrics_registry.hpp
================================================
/**
@file imetrics_registry.hpp
@brief Интерфейс реестра метрик.
*/
#pragma once

#include <memory>
#include <string_view>
#include <vector>

#include "imetric.hpp"

namespace stc::metrics {

/**
@class IMetricsRegistry
@brief Интерфейс фабрики и хранилища метрик.
*/
class IMetricsRegistry {
 public:
  virtual ~IMetricsRegistry() = default;

  /**
  @brief Регистрирует новый счетчик.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @return std::shared_ptr<ICounter> Дескриптор для lock-free инкремента.
  @throw std::invalid_argument Если имя пустое или не соответствует стандарту.
  */
  virtual std::shared_ptr<ICounter> RegisterCounter(std::string_view name,
                                                    std::string_view help) = 0;

  /**
  @brief Регистрирует новый датчик.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @return std::shared_ptr<IGauge> Дескриптор для lock-free изменения значения.
  */
  virtual std::shared_ptr<IGauge> RegisterGauge(std::string_view name,
                                                std::string_view help) = 0;

  /**
  @brief Регистрирует новую гистограмму.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @param[in] buckets Массив границ бакетов (должен быть отсортирован по
  возрастанию).
  @return std::shared_ptr<IHistogram> Дескриптор для lock-free добавления
  наблюдений.
  */
  virtual std::shared_ptr<IHistogram> RegisterHistogram(
      std::string_view name, std::string_view help,
      std::vector<double> buckets) = 0;

  /**
  @brief Позволяет экспортеру обойти все зарегистрированные метрики.
  @param[in] visitor Экспортер, реализующий логику форматирования.
  */
  virtual void AcceptVisitor(IExporterVisitor& visitor) const = 0;
};

}  // namespace stc::metrics


================================================
FILE: include/stc/metrics/metrics_registry.hpp
================================================
/**
@file metrics_registry.hpp
@brief Конкретная lock-free реализация реестра метрик и атомарных примитивов.
*/
#pragma once

#include <atomic>
#include <cstddef>
#include <memory>
#include <stdexcept>
#include <string>
#include <string_view>
#include <unordered_map>
#include <vector>

#include "imetric.hpp"
#include "imetrics_registry.hpp"

namespace stc::metrics {

/**
@class AtomicCounter
@brief Потокобезопасная lock-free реализация монотонно возрастающего счетчика.
*/
class AtomicCounter final : public ICounter {
 public:
  /**
  @brief Увеличивает значение счетчика.
  @param[in] value Значение для инкремента (должно быть >= 0).
  @throw std::invalid_argument Если value < 0.
  */
  void Increment(double value) override {
    if (value < 0.0) {
      throw std::invalid_argument(
          "Counter increment value must be non-negative");
    }
    value_.fetch_add(value, std::memory_order_relaxed);
  }

  /**
  @brief Возвращает текущее значение счетчика.
  @return double Текущее значение.
  */
  [[nodiscard]] double GetValue() const noexcept {
    return value_.load(std::memory_order_relaxed);
  }

 private:
  /// @private Атомарное хранилище значения.
  std::atomic<double> value_{0.0};
};

/**
@class AtomicGauge
@brief Потокобезопасная lock-free реализация датчика (значения, которое может
меняться в обе стороны).
*/
class AtomicGauge final : public IGauge {
 public:
  void Set(double value) override {
    value_.store(value, std::memory_order_relaxed);
  }

  void Increment(double value) override {
    value_.fetch_add(value, std::memory_order_relaxed);
  }

  void Decrement(double value) override {
    value_.fetch_sub(value, std::memory_order_relaxed);
  }

  /**
  @brief Возвращает текущее значение датчика.
  @return double Текущее значение.
  */
  [[nodiscard]] double GetValue() const noexcept {
    return value_.load(std::memory_order_relaxed);
  }

 private:
  /// @private Атомарное хранилище значения.
  std::atomic<double> value_{0.0};
};

/**
@class AtomicHistogram
@brief Потокобезопасная lock-free реализация гистограммы с предопределенными
бакетами.
*/
class AtomicHistogram final : public IHistogram {
 public:
  /**
  @brief Конструирует гистограмму с заданными границами бакетов.
  @param[in] boundaries Отсортированный по возрастанию массив границ бакетов.
  @throw std::invalid_argument Если массив пуст или не отсортирован.
  */
  explicit AtomicHistogram(std::vector<double> boundaries);

  /**
  @brief Добавляет новое наблюдение в гистограмму.
  @param[in] value Наблюдаемое значение. Валидация (например, проверка на NaN
  или Inf) намеренно не выполняется на «горячем пути» ради максимальной
  производительности. Ответственность за фильтрацию некорректных данных лежит на
  вызывающем коде.
  */
  void Observe(double value) override;

  /**
  @brief Возвращает массив границ бакетов.
  @return const std::vector<double>& Границы бакетов.
  */
  [[nodiscard]] const std::vector<double>& GetBoundaries() const noexcept {
    return boundaries_;
  }

  /**
  @brief Возвращает массив атомарных счетчиков бакетов.
  @return const std::atomic<uint64_t>* Указатель на массив бакетов.
  */
  [[nodiscard]] const std::atomic<uint64_t>* GetBuckets() const noexcept {
    return buckets_.get();
  }

  /**
  @brief Возвращает количество бакетов (размер массива boundaries + 1).
  @return std::size_t Количество бакетов.
  */
  [[nodiscard]] std::size_t GetBucketCount() const noexcept {
    return bucket_count_;
  }

  /**
  @brief Возвращает общее количество наблюдений.
  @return uint64_t Количество наблюдений.
  */
  [[nodiscard]] uint64_t GetCount() const noexcept {
    return count_.load(std::memory_order_relaxed);
  }

  /**
  @brief Возвращает сумму всех наблюдаемых значений.
  @return double Сумма значений.
  */
  [[nodiscard]] double GetSum() const noexcept {
    return sum_.load(std::memory_order_relaxed);
  }

 private:
  /// @private Границы бакетов (неизменяемы после конструирования).
  std::vector<double> boundaries_;

  /// @private Массив атомарных счетчиков для каждого бакета (размер =
  /// boundaries_.size() + 1).
  std::unique_ptr<std::atomic<uint64_t>[]> buckets_;

  /// @private Количество бакетов (кэшированное значение для быстродействия).
  std::size_t bucket_count_;

  /// @private Атомарный счетчик общего количества наблюдений.
  std::atomic<uint64_t> count_{0};

  /// @private Атомарная сумма всех наблюдаемых значений.
  std::atomic<double> sum_{0.0};
};

/**
@class MetricsRegistry
@brief Конкретная реализация реестра метрик. Обеспечивает фазу регистрации и
lock-free сбор.
*/
class MetricsRegistry final : public IMetricsRegistry {
 public:
  /**
  @brief Регистрирует новый счетчик.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @return std::shared_ptr<ICounter> Дескриптор для lock-free инкремента.
  @throw std::invalid_argument Если имя пустое или уже зарегистрировано.
  */
  std::shared_ptr<ICounter> RegisterCounter(std::string_view name,
                                            std::string_view help) override;

  /**
  @brief Регистрирует новый датчик.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @return std::shared_ptr<IGauge> Дескриптор для lock-free изменения значения.
  @throw std::invalid_argument Если имя пустое или уже зарегистрировано.
  */
  std::shared_ptr<IGauge> RegisterGauge(std::string_view name,
                                        std::string_view help) override;

  /**
  @brief Регистрирует новую гистограмму.
  @param[in] name Уникальное имя метрики.
  @param[in] help Описание метрики для экспортера.
  @param[in] buckets Массив границ бакетов (должен быть отсортирован по
  возрастанию).
  @return std::shared_ptr<IHistogram> Дескриптор для lock-free добавления
  наблюдений.
  @throw std::invalid_argument Если имя пустое, уже зарегистрировано, или массив
  бакетов невалиден.
  */
  std::shared_ptr<IHistogram> RegisterHistogram(
      std::string_view name, std::string_view help,
      std::vector<double> buckets) override;

  /**
  @brief Позволяет экспортеру обойти все зарегистрированные метрики.
  @param[in] visitor Экспортер, реализующий логику форматирования.
  */
  void AcceptVisitor(IExporterVisitor& visitor) const override;

 private:
  /**
  @private
  @struct MetricRecord
  @brief Внутренняя структура для связывания метаданных (имя, описание) с
  экземпляром метрики. Разделение необходимо для того, чтобы атомарные примитивы
  не хранили строковые данные, избегая аллокаций и накладных расходов на
  «горячем пути» (hot path).
  */
  struct MetricRecord {
    /// @private
    std::string name;  ///< Уникальное имя метрики, передаваемое в экспортер при
                       ///< сериализации.

    /// @private
    std::string
        help;  ///< Описание метрики (директива HELP), передаваемое в экспортер.

    /// @private
    std::shared_ptr<IMetric>
        instance;  ///< Умный указатель на экземпляр метрики, гарантирующий
                   ///< корректный жизненный цикл и потокобезопасный доступ.
  };

  /**
  @brief Проверяет уникальность имени метрики и регистрирует её.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] metric Экземпляр метрики.
  @throw std::invalid_argument Если имя пустое или уже зарегистрировано.
  */
  void RegisterMetric(std::string_view name, std::string_view help,
                      std::shared_ptr<IMetric> metric);

  /// @private Хранилище зарегистрированных метрик (порядок важен для
  /// стабильного экспорта).
  std::vector<MetricRecord> records_;

  /// @private Хэш-таблица для O(1) проверки дубликатов на этапе инициализации.
  std::unordered_map<std::string, std::size_t> lookup_;
};

}  // namespace stc::metrics


================================================
FILE: include/stc/metrics/noop_metrics.hpp
================================================
[Binary file]


================================================
FILE: include/stc/metrics/prometheus_exporter.hpp
================================================
/**
@file prometheus_exporter.hpp
@brief Сериализатор метрик в формат Prometheus Text Exposition.
*/
#pragma once

#include <ostream>
#include <string>
#include <string_view>

#include "imetric.hpp"

namespace stc::metrics {

class IMetricsRegistry;  // Опережающее объявление

/**
@class PrometheusExporter
@brief Реализует паттерн Visitor для сериализации атомарных метрик в текстовый
формат Prometheus.
*/
class PrometheusExporter final : public IExporterVisitor {
 public:
  /**
  @brief Конструирует экспортер с заданным потоком вывода и префиксом.
  @param[in] out Поток вывода (например, std::ostringstream или буфер
  HTTP-ответа).
  @param[in] namespace_prefix Префикс неймспейса (например, "xmlfilter"). Если
  пуст, префикс не добавляется.
  */
  explicit PrometheusExporter(std::ostream& out,
                              std::string_view namespace_prefix = "");

  /**
  @brief Посещает и сериализует счетчик.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] counter Ссылка на счетчик.
  */
  void Visit(std::string_view name, std::string_view help,
             const ICounter& counter) override;

  /**
  @brief Посещает и сериализует датчик.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] gauge Ссылка на датчик.
  */
  void Visit(std::string_view name, std::string_view help,
             const IGauge& gauge) override;

  /**
  @brief Посещает и сериализует гистограмму.
  @param[in] name Имя метрики.
  @param[in] help Описание метрики.
  @param[in] histogram Ссылка на гистограмму.
  */
  void Visit(std::string_view name, std::string_view help,
             const IHistogram& histogram) override;

 private:
  /// @private Поток вывода для формирования текста.
  std::ostream& out_;

  /// @private Префикс неймспейса (добавляется к имени метрики через '_').
  std::string namespace_prefix_;

  /**
  @private
  @brief Формирует полное имя метрики с учетом префикса неймспейса.
  @param[in] name Базовое имя метрики.
  @return std::string Полное имя в формате "{prefix}_{name}" или "{name}", если
  префикс пуст.
  */
  [[nodiscard]] std::string GetFullName(std::string_view name) const;
};

/**
@brief Удобная обертка для экспорта всего реестра в строку.
@param[in] registry Реестр метрик.
@param[in] namespace_prefix Префикс неймспейса.
@return std::string Строка в формате Prometheus Text Exposition.
*/
[[nodiscard]] std::string ExportToPrometheus(
    const IMetricsRegistry& registry, std::string_view namespace_prefix = "");

}  // namespace stc::metrics


================================================
FILE: src/metrics_registry.cpp
================================================
/**
@file metrics_registry.cpp
@brief Реализация lock-free атомарных примитивов и реестра метрик.
*/
#include "stc/metrics/metrics_registry.hpp"

#include <algorithm>
#include <cmath>
#include <stdexcept>

namespace stc::metrics {

// ==============================================================================
// AtomicHistogram
// ==============================================================================

AtomicHistogram::AtomicHistogram(std::vector<double> boundaries)
    : boundaries_(std::move(boundaries)),
      bucket_count_(boundaries_.size() + 1) {
  if (boundaries_.empty()) {
    throw std::invalid_argument("Histogram boundaries must not be empty");
  }

  // Строгая проверка сортировки границ (Defensive Programming)
  for (std::size_t i = 1; i < boundaries_.size(); ++i) {
    if (boundaries_[i] <= boundaries_[i - 1]) {
      throw std::invalid_argument(
          "Histogram boundaries must be strictly sorted in ascending order");
    }
  }

  // Инициализация массива атомарных бакетов
  buckets_ = std::make_unique<std::atomic<uint64_t>[]>(bucket_count_);
  for (std::size_t i = 0; i < bucket_count_; ++i) {
    buckets_[i].store(0, std::memory_order_relaxed);
  }
}

void AtomicHistogram::Observe(double value) {
  if (!std::isfinite(value)) {
    return;  // Тихое отбрасывание NaN/Inf для сохранения lock-free контракта
  }
  // Бинарный поиск для нахождения первого бакета, граница которого >= value.
  // Если value больше всех границ, it укажет на end(), что соответствует
  // последнему бакету (+Inf).
  auto it = std::upper_bound(boundaries_.begin(), boundaries_.end(), value);
  std::size_t index = std::distance(boundaries_.begin(), it);

  // Lock-free инкременты
  buckets_[index].fetch_add(1, std::memory_order_relaxed);
  count_.fetch_add(1, std::memory_order_relaxed);
  sum_.fetch_add(value, std::memory_order_relaxed);
}

// ==============================================================================
// MetricsRegistry
// ==============================================================================

void MetricsRegistry::RegisterMetric(std::string_view name,
                                     std::string_view help,
                                     std::shared_ptr<IMetric> metric) {
  if (name.empty()) {
    throw std::invalid_argument("Metric name must not be empty");
  }

  std::string name_str(name);

  // Проверка на дубликаты (O(1) благодаря хэш-таблице lookup_)
  if (lookup_.count(name_str)) {
    throw std::invalid_argument("Metric already registered: " + name_str);
  }

  // Сохранение метаданных и экземпляра.
  // Эта операция происходит только на фазе инициализации (в одном потоке).
  std::size_t index = records_.size();
  records_.push_back({name_str, std::string(help), std::move(metric)});
  lookup_[name_str] = index;
}

std::shared_ptr<ICounter> MetricsRegistry::RegisterCounter(
    std::string_view name, std::string_view help) {
  auto counter = std::make_shared<AtomicCounter>();
  RegisterMetric(name, help, counter);
  return counter;
}

std::shared_ptr<IGauge> MetricsRegistry::RegisterGauge(std::string_view name,
                                                       std::string_view help) {
  auto gauge = std::make_shared<AtomicGauge>();
  RegisterMetric(name, help, gauge);
  return gauge;
}

std::shared_ptr<IHistogram> MetricsRegistry::RegisterHistogram(
    std::string_view name, std::string_view help, std::vector<double> buckets) {
  auto histogram = std::make_shared<AtomicHistogram>(std::move(buckets));
  RegisterMetric(name, help, histogram);
  return histogram;
}

void MetricsRegistry::AcceptVisitor(IExporterVisitor& visitor) const {
  // Обход зарегистрированных метрик для экспорта.
  // Используем dynamic_cast для разделения метаданных (name, help) и атомарных
  // данных. Это избавляет от необходимости дублировать строки внутри каждой
  // атомарной метрики.
  for (const auto& record : records_) {
    if (auto counter = dynamic_cast<const ICounter*>(record.instance.get())) {
      visitor.Visit(record.name, record.help, *counter);
    } else if (auto gauge =
                   dynamic_cast<const IGauge*>(record.instance.get())) {
      visitor.Visit(record.name, record.help, *gauge);
    } else if (auto histogram =
                   dynamic_cast<const IHistogram*>(record.instance.get())) {
      visitor.Visit(record.name, record.help, *histogram);
    }
  }
}

}  // namespace stc::metrics


================================================
FILE: src/prometheus_exporter.cpp
================================================
/**
@file prometheus_exporter.cpp
@brief Реализация сериализатора метрик в формат Prometheus Text Exposition.
*/
#include "stc/metrics/prometheus_exporter.hpp"

#include <sstream>
#include <stdexcept>

#include "stc/metrics/metrics_registry.hpp"

namespace stc::metrics {

// ==============================================================================
// PrometheusExporter
// ==============================================================================

PrometheusExporter::PrometheusExporter(std::ostream& out,
                                       std::string_view namespace_prefix)
    : out_(out), namespace_prefix_(namespace_prefix) {}

std::string PrometheusExporter::GetFullName(std::string_view name) const {
  if (namespace_prefix_.empty()) {
    return std::string(name);
  }
  std::string result;
  result.reserve(namespace_prefix_.size() + 1 + name.size());
  result.append(namespace_prefix_);
  result.append("_");
  result.append(name);
  return result;
}

void PrometheusExporter::Visit(std::string_view name, std::string_view help,
                               const ICounter& counter) {
  // Приведение к конкретной реализации для доступа к атомарному значению
  const auto* atomic_counter = dynamic_cast<const AtomicCounter*>(&counter);
  if (!atomic_counter) return;  // Защита от NoOp или Mock-реализаций

  std::string base_name = GetFullName(name);

  // Prometheus требует суффикс _total для счетчиков
  std::string full_name = base_name;
  if (full_name.size() < 6 ||
      full_name.substr(full_name.size() - 6) != "_total") {
    full_name += "_total";
  }

  if (!help.empty()) {
    out_ << "# HELP " << full_name << " " << help << "\n";
  }
  out_ << "# TYPE " << full_name << " counter\n";
  out_ << full_name << " " << atomic_counter->GetValue() << "\n";
}

void PrometheusExporter::Visit(std::string_view name, std::string_view help,
                               const IGauge& gauge) {
  const auto* atomic_gauge = dynamic_cast<const AtomicGauge*>(&gauge);
  if (!atomic_gauge) return;

  std::string full_name = GetFullName(name);

  if (!help.empty()) {
    out_ << "# HELP " << full_name << " " << help << "\n";
  }
  out_ << "# TYPE " << full_name << " gauge\n";
  out_ << full_name << " " << atomic_gauge->GetValue() << "\n";
}

void PrometheusExporter::Visit(std::string_view name, std::string_view help,
                               const IHistogram& histogram) {
  const auto* atomic_hist = dynamic_cast<const AtomicHistogram*>(&histogram);
  if (!atomic_hist) return;

  std::string full_name = GetFullName(name);

  if (!help.empty()) {
    out_ << "# HELP " << full_name << " " << help << "\n";
  }
  out_ << "# TYPE " << full_name << " histogram\n";

  const auto& boundaries = atomic_hist->GetBoundaries();
  const auto* buckets = atomic_hist->GetBuckets();
  std::size_t boundary_count = boundaries.size();

  // Prometheus требует кумулятивные (накопительные) значения для бакетов
  uint64_t cumulative = 0;
  for (std::size_t i = 0; i < boundary_count; ++i) {
    cumulative += buckets[i].load(std::memory_order_relaxed);
    out_ << full_name << "_bucket{le=\"" << boundaries[i] << "\"} "
         << cumulative << "\n";
  }

  // Последний бакет +Inf всегда равен общему количеству наблюдений
  uint64_t total_count = atomic_hist->GetCount();
  out_ << full_name << "_bucket{le=\"+Inf\"} " << total_count << "\n";

  out_ << full_name << "_sum " << atomic_hist->GetSum() << "\n";
  out_ << full_name << "_count " << total_count << "\n";
}

// ==============================================================================
// Свободная функция-обертка
// ==============================================================================

std::string ExportToPrometheus(const IMetricsRegistry& registry,
                               std::string_view namespace_prefix) {
  std::ostringstream oss;
  PrometheusExporter exporter(oss, namespace_prefix);

  // Обход всех зарегистрированных метрик и их сериализация
  registry.AcceptVisitor(exporter);

  return oss.str();
}

}  // namespace stc::metrics


================================================
FILE: tests/CMakeLists.txt
================================================
# ==============================================================================
# Модуль тестирования stc::metrics (GoogleTest)
# ==============================================================================

include(GoogleTest)

# Для тестов многопоточности (std::jthread) требуется явная линковка с pthreads,
# так как сама библиотека stc::metrics не создает потоков и не линкуется с ними.
find_package(Threads REQUIRED)

# ------------------------------------------------------------------------------
# 1. Тесты ядра библиотеки (Реестр, атомарные примитивы, NoOp, многопоточность)
# ------------------------------------------------------------------------------
add_executable(metrics_registry_test metrics_registry_test.cpp)

target_link_libraries(metrics_registry_test PRIVATE 
    stc::metrics 
    GTest::gtest_main
    Threads::Threads
)

# Автоматическое обнаружение тестов (TEST-макросов) для интеграции с CTest
gtest_discover_tests(metrics_registry_test)

# ------------------------------------------------------------------------------
# 2. Тесты сериализации (Prometheus Text Exposition Format)
# ------------------------------------------------------------------------------
add_executable(prometheus_exporter_test prometheus_exporter_test.cpp)

target_link_libraries(prometheus_exporter_test PRIVATE 
    stc::metrics 
    GTest::gtest_main
)

gtest_discover_tests(prometheus_exporter_test)


================================================
FILE: tests/metrics_registry_test.cpp
================================================
/**
@file metrics_registry_test.cpp
@brief Unit-тесты для ядра библиотеки stc::metrics (реестр, атомарные примитивы,
NoOp).
*/
#include "stc/metrics/metrics_registry.hpp"

#include <gtest/gtest.h>

#include <numeric>
#include <stdexcept>
#include <thread>
#include <vector>

#include "stc/metrics/noop_metrics.hpp"

namespace stc::metrics::test {

// ==============================================================================
// 1. Верификация реестра и Defensive Programming
// ==============================================================================

TEST(MetricsRegistryTest, RegistersCounterAndGaugeSuccessfully) {
  MetricsRegistry registry;

  auto counter = registry.RegisterCounter("requests_total", "Total requests");
  auto gauge =
      registry.RegisterGauge("active_connections", "Current connections");

  ASSERT_NE(counter, nullptr);
  ASSERT_NE(gauge, nullptr);
}

TEST(MetricsRegistryTest, ThrowsOnDuplicateRegistration) {
  MetricsRegistry registry;
  registry.RegisterCounter("metric_a", "Help A");

  EXPECT_THROW(registry.RegisterCounter("metric_a", "Duplicate"),
               std::invalid_argument);
}

TEST(MetricsRegistryTest, ThrowsOnEmptyMetricName) {
  MetricsRegistry registry;

  EXPECT_THROW(registry.RegisterCounter("", "Empty name"),
               std::invalid_argument);
}

TEST(MetricsRegistryTest, HistogramValidation) {
  MetricsRegistry registry;

  // Пустой массив границ
  EXPECT_THROW(registry.RegisterHistogram("hist_empty", "Help", {}),
               std::invalid_argument);

  // Неотсортированный массив границ
  EXPECT_THROW(
      registry.RegisterHistogram("hist_unsorted", "Help", {10.0, 5.0, 20.0}),
      std::invalid_argument);

  // Успешная регистрация с валидными границами
  EXPECT_NO_THROW(
      registry.RegisterHistogram("hist_valid", "Help", {1.0, 5.0, 10.0}));
}

// ==============================================================================
// 2. Верификация атомарных примитивов (Базовая логика)
// ==============================================================================

TEST(AtomicPrimitivesTest, CounterIncrementAndValue) {
  MetricsRegistry registry;
  auto counter = std::dynamic_pointer_cast<AtomicCounter>(
      registry.RegisterCounter("test_counter", "Help"));

  ASSERT_NE(counter, nullptr);

  counter->Increment(5.0);
  counter->Increment(2.5);

  EXPECT_DOUBLE_EQ(counter->GetValue(), 7.5);

  // Counter не должен принимать отрицательные значения
  EXPECT_THROW(counter->Increment(-1.0), std::invalid_argument);
}

TEST(AtomicPrimitivesTest, GaugeSetIncrementDecrement) {
  MetricsRegistry registry;
  auto gauge = std::dynamic_pointer_cast<AtomicGauge>(
      registry.RegisterGauge("test_gauge", "Help"));

  ASSERT_NE(gauge, nullptr);

  gauge->Set(100.0);
  EXPECT_DOUBLE_EQ(gauge->GetValue(), 100.0);

  gauge->Increment(25.0);
  EXPECT_DOUBLE_EQ(gauge->GetValue(), 125.0);

  gauge->Decrement(50.0);
  EXPECT_DOUBLE_EQ(gauge->GetValue(), 75.0);
}

TEST(AtomicPrimitivesTest, HistogramObserveAndBuckets) {
  MetricsRegistry registry;
  // Границы: [10.0, 50.0, 100.0] -> Бакеты: [10.0, 50.0, 100.0, +Inf]
  auto hist = std::dynamic_pointer_cast<AtomicHistogram>(
      registry.RegisterHistogram("test_hist", "Help", {10.0, 50.0, 100.0}));

  ASSERT_NE(hist, nullptr);
  EXPECT_EQ(hist->GetBucketCount(), 4);  // 3 границы + 1 для +Inf

  // Наблюдения:
  // 5.0   -> попадает в бакет 0 (<= 10.0)
  // 25.0  -> попадает в бакет 1 (<= 50.0)
  // 75.0  -> попадает в бакет 2 (<= 100.0)
  // 150.0 -> попадает в бакет 3 (+Inf)
  // 8.0   -> попадает в бакет 0 (<= 10.0)
  hist->Observe(5.0);
  hist->Observe(25.0);
  hist->Observe(75.0);
  hist->Observe(150.0);
  hist->Observe(8.0);

  EXPECT_EQ(hist->GetCount(), 5);
  EXPECT_DOUBLE_EQ(hist->GetSum(), 263.0);  // 5+25+75+150+8

  const auto* buckets = hist->GetBuckets();
  // Проверка независимых счетчиков бакетов
  EXPECT_EQ(buckets[0].load(), 2);  // 5.0, 8.0
  EXPECT_EQ(buckets[1].load(), 1);  // 25.0
  EXPECT_EQ(buckets[2].load(), 1);  // 75.0
  EXPECT_EQ(buckets[3].load(), 1);  // 150.0
}

TEST(AtomicPrimitivesTest, HistogramIgnoresNonFiniteValues) {
  MetricsRegistry registry;
  auto hist = std::dynamic_pointer_cast<AtomicHistogram>(
      registry.RegisterHistogram("test_hist_finite", "Help", {10.0, 50.0}));
  ASSERT_NE(hist, nullptr);

  // Базовое валидное наблюдение
  hist->Observe(25.0);

  // Передача невалидных значений (NaN, +Inf, -Inf)
  hist->Observe(std::numeric_limits<double>::quiet_NaN());
  hist->Observe(std::numeric_limits<double>::infinity());
  hist->Observe(-std::numeric_limits<double>::infinity());

  // Верификация того, что счетчики инкрементируются только для валидных данных
  EXPECT_EQ(hist->GetCount(), 1);
  EXPECT_DOUBLE_EQ(hist->GetSum(), 25.0);

  const auto* buckets = hist->GetBuckets();
  EXPECT_EQ(buckets[0].load(), 0);  // <= 10.0
  EXPECT_EQ(buckets[1].load(), 1);  // <= 50.0 (попало значение 25.0)
  EXPECT_EQ(buckets[2].load(), 0);  // +Inf
}

// ==============================================================================
// 3. Многопоточность и Lock-Free гарантии (Concurrent Test)
// ==============================================================================

TEST(ConcurrencyTest, NoDataRaceOnCounter) {
  MetricsRegistry registry;
  auto counter = std::dynamic_pointer_cast<AtomicCounter>(
      registry.RegisterCounter("concurrent_counter", "Help"));

  constexpr int kThreads = 8;
  constexpr int kIterations = 10000;

  std::vector<std::jthread> threads;
  threads.reserve(kThreads);

  for (int i = 0; i < kThreads; ++i) {
    threads.emplace_back([&counter]() {
      for (int j = 0; j < kIterations; ++j) {
        counter->Increment(1.0);
      }
    });
  }

  // std::jthread автоматически вызывает join() в деструкторе
  threads.clear();

  EXPECT_DOUBLE_EQ(counter->GetValue(), kThreads * kIterations);
}

TEST(ConcurrencyTest, NoDataRaceOnHistogram) {
  MetricsRegistry registry;
  auto hist = std::dynamic_pointer_cast<AtomicHistogram>(
      registry.RegisterHistogram("concurrent_hist", "Help", {1.0, 5.0, 10.0}));

  constexpr int kThreads = 8;
  constexpr int kIterations = 5000;

  std::vector<std::jthread> threads;
  threads.reserve(kThreads);

  for (int i = 0; i < kThreads; ++i) {
    threads.emplace_back([&hist]() {
      for (int j = 0; j < kIterations; ++j) {
        // Распределяем наблюдения по всем бакетам
        hist->Observe(0.5);   // bucket 0
        hist->Observe(3.0);   // bucket 1
        hist->Observe(7.0);   // bucket 2
        hist->Observe(15.0);  // bucket 3 (+Inf)
      }
    });
  }

  threads.clear();

  constexpr uint64_t kExpectedCount =
      kThreads * kIterations * 4;  // 4 observe per iteration
  constexpr double kExpectedSum =
      kThreads * kIterations * (0.5 + 3.0 + 7.0 + 15.0);

  EXPECT_EQ(hist->GetCount(), kExpectedCount);
  EXPECT_DOUBLE_EQ(hist->GetSum(), kExpectedSum);

  const auto* buckets = hist->GetBuckets();
  uint64_t expected_per_bucket = kThreads * kIterations;
  EXPECT_EQ(buckets[0].load(), expected_per_bucket);
  EXPECT_EQ(buckets[1].load(), expected_per_bucket);
  EXPECT_EQ(buckets[2].load(), expected_per_bucket);
  EXPECT_EQ(buckets[3].load(), expected_per_bucket);
}

// ==============================================================================
// 4. Верификация NoOp реализаций
// ==============================================================================

TEST(NoOpRegistryTest, OperationsDoNotThrowAndReturnValidPointers) {
  NoOpMetricsRegistry registry;

  auto counter = registry.RegisterCounter("any_name", "any_help");
  auto gauge = registry.RegisterGauge("any_name", "any_help");
  auto hist = registry.RegisterHistogram("any_name", "any_help", {1.0, 2.0});

  ASSERT_NE(counter, nullptr);
  ASSERT_NE(gauge, nullptr);
  ASSERT_NE(hist, nullptr);

  // Вызовы методов не должны вызывать падений или исключений
  EXPECT_NO_THROW(counter->Increment(100.0));
  EXPECT_NO_THROW(gauge->Set(50.0));
  EXPECT_NO_THROW(gauge->Increment(10.0));
  EXPECT_NO_THROW(gauge->Decrement(5.0));
  EXPECT_NO_THROW(hist->Observe(1.5));

  // AcceptVisitor также должен быть безопасным
  // (Создаем мок-посетитель на лету через лямбду/наследование, но для NoOp
  // достаточно просто вызвать AcceptVisitor с любым валидным объектом)
  struct DummyVisitor : public IExporterVisitor {
    void Visit(std::string_view, std::string_view, const ICounter&) override {}
    void Visit(std::string_view, std::string_view, const IGauge&) override {}
    void Visit(std::string_view, std::string_view, const IHistogram&) override {
    }
  };

  DummyVisitor visitor;
  EXPECT_NO_THROW(registry.AcceptVisitor(visitor));
}

}  // namespace stc::metrics::test


================================================
FILE: tests/prometheus_exporter_test.cpp
================================================
/**
@file prometheus_exporter_test.cpp
@brief Unit-тесты для сериализатора метрик в формат Prometheus Text Exposition.
*/
#include "stc/metrics/prometheus_exporter.hpp"

#include <gtest/gtest.h>

#include <string>

#include "stc/metrics/metrics_registry.hpp"
#include "stc/metrics/noop_metrics.hpp"

namespace stc::metrics::test {

// Вспомогательная функция для проверки наличия подстроки
bool Contains(const std::string& str, const std::string& sub) {
  return str.find(sub) != std::string::npos;
}

// ==============================================================================
// 1. Форматирование Counter
// ==============================================================================

TEST(PrometheusExporterTest, CounterFormattingAndTotalSuffix) {
  MetricsRegistry registry;
  auto counter = registry.RegisterCounter("requests", "Total requests");
  counter->Increment(42);

  std::string output = ExportToPrometheus(registry, "my_prefix");

  // Проверка HELP и TYPE
  EXPECT_TRUE(
      Contains(output, "# HELP my_prefix_requests_total Total requests\n"));
  EXPECT_TRUE(Contains(output, "# TYPE my_prefix_requests_total counter\n"));

  // Проверка значения и автоматического добавления суффикса _total
  EXPECT_TRUE(Contains(output, "my_prefix_requests_total 42\n"));
}

TEST(PrometheusExporterTest, CounterAlreadyHasTotalSuffix) {
  MetricsRegistry registry;
  // Имя уже содержит _total
  auto counter = registry.RegisterCounter("requests_total", "Total requests");
  counter->Increment(10);

  std::string output = ExportToPrometheus(registry, "");

  // Должно остаться requests_total, а не дублироваться в requests_total_total
  EXPECT_TRUE(Contains(output, "# TYPE requests_total counter\n"));
  EXPECT_TRUE(Contains(output, "requests_total 10\n"));
  EXPECT_FALSE(Contains(output, "requests_total_total"));
}

// ==============================================================================
// 2. Форматирование Gauge
// ==============================================================================

TEST(PrometheusExporterTest, GaugeFormatting) {
  MetricsRegistry registry;
  auto gauge =
      registry.RegisterGauge("active_connections", "Current connections");
  gauge->Set(15);

  std::string output = ExportToPrometheus(registry, "my_prefix");

  EXPECT_TRUE(Contains(
      output, "# HELP my_prefix_active_connections Current connections\n"));
  EXPECT_TRUE(Contains(output, "# TYPE my_prefix_active_connections gauge\n"));

  // Gauge не должен получать суффикс _total
  EXPECT_TRUE(Contains(output, "my_prefix_active_connections 15\n"));
  EXPECT_FALSE(Contains(output, "my_prefix_active_connections_total"));
}

// ==============================================================================
// 3. Форматирование Histogram (Кумулятивные бакеты)
// ==============================================================================

TEST(PrometheusExporterTest, HistogramFormattingAndCumulativeBuckets) {
  MetricsRegistry registry;
  // Границы: [1.0, 5.0, 10.0] -> Бакеты: [1.0, 5.0, 10.0, +Inf]
  auto hist = registry.RegisterHistogram("duration_seconds", "Time spent",
                                         {1.0, 5.0, 10.0});

  // Наблюдения:
  // 0.5 -> bucket 0 (<= 1.0)
  // 0.8 -> bucket 0 (<= 1.0)
  // 3.0 -> bucket 1 (<= 5.0)
  // 4.0 -> bucket 1 (<= 5.0)
  // 7.0 -> bucket 2 (<= 10.0)
  // 15.0 -> bucket 3 (+Inf)
  // 20.0 -> bucket 3 (+Inf)
  hist->Observe(0.5);
  hist->Observe(0.8);
  hist->Observe(3.0);
  hist->Observe(4.0);
  hist->Observe(7.0);
  hist->Observe(15.0);
  hist->Observe(20.0);

  std::string output = ExportToPrometheus(registry, "my_prefix");

  // Сумма: 0.5+0.8+3.0+4.0+7.0+15.0+20.0 = 50.3
  // Count: 7
  // Ожидаемые кумулятивные значения бакетов:
  // le="1"   -> 2 (0.5, 0.8)
  // le="5"   -> 4 (2 + 3.0, 4.0)
  // le="10"  -> 5 (4 + 7.0)
  // le="+Inf" -> 7 (5 + 15.0, 20.0)

  EXPECT_TRUE(
      Contains(output, "# HELP my_prefix_duration_seconds Time spent\n"));
  EXPECT_TRUE(
      Contains(output, "# TYPE my_prefix_duration_seconds histogram\n"));

  EXPECT_TRUE(
      Contains(output, "my_prefix_duration_seconds_bucket{le=\"1\"} 2\n"));
  EXPECT_TRUE(
      Contains(output, "my_prefix_duration_seconds_bucket{le=\"5\"} 4\n"));
  EXPECT_TRUE(
      Contains(output, "my_prefix_duration_seconds_bucket{le=\"10\"} 5\n"));
  EXPECT_TRUE(
      Contains(output, "my_prefix_duration_seconds_bucket{le=\"+Inf\"} 7\n"));

  EXPECT_TRUE(Contains(output, "my_prefix_duration_seconds_sum 50.3\n"));
  EXPECT_TRUE(Contains(output, "my_prefix_duration_seconds_count 7\n"));
}

// ==============================================================================
// 4. Обработка префикса неймспейса
// ==============================================================================

TEST(PrometheusExporterTest, EmptyNamespacePrefix) {
  MetricsRegistry registry;
  auto counter = registry.RegisterCounter("test_metric", "Help");
  counter->Increment(1);

  std::string output = ExportToPrometheus(registry, "");

  // При пустом префиксе имя должно начинаться сразу с метрики
  EXPECT_TRUE(Contains(output, "# TYPE test_metric_total counter\n"));
  EXPECT_TRUE(Contains(output, "test_metric_total 1\n"));
}

// ==============================================================================
// 5. Поведение с NoOp-заглушками
// ==============================================================================

TEST(PrometheusExporterTest, NoOpRegistryExportIsEmpty) {
  NoOpMetricsRegistry registry;
  registry.RegisterCounter("any", "any");
  registry.RegisterGauge("any2", "any2");

  std::string output = ExportToPrometheus(registry, "prefix");

  // NoOp метрики игнорируются экспортером (dynamic_cast к Atomic* вернет
  // nullptr). Следовательно, вывод должен быть полностью пустым, без мусора.
  EXPECT_TRUE(output.empty());
}

}  // namespace stc::metrics::test

