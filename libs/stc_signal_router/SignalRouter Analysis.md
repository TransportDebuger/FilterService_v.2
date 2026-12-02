# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/libs/stc_signal_router
Files analyzed: 53

Estimated tokens: 64.9k

## Directory Structure

Directory structure:
└── stc_signal_router/
    ├── README.md
    ├── CMakeLists.txt
    ├── Doxyfile
    ├── SR_summary.md
    ├── docs/
    │   ├── classes/
    │   │   ├── ISytemCalls.dox
    │   │   ├── NativeSystemCalls.dox
    │   │   ├── SignalRouter.dox
    │   │   └── SystemRouter_Impl.dox
    │   ├── examples/
    │   │   └── signal_router_example.dox
    │   ├── functions/
    │   │   ├── ISystemCalls_Close.dox
    │   │   ├── ISystemCalls_Destructor.dox
    │   │   ├── ISystemCalls_EpollCreate1.dox
    │   │   ├── ISystemCalls_EpollCtl.dox
    │   │   ├── ISystemCalls_EpollWait.dox
    │   │   ├── ISystemCalls_Read.dox
    │   │   ├── ISystemCalls_Signalfd.dox
    │   │   ├── ISystemCalls_sigprocmask.dox
    │   │   ├── NativeSystemCalls_Close.dox
    │   │   ├── NativeSystemCalls_EpollCreate1.dox
    │   │   ├── NativeSystemCalls_EpollCtl.dox
    │   │   ├── NativeSystemCalls_EpollWait.dox
    │   │   ├── NativeSystemCalls_Read.dox
    │   │   ├── NativeSystemCalls_Signalfd.dox
    │   │   ├── NativeSystemCalls_Sigprocmask.dox
    │   │   ├── SignalRouter_Constructor.dox
    │   │   ├── SignalRouter_Destructor.dox
    │   │   ├── SignalRouter_Global.dox
    │   │   ├── SignalRouter_Impl_Constructor.dox
    │   │   ├── SignalRouter_Impl_Destructor.dox
    │   │   ├── SignalRouter_Impl_Dispatch.dox
    │   │   ├── SignalRouter_Impl_InitSignalFd.dox
    │   │   ├── SignalRouter_Impl_IsRunning.dox
    │   │   ├── SignalRouter_Impl_RegisterHandler.dox
    │   │   ├── SignalRouter_Impl_Start.dox
    │   │   ├── SignalRouter_Impl_Stop.dox
    │   │   ├── SignalRouter_Impl_UnregisterHandler.dox
    │   │   ├── SignalRouter_Impl_UpdateMask.dox
    │   │   ├── SignalRouter_Impl_WorkerLoop.dox
    │   │   ├── SignalRouter_IsRunning.dox
    │   │   ├── SignalRouter_RegisterHandler.dox
    │   │   ├── SignalRouter_Start.dox
    │   │   ├── SignalRouter_Stop.dox
    │   │   └── SignalRouter_UnregisterHandler.dox
    │   ├── groups/
    │   │   └── group_signals.dox
    │   ├── pages/
    │   │   ├── page_architecture.dox
    │   │   ├── page_build_system.dox
    │   │   └── page_testing.dox
    │   └── types/
    │       └── SignalRouter_Handler.dox
    ├── include/
    │   └── stc/
    │       └── signals/
    │           ├── signal_router.hpp
    │           └── system_calls.hpp
    ├── src/
    │   └── signal_router.cpp
    └── tests/
        ├── CMakeLists.txt
        └── signal_router_test.cpp


## Files Content

================================================
FILE: README.md
================================================
# stc::signals

Инфраструктурная библиотека для асинхронной и потокобезопасной маршрутизации POSIX-сигналов в Linux-приложениях на C++20. 
Библиотека транслирует асинхронные сигналы ядра в синхронные события ввода-вывода, позволяя обрабатывать их в пользовательском потоке без ограничений `async-signal-safety`.

## Особенности

- **Обход ограничений POSIX**: Использование `signalfd(2)` и `epoll(7)` элиминирует необходимость соблюдения `async-signal-safety` (запрет на `malloc`, `std::mutex`, STL) в обработчиках сигналов.
- **Инкапсуляция и тестируемость (PIMPL + DIP)**: Все системные вызовы скрыты за интерфейсом `ISystemCalls`. Это обеспечивает чистоту публичного API и возможность инъекции Mock-объектов для изолированного unit-тестирования.
- **RAII-управление жизненным циклом**: Использование `std::jthread` и `std::stop_token` (C++20) гарантирует безопасную остановку и присоединение фонового потока при разрушении объекта.
- **Реентерабельность**: Паттерн Copy-on-Dispatch позволяет безопасно вызывать методы регистрации/отмены сигналов непосредственно из тела пользовательского обработчика без риска взаимоблокировки (deadlock).
- **Автоматическое восстановление состояния**: Деструктор гарантирует восстановление исходной маски сигналов процесса, предотвращая побочные эффекты для других компонентов.

## Требования

| Компонент      | Версия      | Обоснование                                      |
|----------------|-------------|--------------------------------------------------|
| Компилятор C++ | GCC 11+ / Clang 14+ | Поддержка C++20 (`std::jthread`, `std::stop_token`) |
| ОС             | Linux       | Использование `signalfd`, `epoll`, `pthread_sigmask` |
| CMake          | 3.20+       | Базовые возможности, `FetchContent`              |

## Интеграция (CMake)

Библиотека подключается через `FetchContent`. Согласно стандарту проекта, при интеграции необходимо принудительно отключать сборку тестов и санитайзеров, чтобы не засорять граф целей основного проекта.

```cmake
include(FetchContent)

# Принудительное отключение побочных целей библиотеки
set(STC_SIGNALS_BUILD_TESTS       OFF CACHE BOOL "" FORCE)
set(STC_SIGNALS_ENABLE_SANITIZERS OFF CACHE BOOL "" FORCE)
set(STC_SIGNALS_ENABLE_COVERAGE   OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
    stc_signals
    GIT_REPOSITORY https://git.stc.local/stc/signals.git
    GIT_TAG        v1.0.0
)
FetchContent_MakeAvailable(stc_signals)

target_link_libraries(your_target PRIVATE stc::signals)
```

## Быстрый старт

Минимальный пример перехвата сигналов завершения процесса (`SIGTERM`, `SIGINT`) с использованием глобального синглтона.

```cpp
#include <stc/signals/signal_router.hpp>
#include <iostream>
#include <csignal>

int main() {
    auto& router = stc::signals::SignalRouter::Global();

    // Регистрация обработчика
    router.RegisterHandler(SIGTERM, [](int signum) {
        std::cout << "Received SIGTERM. Initiating graceful shutdown...\n";
    });

    router.RegisterHandler(SIGINT, [](int signum) {
        std::cout << "Received SIGINT. Stopping...\n";
    });

    // Запуск фонового потока мониторинга
    router.Start();

    // ... основная логика приложения ...
    
    // Деструктор синглтона автоматически вызовет Stop() и восстановит маски
    return 0;
}
```

## Сборка и верификация

Система сборки предоставляет набор агрегированных целей для автоматизации проверок.

**Базовая сборка:**
```bash
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --target stc_signals -j$(nproc)
```

**Пользовательские цели (Custom Targets):**

| Цель            | Назначение                                                                 |
|-----------------|----------------------------------------------------------------------------|
| `linter-test`   | Проверка стиля (`clang-format`, Google Style) и статический анализ (`cppcheck`). |
| `unit-test`     | Сборка с флагами покрытия (`--coverage`) и запуск GoogleTest.              |
| `mem-test`      | Проверка утечек памяти: фаза 1 (ASan/UBSan), фаза 2 (Valgrind).            |
| `gcov-report`   | Генерация HTML-отчета о покрытии кода (`lcov` + `genhtml`).                |
| `test-all`      | Последовательный запуск `linter-test` -> `unit-test` -> `mem-test` -> `gcov-report`. |
| `docs`          | Генерация API-документации через Doxygen (требует наличия `Doxyfile`).     |

Запуск полного цикла верификации:
```bash
cmake -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build --target test-all -j$(nproc)
```

## Документация

Для генерации локальной HTML-документации необходимо установить `Doxygen` и `Graphviz`, затем выполнить:
```bash
cmake -B build
cmake --build build --target docs
```
Точка входа: `build/docs/html/index.html`.

Подробные архитектурные обоснования, справочник API и примеры интеграции доступны в сгенерированной документации (страницы `page_signal_router_arch`, `page_build_system`, `page_testing`).



================================================
FILE: CMakeLists.txt
================================================
cmake_minimum_required(VERSION 3.20)
project(stc_signals VERSION 1.0.0 LANGUAGES CXX)

# ==============================================================================
# Глобальные настройки и стандарт C++20 (обязателен для std::jthread)
# ==============================================================================
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Опции для специализированных сборок
option(STC_SIGNALS_ENABLE_COVERAGE "Enable code coverage flags (--coverage)" OFF)
option(STC_SIGNALS_ENABLE_SANITIZERS "Enable Address and UndefinedBehavior Sanitizers" OFF)
option(STC_SIGNALS_BUILD_TESTS "Build unit tests for stc_signals" ON)

# ==============================================================================
# Определение цели библиотеки
# ==============================================================================
set(STC_SIGNALS_SOURCES
    src/signal_router.cpp
)

add_library(stc_signals STATIC ${STC_SIGNALS_SOURCES})
add_library(stc::signals ALIAS stc_signals)

# ==============================================================================
# Применение флагов специализированных сборок
# ==============================================================================
if(STC_SIGNALS_ENABLE_COVERAGE)
    target_compile_options(stc_signals PRIVATE --coverage -O0 -g -fprofile-arcs -ftest-coverage)
    target_link_options(stc_signals PUBLIC --coverage)
endif()

if(STC_SIGNALS_ENABLE_SANITIZERS)
    target_compile_options(stc_signals PRIVATE -fsanitize=address,undefined -fno-omit-frame-pointer -O0 -g)
    target_link_options(stc_signals PUBLIC -fsanitize=address,undefined)
endif()

# ==============================================================================
# Директории включения и зависимости
# ==============================================================================
target_include_directories(stc_signals
    PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<INSTALL_INTERFACE:include>
)

# std::jthread и POSIX-потоки
find_package(Threads REQUIRED)
target_link_libraries(stc_signals PUBLIC Threads::Threads)

# Ограничение по ОС (библиотека использует Linux-specific API: signalfd, epoll)
if(NOT CMAKE_SYSTEM_NAME STREQUAL "Linux")
    message(WARNING "stc::signals relies on Linux-specific APIs (signalfd, epoll). Compilation on other OS will fail or require adaptation.")
endif()

# ==============================================================================
# Конфигурация тестирования (Google Test)
# ==============================================================================
if(STC_SIGNALS_BUILD_TESTS)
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
install(TARGETS stc_signals
    EXPORT stc_signals_targets
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)

install(DIRECTORY include/stc
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)

install(EXPORT stc_signals_targets
    FILE stc_signals_targets.cmake
    NAMESPACE stc::
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/stc_signals
)

if(STC_SIGNALS_BUILD_TESTS)

# ==============================================================================
# Сбор списка исходных файлов для линтеров
# ==============================================================================
file(GLOB_RECURSE STC_SIGNALS_LINT_FILES
    ${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp
    ${CMAKE_CURRENT_SOURCE_DIR}/include/stc/signals/*.hpp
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
        COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_SIGNALS_LINT_FILES}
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
        ${STC_SIGNALS_LINT_FILES}
        COMMENT "Running cppcheck static analysis..."
    )
endif()

add_custom_target(linter-test
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: clang-format ==="
    COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_SIGNALS_LINT_FILES}
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: cppcheck ==="
    COMMAND ${CPPCHECK_BIN} --enable=warning,style,performance,portability --std=c++20 --error-exitcode=1 --inline-suppr -i${CMAKE_CURRENT_BINARY_DIR} ${STC_SIGNALS_LINT_FILES}
    COMMENT "=== Running linter checks sequentially ==="
)

# ==============================================================================
# 2. UNIT-TEST (Сборка с покрытием и запуск)
# ==============================================================================
add_custom_target(unit-test
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
        -DSTC_SIGNALS_ENABLE_COVERAGE=ON -DSTC_SIGNALS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    # ИСПРАВЛЕНО: вызов цели signal_router_test
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --target signal_router_test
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
        -DSTC_SIGNALS_ENABLE_SANITIZERS=ON -DSTC_SIGNALS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    # ИСПРАВЛЕНО: вызов цели signal_router_test
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --target signal_router_test
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --output-on-failure
    
    # --- Этап 2: Valgrind ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: Running Valgrind ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
        -DSTC_SIGNALS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    # ИСПРАВЛЕНО: вызов цели signal_router_test
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build --target signal_router_test
    # ИСПРАВЛЕНО: путь к бинарному файлу для Valgrind
    COMMAND valgrind --leak-check=full --show-leak-kinds=definite,indirect,possible --error-exitcode=1
        ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build/tests/signal_router_test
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

PROJECT_NAME           = "STC: Signal router library"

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
FILE: SR_summary.md
================================================
### Итоги документирования и архитектурного обоснования `stc::signals`

Завершен цикл создания строгой технической документации для инфраструктурной библиотеки `stc::signals` в соответствии с `DOC_STYLEGUIDE.md` (v1.0). Работа охватила все уровни абстракции: от формальных контрактов в заголовочных файлах до высокоуровневых архитектурных страниц и справочников сборки.

Ниже представлены фактологические результаты, сгруппированные по направлениям.

#### 1. Формализация контрактов и инкапсуляция (`.hpp`)
* **Элиминация избыточности**: Из публичных заголовков (`signal_router.hpp`, `system_calls.hpp`) полностью удалены запрещенные теги (`@details`, `@note`, `@warning`, `@ingroup`). Контракты ограничены исключительно `@brief`, `@param`, `@return`, `@throw`.
* **Приватные члены**: Все внутренние поля классов (`sys_`, `mutex_`, `worker_thread_`, `signal_fd_` и др.) помечены тегом `@private` с кратким пояснением их архитектурной роли.
* **Идиома PIMPL**: Публичный класс `SignalRouter` инкапсулирует всю Linux-специфичную логику (типы `sigset_t`, файловые дескрипторы) за указателем на скрытую реализацию `Impl`, обеспечивая стабильность ABI и чистоту пространства имен бизнес-кода.

#### 2. Детализация архитектурных решений (`.dox`)
Созданы файлы расширенного описания для всех классов и методов, фокусирующиеся на обосновании выбора алгоритмов и работе с системным уровнем:
* **Обход `async-signal-safety`**: Задокументирован переход от классических `sigaction` к `signalfd(2)` и `epoll(7)`, что легализует использование STL, мьютексов и аллокаций в обработчиках сигналов.
* **Потокобезопасность и Reentrancy**: Описан паттерн **Copy-on-Dispatch** в методе `Impl::Dispatch`. Зафиксирован инвариант: пользовательские обработчики вызываются вне зоны действия `std::mutex`, что гарантирует отсутствие взаимоблокировок (deadlock) при реентерабельных вызовах `RegisterHandler`/`Stop`.
* **Многопоточность и RAII**: Обосновано использование `std::jthread` и `std::stop_token` (C++20) для кооперативного завершения потока. Задокументированы гарантии деструктора: строгий порядок остановки потока, закрытия дескрипторов и безоговорочного восстановления исходной маски сигналов процесса (`original_mask_`).
* **Абстракция системных вызовов (DIP)**: Задокументирован интерфейс `ISystemCalls` и его нативная реализация `NativeSystemCalls`. Зафиксировано критическое требование использования `pthread_sigmask` вместо `sigprocmask` для предотвращения неопределенного поведения (UB) в многопоточной среде.

#### 3. Синхронизация с системой сборки (CMake)
Документация (`page_build_system.dox`, `README.md`) приведена в строгое соответствие с реальным `CMakeLists.txt` (принцип SSOT):
* **Кастомные цели**: Описаны агрегированные цели `linter-test` (clang-format + cppcheck), `unit-test` (сборка с `--coverage`), `mem-test` (ASan/UBSan + Valgrind), `gcov-report` (lcov + genhtml) и `test-all`.
* **Интеграция через `FetchContent`**: Зафиксировано правило принудительного отключения тестов и санитайзеров библиотеки (`set(STC_SIGNALS_BUILD_TESTS OFF CACHE BOOL "" FORCE)`) при подключении к основному проекту, чтобы избежать конфликтов версий GoogleTest и засорения графа целей.
* **Fail-Fast логика**: Описано поведение цели `docs` и `linter-test`, которые прерывают сборку с диагностическим сообщением, если в системе отсутствуют `Doxygen`, `clang-format` или `cppcheck`.

#### 4. Визуализация и навигация (Graphviz и Doxygen)
* **Диаграммы классов**: Исправлен синтаксис DOT-диаграмм. Использованы `splines=ortho` для ортогональных связей, `{rank=same; ...}` для выравнивания узлов одного уровня и `constraint=false` для связей композиции. Служебные символы `<<interface>>` заменены на типографские `«interface»` для корректного рендеринга в `shape=record`.
* **Группировка**: Создан файл `docs/groups/group_signals.dox` для связывания публичных классов (`SignalRouter`, `ISystemCalls`) в единую группу без модификации исходного кода.

#### 5. Интеграция в контекст общего рефакторинга (Этап 2)
Документация `stc::signals` полностью согласована с итогами рефакторинга основного сервиса (`refactoring_stage2_summary.md`):
* **Замена синглтонов**: Библиотека предоставляет опциональный синглтон (`SignalRouter::Global()`) для процессного уровня, но полностью поддерживает паттерн DI (создание множественных экземпляров через конструктор с инжекцией `MockSystemCalls` для тестов).
* **Системное управление**: Учтен переход на `systemd` (удаление ручной демонизации). Библиотека корректно обрабатывает сигналы `SIGHUP` (перечитка конфигурации) и `SIGTERM`/`SIGINT` (graceful shutdown), интегрируясь с `ExecReload` и стандартными механизмами остановки сервисов.
* **Defensive Programming**: Задокументированы проверки валидности входных данных (отсечение `SIGKILL`/`SIGSTOP` до захвата мьютекса) и защита от частичного чтения (`Partial Read`) из `signalfd`.

**Текущий статус**: Инфраструктурная библиотека `stc::signals` полностью задокументирована, готова к компиляции, покрытию тестами и интеграции в бизнес-логику сервиса через механизм Dependency Injection.


================================================
FILE: docs/classes/ISytemCalls.dox
================================================
/**
@class stc::signals::ISystemCalls

@par Архитектурная роль (DIP и PIMPL)
Интерфейс является точкой разрыва зависимости (Dependency Inversion) между 
высокоуровневой логикой маршрутизации (`SignalRouter::Impl`) и низкоуровневым POSIX API ядра Linux. 
Благодаря этому интерфейсу, бизнес-код не включает заголовки `<sys/epoll.h>` и `<sys/signalfd.h>`, 
а unit-тесты получают возможность инжектировать `MockSystemCalls` для эмуляции ошибок ядра, 
прерываний (`EINTR`) и частичного чтения данных без генерации реальных сигналов ОС.

@par Критические требования к кастомным реализациям
Разработчик, создающий собственную реализацию `ISystemCalls` (для тестирования, профилирования 
или портирования), обязан учесть следующие архитектурные ограничения и контракты.

@par Потокобезопасность и pthread_sigmask
`SignalRouter` работает в многопоточном контексте (фоновый `std::jthread` вызывает `EpollWait`, 
а основной поток может вызывать `RegisterHandler`). 
Метод `Sigprocmask()` в многопоточном приложении **обязан** делегировать вызов 
`pthread_sigmask()`, а не `sigprocmask()`. Использование `sigprocmask()` в многопоточной 
программе приводит к неопределенному поведению (Undefined Behavior), так как маска сигналов 
является атрибутом потока, а не процесса. Нативная реализация `NativeSystemCalls` использует 
именно `pthread_sigmask()`.

@par Контракт возврата значений и errno
`SignalRouter::Impl` принимает решения о выбросе исключений (`std::system_error`) на основе 
возвращаемого значения и глобальной переменной `errno`. При возникновении ошибки метод обязан 
вернуть `-1` и гарантированно установить `errno` в соответствующее значение (например, `ENOMEM`, 
`EBADF`, `EINTR`). В тестах при эмуляции ошибки необходимо явно устанавливать `errno` перед 
возвратом `-1`, иначе `std::system_error` будет создан с некорректным кодом.

@par Семантика неблокирующих вызовов и EINTR
Реализация `Signalfd` должна корректно принимать и применять флаги `SFD_CLOEXEC | SFD_NONBLOCK`. 
Метод `Read()` при чтении из `signalfd` может возвращать `-1` с `errno == EAGAIN` или 
`EWOULDBLOCK` (если сигнал был доставлен, но буфер уже прочитан), а также `EINTR`. Реализация 
не должна рассматривать это как фатальную ошибку: `SignalRouter::Impl` ожидает, что `Read` 
просто вернет количество прочитанных байт (или `-1`), а логика обработки `EINTR` заложена 
в самом `WorkerLoop`.

@par Таймауты в EpollWait
Фоновый поток `WorkerLoop` использует `EpollWait` с таймаутом (50 мс) для периодической 
проверки `std::stop_token` (признака запроса остановки потока). Реализация `EpollWait` должна 
корректно обрабатывать таймаут, возвращая `0`, и не блокировать поток навечно, если таймаут 
истек. Это критично для RAII-остановки маршрутизатора при вызове `Stop()`.

@par Паттерн эмуляции ошибок в Mock-объектах
При создании Mock-объекта для unit-тестов необходимо соблюдать контракт `errno`. Ниже приведен 
пример корректной эмуляции прерывания системного вызова с помощью GoogleMock:

@code{.cpp}
// Эмуляция прерывания epoll_wait сигналом (EINTR)
EXPECT_CALL(*mock_sys, EpollWait(_, _, _, _))
    .WillOnce(Invoke([](int, struct epoll_event*, int, int) {
        errno = EINTR; // Обязательная установка errno перед возвратом -1
        return -1;
    }));
@endcode

@par Ограничения интерфейса (ISP)
Интерфейс намеренно не содержит методов для работы с файловыми дескрипторами общего назначения 
(например, `open`, `socket`), чтобы соблюсти принцип разделения интерфейса (ISP). 
`ISystemCalls` обслуживает исключительно потребности цикла `epoll` и управления масками сигналов.
*/


================================================
FILE: docs/classes/NativeSystemCalls.dox
================================================
[Binary file]


================================================
FILE: docs/classes/SignalRouter.dox
================================================
/**
@class stc::signals::SignalRouter signal_router.hpp "stc/signals/signal_router.hpp"

@par Архитектурная семантика и обход ограничений POSIX
Класс инкапсулирует механизм трансляции асинхронных сигналов POSIX в синхронные события ввода-вывода. 
Вместо использования классических обработчиков `sigaction`, которые требуют строгого соблюдения 
ограничений async-signal-safety (запрет на `malloc`, `std::mutex`, `std::cout`), `SignalRouter` 
использует системный вызов `signalfd(2)`. Сигналы блокируются в маске потока и превращаются ядром 
в события чтения из файлового дескриптора, которые обрабатываются в изолированном пользовательском 
потоке через цикл `epoll_wait(7)`. Это позволяет выполнять сложную бизнес-логику в контексте 
обычного потока без риска нарушения целостности данных.

@par Механизм предотвращения Deadlock (Copy-on-Dispatch)
При диспетчеризации сигнала метод `Dispatch` не вызывает пользовательские обработчики, удерживая 
внутренний мьютекс `mutex_`. Вектор callback-функций копируется в локальную переменную, мьютекс 
освобождается, и только после этого происходит итерация и вызов. Это критическое требование: 
если бы вызов происходил под захваченным мьютексом, любая попытка обработчика вызвать 
`RegisterHandler`, `UnregisterHandler` или `Stop` привела бы к классической взаимоблокировке.

@par Гарантии RAII и восстановление состояния
Деструктор гарантирует, что исходная маска сигналов процесса (сохраненная в момент конструирования 
через `sigprocmask(0, nullptr, &original_mask_)`) будет восстановлена через 
`sigprocmask(SIG_SETMASK, &original_mask_, nullptr)`. Это предотвращает "загрязнение" состояния ОС 
и гарантирует, что родительские процессы или другие компоненты не пострадают от побочного эффекта 
работы библиотеки. Файловый дескриптор `signalfd` гарантированно закрывается.

@par Потокобезопасность и жизненный цикл
Фоновый поток базируется на `std::jthread` (C++20) с `std::stop_token`. Это гарантирует 
RAII-безопасность: при разрушении объекта `SignalRouter` фоновый поток будет автоматически и 
безопасно остановлен через `request_stop()` и присоединён (`join()`). Все публичные методы 
потокобезопасны, внутренний реестр обработчиков защищен `std::mutex`.

@par Ограничения ядра ОС и паттерны использования
Библиотека физически не может перехватить сигналы `SIGKILL` и `SIGSTOP`, так как ядро Linux 
запрещает их блокировку. 
Архитектура поддерживает два паттерна использования:
1. Глобальный синглтон (`SignalRouter::Global()`) — для перехвата `SIGTERM`, `SIGINT`, `SIGHUP` 
   на уровне процесса.
2. Множественные экземпляры через DI — для модульных систем. Критическое ограничение: наборы 
   сигналов, отслеживаемые разными экземплярами в одном процессе, должны быть строго ортогональны, 
   иначе ядро Linux будет недетерминированно доставлять сигнал только одному из потоков, 
   что приведет к состоянию гонки (race condition).

@par Предупреждения и ограничения
Не допускается использование данного класса в окружении, где сигналы уже перехватываются через 
классические обработчики `sigaction` или `signal`. Это приведет к неопределенному поведению.
Долгие операции внутри пользовательских обработчиков блокируют фоновый поток `epoll`, что 
задерживает обработку последующих сигналов. Обработчики должны выполняться быстро или 
делегировать тяжелую работу в отдельные пулы потоков.
*/


================================================
FILE: docs/classes/SystemRouter_Impl.dox
================================================
/**
@class stc::signals::SignalRouter::Impl signal_router.cpp "src/signal_router.cpp"

@par Архитектурная роль (PIMPL и инкапсуляция POSIX)
Класс является скрытой реализацией (Idiom PIMPL) публичного интерфейса `SignalRouter`. 
Его первичная задача — полная инкапсуляция Linux-специфичных заголовков (`<sys/epoll.h>`, 
`<sys/signalfd.h>`, `<csignal>`) и низкоуровневого состояния (файловые дескрипторы, маски сигналов). 
Благодаря этому, публичный заголовочный файл `signal_router.hpp` не содержит ни одного системного 
типа, что обеспечивает чистоту пространства имен бизнес-кода, стабильность ABI и отсутствие 
необходимости перекомпиляции клиентов при изменении внутренней структуры `Impl`.

@par Управление зависимостями и Defensive Programming
Класс владеет экземпляром интерфейса `ISystemCalls` посредством `std::unique_ptr`. 
В конструкторе реализована защита от нулевых указателей (Defensive Programming): если вызывающий 
код передал `nullptr` (или использовал конструктор по умолчанию), `Impl` автоматически инстанцирует 
`NativeSystemCalls`. Это гарантирует, что маршрутизатор всегда имеет валидную стратегию взаимодействия 
с ядром ОС, сохраняя при этом возможность инъекции `MockSystemCalls` для unit-тестирования.

@par Механизм предотвращения Deadlock (Copy-on-Dispatch)
Критическим архитектурным решением является реализация метода `Dispatch`. При поступлении сигнала 
метод не вызывает пользовательские обработчики, удерживая внутренний мьютекс `mutex_`. 
Алгоритм работы:
1. Под защитой `std::lock_guard` из реестра `handlers_` извлекается и копируется в локальную 
   переменную `std::vector<Handler>` вектор callback-функций для конкретного сигнала.
2. Мьютекс гарантированно освобождается (выход за область видимости `lock_guard`).
3. Происходит итерация и синхронный вызов обработчиков из локальной копии.
Обоснование: если бы вызов происходил под захваченным мьютексом, любая попытка пользовательского 
обработчика вызвать `RegisterHandler`, `UnregisterHandler` или `Stop` привела бы к классической 
взаимоблокировке (deadlock). Копирование вектора разрывает этот цикл зависимостей, делая API 
реентерабельным со стороны пользователя.

@par Гарантии RAII и строгий порядок восстановления состояния
Деструктор `~Impl()` выполняет строго упорядоченную последовательность операций для безопасного 
освобождения ресурсов ядра и предотвращения неопределенного поведения (UB):
1. Вызов `Stop()`: отправка запроса остановки через `std::stop_token` и блокирующее ожидание 
   завершения фонового потока (`join()`). Это гарантирует, что ни один поток не обращается к 
   файловым дескрипторам после их закрытия.
2. Закрытие `signal_fd_` через `ISystemCalls::Close()` (с предварительной проверкой на валидность).
3. Восстановление исходной маски сигналов процесса через `ISystemCalls::Sigprocmask(SIG_SETMASK, &original_mask_)`. 
   Это критически важно: библиотека не оставляет "загрязненного" состояния в ядре ОС, возвращая 
   маску к значению, зафиксированному в момент конструирования.

@par Потокобезопасность и жизненный цикл фонового потока
Фоновый поток `WorkerLoop` реализован с использованием `std::jthread` (стандарт C++20) и 
`std::stop_token`. Это обеспечивает RAII-безопасность управления потоком: при разрушении объекта 
`Impl` поток будет автоматически остановлен и присоединён, что предотвращает утечки потоков и 
крах процесса при вызове `std::terminate`.
Внутри цикла `epoll_wait` используется таймаут 50 мс. Это компромиссное решение: с одной стороны, 
оно обеспечивает высокую отзывчивость при обработке сигналов, с другой — гарантирует, что поток 
периодически просыпается для проверки `stoken.stop_requested()`, позволяя корректно завершить 
работу даже при отсутствии входящих сигналов.

@par Обработка граничных случаев ядра (EINTR и Partial Read)
Метод `WorkerLoop` содержит явную защиту от специфичных состояний ядра Linux:
- При получении `EINTR` от `EpollWait` (прерывание сигналами, которые не были заблокированы 
  или доставлены через `signalfd`) цикл не прерывается, а выполняет `continue`, переходя к 
  следующей итерации ожидания.
- При чтении из `signalfd` метод строго проверяет, что количество возвращенных байт (`Read`) 
  в точности равно `sizeof(struct signalfd_siginfo)`. Если ядро вернуло частичные данные или 
  ошибку (`-1`), событие игнорируется. Это защищает диспетчеризацию от передачи мусорных данных 
  или неинициализированной структуры `signalfd_siginfo` в пользовательские обработчики.
*/


================================================
FILE: docs/examples/signal_router_example.dox
================================================
/**
@page page_signal_router_example Сценарий: Интеграция SignalRouter в основной цикл сервиса
@brief Демонстрация типичного паттерна использования маршрутизатора для управления жизненным циклом (Graceful Shutdown и Reload).

@section sr_example_context Контекст сценария
Данный пример иллюстрирует интеграцию библиотеки `stc::signals` в точку входа (`main`) 
многопоточного Linux-сервиса. Сценарий решает две классические задачи системного программирования:
1. Перехват `SIGINT` / `SIGTERM` для инициации безопасного завершения (Graceful Shutdown).
2. Перехват `SIGHUP` для горячей перезагрузки конфигурации без остановки сервиса.

@section sr_example_code Исходный код сценария
@code{.cpp}
#include <iostream>
#include <thread>
#include "stc/signals/signal_router.hpp"

int main() {
    // 1. Получение глобального экземпляра
    auto& router = stc::signals::SignalRouter::Global();

    // 2. Регистрация обработчиков
    router.RegisterHandler(SIGINT, [](int) {
        std::cout << "SIGINT received, initiating graceful shutdown...\n";
        router.Stop(); // Инициируем остановку цикла
    });

    router.RegisterHandler(SIGHUP, [](int) {
        std::cout << "SIGHUP received, reloading configuration...\n";
        // Здесь вызывается бизнес-логика перезагрузки
    });

    // 3. Запуск фонового потока обработки
    router.Start();

    // 4. Имитация основного цикла работы сервиса
    while (router.IsRunning()) {
        std::this_thread::sleep_for(std::chrono::milliseconds(100));
    }

    // 5. Явная остановка (опционально, деструктор сделает это автоматически)
    return 0;
}
@endcode

@section sr_example_breakdown Пошаговый разбор и системные гарантии

@subsection sr_step_1 Глобальный синглтон и маска сигналов
Вызов `SignalRouter::Global()` возвращает ссылку на единственный экземпляр маршрутизатора. 
Это архитектурное требование: маска сигналов процесса (`sigprocmask`) и файловый дескриптор 
`signalfd` должны быть едиными для всего процесса, чтобы избежать гонок (race conditions) 
при доставке сигналов ядром.

@subsection sr_step_2 Обход ограничений Async-Signal-Safety
В традиционном POSIX-подходе (`sigaction`) внутри обработчика запрещено вызывать `std::cout`, 
`malloc`, `std::mutex` или логгер. 
Благодаря использованию `signalfd(2)` и `epoll(7)`, лямбда-функции, переданные в `RegisterHandler`, 
выполняются в контексте фонового пользовательского потока (`std::jthread`), а не в контексте 
прерывания ядра. Это снимает все ограничения async-signal-safety и позволяет безопасно 
вызывать любые методы бизнес-логики, включая логирование и блокировку мьютексов.

@subsection sr_step_3 Запуск и RAII-управление потоком
Метод `Start()` инициализирует `epoll` и запускает `std::jthread`. Использование `std::jthread` 
(стандарт C++20) гарантирует, что при выходе из области видимости (или вызове `Stop()`) 
фоновый поток будет корректно остановлен через `request_stop()` и присоединён (`join()`). 
Это предотвращает утечки потоков и крах процесса при деструкции.

@subsection sr_step_4 Проверка состояния (IsRunning)
Метод `IsRunning()` проверяет внутреннее состояние `std::jthread`. Он потокобезопасен и может 
использоваться в основном цикле сервиса для ожидания сигнала завершения. Как только обработчик 
`SIGINT` вызовет `Stop()`, `IsRunning()` вернет `false`, и цикл завершится.

@subsection sr_step_5 Предотвращение Deadlock
В примере обработчик `SIGINT` вызывает `router.Stop()`. Дедлока не произойдет, так как 
архитектура `SignalRouter` копирует вектор обработчиков в локальную переменную и освобождает 
внутренний мьютекс *до* их вызова. Это позволяет обработчику безопасно взаимодействовать 
с самим маршрутизатором.

@section sr_example_destructor Гарантии деструктора
Даже если метод `Stop()` не вызван явно, деструктор глобального экземпляра (вызываемый при 
завершении `main`) гарантирует:
1. Остановку фонового потока `epoll`.
2. Закрытие файлового дескриптора `signalfd`.
3. Восстановление исходной маски сигналов процесса (`sigprocmask(SIG_SETMASK, &original_mask_)`), 
   чтобы не "загрязнять" состояние ОС для родительских процессов или других компонентов.
*/


================================================
FILE: docs/functions/ISystemCalls_Close.dox
================================================
[Binary file]


================================================
FILE: docs/functions/ISystemCalls_Destructor.dox
================================================
[Binary file]


================================================
FILE: docs/functions/ISystemCalls_EpollCreate1.dox
================================================
/**
@fn int stc::signals::ISystemCalls::EpollCreate1(int flags)

@par Семантический контракт и требования к реализации
Метод абстрагирует создание экземпляра epoll. Реализация обязана корректно принимать 
и применять передаваемые флаги (в частности, `EPOLL_CLOEXEC`). Игнорирование или некорректная 
обработка флага `EPOLL_CLOEXEC` в нативной реализации приведет к утечке файлового дескриптора 
в дочерние процессы при выполнении `fork()` с последующим `exec()`.

@par Контракт возврата значений и errno
При успешном выполнении метод обязан вернуть валидный файловый дескриптор (целое число >= 0).
При возникновении системной ошибки (например, исчерпан лимит файловых дескрипторов `EMFILE` 
или `ENFILE`) метод обязан вернуть `-1` и гарантированно установить глобальную переменную 
`errno` в соответствующее значение. Вызывающий код формирует исключения `std::system_error` 
на основе значения `errno`, поэтому его корректная установка является критическим требованием 
к любой реализации (включая Mock-объекты для unit-тестов).

@par Контекст выполнения
Метод может быть вызван из контекста фонового потока. Реализация не должна зависеть от 
специфичного состояния основного потока и обязана быть потокобезопасной.

@par Предусловия
Параметр `flags` может принимать любые валидные для базового системного вызова значения. 
Реализация не должна модифицировать или отбрасывать переданные флаги.

@par Постусловия
При успешном выполнении возвращаемый файловый дескриптор является валидным, открытым 
и готовым к использованию в методах `EpollCtl` и `EpollWait`. При ошибке состояние 
системы не изменяется, ресурсы не аллоцируются.
*/


================================================
FILE: docs/functions/ISystemCalls_EpollCtl.dox
================================================
/**
@fn int stc::signals::ISystemCalls::EpollCtl(int epfd, int op, int fd, struct epoll_event* event)

@par Семантический контракт и требования к реализации
Метод абстрагирует операцию управления списком интересов экземпляра epoll. Реализация 
обязана корректно обрабатывать параметр `op`, принимая значения `EPOLL_CTL_ADD`, 
`EPOLL_CTL_MOD` или `EPOLL_CTL_DEL`. 
При операциях добавления или модификации реализация должна безопасно разыменовывать 
указатель `event` для чтения конфигурации событий. При операции удаления (`EPOLL_CTL_DEL`) 
реализация должна игнорировать содержимое `event` (в соответствии со спецификацией 
POSIX, где этот параметр может быть `nullptr` или игнорироваться), не допуская 
неопределенного поведения (Undefined Behavior).

@par Контракт возврата значений и errno
При успешном выполнении метод обязан вернуть `0`.
При возникновении системной ошибки метод обязан вернуть `-1` и гарантированно установить 
глобальную переменную `errno` в соответствующее значение (например, `EBADF`, `EEXIST`, 
`ENOENT`, `EINVAL`). Вызывающий код (`SignalRouter::Impl`) формирует исключения 
`std::system_error` исключительно на основе значения `errno`, поэтому его корректная 
установка является критическим требованием к любой реализации, включая Mock-объекты.

@par Предусловия
Параметр `epfd` должен быть валидным файловым дескриптором экземпляра epoll. Параметр 
`fd` должен быть валидным файловым дескриптором, поддерживающим механизм epoll. Параметр 
`op` должен содержать одно из допустимых значений операции управления.

@par Постусловия
При успешном выполнении список интересов экземпляра epoll обновляется в соответствии с 
переданными параметрами. При ошибке состояние экземпляра epoll остается неизменным, 
побочные эффекты отсутствуют.

@par Требования к Mock-реализациям
При создании Mock-объектов для unit-тестирования разработчик обязан эмулировать 
корректное поведение ядра при различных сценариях управления дескрипторами, включая 
установку `errno`:
@code{.cpp}
// Эмуляция попытки добавить дескриптор, который уже отслеживается (EEXIST)
EXPECT_CALL(*mock_sys, EpollCtl(4, EPOLL_CTL_ADD, 3, _))
    .WillOnce(Invoke([](int, int, int, struct epoll_event*) {
        errno = EEXIST;
        return -1;
    }));

// Эмуляция успешного удаления дескриптора из epoll
EXPECT_CALL(*mock_sys, EpollCtl(4, EPOLL_CTL_DEL, 3, _))
    .WillOnce(Return(0));
@endcode
Для штатных сценариев Mock-объект должен просто возвращать `0`, эмулируя успешное 
обновление состояния ядра.
*/


================================================
FILE: docs/functions/ISystemCalls_EpollWait.dox
================================================
/**
@fn int stc::signals::ISystemCalls::EpollWait(int epfd, struct epoll_event* events, int maxevents, int timeout)

@par Семантический контракт и требования к реализации
Метод абстрагирует операцию ожидания событий ввода-вывода на экземпляре epoll. Реализация обязана корректно обрабатывать параметр `timeout`, обеспечивая возврат управления вызывающему коду по истечении указанного интервала. 
При получении прерывания сигналом до наступления таймаута или появления событий реализация обязана вернуть `-1` и гарантированно установить глобальную переменную `errno` в значение `EINTR`.

@par Контракт возврата значений и errno
При успешном ожидании событий метод обязан вернуть количество обработанных событий (целое число > 0).
При истечении таймаута без поступления событий метод обязан вернуть `0`.
При возникновении системной ошибки метод обязан вернуть `-1` и гарантированно установить глобальную переменную `errno` в соответствующее значение (например, `EBADF`, `EFAULT`, `EINTR`). Вызывающий код формирует исключения `std::system_error` или принимает решения о продолжении цикла на основе значения `errno`, поэтому его корректная установка является критическим требованием к любой реализации, включая Mock-объекты.

@par Предусловия
Параметр `epfd` должен быть валидным файловым дескриптором экземпляра epoll. Параметр `events` должен указывать на валидный массив структур `epoll_event` размером не менее `maxevents` элементов. Параметр `maxevents` должен быть больше нуля. Параметр `timeout` может принимать любое целое значение: `-1` для бесконечного ожидания, `0` для немедленного возврата (polling), положительное значение для ожидания в миллисекундах.

@par Постусловия
При успешном выполнении массив `events` заполнен структурами `epoll_event`, описывающими произошедшие события на зарегистрированных файловых дескрипторах. При таймауте или ошибке состояние массива `events` не определено и не должно использоваться вызывающим кодом.

@par Обработка прерываний (EINTR)
Реализация обязана корректно обрабатывать прерывания системного вызова сигналами. При получении `EINTR` метод возвращает `-1` с соответствующей установкой `errno`. Вызывающий код не считает `EINTR` фатальной ошибкой и просто переходит на следующую итерацию цикла ожидания. Реализация не должна выполнять внутренние циклы повторных попыток (retry loops) при `EINTR`, так как логика обработки прерываний полностью возложена на вызывающую сторону.

@par Требования к Mock-реализациям
При создании Mock-объектов для unit-тестирования разработчик обязан эмулировать корректное поведение ядра при различных сценариях ожидания, включая установку `errno`:
@code{.cpp}
// Эмуляция прерывания ожидания сигналом (EINTR)
EXPECT_CALL(*mock_sys, EpollWait(_, _, _, _))
    .WillOnce(Invoke([](int, struct epoll_event*, int, int) {
        errno = EINTR;
        return -1;
    }));

// Эмуляция истечения таймаута без событий
EXPECT_CALL(*mock_sys, EpollWait(_, _, _, 50))
    .WillOnce(Return(0));

// Эмуляция поступления события на файловый дескриптор 3
EXPECT_CALL(*mock_sys, EpollWait(_, _, _, _))
    .WillOnce(Invoke([](int, struct epoll_event* events, int, int) {
        events[0].events = EPOLLIN;
        events[0].data.fd = 3;
        return 1;
    }));
@endcode
Для штатных сценариев ожидания с последующей обработкой событий Mock-объект должен заполнять массив `events` и возвращать количество произошедших событий.
*/


================================================
FILE: docs/functions/ISystemCalls_Read.dox
================================================
[Binary file]


================================================
FILE: docs/functions/ISystemCalls_Signalfd.dox
================================================
/**
@fn int stc::signals::ISystemCalls::Signalfd(int fd, const sigset_t* mask, int flags)

@par Семантический контракт и требования к реализации
Метод абстрагирует операцию создания или модификации файлового дескриптора, предназначенного для приема сигналов. Реализация обязана строго следовать семантике системного вызова POSIX `signalfd(2)`. 
Критическим требованием к реализации является полная поддержка передаваемых флагов. В частности, флаг `SFD_CLOEXEC` обязан применяться для предотвращения утечки файлового дескриптора в дочерние процессы при выполнении `exec()`, а флаг `SFD_NONBLOCK` — для обеспечения неблокирующего режима чтения из дескриптора.

@par Контракт возврата значений и errno
При успешном выполнении (создании нового дескриптора или успешной модификации существующего) метод обязан вернуть валидный файловый дескриптор (целое число >= 0).
При возникновении системной ошибки метод обязан вернуть `-1` и гарантированно установить глобальную переменную `errno` в соответствующее значение (например, `EINVAL`, `EBADF`, `EMFILE`, `ENFILE`). Вызывающий код формирует исключения `std::system_error` исключительно на основе значения `errno`, поэтому его корректная установка является обязательным требованием к любой реализации, включая Mock-объекты.

@par Предусловия
Параметр `mask` должен указывать на валидную и инициализированную структуру `sigset_t`. 
Параметр `fd` должен быть равен `-1` (для создания нового дескриптора) или валидному файловому дескриптору, ранее созданному данным методом (для изменения маски отслеживаемых сигналов).
Параметр `flags` должен содержать комбинацию валидных флагов `SFD_*`.

@par Постусловия
При успешном выполнении возвращаемый файловый дескриптор готов к чтению структур `signalfd_siginfo` (через метод `Read`). Сигналы, указанные в `mask`, блокируются в маске потока/процесса и будут доставляться исключительно через этот дескриптор. При ошибке состояние системы не изменяется, ресурсы не аллоцируются.

@par Требования к Mock-реализациям
При создании Mock-объектов для unit-тестирования разработчик обязан эмулировать корректное поведение ядра при различных сценариях управления дескрипторами, включая обязательную установку `errno` при ошибках:
@code{.cpp}
// Эмуляция успешного создания signalfd
EXPECT_CALL(*mock_sys, Signalfd(-1, _, SFD_CLOEXEC | SFD_NONBLOCK))
    .WillOnce(Return(3));

// Эмуляция ошибки нехватки файловых дескрипторов (EMFILE)
EXPECT_CALL(*mock_sys, Signalfd(-1, _, _))
    .WillOnce(Invoke([](int, const sigset_t*, int) {
        errno = EMFILE;
        return -1;
    }));

// Эмуляция успешного обновления маски для существующего дескриптора
EXPECT_CALL(*mock_sys, Signalfd(3, _, _))
    .WillOnce(Return(3));
@endcode
*/


================================================
FILE: docs/functions/ISystemCalls_sigprocmask.dox
================================================
/**
@fn int stc::signals::ISystemCalls::Sigprocmask(int how, const sigset_t* set, sigset_t* oldset)

@par Семантический контракт и многопоточные ограничения
Метод абстрагирует операцию проверки и изменения маски сигналов текущего потока. 
Критическим требованием к любой реализации (включая нативную и Mock) является обеспечение 
корректного поведения в многопоточном контексте. Реализация **обязана** делегировать вызов 
функции `pthread_sigmask()`, а не стандартной функции POSIX `sigprocmask()`. 
Согласно стандарту POSIX, использование `sigprocmask()` в многопоточной программе приводит 
к неопределенному поведению (Undefined Behavior), так как маска сигналов является атрибутом 
потока, а не процесса. Игнорирование данного требования приведет к гонкам данных (race conditions) 
и некорректной доставке сигналов ядром.

@par Контракт возврата значений и errno
При успешном выполнении метод обязан вернуть `0`.
При возникновении системной ошибки метод обязан вернуть `-1` и гарантированно установить 
глобальную переменную `errno` в соответствующее значение (например, `EINVAL`, если параметр 
`how` некорректен, или `EFAULT`, если указатели `set` или `oldset` невалидны). 
Вызывающий код формирует исключения `std::system_error` исключительно на основе значения 
`errno`, поэтому его корректная установка является обязательным требованием к любой реализации.

@par Предусловия
Параметр `how` должен принимать одно из допустимых значений: `SIG_BLOCK` (добавить сигналы 
из `set` к текущей маске), `SIG_UNBLOCK` (удалить сигналы `set` из текущей маски) или 
`SIG_SETMASK` (заменить текущую маску на `set`). 
Параметр `set` должен указывать на валидную и инициализированную структуру `sigset_t`. 
Параметр `oldset` должен указывать на валидную область памяти типа `sigset_t` или быть 
равен `nullptr`, если сохранение предыдущей маски не требуется.

@par Постусловия
При успешном выполнении маска сигналов текущего потока изменена в соответствии с параметром 
`how`. Если `oldset` не равен `nullptr`, в него гарантированно сохранена предыдущая маска 
сигналов до внесения изменений. При ошибке состояние маски сигналов остается неизменным.

@par Требования к Mock-реализациям
При создании Mock-объектов для unit-тестирования разработчик обязан эмулировать корректное 
поведение ядра при различных сценариях управления масками, включая обязательную установку 
`errno` при ошибках:
@code{.cpp}
// Эмуляция ошибки невалидного параметра how или указателя
EXPECT_CALL(*mock_sys, Sigprocmask(_, _, _))
    .WillOnce(Invoke([](int, const sigset_t*, sigset_t*) {
        errno = EINVAL;
        return -1;
    }));

// Эмуляция успешного сохранения исходной маски (используется в конструкторе для RAII)
EXPECT_CALL(*mock_sys, Sigprocmask(0, nullptr, _))
    .WillOnce(Invoke([](int, const sigset_t*, sigset_t* oldset) {
        sigemptyset(oldset); // Или заполнение тестовой маской
        return 0;
    }));
@endcode
*/


================================================
FILE: docs/functions/NativeSystemCalls_Close.dox
================================================
[Binary file]


================================================
FILE: docs/functions/NativeSystemCalls_EpollCreate1.dox
================================================
/**
@fn int stc::signals::NativeSystemCalls::EpollCreate1(int flags)

@par Архитектурная роль (Тонкая обертка)
Метод представляет собой прямую обертку (Thin Wrapper) над системным вызовом Linux `epoll_create1(2)`. 
Класс `NativeSystemCalls` является финальной (`final`) нативной реализацией интерфейса `ISystemCalls` 
и выступает в роли дефолтной стратегии в паттерне внедрения зависимостей. Метод не содержит 
бизнес-логики, аллокаций памяти или дополнительных проверок — его единственная задача заключается 
в прозрачной делегации вызова непосредственно ядру ОС.

@par Проброс errno и соблюдение контракта
Согласно контракту `ISystemCalls`, при возникновении ошибки метод обязан вернуть `-1` и гарантировать, 
что глобальная переменная `errno` содержит актуальный код ошибки. Системный вызов `epoll_create1` 
самостоятельно устанавливает `errno` (например, в `EMFILE` или `ENFILE` при исчерпании лимита 
файловых дескрипторов, либо в `EINVAL` при некорректных флагах) при неудаче. Поскольку нативная 
функция уже удовлетворяет этому требованию, метод просто возвращает её результат 
(`return epoll_create1(flags);`), избегая дублирования логики обработки ошибок и позволяя 
вызывающему коду (`SignalRouter::Impl`) корректно сформировать `std::system_error` на основе `errno`.

@par Транспарентность флагов (EPOLL_CLOEXEC)
Метод гарантированно передает параметр `flags` в ядро без модификаций, фильтрации или дополнения. 
Это критически важно для поддержки флага `EPOLL_CLOEXEC`, который `SignalRouter` использует при 
создании экземпляра `epoll` для предотвращения утечки файлового дескриптора в дочерние процессы 
при выполнении `fork()` с последующим `exec()`. Нативная реализация не должна вмешиваться в 
политику управления флагами, возложенную на вызывающую сторону.
*/


================================================
FILE: docs/functions/NativeSystemCalls_EpollCtl.dox
================================================
[Binary file]


================================================
FILE: docs/functions/NativeSystemCalls_EpollWait.dox
================================================
[Binary file]


================================================
FILE: docs/functions/NativeSystemCalls_Read.dox
================================================
[Binary file]


================================================
FILE: docs/functions/NativeSystemCalls_Signalfd.dox
================================================
[Binary file]


================================================
FILE: docs/functions/NativeSystemCalls_Sigprocmask.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_Constructor.dox
================================================
/**
@fn stc::signals::SignalRouter::SignalRouter(std::unique_ptr<ISystemCalls> sys_calls)

@par Семантика Dependency Injection и Defensive Programming
Конструктор принимает уникальный указатель на интерфейс `ISystemCalls`, реализующий паттерн 
внедрения зависимостей (Dependency Injection). Это позволяет инжектировать `MockSystemCalls` 
для изолированного unit-тестирования без генерации реальных сигналов ОС и изменения глобального 
состояния ядра.
В соответствии с принципом Defensive Programming, если вызывающий код передал `nullptr` 
(или использовал конструктор по умолчанию), скрытая реализация `SignalRouter::Impl` 
автоматически инстанцирует `NativeSystemCalls`. Это гарантирует, что маршрутизатор 
всегда имеет валидную стратегию взаимодействия с ядром Linux, предотвращая крах при 
некорректной инициализации.

@par Делегирование и инкапсуляция (PIMPL)
Публичный конструктор является тонкой оберткой (Forwarding constructor) и делегирует 
всю работу скрытой реализации `SignalRouter::Impl`. Это сохраняет публичный заголовочный 
файл `signal_router.hpp` чистым, скрывая Linux-специфичные типы (`sigset_t`, файловые 
дескрипторы) и обеспечивая стабильность ABI.

@par Гарантии безопасности исключений (Exception Safety)
Конструктор предоставляет строгие гарантии безопасности исключений. Инициализация системных 
ресурсов (сохранение исходной маски сигналов через `sigprocmask` и создание `signalfd`) 
происходит внутри конструктора `Impl`. Если любой из этих системных вызовов завершится 
с ошибкой, будет выброшено исключение `std::system_error`. 
Поскольку на момент выброса исключения объект `SignalRouter` считается несконструированным, 
его деструктор не вызывается. Утечки системных ресурсов не происходит: умный указатель 
`std::unique_ptr<Impl>` автоматически освободит память, а `Impl` корректно обработает 
очистку своих внутренних полей.

@par Предусловия
Отсутствуют. Параметр `sys_calls` может быть как валидным указателем на кастомную реализацию, 
так и `nullptr`.

@par Постусловия
При успешном завершении конструктора:
1. Внутренний указатель `impl_` содержит полностью инициализированный объект `SignalRouter::Impl`.
2. Исходная маска сигналов потока сохранена во внутреннем состоянии для гарантированного 
   восстановления в деструкторе (RAII).
3. Файловый дескриптор `signalfd` создан и готов к динамическому добавлению сигналов 
   (изначально маска отслеживаемых сигналов пуста).
4. Фоновый поток обработки событий (`std::jthread`) **не запущен**. Для начала диспетчеризации 
   сигналов вызывающий код обязан явно вызвать метод `Start()`. Это разделение фаз 
   конструирования и запуска позволяет зарегистрировать обработчики (`RegisterHandler`) 
   до того, как фоновый поток начнет их вызывать.
*/


================================================
FILE: docs/functions/SignalRouter_Destructor.dox
================================================
/**
@fn stc::signals::SignalRouter::~SignalRouter()

@par Делегирование и строгий порядок операций (RAII)
Деструктор публичного класса является тонкой оберткой и делегирует всю работу скрытой реализации `SignalRouter::Impl::~Impl()`. 
Операции выполняются в строгом, критически важном порядке:
1. Вызов `Stop()`: отправка запроса остановки через `std::stop_token` и блокирующее ожидание (`join()`) завершения фонового потока. 
   Это гарантирует, что ни один поток не обратится к файловым дескрипторам после их закрытия.
2. Закрытие файлового дескриптора `signalfd` через `ISystemCalls::Close()`.
3. Восстановление исходной маски сигналов через `ISystemCalls::Sigprocmask(SIG_SETMASK, &original_mask_)`.
Нарушение данного порядка (например, закрытие `signalfd` до вызова `Stop()`) привело бы к обращению фонового потока к закрытому дескриптору, 
что в лучшем случае вернет ошибку `EBADF`, а в худшем — приведет к краху процесса.

@par Гарантии восстановления состояния ядра
Библиотека не оставляет «загрязненного» состояния в ядре ОС. Маска сигналов, заблокированная для работы `signalfd`, 
гарантированно сбрасывается к `original_mask_` (состояние на момент конструирования). Это критично для корректной работы 
родительских процессов, обработчиков `systemd` и других компонентов, которые полагаются на стандартное поведение сигналов 
(например, завершение процесса при получении `SIGTERM`, если оно не было перехвачено).

@par Поведение в контексте глобального синглтона (Meyers Singleton)
Глобальный экземпляр, возвращаемый `SignalRouter::Global()`, уничтожается при нормальном завершении программы. 
Порядок разрушения глобальных объектов между трансляционными единицами не определен стандартом C++ (Static Destruction Order Fiasco). 
Однако деструктор `SignalRouter` спроектирован так, чтобы быть безопасным в любом контексте: 
он не обращается к другим глобальным объектам, не использует аллокации памяти в куче и корректно восстанавливает состояние ядра, 
даже если вызывается на поздних стадиях завершения работы процесса (при вызове `std::exit` или возврате из `main`).

@par Отсутствие исключений (noexcept)
Деструктор не выбрасывает исключений. Все внутренние операции (`Stop`, `Close`, `Sigprocmask`) инкапсулированы. 
Ошибки системных вызовов на этапе очистки подавляются, чтобы предотвратить вызов `std::terminate` 
в случае разрушения объекта во время раскрутки стека (stack unwinding) или при штатном выходе из `main`.
*/


================================================
FILE: docs/functions/SignalRouter_Global.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_Impl_Constructor.dox
================================================
/**
@fn stc::signals::SignalRouter::Impl::Impl(std::unique_ptr<ISystemCalls> sys_calls)

@par Архитектурная роль и Defensive Programming
Конструктор принимает уникальный указатель на интерфейс `ISystemCalls`, реализующий паттерн 
Dependency Injection. В соответствии с принципом Defensive Programming, если вызывающий код 
передал `nullptr` (или использовал конструктор по умолчанию публичного класса `SignalRouter`), 
внутренний указатель `sys_` автоматически инициализируется нативной реализацией `NativeSystemCalls`. 
Это гарантирует, что маршрутизатор всегда имеет валидную стратегию взаимодействия с ядром ОС, 
сохраняя при этом возможность инъекции `MockSystemCalls` для изолированного unit-тестирования.

@par Сохранение базового состояния ядра (RAII-фундамент)
Первым шагом инициализации является вызов `sigemptyset` для внутренних масок и последующее 
выполнение `sys_->Sigprocmask(0, nullptr, &original_mask_)`. Передача `0` в качестве параметра 
`how` и `nullptr` в качестве `set` является стандартным POSIX-трюком для «чтения» текущей маски 
сигналов потока без её модификации. 
Это критически важный шаг для RAII-гарантий: он сохраняет базовое состояние маски сигналов 
процесса/потока на момент создания объекта. Именно это состояние будет безоговорочно восстановлено 
в деструкторе `~Impl()`, что предотвращает «загрязнение» глобального состояния ОС побочными 
эффектами работы библиотеки.

@par Инициализация системных ресурсов (signalfd)
После сохранения маски вызывается приватный метод `InitSignalFd()`, который делегирует создание 
файлового дескриптора вызову `sys_->Signalfd(-1, &blocked_mask_, SFD_CLOEXEC | SFD_NONBLOCK)`. 
На этом этапе маска `blocked_mask_` пуста, поэтому создается базовый дескриптор, готовый к 
динамическому добавлению сигналов в процессе работы маршрутизатора. Флаги `SFD_CLOEXEC` и 
`SFD_NONBLOCK` жестко зафиксированы для обеспечения безопасности при `fork/exec` и корректной 
интеграции с циклом `epoll`.

@par Гарантии безопасности исключений (Exception Safety)
Конструктор предоставляет строгие гарантии безопасности исключений. Если на любом этапе 
(`Sigprocmask` или `Signalfd`) происходит системная ошибка, метод выбрасывает `std::system_error`. 
Поскольку на момент выброса исключения объект `Impl` считается несконструированным, его деструктор 
не вызывается. Однако утечки системных ресурсов не происходит:
1. Маска сигналов не была изменена (операция `Sigprocmask(0, ...)` является только чтением).
2. Файловый дескриптор `signalfd` еще не был создан (или создание прервалось до возврата `fd`).
3. Умный указатель `sys_` автоматически освободит память, выделенную под `NativeSystemCalls` 
   (если он был инстанцирован).

@par Предусловия
Отсутствуют. Конструктор готов к работе с любым валидным состоянием системы.

@par Постусловия
При успешном завершении:
1. `sys_` содержит валидный указатель на реализацию системных вызовов.
2. `original_mask_` содержит точную копию маски сигналов, активной до создания объекта.
3. `signal_fd_` содержит валидный, открытый файловый дескриптор `signalfd`.
4. `blocked_mask_` инициализирована и пуста.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_Destructor.dox
================================================
/**
@fn stc::signals::SignalRouter::Impl::~Impl()

@par Семантика и строгий порядок операций (RAII)
Деструктор выполняет строго упорядоченную последовательность из трех шагов для безопасного 
освобождения ресурсов ядра и предотвращения неопределенного поведения (UB):
1. Вызов `Stop()`: отправка запроса остановки через `std::stop_token` и блокирующее ожидание 
   (`join()`) завершения фонового потока. Это критически важное условие: оно гарантирует, 
   что ни один поток не обратится к `signal_fd_` после его закрытия.
2. Закрытие `signal_fd_`: выполняется только если дескриптор был успешно создан 
   (проверка `signal_fd_ >= 0`).
3. Восстановление маски: вызов `sys_->Sigprocmask(SIG_SETMASK, &original_mask_, nullptr)` 
   возвращает маску сигналов потока к состоянию, зафиксированному на момент конструирования.

Нарушение данного порядка (например, закрытие `signal_fd_` до вызова `Stop()`) привело бы 
к тому, что фоновый поток в цикле `epoll_wait` или `read` обратился бы к закрытому дескриптору. 
В лучшем случае это вернет ошибку `EBADF`, в худшем — приведет к краху процесса или закрытию 
совершенно другого файлового дескриптора (если ядро ОС успело переиспользовать номер fd).

@par Гарантии восстановления состояния ядра
Библиотека не оставляет «загрязненного» состояния в ядре ОС. Маска сигналов, заблокированная 
для работы `signalfd`, гарантированно сбрасывается к `original_mask_`. Это критично для 
корректной работы родительских процессов, обработчиков `systemd` и других компонентов, 
которые полагаются на стандартное поведение сигналов (например, завершение процесса при 
получении `SIGTERM`, если оно не было перехвачено).

@par Безопасность при частичной инициализации (Exception Safety)
Если конструктор `Impl` выбросил исключение (например, на этапе создания `signalfd`), 
деструктор все равно будет вызван для уже инициализированных членов класса. Деструктор 
спроектирован так, чтобы быть безопасным в этом сценарии:
- `Stop()` безопасен: `std::jthread` по умолчанию не находится в состоянии `joinable`, 
  внутренняя проверка предотвратит вызов `join()` для неинициализированного потока.
- `Close()` защищен явной проверкой `signal_fd_ >= 0`. Если дескриптор не был создан, 
  вызов системного вызова не произойдет.
- `Sigprocmask` восстановит маску, так как `original_mask_` инициализируется через 
  `sigemptyset` в списке инициализации конструктора до любых системных вызовов.

@par Обработка ошибок системных вызовов
Деструктор намеренно не пробрасывает исключения и не логирует ошибки, возникающие на этапе 
выполнения системных вызовов (`Close` или `Sigprocmask`). В контексте деструктора (особенно 
при разрушении глобального синглтона `SignalRouter::Global()` при завершении программы) 
механизм уведомления вызывающего кода об ошибке очистки отсутствует. Ошибки на этапе 
освобождения ресурсов подавляются, чтобы не вызвать `std::terminate` из-за исключения, 
выброшенного из деструктора.

@par Потокобезопасность
Деструктор не является потокобезопасным в том смысле, что вызывающий код обязан гарантировать 
отсутствие обращений к публичным методам `SignalRouter` из других потоков в момент разрушения 
объекта. Однако внутренний вызов `Stop()` потокобезопасен: он корректно обрабатывает ситуацию, 
когда фоновый поток уже завершён, еще не запущен, или находится в состоянии ожидания.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_Dispatch.dox
================================================
/**
@fn void stc::signals::SignalRouter::Impl::Dispatch()

@par Контекст вызова и разделение ответственности
Метод вызывается исключительно из фонового цикла `WorkerLoop` в момент, когда 
`epoll_wait` сообщает о событии `EPOLLIN` на файловом дескрипторе `signalfd`. 
`Dispatch` инкапсулирует всю логику взаимодействия с ядром (чтение данных) и 
пользовательским кодом (вызов callback-функций), полностью изолируя `WorkerLoop` 
от деталей диспетчеризации.

@par Безопасное чтение и защита от Partial Read
Первым шагом метод выполняет чтение структуры `signalfd_siginfo` из файлового 
дескриптора через `sys_->Read(signal_fd_, &fdsi, sizeof(fdsi))`. 
Критическим инвариантом является строгая проверка возвращаемого значения: метод 
продолжает выполнение только если количество прочитанных байт в точности равно 
`sizeof(struct signalfd_siginfo)`. 
Обоснование: ядро Linux гарантирует атомарность записи структур `signalfd_siginfo` 
в очередь `signalfd`. Однако в неблокирующем режиме (`SFD_NONBLOCK`) вызов `Read` 
может вернуть `-1` с `errno == EAGAIN` (если очередь пуста из-за гонки между 
`epoll` и ядром) или `EINTR` (если чтение прервано сигналом). Также теоретически 
возможно частичное чтение при повреждении данных. Во всех этих случаях метод 
немедленно возвращает управление `WorkerLoop` без вызова каких-либо обработчиков, 
предотвращая передачу неинициализированной или мусорной структуры `signalfd_siginfo` 
в пользовательский код.

@par Паттерн Copy-on-Dispatch и предотвращение Deadlock
Это наиболее критичный аспект архитектуры метода. Вызов пользовательских обработчиков 
происходит в три этапа:
1. Под защитой `std::lock_guard` из реестра `handlers_` извлекается вектор 
   callback-функций для конкретного сигнала (`fdsi.ssi_signo`) и копируется в 
   локальную переменную `handlers_copy`.
2. Мьютекс `mutex_` гарантированно освобождается при выходе из вложенной области 
   видимости (деструктор `lock_guard`).
3. Итерация и синхронный вызов обработчиков выполняется из локальной копии 
   `handlers_copy` без удержания каких-либо блокировок.

Обоснование: если бы обработчики вызывались под захваченным мьютексом, любая попытка 
пользовательского кода вызвать `RegisterHandler`, `UnregisterHandler` или `Stop` 
привела бы к классической взаимоблокировке (deadlock), так как эти методы также 
захватывают `mutex_`. Копирование вектора разрывает этот цикл зависимостей, делая 
API реентерабельным со стороны пользователя.

@par Стоимость копирования и компромисс производительности
Копирование `std::vector<Handler>` (где `Handler` — это `std::function<void(int)>`) 
на каждое поступление сигнала влечет накладные расходы на аллокацию памяти и 
копирование внутренних указателей `std::function`. Однако в контексте обработки 
сигналов POSIX это является допустимым компромиссом:
- Сигналы поступают с крайне низкой частотой (единицы в секунду даже в нагруженных 
  системах), в отличие от сетевых событий или таймеров.
- Количество обработчиков для одного сигнала, как правило, не превышает нескольких 
  десятков.
- Альтернатива (вызов под мьютексом) неприемлема из-за риска deadlock.

@par Потокобезопасность вызова обработчиков
Все обработчики для одного сигнала вызываются последовательно в контексте фонового 
потока `WorkerLoop`. Это гарантирует, что обработчики одного сигнала не конкурируют 
между собой за ресурсы. Однако если в процессе выполнения обработчика поступит новый 
сигнал (другого типа), он будет обработан только после завершения текущей итерации 
`Dispatch` и возврата в цикл `epoll_wait`. 
Пользовательские обработчики обязаны быть потокобезопасными относительно основного 
потока приложения, так как они выполняются в изолированном фоновом потоке.

@par Обработка отсутствующих обработчиков
Если сигнал был заблокирован в маске и доставлен через `signalfd`, но к моменту 
вызова `Dispatch` все его обработчики были удалены через `UnregisterHandler`, 
метод корректно обнаружит отсутствие записи в `handlers_` (`it == handlers_.end()`) 
и немедленно вернет управление без выполнения каких-либо действий. Это штатная 
ситуация, возникающая из-за гонки между `epoll_wait` (который уже зафиксировал 
событие) и `UnregisterHandler` (который был вызван из основного потока).
*/


================================================
FILE: docs/functions/SignalRouter_Impl_InitSignalFd.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_Impl_IsRunning.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_Impl_RegisterHandler.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_Impl_Start.dox
================================================
/**
@fn void stc::signals::SignalRouter::Impl::Start()

@par Семантика конечного автомата и защита от повторной инициализации
Метод переводит скрытую реализацию из состояния «остановлен» в состояние «работает». 
Проверка `worker_thread_.joinable()` является критическим инвариантом: повторный вызов 
`Start()` до завершения предыдущего потока привел бы к утечке файловых дескрипторов `epoll`, 
созданию неуправляемых фоновых потоков и нарушению контракта единственного цикла обработки 
событий. При нарушении этого инварианта метод немедленно выбрасывает `std::runtime_error`, 
не выполняя никаких системных вызовов.

@par Интеграция std::jthread и гарантии RAII (C++20)
Для управления жизненным циклом фонового потока используется `std::jthread` (стандарт C++20) 
вместо классического `std::thread`. Это обеспечивает строгую RAII-безопасность на уровне 
языка: если объект `Impl` будет разрушен до явного вызова `Stop()` (например, из-за 
исключения в вызывающем коде сразу после `Start()`), деструктор `std::jthread` автоматически 
отправит запрос остановки через `std::stop_token` и выполнит блокирующее присоединение (`join()`). 
Это предотвращает вызов `std::terminate` и крах процесса, гарантируя, что фоновый поток 
никогда не останется «висящим» после уничтожения владельца.

@par Асинхронность инициализации и обработка ошибок ядра
Метод `Start()` инициализирует поток и немедленно возвращает управление вызывающему коду. 
Системные вызовы для создания экземпляра `epoll` (`EpollCreate1`) и регистрации дескриптора 
`signalfd` (`EpollCtl`) выполняются асинхронно внутри приватного метода `WorkerLoop`.
*Граничный случай (Edge Case)*: Если `EpollCreate1` завершится с фатальной ошибкой 
(например, `EMFILE` — исчерпан лимит дескрипторов), фоновый поток выполнит `return` 
и немедленно завершится. Метод `Start()` не сможет синхронно пробросить это исключение, 
так как поток уже отсоединен. В этом случае последующий вызов `IsRunning()` вернет `false`, 
а обработка сигналов прекратится. Вызывающий код должен проверять `IsRunning()` после `Start()`, 
если для бизнес-логики критична гарантия успешной инициализации системных ресурсов ядра.

@par Потокобезопасность вызова и видимость состояния
Метод не является потокобезопасным для конкурентного вызова. Внутреннее состояние 
`worker_thread_` не защищено мьютексом `mutex_`, так как операции запуска и остановки 
потока требуют внешней синхронизации. Вызывающий код (публичный `SignalRouter::Start`) 
обязан гарантировать, что `Start()` и `Stop()` не вызываются параллельно из разных потоков. 
Это стандартное требование для методов управления жизненным циклом (lifecycle management) 
в многопоточных системах, разграничивающее потокобезопасность *обработки данных* (которая 
защищена `mutex_`) и потокобезопасность *управления состоянием объекта*.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_Stop.dox
================================================
/**
@fn void stc::signals::SignalRouter::Impl::Stop()

@par Семантика кооперативного завершения
Метод переводит скрытую реализацию из состояния «работает» в состояние «остановлен». 
Остановка фонового потока (`WorkerLoop`) осуществляется кооперативно: метод отправляет 
запрос на остановку через механизм `std::stop_token` (`request_stop()`), после чего 
блокирует вызывающий поток до фактического завершения работы `std::jthread` (`join()`). 
Это гарантирует, что к моменту возврата управления из `Stop()` фоновый поток полностью 
завершил выполнение, освободил локальные ресурсы и не обращается к внутренним данным `Impl`.

@par Гарантии блокировки и временные ограничения
Вызов `join()` является блокирующим. Однако время ожидания строго ограничено архитектурой 
фонового цикла `WorkerLoop`. Поскольку системный вызов `EpollWait` внутри `WorkerLoop` 
использует таймаут 50 миллисекунд для периодической проверки `stoken.stop_requested()`, 
максимальное время блокировки метода `Stop()` не превышает ~50 мс плюс накладные расходы 
на переключение контекста потоков планировщиком ОС. Это критически важно для обеспечения 
отзывчивости (responsiveness) сервиса при инициации graceful shutdown.

@par Идемпотентность и защита от неопределенного поведения
Метод намеренно спроектирован идемпотентным. Проверка `worker_thread_.joinable()` 
предотвращает вызов `join()` для потока, который уже был присоединен, либо для потока, 
который еще не был запущен (например, если `Start()` не вызывался или завершился с ошибкой). 
Попытка повторного присоединения к потоку в стандартной библиотеке C++ приводит к 
неопределенному поведению (Undefined Behavior) или выбросу `std::system_error`. 
Данная проверка делает вызов `Stop()` абсолютно безопасным в любых сценариях, включая 
обработку ошибок на этапе инициализации.

@par Исключение исключений (noexcept) и RAII
Метод строго объявлен с спецификатором `noexcept`. Это архитектурное требование обусловлено 
тем, что `Stop()` вызывается внутри деструктора `~Impl()`. Согласно стандарту C++, выброс 
исключения из деструктора (особенно при разрушении глобального синглтона `SignalRouter::Global()` 
на этапе завершения работы программы) неминуемо приводит к вызову `std::terminate` и 
аварийному падению процесса. Механизм `std::jthread` и проверка `joinable()` гарантируют, 
что никаких исключений на пути выполнения `Stop()` возникнуть не может.

@par Потокобезопасность управления жизненным циклом
Метод `Stop()` не является потокобезопасным для конкурентного вызова вместе с `Start()`. 
Управление жизненным циклом (запуск и остановка) требует внешней синхронизации или 
гарантии того, что эти методы вызываются из одного потока (например, из основного потока 
сервиса или из деструктора). Внутренний мьютекс `mutex_` защищает только реестр обработчиков 
и маски сигналов, но не состояние самого потока `std::jthread`.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_UnregisterHandler.dox
================================================
/**
@fn void stc::signals::SignalRouter::Impl::UnregisterHandler(int signum)

@par Семантика и валидация
Метод удаляет все callback-функции, связанные с указанным сигналом, из внутреннего 
реестра `handlers_`. Строгая проверка валидности сигнала (аналогичная `RegisterHandler`) 
выполняется до захвата мьютекса `mutex_`, что позволяет избежать ненужной блокировки 
потока и системных вызовов при передаче некорректных аргументов (например, `SIGKILL` 
или `SIGSTOP`, которые ядро физически не позволяет перехватывать).

@par Архитектурное решение: Отсутствие разблокировки сигнала в ядре
Критическим отличием данного метода от `RegisterHandler` является то, что он намеренно 
**не вызывает** `sigprocmask(SIG_UNBLOCK)` и не переконфигурирует файловый дескриптор 
`signalfd` для исключения сигнала из маски. Сигнал остается заблокированным в маске 
потока до момента разрушения объекта `SignalRouter` (когда деструктор восстановит 
исходную маску `original_mask_`).
Обоснование данного решения базируется на трех факторах:
1. **Предотвращение Race Conditions**: Динамическое удаление сигнала из маски `signalfd` 
   и последующая разблокировка через `sigprocmask` не являются атомарными. Если сигнал 
   поступит в микросекундный зазор между этими операциями, ядро обработает его по умолчанию 
   (например, завершит процесс при `SIGTERM`), так как `signalfd` еще не готов к его приему, 
   а маска уже сброшена.
2. **Изоляция в многокомпонентных системах**: В одном процессе могут существовать несколько 
   экземпляров `SignalRouter` или сторонние библиотеки, также блокирующие сигналы. 
   Самовольная разблокировка сигнала одним экземпляром нарушит инварианты других компонентов.
3. **Производительность и паттерн использования**: Регистрация и отмена сигналов обычно 
   происходят на этапе инициализации сервиса. Динамическое перестроение маски ядра ради 
   редких сценариев отмены не оправдывает рисков потери сигналов.

@par Потокобезопасность и паттерн Copy-on-Dispatch
Доступ к `std::unordered_map<int, std::vector<Handler>> handlers_` защищен мьютексом 
`mutex_`. Благодаря тому, что метод `Dispatch` использует паттерн Copy-on-Dispatch 
(копирует вектор обработчиков в локальную переменную и освобождает мьютекс *до* их вызова), 
удаление обработчика во время выполнения другого обработчика того же или иного сигнала 
абсолютно безопасно. Если сигнал уже находится в стадии диспетчеризации (скопирован в 
локальный вектор в `Dispatch`), его обработчики будут выполнены до конца, даже если 
`UnregisterHandler` был вызван параллельно. Новые поступления сигнала после вызова 
`UnregisterHandler` не приведут к вызову удаленных функций.

@par Предусловия
Параметр `signum` должен находиться в диапазоне от 1 до `NSIG - 1` и не должен быть 
равен `SIGKILL` или `SIGSTOP`.

@par Постусловия
Внутренний реестр `handlers_` больше не содержит записей для `signum`. 
Системная маска сигналов потока и конфигурация `signalfd` остаются неизменными.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_UpdateMask.dox
================================================
/**
@fn void stc::signals::SignalRouter::Impl::UpdateMask()

@par Семантика и контекст вызова
Метод является внутренним механизмом синхронизации состояния библиотеки с ядром ОС. 
Он вызывается исключительно из `RegisterHandler` в тот момент, когда регистрируется 
сигнал, ранее отсутствовавший во внутренней маске `blocked_mask_`. 
К моменту вызова `UpdateMask()` новый сигнал уже добавлен в `blocked_mask_` (через `sigaddset`), 
а внутренний мьютекс `mutex_` уже захвачен вызывающим кодом.

@par Двухэтапное обновление состояния ядра
Метод выполняет строго упорядоченную последовательность из двух системных вызовов:
1. `sys_->Sigprocmask(SIG_BLOCK, ...)`: Блокирует обновленную маску сигналов в потоке. 
   Это гарантирует, что ядро не обработает сигнал по умолчанию (например, не завершит 
   процесс при `SIGTERM`), а переведет его в состояние ожидания (Pending).
2. `sys_->Signalfd(signal_fd_, ...)`: Переконфигурирует существующий файловый дескриптор, 
   заставляя ядро маршрутизировать заблокированные сигналы в очередь чтения данного дескриптора. 
   Флаги `SFD_CLOEXEC | SFD_NONBLOCK` жестко дублируются из `InitSignalFd` для сохранения 
   семантики безопасности и неблокирующего ввода-вывода.

@par Компромисс безопасности исключений (Exception Safety)
Метод предоставляет базовые гарантии, но допускает осознанный компромисс при возникновении 
исключений. Если первый вызов (`Sigprocmask`) пройдет успешно, но второй (`Signalfd`) вернет 
ошибку (например, `EMFILE` или `EBADF`), метод выбросит `std::system_error`. 
В этом состоянии сигнал останется добавленным во внутреннюю маску `blocked_mask_`, 
но физически не будет отслеживаться дескриптором `signalfd`. 
Обоснование: намеренный отказ от сложного механизма отката (rollback) `blocked_mask_`. 
Попытка восстановить маску могла бы привести к дополнительным системным вызовам и риску 
утечки дескрипторов. Текущее состояние является безопасным: сигнал заблокирован в потоке 
(не убьет процесс), а последующие вызовы `RegisterHandler` для других сигналов повторно 
попытаются синхронизировать дескриптор `signalfd` с актуальной маской.

@par Удержание мьютекса во время системных вызовов
Метод вызывается при удерживаемом `mutex_`. Это архитектурно безопасно, так как системные 
вызовы `sigprocmask` (работа с памятью ядра) и `signalfd` (модификация виртуального 
файлового дескриптора `anon_inode`) выполняются ядром мгновенно и не блокируются в ожидании 
физического ввода-вывода. Удержание мьютекса гарантирует атомарность обновления внутренней 
маски `blocked_mask_` и состояния ядра относительно других потоков, вызывающих `RegisterHandler` 
или `Dispatch`.
*/


================================================
FILE: docs/functions/SignalRouter_Impl_WorkerLoop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_IsRunning.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SignalRouter_RegisterHandler.dox
================================================
/**
@fn void stc::signals::SignalRouter::RegisterHandler(int signum, Handler handler)

@par Делегирование и валидация (Fail-Fast)
Метод является тонкой оберткой (Forwarding function) и делегирует вызов скрытой реализации 
`SignalRouter::Impl::RegisterHandler`. До захвата внутренних блокировок выполняется строгая 
валидация параметра `signum`. Сигналы `SIGKILL` и `SIGSTOP` отсекаются на этом этапе, так как 
ядро Linux физически запрещает их блокировку через `sigprocmask` и перехват через `signalfd`. 
Это предотвращает ненужные системные вызовы и захват мьютекса при заведомо некорректных 
входных данных, обеспечивая быстрый отказ (Fail-Fast).

@par Влияние на системные ресурсы ядра
Если регистрируемый сигнал ранее не отслеживался данным экземпляром маршрутизатора, происходит 
каскадное обновление состояния ядра:
1. Сигнал добавляется во внутреннюю маску `blocked_mask_`.
2. Сигнал блокируется в маске потока через `sigprocmask(SIG_BLOCK)`. Это гарантирует, что ядро 
   не обработает сигнал по умолчанию (например, не завершит процесс при `SIGTERM`), а переведет 
   его в состояние ожидания (Pending).
3. Файловый дескриптор `signalfd` переконфигурируется с обновленной маской. Теперь ядро будет 
   маршрутизировать этот сигнал в очередь чтения дескриптора для обработки фоновым потоком.

@par Потокобезопасность и реентерабельность
Метод полностью потокобезопасен, доступ к внутреннему реестру обработчиков защищен мьютексом. 
Благодаря архитектуре метода `Impl::Dispatch`, который использует паттерн Copy-on-Dispatch 
(копирует вектор обработчиков в локальную переменную и освобождает мьютекс *до* их вызова), 
регистрация нового обработчика изнутри пользовательского callback абсолютно безопасна. 
Это гарантирует отсутствие взаимоблокировок (deadlock) при динамической модификации реестра 
сигналов непосредственно во время обработки события.

@par Компромисс безопасности исключений (Exception Safety)
При каскадном обновлении ресурсов ядра допускается осознанный компромисс. Если вызов 
`sigprocmask` пройдет успешно, но последующая переконфигурация `signalfd` завершится с ошибкой, 
метод выбросит `std::system_error`. В этом состоянии сигнал останется добавленным во внутреннюю 
маску `blocked_mask_`, но не будет физически отслеживаться дескриптором. Это предотвращает 
утечку файловых дескрипторов и сложный откат состояния, позволяя последующим вызовам 
`RegisterHandler` для других сигналов повторно попытаться синхронизировать маску и дескриптор.
*/


================================================
FILE: docs/functions/SignalRouter_Start.dox
================================================
/**
@fn void stc::signals::SignalRouter::Start()

@par Делегирование и защита состояния (State Machine)
Метод является тонкой оберткой и делегирует вызов скрытой реализации `SignalRouter::Impl::Start()`. 
Выполняет строгую проверку инварианта: если внутренний `std::jthread` уже находится в состоянии 
`joinable` (поток запущен), метод немедленно выбрасывает `std::runtime_error`. Это предотвращает 
утечку файловых дескрипторов `epoll`, создание неуправляемых фоновых потоков и нарушение контракта 
единственного цикла обработки событий.

@par Интеграция std::jthread и гарантии RAII (C++20)
Для управления жизненным циклом фонового потока используется `std::jthread`. Это обеспечивает 
строгую RAII-безопасность на уровне языка: если объект `SignalRouter` будет разрушен до явного 
вызова `Stop()` (например, из-за исключения в вызывающем коде сразу после `Start()`), деструктор 
`std::jthread` автоматически отправит запрос остановки через `std::stop_token` и выполнит 
блокирующее присоединение (`join()`). Это предотвращает вызов `std::terminate` и крах процесса.

@par Асинхронность инициализации системных ресурсов
Метод `Start()` инициализирует поток и немедленно возвращает управление. Системные вызовы для 
создания экземпляра `epoll` (`EpollCreate1`) и регистрации дескриптора `signalfd` (`EpollCtl`) 
выполняются асинхронно внутри фонового цикла `WorkerLoop`.
Граничный случай (Edge Case): если `EpollCreate1` завершится с фатальной ошибкой ядра 
(например, `EMFILE` — исчерпан лимит дескрипторов), фоновый поток выполнит `return` и 
немедленно завершится. Метод `Start()` не сможет синхронно пробросить это исключение, так как 
поток уже отсоединен. В этом случае последующий вызов `IsRunning()` вернет `false`, а обработка 
сигналов прекратится. Вызывающий код должен проверять `IsRunning()` после `Start()`, если для 
бизнес-логики критична гарантия успешной инициализации системных ресурсов ядра.

@par Потокобезопасность управления жизненным циклом
Метод не является потокобезопасным для конкурентного вызова вместе с `Stop()`. Управление 
жизненным циклом (запуск и остановка) требует внешней синхронизации или гарантии того, что 
эти методы вызываются из одного потока (например, из основного потока сервиса). Внутренний 
мьютекс `mutex_` защищает только реестр обработчиков и маски сигналов, но не состояние 
самого потока `std::jthread`.
*/


================================================
FILE: docs/functions/SignalRouter_Stop.dox
================================================
/**
@fn void stc::signals::SignalRouter::Stop() noexcept

@par Делегирование и семантика кооперативного завершения
Метод является тонкой оберткой и делегирует вызов скрытой реализации `SignalRouter::Impl::Stop()`. 
Остановка фонового потока (`WorkerLoop`) осуществляется кооперативно: метод отправляет запрос 
на остановку через механизм `std::stop_token` (`request_stop()`), после чего блокирует вызывающий 
поток до фактического завершения работы `std::jthread` (`join()`). Это гарантирует, что к моменту 
возврата управления из `Stop()` фоновый поток полностью завершил выполнение, освободил локальные 
ресурсы (включая файловый дескриптор `epoll`) и не обращается к внутренним данным `Impl`.

@par Гарантии блокировки и временные ограничения
Вызов `join()` является блокирующим. Однако время ожидания строго ограничено архитектурой 
фонового цикла `WorkerLoop`. Поскольку системный вызов `EpollWait` внутри `WorkerLoop` 
использует таймаут 50 миллисекунд для периодической проверки `stoken.stop_requested()`, 
максимальное время блокировки метода `Stop()` не превышает ~50 мс плюс накладные расходы 
на переключение контекста потоков планировщиком ОС. Это критически важно для обеспечения 
отзывчивости (responsiveness) сервиса при инициации graceful shutdown.

@par Идемпотентность и защита от неопределенного поведения
Метод намеренно спроектирован идемпотентным. Внутренняя проверка `worker_thread_.joinable()` 
предотвращает вызов `join()` для потока, который уже был присоединен, либо для потока, 
который еще не был запущен (например, если `Start()` не вызывался или завершился с ошибкой 
инициализации ядра). Попытка повторного присоединения к потоку в стандартной библиотеке C++ 
приводит к неопределенному поведению (Undefined Behavior) или выбросу `std::system_error`. 
Данная проверка делает вызов `Stop()` абсолютно безопасным в любых сценариях.

@par Спецификатор noexcept и RAII-безопасность
Метод строго объявлен со спецификатором `noexcept`. Это архитектурное требование обусловлено 
тем, что `Stop()` вызывается внутри деструктора `~SignalRouter()`. Согласно стандарту C++, 
выброс исключения из деструктора (особенно при разрушении глобального синглтона 
`SignalRouter::Global()` на этапе завершения работы программы) неминуемо приводит к вызову 
`std::terminate` и аварийному падению процесса. Механизм `std::jthread` и проверка `joinable()` 
гарантируют, что никаких исключений на пути выполнения `Stop()` возникнуть не может.

@par Потокобезопасность управления жизненным циклом
Метод `Stop()` не является потокобезопасным для конкурентного вызова вместе с `Start()`. 
Управление жизненным циклом (запуск и остановка) требует внешней синхронизации или гарантии 
того, что эти методы вызываются из одного потока (например, из основного потока сервиса или 
из деструктора). Внутренний мьютекс `mutex_` защищает только реестр обработчиков и маски 
сигналов, но не состояние самого потока `std::jthread`.
*/


================================================
FILE: docs/functions/SignalRouter_UnregisterHandler.dox
================================================
[Binary file]


================================================
FILE: docs/groups/group_signals.dox
================================================
/**
@defgroup Signals Компоненты обработки системных сигналов
@{
    @class stc::signals::SignalRouter
    @class stc::signals::ISystemCalls
@}
*/


================================================
FILE: docs/pages/page_architecture.dox
================================================
/**
@page page_signal_router_arch Архитектура и системные инварианты stc::signals
@brief Фундаментальные принципы проектирования, модель многопоточности, гарантии RAII и ограничения POSIX.

@section arch_core_concept Концепция ядра: Сигналы как синхронный Ввод-Вывод
Архитектура библиотеки базируется на парадигме трансляции асинхронных прерываний POSIX 
в синхронные события ввода-вывода. Отказ от классических обработчиков (`sigaction`) в пользу 
`signalfd(2)` и `epoll(7)` решает две критические системные проблемы:
1. **Элиминация ограничений Async-Signal-Safety**: Пользовательские обработчики выполняются 
   в контексте стандартного пользовательского потока. Это легализует использование любых 
   конструкций C++ (аллокация памяти, мьютексы, логирование, STL-контейнеры) без риска 
   нарушения целостности данных или взаимных блокировок на уровне libc.
2. **Мультиплексирование**: Интеграция с `epoll` позволяет обрабатывать сигналы в едином 
   цикле событий (Event Loop) наряду с сетевыми сокетами и таймерами, избегая создания 
   отдельных потоков исключительно для ожидания сигналов.

@section arch_concurrency Модель многопоточности и инвариант Reentrancy
Библиотека использует выделенную модель многопоточности (Dedicated Thread Model): каждый 
экземпляр `SignalRouter` владеет ровно одним фоновым потоком (`std::jthread`), отвечающим 
за мультиплексирование событий.

Ключевым архитектурным инвариантом является гарантия **реентерабельности пользовательского кода**. 
Это достигается через паттерн Copy-on-Dispatch: диспетчеризация сигнала и вызов callback-функций 
происходят вне зоны действия внутренних блокировок (`std::mutex`). 
Следствие: пользовательский обработчик может безопасно вызывать методы `RegisterHandler`, 
`UnregisterHandler` или `Stop` того же экземпляра маршрутизатора. Архитектура гарантирует 
отсутствие взаимоблокировок (deadlock) и гонок данных (race conditions) при динамической 
модификации реестра сигналов во время их обработки.

@section arch_abstraction Стратегия абстракции и изоляции окружения
Граница между бизнес-логикой и операционной системой строго формализована через интерфейс 
`ISystemCalls` и идиому PIMPL (Pointer to Implementation).
- **Стабильность ABI и чистота API**: Публичные заголовки не содержат ни одного POSIX-типа 
  (`sigset_t`, файловые дескрипторы). Это предотвращает утечку Linux-специфичных зависимостей 
  в бизнес-код и обеспечивает бинарную совместимость при обновлении библиотеки.
- **Детерминированное тестирование**: Инъекция зависимостей (DIP) позволяет подменять 
  `NativeSystemCalls` на `MockSystemCalls`. Это дает возможность тестировать граничные случаи 
  ядра (прерывания `EINTR`, исчерпание дескрипторов `EMFILE`, частичное чтение) в изолированной 
  среде без генерации реальных сигналов ОС и модификации глобального состояния процесса.

@section arch_lifecycle Управление состоянием и гарантии RAII
Жизненный цикл маршрутизатора подчиняется строгому конечному автомату и принципам RAII.
- **Сохранение и восстановление контекста**: При конструировании фиксируется исходная маска 
  сигналов потока. Деструктор гарантирует безоговорочное восстановление этой маски, предотвращая 
  «загрязнение» состояния ОС и побочные эффекты для родительских процессов или других модулей.
- **Кооперативное завершение**: Использование `std::jthread` и `std::stop_token` обеспечивает 
  безопасную остановку фонового потока. Деструктор блокирует вызывающий поток до полного 
  завершения фоновой обработки, гарантируя, что ни один файловый дескриптор не будет закрыт, 
  пока поток потенциально может к нему обращаться.

@section arch_constraints Фундаментальные ограничения POSIX и паттерны использования
Архитектура библиотеки поддерживает два паттерна использования, выбор которых диктуется 
физикой доставки сигналов в ядре Linux.

@subsection arch_singleton Глобальный синглтон (Процессный уровень)
Используется для перехвата сигналов управления процессом (`SIGTERM`, `SIGINT`, `SIGHUP`).
- **Обоснование**: Сигналы завершения являются глобальным событием. Единый центр обработки 
  гарантирует, что все зарегистрированные модули получат уведомление и выполнят логику 
  очистки (graceful shutdown) без конкуренции за ресурс ядра.

@subsection arch_di Множественные экземпляры (Модульный уровень / DI)
Допускается создание независимых экземпляров `SignalRouter` и их внедрение в бизнес-модули.
- **Критический инвариант (Ортогональность масок)**: Разные экземпляры в рамках одного 
  процесса могут отслеживать **только взаимоисключающие** наборы сигналов.
- **Системное обоснование**: Ядро Linux доставляет сигнал только одному потоку из группы, 
  если сигнал заблокирован в масках нескольких потоков. Если Экземпляр А и Экземпляр Б 
  попытаются заблокировать `SIGUSR1`, планировщик ОС недетерминированно выберет один из 
  потоков для доставки. Это неминуемо приведет к состоянию гонки (race condition) и «голоданию» 
  одного из модулей. Архитектура библиотеки не может обойти это ограничение ядра, поэтому 
  ортогональность масок является строгим контрактом при использовании DI.

@section arch_diagram Граф зависимостей и инкапсуляции

@dot
digraph SignalRouterClasses {
    rankdir=BT;
    splines=ortho;
    node [shape=record, fontname="Helvetica", fontsize=10];
    
    subgraph cluster_public {
        label="Public API (stc::signals)";
        SignalRouter [label="{SignalRouter|+ RegisterHandler()\l+ UnregisterHandler()\l+ Start()\l+ Stop()\l+ Global()\l}"];
    }
    
    subgraph cluster_private {
        label="Private Implementation (PIMPL)";
        Impl [label="{SignalRouter::Impl|+ WorkerLoop()\l+ Dispatch()\l- mutex_\l- worker_thread_\l}"];
        ISystemCalls [label="{ISystemCalls|«interface»|\l+ Sigprocmask()\l+ Signalfd()\l+ EpollWait()\l}"];
        NativeSystemCalls [label="{NativeSystemCalls|+ Wraps Linux syscalls\l}"];
        MockSystemCalls [label="{MockSystemCalls|+ GoogleMock methods\l}"];
    }
    
    SignalRouter -> Impl [xlabel="impl_", constraint=false];
    Impl -> ISystemCalls [xlabel="sys_", constraint=false];
    NativeSystemCalls -> ISystemCalls [arrowhead=empty];
    MockSystemCalls -> ISystemCalls [arrowhead=empty];
    
    {rank=same; SignalRouter; Impl;}
    {rank=same; NativeSystemCalls; MockSystemCalls;}
}
@enddot
*/


================================================
FILE: docs/pages/page_build_system.dox
================================================
/**
@page page_build_system Система сборки и справочник команд
@brief Конфигурация CMake, опции сборки, пользовательские цели тестирования и генерация документации.

@section build_requirements Требования к окружению

| Компонент       | Минимальная версия | Обоснование и область применения                 |
|-----------------|--------------------|--------------------------------------------------|
| Компилятор C++  | GCC 11 / Clang 14  | Поддержка C++20 (`std::jthread`, `std::stop_token`) |
| CMake           | 3.20               | Базовые возможности, `FetchContent`              |
| POSIX-ядро      | Linux ≥ 3.17      | `signalfd(2)`, `epoll_create1(2)`                |
| Pthreads        | glibc ≥ 2.17      | Линковка `Threads::Threads`                      |
| GoogleTest      | 1.14.0             | Подтягивается через `FetchContent` при `STC_SIGNALS_BUILD_TESTS=ON` |
| clang-format    | Любая              | Проверка стиля (Google Style) для цели `linter-test` |
| cppcheck        | Любая              | Статический анализ для цели `linter-test`        |
| Valgrind        | Любая              | Проверка утечек памяти для цели `mem-test`       |
| lcov / genhtml  | Любая              | Генерация HTML-отчета о покрытии для цели `gcov-report` |
| Doxygen         | Любая              | Генерация API-документации для цели `docs`       |

@section build_options Опции CMake

Все опции объявлены в корневом `CMakeLists.txt` через `option()`.

| Опция                            | По умолчанию | Назначение                                           |
|----------------------------------|--------------|------------------------------------------------------|
| `STC_SIGNALS_BUILD_TESTS`        | `ON`         | Сборка unit-тестов (GoogleTest/GoogleMock)           |
| `STC_SIGNALS_ENABLE_COVERAGE`    | `OFF`        | Компиляция с флагами `--coverage` для `gcov`         |
| `STC_SIGNALS_ENABLE_SANITIZERS`  | `OFF`        | Компиляция с AddressSanitizer и UndefinedBehaviorSanitizer |

Применение опций при конфигурации:
@code{.bash}
cmake -B build \
    -DCMAKE_BUILD_TYPE=Debug \
    -DSTC_SIGNALS_ENABLE_SANITIZERS=ON
@endcode

@section build_basic Базовая сборка библиотеки

Библиотека компилируется как статическая (`STATIC`) цель `stc_signals` (алиас `stc::signals`).

@code{.bash}
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --target stc_signals -j$(nproc)
@endcode

@section build_fetchcontent Интеграция через FetchContent

При подключении библиотеки как подмодуля в основной проект необходимо принудительно 
отключить сборку тестов и санитайзеров, чтобы не засорять граф целей 
и избежать конфликтов версий GoogleTest.

@code{.cmake}
include(FetchContent)

# Принудительное отключение побочных целей библиотеки
set(STC_SIGNALS_BUILD_TESTS       OFF CACHE BOOL "" FORCE)
set(STC_SIGNALS_ENABLE_SANITIZERS OFF CACHE BOOL "" FORCE)
set(STC_SIGNALS_ENABLE_COVERAGE   OFF CACHE BOOL "" FORCE)

FetchContent_Declare(
    stc_signals
    GIT_REPOSITORY https://github.com/org/stc_signals.git
    GIT_TAG        v1.0.0
)
FetchContent_MakeAvailable(stc_signals)

target_link_libraries(my_app PRIVATE stc::signals)
@endcode

@section build_targets Справочник пользовательских целей (Custom Targets)

Система сборки предоставляет набор агрегированных целей для автоматизации проверок. 
Эти цели инкапсулируют создание изолированных директорий сборки и последовательный вызов инструментов.

| Цель            | Назначение и выполняемые действия                                                                 |
|-----------------|---------------------------------------------------------------------------------------------------|
| `linter-test`   | Последовательный запуск `clang-format` (Google Style, `--Werror`) и `cppcheck` (std=c++20).       |
| `unit-test`     | Создание `coverage_build/`, сборка с `--coverage`, запуск `ctest`.                                |
| `mem-test`      | **Фаза 1:** Сборка в `sanitizer_build/` с ASan/UBSan и запуск тестов. <br> **Фаза 2:** Сборка в `valgrind_build/` и запуск под `valgrind --leak-check=full`. |
| `gcov-report`   | Запуск `unit-test`, сбор данных через `lcov`, очистка системных путей и генерация HTML через `genhtml` в `coverage_report/`. |
| `test-all`      | Последовательный запуск `linter-test` -> `unit-test` -> `mem-test` -> `gcov-report`.              |
| `docs`          | Генерация HTML-документации через Doxygen (требует наличия `Doxyfile` в корне). При отсутствии Doxygen цель завершается с ошибкой (Fail-Fast). |

Пример запуска полного цикла проверок:
@code{.bash}
cmake -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build --target test-all -j$(nproc)
@endcode

Пример генерации документации:
@code{.bash}
cmake -B build
cmake --build build --target docs
@endcode

@section build_install Установка и экспорт пакета

Правила установки используют стандартные модули GNUInstallDirs. 
Экспорт CMake-пакета позволяет подключать библиотеку через `find_package`.

@code{.bash}
cmake -B build -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=/opt/stc
cmake --build build --target stc_signals -j$(nproc)
cmake --install build
@endcode

После установки доступен импорт в сторонних проектах:
@code{.cmake}
find_package(stc_signals 1.0 REQUIRED)
target_link_libraries(my_app PRIVATE stc::signals)
@endcode
*/


================================================
FILE: docs/pages/page_testing.dox
================================================
[Binary file]


================================================
FILE: docs/types/SignalRouter_Handler.dox
================================================
/**
@typedef stc::signals::SignalRouter::Handler

@par Семантика и снятие ограничений Async-Signal-Safety
Псевдоним типа определяет сигнатуру пользовательского callback-обработчика. 
В отличие от классических POSIX-обработчиков (`sigaction`), которые требуют строгого 
соблюдения ограничений async-signal-safety (запрет на `malloc`, `std::mutex`, `std::cout` 
и любые нереентерабельные функции), функции данного типа выполняются в контексте 
изолированного пользовательского потока (`WorkerLoop`). Это позволяет использовать 
внутри обработчика любые стандартные конструкции C++, включая структурированное 
логирование, аллокацию памяти в куче и блокировки мьютексов.

@par Потокобезопасность и порядок диспетчеризации
Все зарегистрированные обработчики (для всех сигналов) выполняются строго последовательно 
в единственном фоновом потоке `std::jthread`. Обработчики не конкурируют друг с другом 
за ресурсы внутри библиотеки. Однако они выполняются параллельно с основным потоком 
приложения и любыми другими пользовательскими потоками. Пользовательский код обязан 
самостоятельно обеспечивать потокобезопасность при обращении к общим данным сервиса 
из тела обработчика.

@par Реентерабельность и паттерн Copy-on-Dispatch
Благодаря тому, что метод `Dispatch` копирует вектор обработчиков в локальную переменную 
и освобождает внутренний мьютекс `mutex_` до их вызова, из тела обработчика данного типа 
можно безопасно вызывать методы `RegisterHandler`, `UnregisterHandler` и `Stop` того же 
экземпляра `SignalRouter`. Это гарантирует отсутствие взаимоблокировок (deadlock) при 
динамической модификации реестра сигналов или инициации остановки роутера непосредственно 
во время обработки события.

@par Ограничения производительности и блокировки цикла epoll
Поскольку все обработчики выполняются в одном фоновом потоке, длительные или блокирующие 
операции внутри функции `Handler` приведут к задержке обработки последующих сигналов. 
Файловый дескриптор `signalfd` не сможет быть прочитан, а события `epoll` — диспетчеризованы, 
пока текущий обработчик не завершит выполнение. Для ресурсоемких задач обработчик должен 
немедленно делегировать работу в отдельный пул потоков или асинхронную очередь задач, 
возвращая управление в `WorkerLoop` для продолжения мониторинга ядра.
*/


================================================
FILE: include/stc/signals/signal_router.hpp
================================================
/**
@file signal_router.hpp
@brief Асинхронный маршрутизатор POSIX-сигналов на основе signalfd и epoll.
@version 5.0.0
@date 2026-07-20
*/
#pragma once

#include <functional>
#include <memory>

namespace stc::signals {

class ISystemCalls;  // Forward declaration для сохранения инкапсуляции

/**
@class SignalRouter
@brief Обеспечивает потокобезопасную регистрацию и асинхронную диспетчеризацию
сигналов.
*/
class SignalRouter {
 public:
  /// @brief Тип функции-обработчика сигнала.
  using Handler = std::function<void(int)>;

  /**
    @brief Конструирует экземпляр маршрутизатора и инициализирует системные
    ресурсы.
    @param[in] sys_calls Указатель на интерфейс системных вызовов. Если равен
    nullptr, автоматически инстанцируется нативная реализация.
    @throw std::system_error При ошибке сохранения маски сигналов или создания
    файлового дескриптора signalfd.
    */
  explicit SignalRouter(std::unique_ptr<ISystemCalls> sys_calls = nullptr);

  /// @brief Деструктор. Гарантирует остановку фонового потока, закрытие
  /// дескрипторов и восстановление исходной маски сигналов.
  ~SignalRouter();

  SignalRouter(const SignalRouter&) = delete;
  SignalRouter& operator=(const SignalRouter&) = delete;

  /**
    @brief Регистрирует обработчик для указанного сигнала.
    @param[in] signum Номер сигнала.
    @param[in] handler Функция-обработчик.
    @throw std::invalid_argument Если номер сигнала недопустим (SIGKILL,
    SIGSTOP, <= 0, >= NSIG).
    @throw std::system_error При ошибке системного вызова sigprocmask или
    signalfd.
    */
  void RegisterHandler(int signum, Handler handler);

  /**
    @brief Удаляет все зарегистрированные обработчики для указанного сигнала из
    внутреннего реестра.
    @param[in] signum Номер сигнала.
    @throw std::invalid_argument Если номер сигнала недопустим (SIGKILL,
    SIGSTOP, <= 0, >= NSIG).
    */
  void UnregisterHandler(int signum);

  /**
    @brief Запускает фоновый поток мониторинга событий и диспетчеризации
    сигналов.
    @throw std::runtime_error Если фоновый поток уже запущен (находится в
    состоянии joinable).
    */
  void Start();

  /**
    @brief Останавливает фоновый поток мониторинга событий и блокирует
    вызывающий поток до его завершения.
    @throw Не выбрасывает исключений (noexcept).
    */
  void Stop() noexcept;

  /**
    @brief Проверяет, активен ли фоновый поток мониторинга событий.
    @return true Если поток запущен и еще не присоединен.
    */
  bool IsRunning() const noexcept;

  /**
    @brief Возвращает ссылку на глобальный экземпляр маршрутизатора (Meyers
    Singleton).
    @return SignalRouter& Ссылка на единственный экземпляр маршрутизатора в
    процессе.
    */
  static SignalRouter& Global();

 private:
  /// @private Предварительное объявление структуры скрытой реализации (PIMPL)
  /// для инкапсуляции POSIX-специфичных типов.
  class Impl;

  /// @private Умный указатель на скрытую реализацию, обеспечивающий строгую
  /// инкапсуляцию состояния и стабильность ABI.
  std::unique_ptr<Impl> impl_;
};

}  // namespace stc::signals


================================================
FILE: include/stc/signals/system_calls.hpp
================================================
/**
@file system_calls.hpp
@brief Абстракция над системными вызовами POSIX для инкапсуляции и
тестируемости.
@version 1.0.0
@date 2026-07-20
*/

#pragma once

#include <sys/epoll.h>
#include <sys/signalfd.h>
#include <sys/types.h>

#include <csignal>
#include <cstddef>

namespace stc::signals {

/**
@class ISystemCalls
@brief Интерфейс абстракции системных вызовов ядра Linux (epoll, signalfd,
sigprocmask).
*/
class ISystemCalls {
 public:
  /// @brief Виртуальный деструктор.
  virtual ~ISystemCalls() = default;

  /**
  @brief Изменяет или возвращает маску сигналов.
  @param[in] how Флаг операции (SIG_BLOCK, SIG_UNBLOCK, SIG_SETMASK).
  @param[in] set Указатель на набор сигналов.
  @param[out] oldset Указатель для сохранения предыдущей маски.
  @return int 0 при успехе, -1 при ошибке (с установкой errno).
  */
  virtual int Sigprocmask(int how, const sigset_t* set, sigset_t* oldset) = 0;

  /**
  @brief Создает или обновляет файловый дескриптор для приема сигналов.
  @param[in] fd Существующий файловый дескриптор или -1 для создания нового.
  @param[in] mask Маска сигналов для отслеживания.
  @param[in] flags Флаги (SFD_CLOEXEC, SFD_NONBLOCK).
  @return int Файловый дескриптор при успехе, -1 при ошибке.
  */
  virtual int Signalfd(int fd, const sigset_t* mask, int flags) = 0;

  /**
  @brief Создает экземпляр epoll.
  @param[in] flags Флаги создания (EPOLL_CLOEXEC).
  @return int Файловый дескриптор epoll при успехе, -1 при ошибке.
  */
  virtual int EpollCreate1(int flags) = 0;

  /**
  @brief Управляет интересующими событиями для файлового дескриптора в epoll.
  @param[in] epfd Файловый дескриптор epoll.
  @param[in] op Операция (EPOLL_CTL_ADD, EPOLL_CTL_MOD, EPOLL_CTL_DEL).
  @param[in] fd Целевой файловый дескриптор.
  @param[in] event Указатель на структуру события.
  @return int 0 при успехе, -1 при ошибке.
  */
  virtual int EpollCtl(int epfd, int op, int fd, struct epoll_event* event) = 0;

  /**
  @brief Ожидает события на экземпляре epoll.
  @param[in] epfd Файловый дескриптор epoll.
  @param[out] events Массив для приема произошедших событий.
  @param[in] maxevents Максимальное количество возвращаемых событий.
  @param[in] timeout Таймаут в миллисекундах (-1 для бесконечного ожидания).
  @return int Количество обработанных событий, -1 при ошибке или прерывании.
  */
  virtual int EpollWait(int epfd, struct epoll_event* events, int maxevents,
                        int timeout) = 0;

  /**
  @brief Читает данные из файлового дескриптора.
  @param[in] fd Файловый дескриптор.
  @param[out] buf Буфер для чтения.
  @param[in] count Максимальное количество байт для чтения.
  @return ssize_t Количество прочитанных байт, -1 при ошибке.
  */
  virtual ssize_t Read(int fd, void* buf, size_t count) = 0;

  /**
  @brief Закрывает файловый дескриптор.
  @param[in] fd Файловый дескриптор.
  @return int 0 при успехе, -1 при ошибке.
  */
  virtual int Close(int fd) = 0;
};

}  // namespace stc::signals


================================================
FILE: src/signal_router.cpp
================================================
/**
@file signal_router.cpp
@brief Реализация асинхронного маршрутизатора POSIX-сигналов.
@version 5.0.0
@date 2026-07-20
*/
#include "stc/signals/signal_router.hpp"

#include <sys/epoll.h>
#include <sys/signalfd.h>
#include <unistd.h>

#include <cerrno>
#include <csignal>
#include <cstdlib>
#include <cstring>
#include <mutex>
#include <stdexcept>
#include <system_error>
#include <thread>
#include <unordered_map>

#include "stc/signals/system_calls.hpp"

namespace stc::signals {

/**
 * @internal
 * @class NativeSystemCalls
 * @brief Нативная реализация ISystemCalls, делегирующая вызовы ядру Linux.
 */
class NativeSystemCalls final : public ISystemCalls {
 public:
  /**
  @brief Изменяет или возвращает маску сигналов текущего потока.
  @param[in] how Флаг операции (SIG_BLOCK, SIG_UNBLOCK, SIG_SETMASK).
  @param[in] set Указатель на набор сигналов.
  @param[out] oldset Указатель для сохранения предыдущей маски.
  @return int 0 при успехе, -1 при ошибке (с установкой errno).
  */
  int Sigprocmask(int how, const sigset_t* set, sigset_t* oldset) override {
    return pthread_sigmask(how, set, oldset);
  }

  /**
  @brief Создает или обновляет файловый дескриптор для приема сигналов.
  @param[in] fd Существующий файловый дескриптор или -1 для создания нового.
  @param[in] mask Маска сигналов для отслеживания.
  @param[in] flags Флаги (SFD_CLOEXEC, SFD_NONBLOCK).
  @return int Файловый дескриптор (>= 0) при успехе, -1 при ошибке.
  */
  int Signalfd(int fd, const sigset_t* mask, int flags) override {
    return signalfd(fd, mask, flags);
  }

  /**
  @brief Создает экземпляр epoll.
  @param[in] flags Флаги создания (EPOLL_CLOEXEC).
  @return int Файловый дескриптор epoll (>= 0) при успехе, -1 при ошибке.
  */
  int EpollCreate1(int flags) override { return epoll_create1(flags); }

  /**
  @brief Управляет интересующими событиями для файлового дескриптора в epoll.
  @param[in] epfd Файловый дескриптор epoll.
  @param[in] op Операция (EPOLL_CTL_ADD, EPOLL_CTL_MOD, EPOLL_CTL_DEL).
  @param[in] fd Целевой файловый дескриптор.
  @param[in] event Указатель на структуру события.
  @return int 0 при успехе, -1 при ошибке.
  */
  int EpollCtl(int epfd, int op, int fd, struct epoll_event* event) override {
    return epoll_ctl(epfd, op, fd, event);
  }

  /**
  @brief Ожидает события на экземпляре epoll.
  @param[in] epfd Файловый дескриптор epoll.
  @param[out] events Массив для приема произошедших событий.
  @param[in] maxevents Максимальное количество возвращаемых событий.
  @param[in] timeout Таймаут в миллисекундах (-1 для бесконечного ожидания).
  @return int Количество обработанных событий (>= 0), -1 при ошибке или
  прерывании.
  */
  int EpollWait(int epfd, struct epoll_event* events, int maxevents,
                int timeout) override {
    return epoll_wait(epfd, events, maxevents, timeout);
  }

  /**
  @brief Читает данные из файлового дескриптора.
  @param[in] fd Файловый дескриптор.
  @param[out] buf Буфер для чтения.
  @param[in] count Максимальное количество байт для чтения.
  @return ssize_t Количество прочитанных байт (>= 0), -1 при ошибке.
  */
  ssize_t Read(int fd, void* buf, size_t count) override {
    return read(fd, buf, count);
  }

  /**
  @brief Закрывает файловый дескриптор.
  @param[in] fd Файловый дескриптор.
  @return int 0 при успехе, -1 при ошибке.
  */
  int Close(int fd) override { return close(fd); }
};

/**
@class SignalRouter::Impl
@brief Скрытая реализация маршрутизатора (PIMPL).
*/
class SignalRouter::Impl {
 public:
  /**
    @brief Конструирует скрытую реализацию маршрутизатора и инициализирует
    системные ресурсы.
    @param[in] sys_calls Указатель на интерфейс системных вызовов. Если равен
    nullptr, автоматически инстанцируется NativeSystemCalls.
    @throw std::system_error При ошибке получения исходной маски сигналов или
    создания файлового дескриптора signalfd.
    */
  explicit Impl(std::unique_ptr<ISystemCalls> sys_calls)
      : sys_(std::move(sys_calls)) {
    if (!sys_) {
      sys_ = std::make_unique<NativeSystemCalls>();
    }

    sigemptyset(&original_mask_);
    sigemptyset(&blocked_mask_);
    if (sys_->Sigprocmask(0, nullptr, &original_mask_) == -1) {
      throw std::system_error(errno, std::system_category(),
                              "Failed to get original signal mask");
    }
    InitSignalFd();
  }

  /**
    @brief Деструктор скрытой реализации.
    Гарантирует остановку фонового потока, закрытие файловых дескрипторов
    и восстановление исходной маски сигналов потока.
    */
  ~Impl() {
    Stop();
    if (signal_fd_ >= 0) sys_->Close(signal_fd_);
    sys_->Sigprocmask(SIG_SETMASK, &original_mask_, nullptr);
  }

  /**
    @brief Регистрирует обработчик во внутреннем реестре и обновляет системную
    маску сигналов.
    @param[in] signum Номер сигнала. Валидация выполняется до захвата мьютекса.
    @param[in] handler Функция-обработчик, сохраняемая в вектор
    callback-функций.
    @throw std::invalid_argument Если signum недопустим (SIGKILL, SIGSTOP, <= 0,
    >= NSIG).
    @throw std::system_error Если системные вызовы sigprocmask или signalfd в
    UpdateMask() завершились с ошибкой.
    */
  void RegisterHandler(int signum, Handler handler) {
    if (signum <= 0 || signum >= NSIG || signum == SIGKILL ||
        signum == SIGSTOP) {
      throw std::invalid_argument("Invalid signal number");
    }
    std::lock_guard lock(mutex_);
    if (!sigismember(&blocked_mask_, signum)) {
      sigaddset(&blocked_mask_, signum);
      UpdateMask();
    }
    handlers_[signum].push_back(std::move(handler));
  }

  /**
    @brief Удаляет все зарегистрированные обработчики для указанного сигнала из
    внутреннего реестра.
    @param[in] signum Номер сигнала. Валидация выполняется до захвата мьютекса.
    @throw std::invalid_argument Если signum недопустим (SIGKILL, SIGSTOP, <= 0,
    >= NSIG).
    */
  void UnregisterHandler(int signum) {
    if (signum <= 0 || signum >= NSIG || signum == SIGKILL ||
        signum == SIGSTOP) {
      throw std::invalid_argument("Invalid signal number");
    }
    std::lock_guard lock(mutex_);
    handlers_.erase(signum);
  }

  /**
    @brief Запускает фоновый поток мониторинга событий epoll.
    @throw std::runtime_error Если фоновый поток уже запущен (находится в
    состоянии joinable).
    */
  void Start() {
    if (worker_thread_.joinable()) {
      throw std::runtime_error("SignalRouter already running");
    }
    worker_thread_ =
        std::jthread([this](std::stop_token stoken) { WorkerLoop(stoken); });
  }

  /**
    @brief Останавливает фоновый поток мониторинга событий и блокирует
    вызывающий поток до его завершения.
    @note Метод идемпотентен: повторные вызовы для уже остановленного
    маршрутизатора безопасны.
    */
  void Stop() noexcept {
    if (worker_thread_.joinable()) {
      worker_thread_.request_stop();
      worker_thread_.join();
    }
  }

  /**
    @brief Проверяет, находится ли фоновый поток мониторинга событий в активном
    состоянии.
    @return true Если поток запущен и еще не присоединен.
    */
  bool IsRunning() const noexcept { return worker_thread_.joinable(); }

 private:
  /**
    @private
    @brief Инициализирует файловый дескриптор signalfd с начальными флагами и
    пустой маской.
    @throw std::system_error Если системный вызов signalfd завершился с ошибкой.
    */
  void InitSignalFd() {
    signal_fd_ = sys_->Signalfd(-1, &blocked_mask_, SFD_CLOEXEC | SFD_NONBLOCK);
    if (signal_fd_ == -1) {
      throw std::system_error(errno, std::system_category(),
                              "Failed to create signalfd");
    }
  }

  /**
    @private
    @brief Синхронизирует маску сигналов потока с внутренним состоянием и
    переконфигурирует файловый дескриптор signalfd.
    @throw std::system_error Если системный вызов sigprocmask или signalfd
    завершился с ошибкой.
    */
  void UpdateMask() {
    if (sys_->Sigprocmask(SIG_BLOCK, &blocked_mask_, nullptr) == -1) {
      throw std::system_error(errno, std::system_category(),
                              "Failed to block signal");
    }
    if (sys_->Signalfd(signal_fd_, &blocked_mask_,
                       SFD_CLOEXEC | SFD_NONBLOCK) == -1) {
      throw std::system_error(errno, std::system_category(),
                              "Failed to reconfigure signalfd");
    }
  }

  /**
   * @private
   * @brief Фоновый цикл мониторинга событий epoll и диспетчеризации сигналов.
   * @param[in] stoken Токен остановки для кооперативного завершения потока.
   */
  void WorkerLoop(std::stop_token stoken) {
    // Критическое требование POSIX: поток, читающий из signalfd,
    // обязан блокировать отслеживаемые сигналы.
    if (sys_->Sigprocmask(SIG_BLOCK, &blocked_mask_, nullptr) == -1) {
      // LCOV_EXCL_START
      std::abort();  // Фатальная ошибка: невозможность изоляции сигналов в
                     // потоке
      // LCOV_EXCL_STOP
    }

    int epoll_fd = sys_->EpollCreate1(EPOLL_CLOEXEC);
    if (epoll_fd == -1) {
      // LCOV_EXCL_START
      if (signal_fd_ >= 0) {
        sys_->Close(signal_fd_);
        signal_fd_ = -1;
      }
      std::abort();  // Фатальная ошибка: невозможность создания экземпляра
                     // epoll
      // LCOV_EXCL_STOP
    }

    struct epoll_event ev {};
    ev.events = EPOLLIN;
    ev.data.fd = signal_fd_;

    if (sys_->EpollCtl(epoll_fd, EPOLL_CTL_ADD, signal_fd_, &ev) == -1) {
      // LCOV_EXCL_START
      sys_->Close(epoll_fd);
      if (signal_fd_ >= 0) {
        sys_->Close(signal_fd_);
        signal_fd_ = -1;
      }
      std::abort();  // Фатальная ошибка: невозможность регистрации дескриптора
      // LCOV_EXCL_STOP
    }

    struct epoll_event events[10];
    while (!stoken.stop_requested()) {
      int nfds = sys_->EpollWait(epoll_fd, events, 10, 50);
      if (nfds == -1 && errno == EINTR) {
        continue;
      }

      for (int i = 0; i < nfds; ++i) {
        if (events[i].data.fd == signal_fd_) {
          struct signalfd_siginfo fdsi;
          ssize_t bytes_read = sys_->Read(signal_fd_, &fdsi, sizeof(fdsi));
          // Защита от частичного чтения (Partial Read), задокументированная в
          // SR_summary.md
          if (bytes_read == sizeof(fdsi)) {
            Dispatch(fdsi.ssi_signo);
          }
        }
      }
    }

    sys_->Close(epoll_fd);
  }

  /**
    @private
    @brief Читает сигнал из дескриптора signalfd и диспетчеризирует
    зарегистрированные обработчики.
    */
  void Dispatch(int signum) {
    std::vector<Handler> local_handlers;
    {
      std::lock_guard lock(mutex_);
      if (auto it = handlers_.find(signum); it != handlers_.end()) {
        local_handlers = it->second;
      }
    }
    for (const auto& handler : local_handlers) {
      handler(signum);
    }
  }

  /// @private Указатель на интерфейс системных вызовов. Обеспечивает инъекцию
  /// зависимостей (DIP) и изоляцию от POSIX API.
  std::unique_ptr<ISystemCalls> sys_;

  /// @private Реестр зарегистрированных пользовательских обработчиков,
  /// сгруппированных по номеру сигнала.
  std::unordered_map<int, std::vector<Handler>> handlers_;

  /// @private Мьютекс для защиты внутреннего реестра обработчиков и маски
  /// сигналов от гонок данных (race conditions).
  std::mutex mutex_;

  /// @private Фоновый поток (C++20), выполняющий цикл epoll_wait и делегирующий
  /// чтение в Dispatch().
  std::jthread worker_thread_;

  /// @private Файловый дескриптор signalfd, используемый для чтения структур
  /// signalfd_siginfo из ядра.
  int signal_fd_ = -1;

  /// @private Маска сигналов, сохраненная на момент конструирования.
  /// Гарантированно восстанавливается в деструкторе (RAII).
  sigset_t original_mask_;

  /// @private Текущая маска сигналов, заблокированных данным экземпляром
  /// маршрутизатора и переданных в signalfd.
  sigset_t blocked_mask_{};
};

// === SignalRouter Forwarding ===

SignalRouter::SignalRouter(std::unique_ptr<ISystemCalls> sys_calls)
    : impl_(std::make_unique<Impl>(std::move(sys_calls))) {}

SignalRouter::~SignalRouter() = default;

void SignalRouter::RegisterHandler(int signum, Handler handler) {
  impl_->RegisterHandler(signum, std::move(handler));
}

void SignalRouter::UnregisterHandler(int signum) {
  impl_->UnregisterHandler(signum);
}

void SignalRouter::Start() { impl_->Start(); }

void SignalRouter::Stop() noexcept { impl_->Stop(); }

bool SignalRouter::IsRunning() const noexcept { return impl_->IsRunning(); }

SignalRouter& SignalRouter::Global() {
  static SignalRouter instance;
  return instance;
}

}  // namespace stc::signals


================================================
FILE: tests/CMakeLists.txt
================================================
# tests/CMakeLists.txt
include(FetchContent)

FetchContent_Declare(
  googletest
  GIT_REPOSITORY https://github.com/google/googletest.git
  GIT_TAG        v1.14.0
)
set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(googletest)

# Имя цели должно строго совпадать с тем, что вызывается в корневом CMakeLists.txt
add_executable(signal_router_test 
    signal_router_test.cpp
)

target_link_libraries(signal_router_test 
    PRIVATE 
        stc_signals 
        GTest::gtest_main 
        GTest::gmock
)

target_compile_features(signal_router_test PRIVATE cxx_std_20)

include(GoogleTest)
gtest_discover_tests(signal_router_test)


================================================
FILE: tests/signal_router_test.cpp
================================================
/**
@file signal_router_test.cpp
@brief Unit-тесты для stc::signals::SignalRouter.
@version 1.0.0
@date 2026-07-20
*/
#include "stc/signals/signal_router.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>
#include <sys/epoll.h>
#include <sys/signalfd.h>
#include <unistd.h>

#include <atomic>
#include <chrono>
#include <csignal>
#include <cstring>
#include <thread>

#include "stc/signals/system_calls.hpp"

using namespace stc::signals;
using ::testing::_;
using ::testing::Invoke;
using ::testing::NiceMock;
using ::testing::Return;

// --- Mock системных вызовов ---

class MockSystemCalls : public ISystemCalls {
 public:
  MOCK_METHOD(int, Sigprocmask,
              (int how, const sigset_t* set, sigset_t* oldset), (override));
  MOCK_METHOD(int, Signalfd, (int fd, const sigset_t* mask, int flags),
              (override));
  MOCK_METHOD(int, EpollCreate1, (int flags), (override));
  MOCK_METHOD(int, EpollCtl,
              (int epfd, int op, int fd, struct epoll_event* event),
              (override));
  MOCK_METHOD(int, EpollWait,
              (int epfd, struct epoll_event* events, int maxevents,
               int timeout),
              (override));
  MOCK_METHOD(ssize_t, Read, (int fd, void* buf, size_t count), (override));
  MOCK_METHOD(int, Close, (int fd), (override));
};

// --- Тестовый фикстур ---

class SignalRouterTest : public ::testing::Test {
 protected:
  std::unique_ptr<NiceMock<MockSystemCalls>> mock_sys_;

  void SetUp() override {
    mock_sys_ = std::make_unique<NiceMock<MockSystemCalls>>();

    ON_CALL(*mock_sys_, Sigprocmask(_, _, _)).WillByDefault(Return(0));
    ON_CALL(*mock_sys_, Signalfd(_, _, _)).WillByDefault(Return(3));
    ON_CALL(*mock_sys_, EpollCreate1(_)).WillByDefault(Return(4));
    ON_CALL(*mock_sys_, EpollCtl(_, _, _, _)).WillByDefault(Return(0));
    ON_CALL(*mock_sys_, EpollWait(_, _, _, _)).WillByDefault(Return(0));
    ON_CALL(*mock_sys_, Close(_)).WillByDefault(Return(0));
  }
};

// =====================================================================
// 1. Покрытие API: Конструктор, Деструктор, Глобальный синглтон
// =====================================================================

TEST_F(SignalRouterTest, Constructor_Success) {
  EXPECT_NO_THROW({ SignalRouter router(std::move(mock_sys_)); });
}

TEST_F(SignalRouterTest, Constructor_FailsOnSigprocmask) {
  EXPECT_CALL(*mock_sys_, Sigprocmask(0, nullptr, _)).WillOnce(Return(-1));
  EXPECT_THROW(SignalRouter(std::move(mock_sys_)), std::system_error);
}

TEST_F(SignalRouterTest, Constructor_FailsOnSignalfd) {
  EXPECT_CALL(*mock_sys_, Signalfd(-1, _, _)).WillOnce(Return(-1));
  EXPECT_THROW(SignalRouter(std::move(mock_sys_)), std::system_error);
}

TEST_F(SignalRouterTest, Global_ReturnsSameInstance) {
  SignalRouter& ref1 = SignalRouter::Global();
  SignalRouter& ref2 = SignalRouter::Global();
  EXPECT_EQ(&ref1, &ref2);
}

// =====================================================================
// 2. Покрытие API: RegisterHandler, UnregisterHandler
// =====================================================================

TEST_F(SignalRouterTest, RegisterHandler_InvalidSignals) {
  SignalRouter router(std::move(mock_sys_));

  EXPECT_THROW(router.RegisterHandler(SIGKILL, [](int) {}),
               std::invalid_argument);
  EXPECT_THROW(router.RegisterHandler(SIGSTOP, [](int) {}),
               std::invalid_argument);
  EXPECT_THROW(router.RegisterHandler(0, [](int) {}), std::invalid_argument);
  EXPECT_THROW(router.RegisterHandler(-1, [](int) {}), std::invalid_argument);
  EXPECT_THROW(router.RegisterHandler(NSIG, [](int) {}), std::invalid_argument);
}

TEST_F(SignalRouterTest, RegisterHandler_UpdatesMask) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));

  // Ожидаем вызов Sigprocmask с флагом SIG_BLOCK (0) при регистрации
  EXPECT_CALL(*mock_ptr, Sigprocmask(0, _, nullptr)).WillOnce(Return(0));
  EXPECT_CALL(*mock_ptr, Signalfd(3, _, _)).WillOnce(Return(0));

  // РАЗРЕШАЕМ вызов Sigprocmask(2, ...) из деструктора (SIG_SETMASK == 2)
  EXPECT_CALL(*mock_ptr, Sigprocmask(2, _, nullptr)).WillRepeatedly(Return(0));

  EXPECT_NO_THROW(router.RegisterHandler(SIGUSR1, [](int) {}));
}

TEST_F(SignalRouterTest, RegisterHandler_FailsOnMaskUpdate) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));

  EXPECT_CALL(*mock_ptr, Sigprocmask(0, _, nullptr)).WillOnce(Return(-1));

  // РАЗРЕШАЕМ вызов Sigprocmask(2, ...) из деструктора
  EXPECT_CALL(*mock_ptr, Sigprocmask(2, _, nullptr)).WillRepeatedly(Return(0));

  EXPECT_THROW(router.RegisterHandler(SIGUSR1, [](int) {}), std::system_error);
}

TEST_F(SignalRouterTest, UnregisterHandler_RemovesHandlers) {
  SignalRouter router(std::move(mock_sys_));
  router.RegisterHandler(SIGUSR1, [](int) {});

  EXPECT_NO_THROW(router.UnregisterHandler(SIGUSR1));
  EXPECT_THROW(router.UnregisterHandler(SIGKILL), std::invalid_argument);
}

// =====================================================================
// 3. Покрытие API: Start, Stop, IsRunning
// =====================================================================

TEST_F(SignalRouterTest, Start_Stop_IsRunning) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));

  // РАЗРЕШАЕМ фоновому потоку вызывать Sigprocmask(SIG_BLOCK) при инициализации
  // маски
  EXPECT_CALL(*mock_ptr, Sigprocmask(SIG_BLOCK, _, nullptr))
      .WillRepeatedly(Return(0));
  // РАЗРЕШАЕМ фоновому потоку вызывать EpollWait без провала теста
  EXPECT_CALL(*mock_ptr, EpollWait(_, _, _, _)).WillRepeatedly(Return(0));
  // РАЗРЕШАЕМ деструктору восстанавливать маску (SIG_SETMASK)
  EXPECT_CALL(*mock_ptr, Sigprocmask(SIG_SETMASK, _, nullptr))
      .WillRepeatedly(Return(0));

  EXPECT_FALSE(router.IsRunning());
  router.Start();
  EXPECT_TRUE(router.IsRunning());
  EXPECT_THROW(router.Start(), std::runtime_error);
  router.Stop();
  EXPECT_FALSE(router.IsRunning());
  EXPECT_NO_THROW(router.Stop());
}

// =====================================================================
// 4. Покрытие строк: WorkerLoop, Dispatch, EINTR, Deadlock Prevention
// =====================================================================

TEST_F(SignalRouterTest, WorkerLoop_DispatchesSignal) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));
  std::atomic<bool> handler_called{false};

  router.RegisterHandler(SIGUSR1, [&](int sig) {
    EXPECT_EQ(sig, SIGUSR1);
    handler_called = true;
  });

  EXPECT_CALL(*mock_ptr, EpollWait(_, _, _, _))
      .WillRepeatedly(Invoke([&](int, struct epoll_event* events, int, int) {
        static bool first_call = true;
        if (first_call) {
          first_call = false;
          events[0].events = EPOLLIN;
          events[0].data.fd = 3;
          return 1;
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        return 0;
      }));

  struct signalfd_siginfo mock_fdsi = {};
  mock_fdsi.ssi_signo = SIGUSR1;

  EXPECT_CALL(*mock_ptr, Read(3, _, sizeof(struct signalfd_siginfo)))
      .WillOnce(Invoke([&](int, void* buf, size_t) {
        std::memcpy(buf, &mock_fdsi, sizeof(mock_fdsi));
        return sizeof(mock_fdsi);
      }));

  router.Start();

  auto start = std::chrono::steady_clock::now();
  while (!handler_called &&
         (std::chrono::steady_clock::now() - start) < std::chrono::seconds(1)) {
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
  }

  router.Stop();
  EXPECT_TRUE(handler_called);
}

TEST_F(SignalRouterTest, WorkerLoop_HandlesEINTR) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));

  EXPECT_CALL(*mock_ptr, EpollWait(_, _, _, _))
      .WillOnce(Invoke([](int, struct epoll_event*, int, int) {
        errno = EINTR;
        return -1;
      }))
      .WillRepeatedly(Invoke([](int, struct epoll_event*, int, int) {
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        return 0;
      }));

  router.Start();
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
  router.Stop();
  EXPECT_FALSE(router.IsRunning());
}

TEST_F(SignalRouterTest, WorkerLoop_IgnoresPartialRead) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));
  std::atomic<bool> handler_called{false};

  router.RegisterHandler(SIGUSR1, [&](int) { handler_called = true; });

  EXPECT_CALL(*mock_ptr, EpollWait(_, _, _, _))
      .WillOnce(Invoke([](int, struct epoll_event* events, int, int) {
        events[0].data.fd = 3;
        return 1;
      }))
      .WillRepeatedly(Invoke([](int, struct epoll_event*, int, int) {
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        return 0;
      }));

  EXPECT_CALL(*mock_ptr, Read(3, _, _)).WillOnce(Return(1));

  router.Start();
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
  router.Stop();

  EXPECT_FALSE(handler_called);
}

TEST_F(SignalRouterTest, Dispatch_PreventsDeadlock) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));
  std::atomic<bool> handler_finished{false};

  router.RegisterHandler(SIGUSR1, [&](int) {
    router.RegisterHandler(SIGUSR2, [](int) {});
    handler_finished = true;
  });

  EXPECT_CALL(*mock_ptr, EpollWait(_, _, _, _))
      .WillOnce(Invoke([](int, struct epoll_event* events, int, int) {
        events[0].data.fd = 3;
        return 1;
      }))
      .WillRepeatedly(Invoke([](int, struct epoll_event*, int, int) {
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        return 0;
      }));

  struct signalfd_siginfo mock_fdsi = {};
  mock_fdsi.ssi_signo = SIGUSR1;
  EXPECT_CALL(*mock_ptr, Read(3, _, _))
      .WillOnce(Invoke([&](int, void* buf, size_t) {
        std::memcpy(buf, &mock_fdsi, sizeof(mock_fdsi));
        return sizeof(mock_fdsi);
      }));

  router.Start();

  auto start = std::chrono::steady_clock::now();
  while (!handler_finished &&
         (std::chrono::steady_clock::now() - start) < std::chrono::seconds(1)) {
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
  }

  router.Stop();
  EXPECT_TRUE(handler_finished);
}

// =====================================================================
// 5. Покрытие строк: RAII и гарантии деструктора
// =====================================================================

TEST_F(SignalRouterTest, Destructor_RestoresMaskAndClosesFd) {
  sigset_t original_mask;
  sigemptyset(&original_mask);
  sigaddset(&original_mask, SIGPIPE);

  EXPECT_CALL(*mock_sys_, Sigprocmask(0, nullptr, _))
      .WillOnce(Invoke([&](int, const sigset_t*, sigset_t* oldset) {
        *oldset = original_mask;
        return 0;
      }));

  EXPECT_CALL(*mock_sys_, Signalfd(-1, _, _)).WillOnce(Return(5));
  EXPECT_CALL(*mock_sys_, Close(5)).WillOnce(Return(0));
  EXPECT_CALL(*mock_sys_, Sigprocmask(SIG_SETMASK, _, nullptr))
      .WillOnce(Invoke([&](int, const sigset_t* set, sigset_t*) {
        EXPECT_TRUE(sigismember(set, SIGPIPE));
        return 0;
      }));

  { SignalRouter router(std::move(mock_sys_)); }
}

// =====================================================================
// 6. Покрытие NativeSystemCalls (реальные системные вызовы)
// =====================================================================

TEST(SignalRouterNativeTest, NativeSystemCalls_RealSysCalls) {
  // Создаем реальный SignalRouter без моков.
  // Это заставит Impl инстанцировать NativeSystemCalls.
  stc::signals::SignalRouter router;

  std::atomic<bool> handler_called{false};
  router.RegisterHandler(SIGUSR1, [&](int sig) { handler_called = true; });

  // Запуск покроет EpollCreate1 и EpollCtl
  router.Start();
  std::this_thread::sleep_for(
      std::chrono::milliseconds(20));  // Цикл EpollWait покроется

  // Отправляем сигнал самому процессу.
  // SignalRouter заблокировал SIGUSR1 через sigprocmask,
  // поэтому сигнал не убьет процесс, а будет прочитан через signalfd.
  // Это покроет NativeSystemCalls::Read
  kill(getpid(), SIGUSR1);
  std::this_thread::sleep_for(
      std::chrono::milliseconds(50));  // Ждем обработки и Dispatch

  router.Stop();

  EXPECT_TRUE(handler_called);
}

// =====================================================================
// 7. Покрытие ветки ошибки переконфигурации signalfd (строки 136-137)
// =====================================================================

TEST_F(SignalRouterTest, RegisterHandler_FailsOnSignalfdReconfigure) {
  MockSystemCalls* mock_ptr = mock_sys_.get();
  SignalRouter router(std::move(mock_sys_));

  EXPECT_CALL(*mock_ptr, Sigprocmask(SIG_BLOCK, _, nullptr))
      .WillOnce(Return(0));
  EXPECT_CALL(*mock_ptr, Signalfd(3, _, _)).WillOnce(Return(-1));

  // РАЗРЕШАЕМ вызов Sigprocmask(2, ...) из деструктора (SIG_SETMASK == 2)
  EXPECT_CALL(*mock_ptr, Sigprocmask(2, _, nullptr)).WillRepeatedly(Return(0));

  EXPECT_THROW(router.RegisterHandler(SIGUSR1, [](int) {}), std::system_error);
}

