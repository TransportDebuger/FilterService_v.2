# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/libs/stc_logger
Files analyzed: 148

Estimated tokens: 117.3k

## Directory Structure

Directory structure:
└── stc_logger/
    ├── CMakeLists.txt
    ├── Doxyfile
    ├── docs/
    │   ├── classes/
    │   │   ├── AsyncFileSink.dox
    │   │   ├── CircularRotationPolicy.dox
    │   │   ├── CompositeFilter.dox
    │   │   ├── ConsoleSink.dox
    │   │   ├── FileSink.dox
    │   │   ├── ILogFilter.dox
    │   │   ├── ILogFormatter.dox
    │   │   ├── ilogger.dox
    │   │   ├── ILogSink.dox
    │   │   ├── IRotationPolicy.dox
    │   │   ├── JsonFormatter.dox
    │   │   ├── LevelFilter.dox
    │   │   ├── logger.dox
    │   │   ├── SizeRotationPolicy.dox
    │   │   ├── SourceFilter.dox
    │   │   ├── TextFormatter.dox
    │   │   ├── TimeRotationPolicy.dox
    │   │   └── XmlFormatter.dox
    │   ├── data_structures/
    │   │   └── LogRecord.dox
    │   ├── enumerations/
    │   │   ├── LogicOperations.dox
    │   │   ├── LogLevel.dox
    │   │   ├── SourceMatchMode.dox
    │   │   └── SourceMatchTarget.dox
    │   ├── examples/
    │   │   ├── example_async_highload.dox
    │   │   ├── example_basic_sync.dox
    │   │   ├── example_filtering.dox
    │   │   ├── example_rotation_circular.dox
    │   │   ├── example_rotation_size.dox
    │   │   └── example_rotation_time.dox
    │   ├── files/
    │   │   ├── async_file_sink.cpp.dox
    │   │   ├── async_file_sink.hpp.dox
    │   │   ├── composite_filter.cpp.dox
    │   │   ├── file_sink.cpp.dox
    │   │   ├── file_sink.hpp.dox
    │   │   ├── ilogger.hpp.dox
    │   │   ├── json_formatter.cpp.dox
    │   │   ├── json_formatter.hpp.dox
    │   │   ├── logger.cpp.dox
    │   │   ├── logger.hpp.dox
    │   │   ├── text_formatter.cpp.dox
    │   │   ├── text_formatter.hpp.dox
    │   │   ├── xml_formatter.cpp.dox
    │   │   └── xml_formatter.hpp.dox
    │   ├── functions/
    │   │   ├── AsyncFileSink_Constructor.dox
    │   │   ├── AsyncFileSink_Flush.dox
    │   │   ├── AsyncFileSink_OpenFile.dox
    │   │   ├── AsyncFileSink_RotateIfNeeded.dox
    │   │   ├── AsyncFileSink_WorkerLoop.dox
    │   │   ├── AsyncFileSink_Write.dox
    │   │   ├── CircularRotationPolicy_Constructor.dox
    │   │   ├── CircularRotationPolicy_GenerateRotatedFileName.dox
    │   │   ├── CircularRotationPolicy_OnRotationCompleted.dox
    │   │   ├── CircularRotationPolicy_RequiresArchiving.dox
    │   │   ├── CircularRotationPolicy_ShouldRotate.dox
    │   │   ├── CompositeFilter_Constructor.dox
    │   │   ├── CompositeFilter_ShouldPass.dox
    │   │   ├── ConsoleSink_Constructor.dox
    │   │   ├── ConsoleSink_Flush.dox
    │   │   ├── ConsoleSink_Write.dox
    │   │   ├── FileSink_Constructor.dox
    │   │   ├── FileSink_Flush.dox
    │   │   ├── FileSink_OpenFile.dox
    │   │   ├── FileSink_RotateIfNeeded.dox
    │   │   ├── FileSink_Write.dox
    │   │   ├── IRotationPolicy_GenerateRotatedName.dox
    │   │   ├── IRotationPolicy_OnRotationCompleted.dox
    │   │   ├── IRotationPolicy_ShouldRotate.dox
    │   │   ├── JsonFormatter_AppendEscapeJsonString.dox
    │   │   ├── JsonFormatter_AppendFormatTimeIso8601.dox
    │   │   ├── JsonFormatter_Format.dox
    │   │   ├── JsonFormatter_LevelToString.dox
    │   │   ├── LevelFilter_ShouldPass.dox
    │   │   ├── Logger_AddSink.dox
    │   │   ├── logger_flush.dox
    │   │   ├── logger_log.dox
    │   │   ├── SizeRotationPolicy_Constructor.dox
    │   │   ├── SizeRotationPolicy_GenerateRotatedFileName.dox
    │   │   ├── SizeRotationPolicy_OnRotationCompleted.dox
    │   │   ├── SizeRotationPolicy_RequiresArchiving.dox
    │   │   ├── SizeRotationPolicy_ShouldRotate.dox
    │   │   ├── SourceFilter_Match.dox
    │   │   ├── SourceFilter_ShouldPass.dox
    │   │   ├── TextFormatter_Format.dox
    │   │   ├── TextFormatter_FormatTime.dox
    │   │   ├── TextFormatter_LevelToString.dox
    │   │   ├── TimeRotationPolicy_Constructor.dox
    │   │   ├── TimeRotationPolicy_GenerateRotatedFileName.dox
    │   │   ├── TimeRotationPolicy_OnRotationCompleted.dox
    │   │   ├── TimeRotationPolicy_RequiresArchiving.dox
    │   │   ├── TimeRotationPolicy_ShouldRotate.dox
    │   │   ├── XmlFormatter_AppendEscapeXmlString.dox
    │   │   ├── XmlFormatter_AppendFormatTimeIso8601.dox
    │   │   ├── XmlFormatter_Format.dox
    │   │   └── XmlFormatter_LevelToString.dox
    │   ├── groups/
    │   │   ├── group_core.dox
    │   │   ├── group_filtering.dox
    │   │   ├── group_formating.dox
    │   │   ├── group_rotation.dox
    │   │   └── group_sinks.dox
    │   ├── pages/
    │   │   ├── page_architectire.dox
    │   │   ├── page_build_system.dox
    │   │   └── page_testing.dox
    │   └── types/
    │       └── ErrorCallback.dox
    ├── include/
    │   └── stc/
    │       └── logger/
    │           ├── ilogger.hpp
    │           ├── logger.hpp
    │           ├── core/
    │           │   ├── ilog_filter.hpp
    │           │   ├── ilog_formatter.hpp
    │           │   ├── ilog_sink.hpp
    │           │   ├── log_level.hpp
    │           │   └── log_record.hpp
    │           ├── filters/
    │           │   ├── composite_filter.hpp
    │           │   ├── level_filter.hpp
    │           │   └── source_filter.hpp
    │           ├── formatters/
    │           │   ├── json_formatter.hpp
    │           │   ├── text_formatter.hpp
    │           │   └── xml_formatter.hpp
    │           └── sinks/
    │               ├── console/
    │               │   └── console_sink.hpp
    │               └── file/
    │                   ├── async_file_sink.hpp
    │                   ├── circular_rotation_policy.hpp
    │                   ├── file_sink.hpp
    │                   ├── rotation_policy.hpp
    │                   ├── size_rotation_policy.hpp
    │                   └── time_rotation_policy.hpp
    ├── src/
    │   ├── logger.cpp
    │   ├── filters/
    │   │   ├── composite_filter.cpp
    │   │   ├── level_filter.cpp
    │   │   └── source_filter.cpp
    │   ├── formatters/
    │   │   ├── json_formatter.cpp
    │   │   ├── text_formatter.cpp
    │   │   └── xml_formatter.cpp
    │   └── sinks/
    │       ├── async_file_sink.cpp
    │       ├── circular_rotation_policy.cpp
    │       ├── console_sink.cpp
    │       ├── file_sink.cpp
    │       ├── size_rotation_policy.cpp
    │       └── time_rotation_policy.cpp
    └── tests/
        ├── benchmark_logger_test.cpp
        ├── CMakeLists.txt
        ├── filters_test.cpp
        ├── formatters_test.cpp
        ├── logger_test.cpp
        ├── rotation_policies_test.cpp
        ├── integration/
        │   └── logger_integration_test.cpp
        └── sinks/
            ├── async_file_sink_test.cpp
            ├── console_sink_test.cpp
            └── file_sink_test.cpp


## Files Content

================================================
FILE: CMakeLists.txt
================================================
cmake_minimum_required(VERSION 3.20)
project(stc_logger VERSION 1.0.0 LANGUAGES CXX)

# ==============================================================================
# Глобальные настройки и стандарт C++20
# ==============================================================================
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Опции для специализированных сборок
option(STC_LOGGER_ENABLE_COVERAGE "Enable code coverage flags (--coverage)" OFF)
option(STC_LOGGER_ENABLE_SANITIZERS "Enable Address and UndefinedBehavior Sanitizers" OFF)
option(STC_LOGGER_BUILD_TESTS "Build unit and integration tests for stc_logger" ON)

# ==============================================================================
# Определение цели библиотеки (Явное перечисление всех исходных файлов)
# ==============================================================================
set(STC_LOGGER_SOURCES
    src/logger.cpp
    src/filters/composite_filter.cpp
    src/filters/level_filter.cpp
    src/filters/source_filter.cpp
    src/formatters/json_formatter.cpp
    src/formatters/text_formatter.cpp
    src/formatters/xml_formatter.cpp
    src/sinks/async_file_sink.cpp
    src/sinks/circular_rotation_policy.cpp
    src/sinks/console_sink.cpp
    src/sinks/file_sink.cpp
    src/sinks/size_rotation_policy.cpp
    src/sinks/time_rotation_policy.cpp
)

add_library(stc_logger ${STC_LOGGER_SOURCES})
add_library(stc::logger ALIAS stc_logger)

# ==============================================================================
# Применение флагов специализированных сборок (СТРОГО ПОСЛЕ создания цели)
# ==============================================================================
if(STC_LOGGER_ENABLE_COVERAGE)
    target_compile_options(stc_logger PRIVATE --coverage -O0 -g -fprofile-arcs -ftest-coverage)
    target_link_options(stc_logger PUBLIC --coverage)
endif()

if(STC_LOGGER_ENABLE_SANITIZERS)
    target_compile_options(stc_logger PRIVATE -fsanitize=address,undefined -fno-omit-frame-pointer -O0 -g)
    target_link_options(stc_logger PUBLIC -fsanitize=address,undefined)
endif()

# ==============================================================================
# Директории включения и зависимости
# ==============================================================================
target_include_directories(stc_logger
    PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<INSTALL_INTERFACE:include>
)

find_package(Threads REQUIRED)
target_link_libraries(stc_logger PUBLIC Threads::Threads)

# ==============================================================================
# Конфигурация тестирования (Google Test)
# ==============================================================================
if(STC_LOGGER_BUILD_TESTS)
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

install(TARGETS stc_logger
    EXPORT stc_logger_targets
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)

install(DIRECTORY include/stc
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)

install(EXPORT stc_logger_targets
    FILE stc_logger_targets.cmake
    NAMESPACE stc::
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/stc_logger
)

if(STC_LOGGER_BUILD_TESTS)
# ==============================================================================
# Сбор списка исходных файлов для линтеров
# ==============================================================================
file(GLOB_RECURSE STC_LOGGER_LINT_FILES
    ${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp
    ${CMAKE_CURRENT_SOURCE_DIR}/include/*.hpp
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
        COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_LOGGER_LINT_FILES}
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
                ${CMAKE_CURRENT_SOURCE_DIR}/src ${CMAKE_CURRENT_SOURCE_DIR}/include
        COMMENT "Running cppcheck static analysis..."
    )
endif()

add_custom_target(linter-test
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: clang-format ==="
    COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_LOGGER_LINT_FILES}
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: cppcheck ==="
    COMMAND ${CPPCHECK_BIN} --enable=warning,style,performance,portability --std=c++20 --error-exitcode=1 --inline-suppr -i${CMAKE_CURRENT_BINARY_DIR} ${CMAKE_CURRENT_SOURCE_DIR}/src ${CMAKE_CURRENT_SOURCE_DIR}/include
    COMMENT "=== Running linter checks sequentially ==="
)

# ==============================================================================
# 2. UNIT-TEST (Сборка с покрытием и запуск)
# ==============================================================================
add_custom_target(unit-test
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/coverage_build 
            -DSTC_LOGGER_ENABLE_COVERAGE=ON -DSTC_LOGGER_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --target stc_logger_unit_tests stc_logger_integration_tests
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
            -DSTC_LOGGER_ENABLE_SANITIZERS=ON -DSTC_LOGGER_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    # ИСПРАВЛЕНО: Добавлена сборка интеграционных тестов
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --target stc_logger_unit_tests stc_logger_integration_tests
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --output-on-failure
    
    # --- Этап 2: Valgrind ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: Running Valgrind ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build 
            -DSTC_LOGGER_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    # ИСПРАВЛЕНО: Добавлена сборка интеграционных тестов
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build --target stc_logger_unit_tests stc_logger_integration_tests
    # Примечание: Valgrind запускается только для unit-тестов, чтобы избежать 
    # чрезмерного замедления из-за интеграционных тестов с реальным I/O.
    COMMAND valgrind --leak-check=full --show-leak-kinds=definite,indirect,possible --error-exitcode=1
            ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build/tests/stc_logger_unit_tests
            
    COMMENT "=== Running Memory Tests [Sanitizers + Valgrind] ==="
)

# ==============================================================================
# 4. INTEGR-TEST (Интеграционные тесты)
# ==============================================================================
add_custom_target(integr-test
    COMMAND ${CMAKE_CTEST_COMMAND} --output-on-failure -R "Integration"
    DEPENDS stc_logger_integration_tests
    COMMENT "=== Running Integration Tests ==="
)

# ==============================================================================
# 5. BENCHMARK-TEST (Нагрузочное тестирование)
# ==============================================================================
add_custom_target(benchmark-test
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: Building Benchmarks Release ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/benchmark_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/benchmark_build -DSTC_LOGGER_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Release
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/benchmark_build --target stc_logger_benchmarks
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: Running Benchmarks ==="
    COMMAND ${CMAKE_CURRENT_BINARY_DIR}/benchmark_build/tests/stc_logger_benchmarks --benchmark_min_time=1s --benchmark_out=${CMAKE_CURRENT_BINARY_DIR}/benchmark_results.json --benchmark_out_format=json
    COMMENT "=== Running Performance Benchmarks Isolated Release Build ==="
)

# ==============================================================================
# 6. GCOV-REPORT (Генерация отчета о покрытии)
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
# 7. TEST-ALL (Последовательный запуск всех видов тестов)
# ==============================================================================
add_custom_target(test-all
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    COMMAND ${CMAKE_COMMAND} -E echo "=== RUNNING FULL TEST SUITE [ALL] ==="
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    
    COMMAND ${CMAKE_COMMAND} -E echo "[1/6] Linters..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target linter-test
    
    COMMAND ${CMAKE_COMMAND} -E echo "[2/6] Unit Tests and Coverage..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target unit-test
    
    COMMAND ${CMAKE_COMMAND} -E echo "[3/6] Memory Tests..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target mem-test
    
    COMMAND ${CMAKE_COMMAND} -E echo "[4/6] Integration Tests..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target integr-test
    
    COMMAND ${CMAKE_COMMAND} -E echo "[5/6] Performance Benchmarks..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target benchmark-test
    
    COMMAND ${CMAKE_COMMAND} -E echo "[6/6] Coverage Report..."
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR} --target gcov-report
    
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
    COMMAND ${CMAKE_COMMAND} -E echo "=== ALL TESTS COMPLETED SUCCESSFULLY ==="
    COMMAND ${CMAKE_COMMAND} -E echo "========================================="
)

# ==============================================================================
# 8. DOCS (Генерация документации Doxygen)
# ==============================================================================
find_package(Doxygen)
if(DOXYGEN_FOUND)
    # Предполагается, что конфигурационный файл Doxyfile находится в директории docs/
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

PROJECT_NAME           = "STC: Logger library project"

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
FILE: docs/classes/AsyncFileSink.dox
================================================
[Binary file]


================================================
FILE: docs/classes/CircularRotationPolicy.dox
================================================
[Binary file]


================================================
FILE: docs/classes/CompositeFilter.dox
================================================
/**
 * @class stc::logger::CompositeFilter
 * @details 
 * Класс `CompositeFilter` реализует паттерн "Компоновщик" (Composite), 
 * позволяя строить сложные деревья условий фильтрации из простых фильтров 
 * (например, `LevelFilter`, `SourceFilter`).
 * 
 * @par Механизм Short-Circuit Evaluation
 * Для оптимизации производительности метод `ShouldPass` использует механизм 
 * короткого замыкания:
 * - **kAnd**: Итерация по дочерним фильтрам прекращается на первом же, 
 *   который вернул `false`.
 * - **kOr**: Итерация прекращается на первом фильтре, вернувшем `true`.
 * Это критически важно, если в композиции используются "тяжелые" фильтры 
 * (например, с регулярными выражениями) — они не будут вызваны, если результат 
 * уже предопределен более "дешевыми" фильтрами.
 * 
 * @par Порядок оценки (Evaluation Order)
 * Дочерние фильтры оцениваются строго в том порядке, в котором они были 
 * переданы в конструктор (согласно индексам вектора `filters_`). Для достижения 
 * максимальной производительности рекомендуется размещать самые "дешевые" 
 * и наиболее строгие фильтры (например, `LevelFilter`) в начале вектора, 
 * чтобы отсечь нежелательные сообщения до вызова ресурсоемких проверок.
 * 
 * @par Принцип Fail-Fast
 * Конструктор строго валидирует входные данные: передача пустого вектора 
 * фильтров немедленно генерирует `std::invalid_argument`. Это предотвращает 
 * создание "немых" конфигураций, которые могли бы привести к скрытым 
 * ошибкам маршрутизации логов (когда все сообщения молча отбрасываются 
 * или пропускаются из-за ошибки в логике сборки дерева).
 * 
 * @par Потокобезопасность
 * Класс является **Immutable** после конструирования. Потокобезопасность 
 * метода `ShouldPass` гарантируется при условии, что все дочерние фильтры 
 * также являются потокобезопасными (что верно для всех стандартных фильтров).
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Пропускаем только Info и выше, И только из файлов с "network" в имени
 * std::vector<std::shared_ptr<ILogFilter>> filters = {
 *     std::make_shared<LevelFilter>(LogLevel::kInfo), // Дешевый фильтр — первый
 *     std::make_shared<SourceFilter>("network", SourceMatchTarget::kFileName)
 * };
 * auto composite = std::make_shared<CompositeFilter>(std::move(filters), LogicOperator::kAnd);
 * logger->AddGlobalFilter(composite);
 * @endcode
 */


================================================
FILE: docs/classes/ConsoleSink.dox
================================================
/**
 * @class stc::logger::ConsoleSink
 * @details 
 * Класс `ConsoleSink` реализует приемник для вывода логов в стандартные 
 * потоки консоли. Он обеспечивает интеллектуальную маршрутизацию сообщений 
 * и опциональное цветовое выделение для улучшения читаемости.
 * 
 * @par Маршрутизация потоков (stdout и stderr)
 * Приемник автоматически разделяет логи по критичности:
 * - Сообщения уровней `kWarning`, `kError` и `kCritical` направляются в 
 *   стандартный поток ошибок (`stderr`). Это позволяет операционным системам 
 *   и скриптам корректно перенаправлять ошибки (например, `2> error.log`).
 * - Все остальные уровни (`kTrace`, `kDebug`, `kInfo`) выводятся в 
 *   стандартный поток вывода (`stdout`).
 * 
 * @par Цветной вывод (ANSI Escape Codes)
 * Если при конструировании передан флаг `use_colors = true` (по умолчанию), 
 * метод `Write` оборачивает текст сообщения в ANSI escape-последовательности 
 * для раскраски уровня логирования (например, красный для `kError`, желтый 
 * для `kWarning`). Это значительно ускоряет визуальный поиск ошибок в консоли.
 * Флаг `use_colors` следует отключать при выводе в файлы или при работе 
 * в средах, не поддерживающих ANSI (например, старые версии Windows CMD).
 * 
 * @par Потокобезопасность и атомарность вывода
 * Стандартные потоки `stdout` и `stderr` не гарантируют атомарность записи 
 * строк. Если несколько потоков одновременно пишут в консоль, их вывод 
 * может перемешаться (интерливинг), что особенно критично при использовании 
 * цветовых ANSI-кодов (сломанные теги цвета). 
 * Класс `ConsoleSink` решает эту проблему с помощью внутреннего `std::mutex`. 
 * Захват мьютекса гарантирует, что каждая запись (включая ANSI-коды, текст 
 * и сброс цвета) будет выведена атомарно, без вмешательства других потоков.
 * 
 * @par Принцип Fail-Fast
 * Конструктор строго валидирует входные данные: передача `nullptr` в качестве 
 * `formatter` немедленно генерирует `std::invalid_argument`, предотвращая 
 * падение приложения на этапе инициализации.
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Создаем консольный приемник с цветным выводом
 * auto console_sink = std::make_shared<ConsoleSink>(
 *     std::make_shared<TextFormatter>("[%time] [%level] %msg\n"),
 *     nullptr, // без локального фильтра
 *     true     // включить цвета
 * );
 * logger->AddSink(console_sink);
 * @endcode
 */


================================================
FILE: docs/classes/FileSink.dox
================================================
[Binary file]


================================================
FILE: docs/classes/ILogFilter.dox
================================================
/**
 * @class stc::logger::ILogFilter
 * @details 
 * Интерфейс `ILogFilter` реализует паттерн "Стратегия" (Strategy), позволяя 
 * динамически подменять алгоритмы фильтрации логов без изменения кода 
 * диспетчера (`Logger`) или приемников (`Sink`).
 * 
 * @par Архитектурная роль
 * Фильтры используются в двух точках конвейера диспетчеризации:
 * 1. **Глобальные фильтры** (`Logger::AddGlobalFilter`): Применяются до 
 *    передачи сообщения в какой-либо Sink. Реализуют механизм Short-Circuit: 
 *    если хотя бы один глобальный фильтр возвращает `false`, сообщение 
 *    немедленно отбрасывается, экономя ресурсы на форматировании и I/O.
 * 2. **Локальные фильтры** (`ILogSink::GetFilter`): Применяются индивидуально 
 *    для каждого Sink. Позволяют, например, направлять в файл только ошибки, 
 *    а в консоль выводить всё.
 * 
 * @par Гарантии потокобезопасности
 * Сам интерфейс не накладывает ограничений на потокобезопасность. 
 * Конкретные реализации (например, `LevelFilter` или `SourceFilter`) 
 * должны быть спроектированы так, чтобы их метод `ShouldPass` был 
 * потокобезопасным (thread-safe), так как он вызывается из множества 
 * потоков одновременно через `shared_lock` диспетчера.
 * 
 * @par Пример кастомной реализации
 * @code{.cpp}
 * class ThreadIdFilter final : public ILogFilter {
 *  public:
 *   bool ShouldPass(const LogRecord& record) const override {
 *     // Пропускаем логи только из главного потока
 *     return std::this_thread::get_id() == main_thread_id_;
 *   }
 *  private:
 *   std::thread::id main_thread_id_{std::this_thread::get_id()};
 * };
 * @endcode
 */


================================================
FILE: docs/classes/ILogFormatter.dox
================================================
/**
 * @class stc::logger::ILogFormatter
 * @details 
 * Интерфейс `ILogFormatter` реализует паттерн "Стратегия" (Strategy), позволяя 
 * динамически подменять алгоритмы сериализации логов без изменения кода 
 * диспетчера (`Logger`) или приемников (`Sink`).
 * 
 * @par Архитектурная роль
 * Каждый Sink владеет своим экземпляром форматтера. Это позволяет направлять 
 * одни и те же сообщения в разные приемники в различных форматах одновременно. 
 * Например, `ConsoleSink` может использовать `TextFormatter` для удобочитаемого 
 * вывода, а `FileSink` — `JsonFormatter` для последующего парсинга системами 
 * мониторинга (например, ELK Stack или Splunk).
 * 
 * @par Гарантии потокобезопасности
 * Метод `Format()` вызывается из множества потоков одновременно (через 
 * `shared_lock` диспетчера). Следовательно, конкретные реализации форматтеров 
 * должны быть спроектированы так, чтобы их метод `Format` был потокобезопасным 
 * (thread-safe) и не использовал разделяемое изменяемое состояние (shared mutable state).
 * 
 * @par Пример кастомной реализации
 * @code{.cpp}
 * class CsvFormatter final : public ILogFormatter {
 *  public:
 *   std::string Format(const LogRecord& record) const override {
 *     return std::to_string(record.timestamp.time_since_epoch().count()) + "," +
 *            LevelToString(record.level) + "," + 
 *            record.message + "\n";
 *   }
 * };
 * @endcode
 */


================================================
FILE: docs/classes/ilogger.dox
================================================
[Binary file]


================================================
FILE: docs/classes/ILogSink.dox
================================================
/**
 * @class stc::logger::ILogSink
 * @details 
 * Интерфейс `ILogSink` реализует паттерн "Наблюдатель" (Observer) и "Стратегия" 
 * (Strategy), позволяя динамически подменять механизмы доставки логов без 
 * изменения кода диспетчера (`Logger`).
 * 
 * @par Архитектурная роль и разделение ответственности
 * Ключевой особенностью интерфейса является разделение этапов форматирования 
 * и физической записи:
 * 1. **Форматирование**: Выполняется форматтером, полученным через `GetFormatter()`. 
 *    Это позволяет одному и тому же Sink'у всегда использовать специфичный для 
 *    него формат (например, `JsonFormatter` для `FileSink` и `TextFormatter` 
 *    для `ConsoleSink`).
 * 2. **Запись**: Метод `Write()` принимает уже готовую строку (`formatted_message`). 
 *    Это критически важно для производительности: диспетчер форматирует сообщение 
 *    один раз, а затем передает его всем зарегистрированным Sink'ам.
 * 
 * @par Гарантии потокобезопасности
 * Метод `Write()` вызывается из множества потоков одновременно (через 
 * `shared_lock` диспетчера). Следовательно, конкретные реализации Sink'ов 
 * **обязаны** быть потокобезопасными (thread-safe). Обычно это достигается 
 * использованием внутреннего `std::mutex` для защиты операций ввода-вывода 
 * или передачей данных в фоновый поток (как в `AsyncFileSink`).
 * 
 * @par Локальная фильтрация
 * Метод `GetFilter()` позволяет Sink'у иметь собственный, независимый от 
 * глобальных фильтров, механизм отсечения сообщений. Если метод возвращает 
 * `nullptr`, диспетчер пропускает этап локальной фильтрации для данного Sink'а.
 * 
 * @par Пример кастомной реализации
 * @code{.cpp}
 * class NetworkSink final : public ILogSink {
 *  public:
 *   NetworkSink(std::shared_ptr<ILogFormatter> fmt) : formatter_(std::move(fmt)) {}
 * 
 *   void Write(const LogRecord&, std::string_view msg) override {
 *     std::lock_guard lock(mutex_);
 *     socket_.send(msg.data(), msg.size());
 *   }
 * 
 *   void Flush() override { /* ... */ }
 *   std::shared_ptr<ILogFormatter> GetFormatter() const noexcept override { return formatter_; }
 *   std::shared_ptr<ILogFilter> GetFilter() const noexcept override { return nullptr; }
 * 
 *  private:
 *   std::shared_ptr<ILogFormatter> formatter_;
 *   std::mutex mutex_;
 *   // NetworkSocket socket_;
 * };
 * @endcode
 */


================================================
FILE: docs/classes/IRotationPolicy.dox
================================================
/**
 * @class stc::logger::IRotationPolicy
 * @details 
 * Интерфейс `IRotationPolicy` реализует паттерн "Стратегия" (Strategy), 
 * инкапсулируя правила принятия решений о ротации лог-файлов. 
 * 
 * @par Разделение ответственности (Separation of Concerns)
 * Ключевой архитектурной особенностью является строгое разделение логики 
 * и физического ввода-вывода:
 * - **Политика (IRotationPolicy)**: Отвечает исключительно за принятие решений 
 *   (когда ротировать, как именовать архивы, нужно ли удалять старые файлы). 
 *   Она не знает о существовании файловых дескрипторов или потоков.
 * - **Приемник (FileSink)**: Отвечает за физическое взаимодействие с файловой 
 *   системой (открытие, закрытие, переименование, усечение файлов).
 * Такое разделение позволяет легко добавлять новые типы ротации (например, 
 * по времени, по размеру, циклическую) без изменения кода `FileSink`.
 * 
 * @par Жизненный цикл ротации (Взаимодействие с FileSink)
 * При каждой записи `FileSink` вызывает `ShouldRotate()`. Если метод возвращает 
 * `true`, запускается конвейер ротации:
 * 1. Если `RequiresArchiving() == true`: `FileSink` закрывает текущий файл, 
 *    вызывает `GenerateRotatedFileName()` для получения пути архива, 
 *    переименовывает файл, открывает новый файл с исходным именем и вызывает 
 *    `OnRotationCompleted()`.
 * 2. Если `RequiresArchiving() == false` (циклическая ротация): `FileSink` 
 *    просто усекает (truncate) или перезаписывает текущий файл, затем вызывает 
 *    `OnRotationCompleted()`.
 * 
 * @par Хук пост-обработки (OnRotationCompleted)
 * Метод `OnRotationCompleted` вызывается после успешного физического 
 * переименования или усечения. Это идеальное место для реализации 
 * политик устаревания (retention policy), например, удаления архивов, 
 * если их количество превысило заданный лимит.
 * 
 * @par Потокобезопасность
 * Методы интерфейса вызываются из `FileSink`, который гарантирует, что 
 * операции ротации и записи не пересекаются. Однако, если конкретная 
 * реализация политики имеет изменяемое внутреннее состояние (например, 
 * счетчик сгенерированных архивов), она должна обеспечивать свою 
 * потокобезопасность (thread-safe) самостоятельно.
 */


================================================
FILE: docs/classes/JsonFormatter.dox
================================================
[Binary file]


================================================
FILE: docs/classes/LevelFilter.dox
================================================
/**
 * @class stc::logger::LevelFilter
 * @details 
 * Класс `LevelFilter` реализует базовый механизм отсечения сообщений по 
 * приоритету. Это самый "дешевый" фильтр в библиотеке, который должен 
 * применяться как можно раньше в конвейере диспетчеризации (в идеале — 
 * как глобальный фильтр в `Logger`), чтобы избежать затратных операций 
 * форматирования и ввода-вывода для отладочных сообщений в production.
 * 
 * @par Потокобезопасность и семантика времени жизни
 * Класс является **Immutable** (неизменяемым после конструирования). 
 * Поле `min_level_` устанавливается один раз и никогда не модифицируется. 
 * Это делает объект полностью потокобезопасным (thread-safe) и позволяет 
 * безопасно передавать один и тот же экземпляр фильтра в множество 
 * различных `Logger` или `Sink` без использования мьютексов.
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Пропускаем только Info, Warning, Error и Critical
 * auto filter = std::make_shared<LevelFilter>(LogLevel::kInfo);
 * logger->AddGlobalFilter(filter);
 * @endcode
 */


================================================
FILE: docs/classes/logger.dox
================================================
/**
* @class stc::logger::Logger
* 
* @details
* Класс `Logger` реализует паттерн "Наблюдатель" с конвейерной обработкой
* сообщений через фильтры и форматтеры.
*
* @par Потокобезопасность
* Используется `std::shared_mutex` для реализации паттерна Read-Write Lock.
* Методы регистрации событий (`Log` и его обертки) захватывают мьютекс
* в режиме чтения (`shared_lock`), что обеспечивает нулевые блокировки
* между пишущими потоками. Методы модификации состояния (`AddSink`,
* `AddGlobalFilter`) захватывают мьютекс эксклюзивно (`unique_lock`).
*
* @par Алгоритм диспетчеризации
* 1. Формирование `LogRecord` с захватом `std::source_location`.
* 2. Short-Circuit проверка `global_filters_`. При первом `false` — выход.
* 3. Итерация по `sinks_`. Проверка локального фильтра Sink'а.
* 4. Defensive Programming: если `sink->GetFormatter()` возвращает `nullptr`,
*    выполняется `continue` (защита от Segmentation Fault).
* 5. Форматирование и физическая запись (`sink->Write`).
*
* @par Гарантии изоляции исключений (Exception Isolation)
* Метод `Log` строго объявлен со спецификатором `noexcept`. Это 
* фундаментальное требование к инфраструктурному коду: диспетчер 
* логирования не должен быть причиной прерывания выполнения или падения 
* хост-приложения, даже если пользовательские реализации фильтров или 
* форматтеров генерируют исключения.
*
* В реализации применяется двухуровневая архитектура перехвата для 
* обеспечения отказоустойчивости:
* 1. **Глобальный перехват**: оборачивает создание `LogRecord` и проверку 
*    глобальных фильтров.
* 2. **Локальный перехват** (внутри цикла диспетчеризации): оборачивает 
*    вызовы локальных фильтров, форматтеров и методов `Write` каждого 
*    `Sink`. Это гарантирует, что сбой в одном приемнике (например, 
*    `std::bad_alloc` в `JsonFormatter`) не прервет логирование в 
*    остальные приемники.
*
* В случае перехвата исключения выполняется fallback-действие: 
* диагностическая информация выводится в `std::cerr`, что предотвращает 
* полное скрытие факта сбоя подсистемы логирования от системного 
* администратора.
*
* @par Принцип Fail-Fast
* Методы `AddSink()` и `AddGlobalFilter()` строго валидируют входные данные.
* При передаче `nullptr` немедленно выбрасывается `std::invalid_argument`.
* Это предотвращает попадание невалидных состояний в цепочку диспетчеризации
* и упрощает отладку конфигурации на этапе инициализации.
*
* @par Методы-обертки
* Методы `Trace()`, `Debug()`, `Info()`, `Warning()`, `Error()` и `Critical()`
* не содержат собственной логики. Они являются синтаксическим сахаром и
* делегируют вызов методу `Log()`, автоматически подставляя соответствующий
* уровень из перечисления `LogLevel`.
*
* @par Синхронность Flush()
* Вызов метода `Flush()` является **блокирующим**. Он захватывает `shared_lock`
* и последовательно вызывает `Flush()` у каждого зарегистрированного Sink'а.
* Метод вернет управление вызывающему потоку только после того, как все
* приемники гарантированно сбросят свои внутренние буферы на диск или в консоль.
*
* @par Инварианты и семантика времени жизни
* Объект `Logger` не поддерживает семантику перемещения и копирования
* (удаленные special member functions), чтобы гарантировать стабильность
* внутренних указателей и избежать скрытых гонок данных при реэссайнменте.
*
* @par Пример инициализации
* @code{.cpp}
* auto logger = std::make_unique<Logger>("MainService");
* logger->AddSink(std::make_shared<ConsoleSink>(formatter));
* logger->Info("Service started"); // Захват source_location происходит автоматически
* @endcode
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - @c Logger::Log: В сигнатуру метода добавлен спецификатор @c noexcept.
* - Реализована двухуровневая архитектура перехвата исключений (@c try-catch) 
*   с резервным выводом диагностики в @c std::cerr.
*
*   **Обоснование**
*   
*   Закрепление архитектуры изоляции исключений (Exception Isolation) и обеспечение 
*   отказоустойчивости (Fault Tolerance). Предотвращение каскадных отказов 
*   хост-приложения при сбоях в пользовательских компонентах форматирования или 
*   фильтрации.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальное создание класса.
* - Внедрен механизм Read-Write Lock на базе @c std::shared_mutex для 
*   минимизации блокировок при многопоточной записи логов.
* - Реализован конвейер диспетчеризации с Short-Circuit оценкой глобальных 
*   и локальных фильтров, а также защитная логика (Defensive Programming) 
*   при получении @c nullptr от форматтера.
* - Интегрирован автоматический захват контекста вызова через 
*   @c std::source_location (C++20).
* - Реализован синхронный метод @c Flush() для гарантированного сброса 
*   буферов всех зарегистрированных приемников (Sink).
*/


================================================
FILE: docs/classes/SizeRotationPolicy.dox
================================================
/**
 * @class stc::logger::SizeRotationPolicy
 * @details 
 * Класс `SizeRotationPolicy` реализует стратегию ротации лог-файлов, 
 * основанную на достижении файлом заданного размера. При срабатывании 
 * условия ротации текущий файл переименовывается с добавлением числового 
 * суффикса, а на его месте создается новый пустой файл.
 * 
 * @par Архитектурная роль и паттерн Strategy
 * Класс следует паттерну "Стратегия" (Strategy), инкапсулируя правила 
 * принятия решений о ротации. Физическое взаимодействие с файловой системой 
 * (открытие, закрытие, переименование) делегировано приемнику `FileSink`. 
 * Это разделение ответственности позволяет легко добавлять новые типы 
 * ротации (по времени, циклическую) без изменения кода `FileSink`.
 * 
 * @par Алгоритм индексации архивов
 * Метод `GenerateRotatedFileName` использует индексный суффикс для именования 
 * архивов. Алгоритм поиска следующего свободного индекса работает следующим образом:
 * 1. Начинает с индекса `1` (например, `app.log.1`).
 * 2. Проверяет существование файла с таким именем в файловой системе.
 * 3. Если файл существует, инкрементирует индекс и повторяет проверку.
 * 4. Возвращает первый найденный свободный индекс.
 * Это гарантирует, что архивы не перезаписывают друг друга, даже если 
 * ротация происходит с высокой частотой.
 * 
 * @par Retention Policy (Удаление устаревших архивов)
 * Метод `OnRotationCompleted` реализует политику устаревания: после успешного 
 * переименования файла он сканирует директорию на наличие всех архивов 
 * с индексными суффиксами (`.1`, `.2`, ...). Если количество найденных 
 * архивов превышает `max_archives_`, метод удаляет файлы с наибольшими 
 * индексами (самые старые), оставляя только `max_archives_` последних архивов.
 * Это предотвращает бесконечный рост дискового пространства, занимаемого логами.
 * 
 * @par Принцип Fail-Fast
 * Конструктор строго валидирует входные данные: передача `max_size_bytes == 0` 
 * немедленно генерирует `std::invalid_argument`. Это предотвращает создание 
 * нежизнеспособной конфигурации, которая могла бы привести к бесконечной 
 * ротации на каждом сообщении лога.
 * 
 * @par Потокобезопасность и Immutable-семантика
 * Класс является **Immutable** (неизменяемым после конструирования). 
 * Поля `max_size_bytes_` и `max_archives_` устанавливаются один раз и никогда 
 * не модифицируются. Это делает объект полностью потокобезопасным (thread-safe) 
 * и позволяет безопасно передавать один и тот же экземпляр политики в множество 
 * различных `FileSink` без использования мьютексов.
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Ротация при достижении 10 МБ, хранение не более 5 архивов
 * auto policy = std::make_shared<SizeRotationPolicy>(10 * 1024 * 1024, 5);
 * auto sink = std::make_shared<FileSink>("app.log", formatter, policy);
 * // После ротации: app.log (новый), app.log.1, app.log.2, ..., app.log.5
 * @endcode
 */


================================================
FILE: docs/classes/SourceFilter.dox
================================================
[Binary file]


================================================
FILE: docs/classes/TextFormatter.dox
================================================
/**
 * @class stc::logger::TextFormatter
 * @details 
 * Класс `TextFormatter` реализует механизм шаблонного форматирования, 
 * позволяя пользователю гибко настраивать визуальное представление логов 
 * для чтения человеком (например, в консоли или текстовых файлах).
 * 
 * @par Синтаксис шаблонов и плейсхолдеры
 * Шаблон (`pattern_`) представляет собой произвольную строку, в которой 
 * специальные последовательности (плейсхолдеры) заменяются на соответствующие 
 * поля из `LogRecord`:
 * - **%msg**: Текст сообщения.
 * - **%level**: Уровень логирования (TRACE, DEBUG, INFO, WARNING, ERROR, CRITICAL).
 * - **%file**: Имя файла, из которого вызван логгер (через `std::source_location`).
 * - **%func**: Имя функции, из которой вызван логгер.
 * - **%line**: Номер строки вызова.
 * - **%time**: Отформатированная временная метка (формат задается параметром `time_format`).
 * 
 * @par Обработка невалидных плейсхолдеров (Defensive Programming)
 * Если в шаблоне встречается неизвестная последовательность (например, `%xyz`) 
 * или одиночный символ `%` в конце строки, форматтер **не выбрасывает исключение** 
 * и не прерывает работу. Вместо этого символ `%` копируется в выходную строку 
 * как обычный литерал. Это обеспечивает устойчивость (robustness) конфигурации: 
 * опечатка в шаблоне не приведет к краху сервиса, а лишь отобразится в логе.
 * 
 * @par Форматирование времени
 * Параметр `time_format` использует синтаксис, совместимый с функцией 
 * `std::strftime` (например, `%Y-%m-%d %H:%M:%S`). Для обеспечения 
 * потокобезопасности в многопоточной среде используется POSIX-функция 
 * `localtime_r` вместо устаревшей и небезопасной `localtime`.
 * 
 * @par Производительность и оптимизация памяти
 * Метод `Format` спроектирован с учетом минимизации накладных расходов 
 * на аллокации в куче (hot path optimization):
 * 1. **Предварительное резервирование**: Перед началом форматирования вызывается 
 *    `output.reserve()`, исходя из длины шаблона, длины сообщения и фиксированного 
 *    запаса на метаданные. Это предотвращает множественные реаллокации `std::string`.
 * 2. **Быстрое сравнение**: Поиск плейсхолдеров осуществляется через 
 *    `std::string::compare`, что работает быстрее, чем создание подстрок 
 *    через `substr` на каждой итерации цикла.
 * 
 * @par Потокобезопасность
 * Класс является **Immutable** (неизменяемым после конструирования). 
 * Метод `Format` не использует разделяемое изменяемое состояние, что делает 
 * его полностью потокобезопасным (thread-safe) и позволяет безопасно 
 * передавать один экземпляр форматтера в множество `Sink`'ов.
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Формат: [Время] [Уровень] [Файл:Строка] Сообщение
 * auto formatter = std::make_shared<TextFormatter>(
 *     "[%time] [%level] [%file:%line] %msg\n", 
 *     "%H:%M:%S"
 * );
 * @endcode
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - @c TextFormatter::TextFormatter: Изменено значение аргумента по умолчанию 
 *   для параметра @c pattern.
 *   @par Обоснование
 *   Замена директив @c strftime (например, @c %Y-%m-%d %H:%M:%S) на внутренний 
 *   плейсхолдер библиотеки @c %time. Это устраняет дефект, при котором директивы 
 *   времени выводились как литеральный текст из-за несовместимости с внутренним 
 *   парсером плейсхолдеров класса, ожидающим строго определенные токены.
 * - @c TextFormatter::Format: Оптимизирован цикл парсинга шаблонов. 
 *   Внедрено предварительное резервирование памяти (@c reserve) и механизм 
 *   блочного копирования (Chunk Copying) с использованием @c std::string::append.
 *   @par Обоснование
 *   Устранение избыточных проверок границ внутри цикла и замена посимвольного 
 *   @c push_back на блочное копирование. Это позволяет использовать @c memcpy 
 *   для непрерывных участков текста, снижая нагрузку на конвейер CPU и 
 *   предсказатель ветвлений.
 * - @c TextFormatter::LevelToString: Возвращаемый тип изменен с @c std::string 
 *   на @c std::string_view.
 *   @par Обоснование
 *   Элиминация промежуточных аллокаций в куче при конвертации уровней 
 *   логирования в строковые литералы.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальное создание класса.
 * - Реализован механизм шаблонного форматирования с поддержкой внутренних 
 *   плейсхолдеров (@c %msg, @c %level, @c %time, @c %file, @c %func, @c %line).
 * - Внедрено безопасное форматирование времени через POSIX-функцию @c localtime_r.
 * - Реализована защитная логика (Defensive Programming) для обработки 
 *   невалидных плейсхолдеров без выброса исключений.
 */


================================================
FILE: docs/classes/TimeRotationPolicy.dox
================================================
/**
 * @class stc::logger::TimeRotationPolicy
 * @details 
 * Класс `TimeRotationPolicy` реализует стратегию ротации лог-файлов, 
 * основанную на достижении заданного временного интервала. При срабатывании 
 * условия ротации текущий файл переименовывается с добавлением временной 
 * метки, а на его месте создается новый пустой файл.
 * 
 * @par Механизм предотвращения дрейфа времени (Drift Prevention)
 * Ключевой архитектурной особенностью является алгоритм вычисления времени 
 * следующей ротации. В методе `OnRotationCompleted` новое время вычисляется 
 * как `next_rotation_time_ += interval_`, а не как `current_time + interval_`. 
 * Это критически важно для долгосрочных интервалов (например, сутки): 
 * такой подход гарантирует, что ротация будет происходить строго в заданные 
 * моменты времени (например, ровно в 00:00 каждый день), игнорируя задержки 
 * на саму операцию переименования файла или планировщика ОС.
 * 
 * @par Потокобезопасность и mutable std::mutex
 * Интерфейс `IRotationPolicy` требует, чтобы метод `ShouldRotate` был 
 * объявлен как `const`. Однако `TimeRotationPolicy` обладает изменяемым 
 * внутренним состоянием (`next_rotation_time_`), которое обновляется в 
 * `OnRotationCompleted` и читается в `ShouldRotate`. Для соблюдения 
 * контракта `const` и обеспечения потокобезопасности используется 
 * `mutable std::mutex`. Это позволяет безопасно вызывать методы объекта 
 * из разных потоков (хотя на практике один экземпляр политики обычно 
 * принадлежит одному `FileSink`).
 * 
 * @par Формат именования архивов
 * В отличие от индексного суффикса в `SizeRotationPolicy`, данный класс 
 * использует временные метки, формируемые с помощью `std::strftime` 
 * (по умолчанию `%Y%m%d_%H%M%S`). Это делает имена архивов 
 * человекочитаемыми и хронологически отсортированными (например, 
 * `app.log.20260717_120000`). Вероятность коллизии имен стремится к нулю, 
 * так как ротация происходит строго по расписанию.
 * 
 * @par Принцип Fail-Fast
 * Конструктор строго валидирует параметр `interval`. Если передано 
 * значение `<= 0`, немедленно генерируется `std::invalid_argument`. 
 * Это предотвращает создание конфигурации, которая могла бы вызвать 
 * непрерывную ротацию на каждом сообщении или деление на ноль при 
 * вычислении временных интервалов.
 * 
 * @par Пример использования
 * @code{.cpp}
 * // Ротация каждые 24 часа, формат имени: app.log.YYYYMMDD_HHMMSS
 * auto policy = std::make_shared<TimeRotationPolicy>(std::chrono::hours(24));
 * auto sink = std::make_shared<FileSink>("app.log", formatter, policy);
 * @endcode
 */


================================================
FILE: docs/classes/XmlFormatter.dox
================================================
/**
 * @class stc::logger::XmlFormatter
 * @details 
 * Класс @c XmlFormatter реализует сериализацию логов в формат NDXML 
 * (Newline Delimited XML). Каждая запись лога преобразуется в отдельный 
 * однострочный, самодостаточный XML-элемент, завершаемый символом новой 
 * строки (\n).
 * 
 * @par Архитектурная роль (NDXML)
 * Формат NDXML предполагает, что каждая строка в логе является валидным, 
 * закрытым XML-документом (например, @c `<log ...>...</log>`). Это позволяет:
 * 1. **Построчное чтение и агрегация**: Файлы можно обрабатывать построчно 
 *    стандартными утилитами (grep, awk) или потоковыми парсерами без необходимости 
 *    оборачивать все логи в единый корневой документ.
 * 2. **Безопасное дописывание (Append-only)**: Новые записи просто добавляются 
 *    в конец файла, что идеально подходит для ротации и конкурентной записи.
 * 
 * @par Структура XML-элемента и формат времени
 * Каждая запись генерируется в виде плоского элемента @c `<log>` с атрибутами:
 * - **timestamp**: Временная метка в формате **ISO 8601** с миллисекундами 
 *   и часовым поясом UTC (например, "2026-07-17T10:00:00.123Z").
 * - **level**: Строковое представление уровня ("TRACE", "INFO" и т.д.).
 * - **file**: Имя исходного файла из @c std::source_location.
 * - **line**: Номер строки вызова.
 * Текстовое содержимое сообщения (@c message) размещается внутри тега @c `<log>`.
 * 
 * @par Ручная сериализация и производительность (Hot Path)
 * Для минимизации накладных расходов в "горячем" пути библиотека **намеренно 
 * не использует** сторонние XML-библиотеки. Вместо этого применяется паттерн 
 * In-place Appending:
 * 1. **Предварительное резервирование**: Вызов @c output.reserve() перед 
 *    сборкой строки для предотвращения множественных реаллокаций буфера.
 * 2. **Блочное копирование (Chunk Copying)**: Непрерывные участки текста 
 *    копируются через @c std::string::append, позволяя использовать @c memcpy 
 *    под капотом и снижая нагрузку на предсказатель ветвлений CPU.
 * 3. **Zero-Allocation**: Использование @c std::string_view для строковых 
 *    литералов уровней логирования полностью исключает промежуточные аллокации 
 *    в куче при маппинге перечислений.
 * 
 * @par Безопасность данных (Экранирование XML)
 * Приватный метод @c AppendEscapedString автоматически экранирует все 
 * спецсимволы XML (@c <, @c >, @c &, @c ", @c ') на соответствующие мнемоники 
 * (@c &lt;, @c &gt;, @c &amp;, @c &quot;, @c &apos;), а также недопустимые 
 * управляющие символы ASCII (< 0x20) в числовые ссылки @c `&#xXX;` согласно 
 * спецификации XML 1.0. Данные дозаписываются напрямую в целевой буфер, что 
 * гарантирует валидность итогового документа.
 * 
 * @par Потокобезопасность
 * Класс является **Immutable** (не имеет полей изменяемого состояния) и использует 
 * только статические методы для вспомогательных операций. Это делает его 
 * абсолютно потокобезопасным (lock-free, thread-safe) и позволяет безопасно 
 * передавать один экземпляр форматтера в множество @c Sink'ов и потоков.
 * 
 * @par Пример использования
 * @code{.cpp}
 * auto formatter = std::make_shared<XmlFormatter>();
 * auto sink = std::make_shared<FileSink>("app.xml", formatter);
 * // Вывод: <log timestamp="2026-07-17T10:00:00.123Z" level="INFO" file="main.cpp" line="42">Started</log>
 * @endcode
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Приватные вспомогательные методы: @c EscapeXmlString переименован в 
 *   @c AppendEscapedString, @c FormatTimeIso8601 переименован в 
 *   @c AppendTimeIso8601. Их сигнатуры изменены на прием целевого буфера 
 *   (@c std::string& output).
 *   @par Обоснование
 *   Переход к паттерну In-place Appending для полной элиминации промежуточных 
 *   аллокаций в куче при сборке итоговой XML-строки.
 * - Приватный статический метод @c LevelToString: Возвращаемый тип изменен с 
 *   @c std::string на @c std::string_view.
 *   @par Обоснование
 *   Переход к модели Zero-Allocation. Строковые литералы имеют статический 
 *   срок жизни, что позволяет избежать создания временных объектов.
 * - Метод @c Format: Внедрено предварительное резервирование памяти 
 *   (@c reserve) и оптимизирован конвейер сборки строки.
 *   @par Обоснование
 *   Снижение нагрузки на конвейер CPU и предсказатель ветвлений за счет 
 *   минимизации операций выделения памяти и внедрения Chunk Copying.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальное создание класса.
 * - Реализована ручная сериализация в формат NDXML с поддержкой экранирования 
 *   спецсимволов и форматирования времени в ISO 8601.
 */


================================================
FILE: docs/data_structures/LogRecord.dox
================================================
/**
 * @struct stc::logger::LogRecord
 * @details 
 * Структура `LogRecord` является фундаментальной единицей данных в библиотеке. 
 * Она агрегирует всю информацию о событии, необходимую для последующей 
 * фильтрации, форматирования и маршрутизации.
 * 
 * @par Семантика полей
 * - **timestamp**: Используется `std::chrono::system_clock` для обеспечения 
 *   синхронизации с системным временем. Критично для корреляции логов между 
 *   разными сервисами.
 * - **level**: Строго типизированное перечисление (`enum class`), определяющее 
 *   приоритет сообщения. Влияет на маршрутизацию (stdout/stderr) и фильтрацию.
 * - **message**: Владеет строковыми данными (`std::string`). При создании записи 
 *   происходит копирование или перемещение строки.
 * - **location**: Захватывается автоматически через `std::source_location` 
 *   в момент вызова методов логгера. Позволяет фильтровать логи по источнику 
 *   и включать отладочную информацию без явной передачи макросов `__FILE__`.
 * 
 * @par Производительность и аллокации
 * Передача `LogRecord` по константной ссылке не вызывает дополнительных 
 * аллокаций. Однако, копирование самой структуры (например, при помещении 
 * в очередь `AsyncFileSink`) включает копирование внутренней строки `message`, 
 * что может быть узким местом при экстремально высоких нагрузках. 
 * 
 * В асинхронных приемниках архитектура оптимизирована так, чтобы форматирование 
 * происходило до помещения в очередь, а в саму очередь передается только 
 * готовая строка, что минимизирует работу с тяжелым объектом `LogRecord` 
 * в критических секциях.
 * 
 * @par Пример создания
 * @code{.cpp}
 * LogRecord record{
 *     std::chrono::system_clock::now(),
 *     LogLevel::kInfo,
 *     "Service started",
 *     std::source_location::current()
 * };
 * @endcode
 */


================================================
FILE: docs/enumerations/LogicOperations.dox
================================================
/**
 * @enum stc::logger::LogicOperator
 * @details 
 * Определяет булеву логику, применяемую к результатам дочерних фильтров 
 * в `CompositeFilter::ShouldPass`.
 * - **kAnd**: Логическое И. Композиция возвращает `true` только если 
 *   ВСЕ дочерние фильтры вернули `true`.
 * - **kOr**: Логическое ИЛИ. Композиция возвращает `true`, если ХОТЯ БЫ ОДИН 
 *   дочерний фильтр вернул `true`.
 */


================================================
FILE: docs/enumerations/LogLevel.dox
================================================
/**
 * @enum stc::logger::LogLevel
 * @details 
 * Перечисление `LogLevel` определяет строгую иерархию важности сообщений 
 * в системе логирования. Использование `enum class` (scoped enumeration) 
 * обеспечивает строгую типизацию, предотвращая неявные преобразования в 
 * целочисленные типы и повышая безопасность кода.
 * 
 * @par Иерархия уровней (по возрастанию важности)
 * 1. **kTrace**: Используется для детальной трассировки выполнения кода. 
 *    Включается только при глубокой отладке производительности или логики.
 * 2. **kDebug**: Содержит информацию о внутреннем состоянии приложения, 
 *    полезную для разработчиков (значения переменных, вход/выход из функций).
 * 3. **kInfo**: Стандартные сообщения о жизненном цикле приложения (запуск, 
 *    завершение, успешное выполнение операций). Включены по умолчанию.
 * 4. **kWarning**: Сигнализирует о нестандартных ситуациях, которые не являются 
 *    ошибками, но могут указывать на потенциальные проблемы (временная недоступность ресурса).
 * 5. **kError**: Ошибки, при которых конкретная операция не выполнена, 
 *    но приложение может продолжать работу (сбой сети, ошибка валидации).
 * 6. **kCritical**: Фатальные ошибки, после которых приложение не может 
 *    корректно функционировать и требует немедленного вмешательства.
 * 
 * @par Рекомендации по использованию
 * Фильтры (`LevelFilter`) используют порядковые значения этого перечисления 
 * для отсечения сообщений ниже заданного порога. Избегайте формирования 
 * тяжелых строк для уровней `kTrace` и `kDebug` в высоконагруженных циклах 
 * без предварительной проверки текущего порога логирования, чтобы минимизировать 
 * накладные расходы на аллокации памяти.
 * 
 * @par Пример проверки уровня
 * @code{.cpp}
 * // Защита от лишних аллокаций при отключенном уровне Debug
 * if (logger.IsEnabled(LogLevel::kDebug)) {
 *     logger.Debug("Heavy result: " + ComputeExpensiveString());
 * }
 * @endcode
 */


================================================
FILE: docs/enumerations/SourceMatchMode.dox
================================================
/**
 * @enum stc::logger::SourceMatchMode
 * @details 
 * Определяет алгоритм сопоставления строки источника с заданным шаблоном (`pattern_`).
 * Все операции сравнения являются **регистрозависимыми** (case-sensitive).
 * 
 * - **kExact**: Строгое равенство всей строки (`operator==`).
 * - **kContains**: Проверка наличия подстроки (аналог `std::string_view::find`).
 * - **kStartsWith**: Проверка префикса. Реализована защита от выхода за границы 
 *   памяти: если длина шаблона больше длины строки источника, сравнение 
 *   безопасно возвращает `false` без обращения к `substr`.
 */


================================================
FILE: docs/enumerations/SourceMatchTarget.dox
================================================
[Binary file]


================================================
FILE: docs/examples/example_async_highload.dox
================================================
[Binary file]


================================================
FILE: docs/examples/example_basic_sync.dox
================================================
[Binary file]


================================================
FILE: docs/examples/example_filtering.dox
================================================
/**
 * @page example_filtering Пример использования: Глобальная и локальная фильтрация
 * @brief Сценарий настройки двухуровневой системы фильтрации лог-сообщений для оптимизации производительности и гибкой маршрутизации.
 *
 * @par Архитектурное описание сценария
 * Данный сценарий демонстрирует использование двух независимых уровней 
 * фильтрации в библиотеке: глобального (на уровне диспетчера @c stc::logger::Logger) 
 * и локального (на уровне конкретного приемника @c stc::logger::ILogSink).
 * 
 * - @b Глобальная фильтрация (@c stc::logger::LevelFilter): Применяется диспетчером 
 *   до передачи сообщения в приемники. Она отсекает нежелательные логи на самом раннем 
 *   этапе, что критически важно для производительности: если сообщение отфильтровано 
 *   глобально, библиотека не тратит ресурсы на его форматирование и копирование 
 *   в очереди приемников (Zero-Allocation на этапе отсечения).
 * - @b Локальная фильтрация (@c stc::logger::SourceFilter): Применяется внутри 
 *   конкретного приемника. Она позволяет маршрутизировать сообщения по дополнительным 
 *   критериям (например, по имени модуля-источника), не влияя на другие приемники.
 *
 * @par Используемые компоненты
 * - @c stc::logger::TextFormatter: Сериализует структуру @c stc::logger::LogRecord 
 *   в человекочитаемый текстовый формат.
 * - @c stc::logger::LevelFilter: Глобальный фильтр, пропускающий только сообщения 
 *   с уровнем важности не ниже заданного порога.
 * - @c stc::logger::SourceFilter: Локальный фильтр, пропускающий только сообщения, 
 *   источник которых совпадает с заданной строкой.
 * - @c stc::logger::ConsoleSink: Синхронный приемник для вывода в консоль 
 *   (использует только глобальный фильтр).
 * - @c stc::logger::FileSink: Синхронный файловый приемник (использует глобальный 
 *   и локальный фильтры).
 *
 * @par Пример реализации
 * @code{.cpp}
 * #include "stc/logger/logger.hpp"
 * #include "stc/logger/sinks/console/console_sink.hpp"
 * #include "stc/logger/sinks/file/file_sink.hpp"
 * #include "stc/logger/formatters/text_formatter.hpp"
 * #include "stc/logger/filters/level_filter.hpp"
 * #include "stc/logger/filters/source_filter.hpp"
 * 
 * int main() {
 *     auto formatter = std::make_shared<stc::logger::TextFormatter>();
 * 
 *     // 1. Создание глобального фильтра
 *     // Пропускает только сообщения уровня WARNING и выше (WARNING, ERROR, CRITICAL).
 *     auto global_level_filter = std::make_shared<stc::logger::LevelFilter>(
 *         stc::logger::LogLevel::kWarning
 *     );
 * 
 *     // 2. Создание локального фильтра для файлового приемника
 *     // В файл будут записываться ТОЛЬКО логи, источник которых совпадает с "Database".
 *     auto local_source_filter = std::make_shared<stc::logger::SourceFilter>("Database");
 * 
 *     // 3. Создание приемников
 *     // Консольный приемник: не имеет локального фильтра.
 *     auto console_sink = std::make_shared<stc::logger::ConsoleSink>(formatter);
 * 
 *     // Файловый приемник: имеет локальный фильтр "Database".
 *     auto file_sink = std::make_shared<stc::logger::FileSink>(
 *         "database_errors.log", 
 *         formatter, 
 *         local_source_filter, // Локальный фильтр
 *         nullptr              // Политика ротации не используется
 *     );
 * 
 *     // 4. Инстанцирование диспетчера и настройка (Dependency Injection, без синглтонов)
 *     auto logger = std::make_shared<stc::logger::Logger>();
 *     logger->SetFilter(global_level_filter); // Установка глобального фильтра
 *     logger->AddSink(console_sink);
 *     logger->AddSink(file_sink);
 * 
 *     // 5. Генерация тестовых лог-сообщений (явный вызов через интерфейс ILogger)
 *     
 *     // Сценарий 1: INFO из "Network"
 *     // -> Отброшен глобальным фильтром (ниже kWarning). 
 *     //    Не попадает ни в консоль, ни в файл. Форматирование не выполняется.
 *     logger->Log(stc::logger::LogLevel::kInfo, "Network request received", "Network");
 * 
 *     // Сценарий 2: WARNING из "Network"
 *     // -> Проходит глобальный фильтр.
 *     // -> Попадает в консоль (нет локального фильтра).
 *     // -> Отброшен локальным фильтром file_sink (источник != "Database").
 *     logger->Log(stc::logger::LogLevel::kWarning, "Network timeout", "Network");
 * 
 *     // Сценарий 3: ERROR из "Database"
 *     // -> Проходит глобальный фильтр.
 *     // -> Попадает в консоль.
 *     // -> Проходит локальный фильтр file_sink (источник == "Database").
 *     logger->Log(stc::logger::LogLevel::kError, "Connection pool exhausted", "Database");
 * 
 *     // 6. Гарантированная доставка сообщений перед завершением (Defensive Programming)
 *     logger->Flush();
 * 
 *     return 0;
 * }
 * @endcode
 *
 * @par Анализ поведения и оптимизация производительности
 * - @b Экономия ресурсов на глобальном уровне: Поскольку @c stc::logger::LevelFilter 
 *   установлен как глобальный, диспетчер отклоняет сообщения низкого приоритета 
 *   до того, как будет вызван дорогостоящий @c stc::logger::TextFormatter. Это исключает 
 *   лишние аллокации строк и операции форматирования.
 * - @b Гибкость маршрутизации: Локальный фильтр @c stc::logger::SourceFilter позволяет 
 *   создать специализированный "тихий" лог-файл для критически важной подсистемы 
 *   (в данном примере — базы данных), не захламляя его логами от других модулей, 
 *   при этом сохраняя полную картину событий в основном консольном выводе.
 * - @b Независимость контекстов: Локальные фильтры не влияют друг на друга. 
 *   Добавление третьего приемника (например, сетевого syslog) со своим локальным 
 *   фильтром не потребует изменения логики существующих @c ConsoleSink и @c FileSink.
 */


================================================
FILE: docs/examples/example_rotation_circular.dox
================================================
[Binary file]


================================================
FILE: docs/examples/example_rotation_size.dox
================================================
/**
 * @page example_rotation_size Пример использования: Ротация по размеру с ограничением архивов
 * @brief Сценарий настройки ротации лог-файлов по достижении заданного размера с автоматическим удалением устаревших архивов.
 *
 * @par Архитектурное описание сценария
 * Данный сценарий демонстрирует конфигурацию приемника @c stc::logger::FileSink 
 * с использованием стратегии ротации @c stc::logger::SizeRotationPolicy. 
 * 
 * При достижении файлом заданного лимита размера (например, 1 МБ), текущий файл 
 * закрывается, переименовывается в архив с числовым суффиксом (например, @c app.log.1), 
 * и на его месте создается новый пустой файл с исходным именем. 
 * 
 * Ключевой особенностью является встроенная Retention Policy: стратегия автоматически 
 * отслеживает количество архивов и удаляет самые старые файлы, если их общее количество 
 * превышает заданный лимит @c max_archives. Это предотвращает неограниченный рост 
 * дискового пространства, занимаемого логами.
 *
 * @par Используемые компоненты
 * - @c stc::logger::TextFormatter: Сериализует структуру @c stc::logger::LogRecord 
 *   в человекочитаемый текстовый формат.
 * - @c stc::logger::FileSink: Синхронный файловый приемник. Выполняет физическое 
 *   переименование файлов и управление файловыми дескрипторами.
 * - @c stc::logger::SizeRotationPolicy: Стратегия ротации по размеру. Инкапсулирует 
 *   логику принятия решений о ротации, генерацию имен архивов и удаление устаревших файлов.
 *
 * @par Пример реализации
 * @code{.cpp}
 * #include "stc/logger/logger.hpp"
 * #include "stc/logger/sinks/file/file_sink.hpp"
 * #include "stc/logger/sinks/file/size_rotation_policy.hpp"
 * #include "stc/logger/formatters/text_formatter.hpp"
 * 
 * int main() {
 *     // 1. Инициализация форматтера
 *     auto formatter = std::make_shared<stc::logger::TextFormatter>();
 * 
 *     // 2. Создание стратегии ротации
 *     // Параметры:
 *     // - max_size_bytes: 1 MB (ротация при достижении 1 мегабайта)
 *     // - max_archives: 3 (хранить не более 3 архивов: app.log.1, .2, .3)
 *     auto rotation_policy = std::make_shared<stc::logger::SizeRotationPolicy>(
 *         1 * 1024 * 1024,  // 1 MB
 *         3                 // Хранить максимум 3 архива
 *     );
 * 
 *     // 3. Создание файлового приемника с политикой ротации
 *     auto file_sink = std::make_shared<stc::logger::FileSink>(
 *         "application.log", 
 *         formatter, 
 *         nullptr,              // Локальный фильтр не используется
 *         rotation_policy       // Стратегия ротации по размеру
 *     );
 * 
 *     // 4. Инстанцирование диспетчера (Dependency Injection, без синглтонов)
 *     auto logger = std::make_shared<stc::logger::Logger>();
 *     logger->AddSink(file_sink);
 * 
 *     // 5. Генерация лог-сообщений для демонстрации ротации (явный вызов через интерфейс)
 *     // При достижении 1 MB произойдет первая ротация:
 *     // - application.log -> application.log.1
 *     // - Создается новый application.log
 *     // При достижении 2 MB:
 *     // - application.log.1 -> application.log.2
 *     // - application.log -> application.log.1
 *     // При достижении 4 MB (количество архивов превышает лимит 3):
 *     // - application.log.3 удаляется (Retention Policy)
 *     // - application.log.2 -> application.log.3
 *     // - application.log.1 -> application.log.2
 *     // - application.log -> application.log.1
 *     for (int i = 0; i < 100000; ++i) {
 *         logger->Log(stc::logger::LogLevel::kInfo, 
 *             "Processing request ID: " + std::to_string(i) + 
 *             " with additional payload data for size testing");
 *     }
 * 
 *     // 6. Гарантированная доставка сообщений перед завершением (Defensive Programming)
 *     logger->Flush();
 * 
 *     return 0; // Деструктор logger корректно закроет файловые дескрипторы.
 * }
 * @endcode
 *
 * @par Анализ поведения файловой системы
 * - @b Алгоритм индексации: Стратегия использует линейный поиск следующего свободного 
 *   индекса, начиная с @c 1. Это гарантирует, что архивы не перезаписывают друг друга, 
 *   даже если ротация происходит с высокой частотой.
 * - @b Retention Policy: После каждой ротации метод @c OnRotationCompleted сканирует 
 *   директорию и удаляет файлы с наибольшими индексами (самые старые), если их количество 
 *   превышает @c max_archives. В примере выше, после 4-й ротации файл @c application.log.3 
 *   будет удален, так как лимит равен 3.
 * - @b Производительность: Операции переименования (@c rename) и удаления (@c remove) выполняются 
 *   синхронно в вызывающем потоке. Для высоконагруженных систем с частой ротацией рекомендуется 
 *   использовать асинхронный приемник @c stc::logger::AsyncFileSink, который перенесет 
 *   операции файловой системы в фоновый поток, изолируя бизнес-логику от блокировок I/O.
 *
 * @par Ограничения и предостережения
 * - @b Блокирующий характер: В синхронном режиме вызов метода логирования может заблокировать 
 *   поток на время выполнения операций @c rename и @c remove, если они занимают значительное время 
 *   (например, на сетевых файловых системах NFS или SMB).
 * - @b Атомарность переименования: Операция @c rename является атомарной на уровне большинства 
 *   файловых систем POSIX, что предотвращает потерю данных при сбое во время переименования. 
 *   Однако в средах Windows могут возникать конфликты блокировки файлов со стороны антивирусного ПО.
 */


================================================
FILE: docs/examples/example_rotation_time.dox
================================================
/**
 * @page example_rotation_time Пример использования: Ежедневная ротация по времени
 * @brief Сценарий настройки ротации лог-файлов по временному интервалу с хронологическим именованием архивов.
 *
 * @par Архитектурное описание сценария
 * Данный сценарий демонстрирует конфигурацию приемника @c stc::logger::FileSink 
 * с использованием стратегии ротации @c stc::logger::TimeRotationPolicy. 
 * 
 * В отличие от ротации по размеру, данная стратегия инициирует процесс архивации 
 * строго по расписанию, привязанному к абсолютным моментам времени. При срабатывании 
 * условия ротации текущий файл переименовывается с добавлением временной метки, 
 * сформированной по шаблону @c std::strftime (например, @c app.log.20260717_000000), 
 * и на его месте создается новый пустой файл.
 * 
 * Ключевой архитектурной особенностью является механизм предотвращения дрейфа времени 
 * (Drift Prevention): новое время ротации вычисляется как инкремент предыдущего 
 * (@c next_rotation_time_ += interval_), а не как смещение от текущего момента 
 * (@c now() + interval_). Это гарантирует, что при суточном интервале ротация всегда 
 * происходит ровно в 00:00:00, независимо от задержек на саму операцию переименования.
 *
 * @par Используемые компоненты
 * - @c stc::logger::TextFormatter: Сериализует структуру @c stc::logger::LogRecord 
 *   в человекочитаемый текстовый формат.
 * - @c stc::logger::FileSink: Синхронный файловый приемник. Выполняет физическое 
 *   переименование файлов и управление файловыми дескрипторами.
 * - @c stc::logger::TimeRotationPolicy: Стратегия ротации по времени. Инкапсулирует 
 *   логику расписания, генерацию имен на основе временных меток и защиту от дрейфа.
 *
 * @par Пример реализации
 * @code{.cpp}
 * #include "stc/logger/logger.hpp"
 * #include "stc/logger/sinks/file/file_sink.hpp"
 * #include "stc/logger/sinks/file/time_rotation_policy.hpp"
 * #include "stc/logger/formatters/text_formatter.hpp"
 * 
 * int main() {
 *     // 1. Инициализация форматтера
 *     auto formatter = std::make_shared<stc::logger::TextFormatter>();
 * 
 *     // 2. Создание стратегии ротации по времени
 *     // Параметры:
 *     // - interval: 24 часа (ежесуточная ротация)
 *     // - time_format: "%Y%m%d_%H%M%S" (формат по умолчанию, 
 *     //   например: 20260717_000000)
 *     auto rotation_policy = std::make_shared<stc::logger::TimeRotationPolicy>(
 *         std::chrono::hours(24),
 *         "%Y%m%d_%H%M%S"
 *     );
 * 
 *     // 3. Создание файлового приемника с политикой ротации
 *     auto file_sink = std::make_shared<stc::logger::FileSink>(
 *         "application.log", 
 *         formatter, 
 *         nullptr,              // Локальный фильтр не используется
 *         rotation_policy       // Стратегия ротации по времени
 *     );
 * 
 *     // 4. Инстанцирование диспетчера (Dependency Injection, без синглтонов)
 *     auto logger = std::make_shared<stc::logger::Logger>();
 *     logger->AddSink(file_sink);
 * 
 *     // 5. Генерация лог-сообщений (явный вызов через интерфейс ILogger)
 *     // Ротация произойдет автоматически при достижении next_rotation_time_
 *     logger->Log(stc::logger::LogLevel::kInfo, "Application started.");
 *     logger->Log(stc::logger::LogLevel::kInfo, "Processing data...");
 * 
 *     // 6. Гарантированная доставка сообщений перед завершением (Defensive Programming)
 *     logger->Flush();
 * 
 *     return 0; // Деструктор logger корректно закроет файловые дескрипторы.
 * }
 * @endcode
 *
 * @par Анализ поведения файловой системы
 * - @b Хронологическое именование: Архивы получают имена вида 
 *   @c application.log.20260717_000000, @c application.log.20260718_000000. 
 *   Лексикографическая сортировка таких имен совпадает с хронологической, 
 *   что упрощает навигацию и автоматическую обработку внешними скриптами.
 * - @b Отсутствие встроенной Retention Policy: В отличие от 
 *   @c stc::logger::SizeRotationPolicy, метод @c OnRotationCompleted в данной 
 *   стратегии не выполняет удаления старых архивов. Количество файлов на диске 
 *   будет расти бесконечно. Управление жизненным циклом архивов делегируется 
 *   внешним инструментам (@c logrotate, @c cron, системы хранения ELK/Splunk).
 * - @b Предотвращение дрейфа: Если первая ротация произошла в 00:00:00.005 
 *   (с задержкой 5 мс), следующая произойдет ровно в 00:00:00 следующего дня, 
 *   а не в 00:00:00.005. Накопление дрейфа исключено на любом горизонте 
 *   планирования.
 *
 * @par Ограничения и предостережения
 * - @b Коллизии имен при низкой гранулярности формата: Если задан формат 
 *   с точностью только до дня (@c %Y%m%d), а ротация инициируется несколько 
 *   раз в сутки (например, из-за перезапуска приложения), метод 
 *   @c GenerateRotatedFileName вернет одинаковые пути, что приведет к 
 *   перезаписи архива. Для предотвращения коллизий рекомендуется использовать 
 *   формат с точностью не ниже секунды (@c %Y%m%d_%H%M%S).
 * - @b Блокирующий характер: Как и в случае ротации по размеру, в синхронном 
 *   режиме операции переименования блокируют вызывающий поток. Для 
 *   высоконагруженных систем рекомендуется использовать 
 *   @c stc::logger::AsyncFileSink.
 * - @b Зависимость от системных часов: Стратегия полагается на 
 *   @c std::chrono::system_clock. Корректировка системного времени (NTP sync, 
 *   ручной перевод часов) может привести к непредсказуемому срабатыванию 
 *   или пропуску ротации.
 */


================================================
FILE: docs/files/async_file_sink.cpp.dox
================================================
/**
* @file async_file_sink.cpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Метод @c Write и очередь сообщений: Внедрена обработка переполнения 
*   очереди через перечисление @c OverflowPolicy (@c kDrop, @c kFailFast, 
*   @c kBlock). В режиме @c kDrop атомарно инкрементируется счетчик 
*   @c dropped_records_.
*   @par Обоснование
*   Предотвращение неограниченного роста потребления памяти (OOM) при 
*   всплесках логирования и обеспечение предсказуемого поведения под 
*   высокой нагрузкой (High-Load).
* - Фоновый цикл (@c WorkerLoop): Реализована логика самовосстановления 
*   (Self-Healing) файлового дескриптора и маршрутизация ошибок ввода-вывода 
*   через вспомогательную функцию @c ReportError и опциональный @c ErrorCallback.
*   @par Обоснование
*   Повышение отказоустойчивости (Fault Tolerance) и наблюдаемости 
*   (Observability). Предотвращение безвозвратной потери логов при временных 
*   сбоях файловой системы без прерывания фонового потока.
* - Метод @c Flush: Гарантировано принудительное пробуждение фонового потока 
*   и ожидание полной обработки очереди (использование @c notify_all и 
*   барьерной синхронизации через условие).
*   @par Обоснование
*   Устранение гонок данных и гарантия физического сброса буферов на диск 
*   перед возвратом управления вызывающему потоку, что критично для 
*   корректного завершения работы (graceful shutdown).
* - Деструктор: Устранено неопределенное поведение (UB). Гарантируется 
*   кооперативное завершение фонового потока и безопасный сброс буферов 
*   до выхода из деструктора.
*   @par Обоснование
*   Предотвращение краха приложения (Segmentation Fault / UB) при разрушении 
*   объекта @c AsyncFileSink во время активной фоновой записи или незавершенных 
*   операций ввода-вывода.
* - Добавлены директивы @c // LCOV_EXCL_LINE для исключения из отчетов 
*   покрытия веток обработки критических ошибок ОС.
*   @par Обоснование
*   Защитное программирование (Defensive Programming). Данные ветки 
*   предназначены исключительно для предотвращения падения фонового потока 
*   при нештатном поведении ОС и недостижимы в штатном режиме.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальная реализация файла.
* - Реализован фоновый рабочий цикл (@c WorkerLoop) с потокобезопасной 
*   очередью сообщений для разгрузки "горячего" пути (hot path) диспетчера.
* - Внедрена интеграция с абстрактной стратегией ротации (@c IRotationPolicy) 
*   в контексте фонового потока.
* - Реализованы базовые методы постановки сообщения в очередь (@c Write) 
*   и синхронизации (@c Flush).
*/


================================================
FILE: docs/files/async_file_sink.hpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/composite_filter.cpp.dox
================================================
/**
* @file composite_filter.cpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Конструктор класса: Внедрена строгая валидация входного контейнера 
*   фильтров на наличие невалидных указателей (@c nullptr).
*   @par Обоснование
*   Применение принципа Fail-Fast. Немедленный выброс исключения 
*   @c std::invalid_argument при обнаружении @c nullptr предотвращает 
*   попадание невалидных состояний в цепочку диспетчеризации и исключает 
*   риск падения приложения (Segmentation Fault) на этапе выполнения 
*   фильтрации в "горячем" пути (hot path).
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальная реализация файла.
* - Реализован метод @c IsAllowed с поддержкой композитной логики 
*   фильтрации.
* - Внедрен механизм короткого замыкания (Short-Circuit Evaluation): 
*   итерация по фильтрам прекращается при первом получении @c false, 
*   что минимизирует накладные расходы на вычисления.
*/


================================================
FILE: docs/files/file_sink.cpp.dox
================================================
/**
* @file file_sink.cpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Внедрена маршрутизация ошибок ввода-вывода через вспомогательную функцию 
*   @c ReportError и опциональный @c ErrorCallback.
*   @par Обоснование
*   Декомпозиция обработки ошибок. Предоставление хост-приложению возможности 
*   программно реагировать на сбои файловой системы (например, @c ENOSPC или 
*   @c EACCES) без жесткой зависимости от вывода в @c std::cerr.
* - Реализована логика самовосстановления (Self-Healing) файлового дескриптора 
*   при возникновении ошибок записи или потере файла.
*   @par Обоснование
*   Повышение отказоустойчивости (Fault Tolerance). Предотвращение безвозвратной 
*   потери логов при временных сбоях файловой системы или внешнем удалении/перемещении 
*   файла операционной системой.
* - Добавлены директивы @c // LCOV_EXCL_LINE для исключения из отчетов покрытия 
*   веток обработки критических ошибок (например, исключений при вызове 
*   @c std::filesystem::file_size).
*   @par Обоснование
*   Защитное программирование (Defensive Programming). Данные ветки предназначены 
*   исключительно для предотвращения падения приложения (UB/Segfault) при нештатном 
*   поведении ОС и недостижимы в штатном режиме работы.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальная реализация файла.
* - Реализован метод @c Write с синхронной записью отформатированных сообщений 
*   в файловый поток.
* - Внедрен метод @c Flush для гарантированного сброса внутренних буферов на диск.
* - Добавлена инициализация и отслеживание текущего размера файла (@c current_size_) 
*   через @c std::filesystem::file_size для корректной интеграции с политиками ротации.
*/


================================================
FILE: docs/files/file_sink.hpp.dox
================================================
/**
* @file file_sink.hpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Определен алиас типа @c ErrorCallback (сигнатура коллбэка обработки 
*   ошибок ввода-вывода) в публичном интерфейсе класса.
* - Конструктор класса: Внедрен опциональный параметр типа @c ErrorCallback.
*   @par Обоснование
*   Декомпозиция обработки ошибок ввода-вывода. Предоставление хост-приложению 
*   возможности программно реагировать на сбои файловой системы (например, 
*   @c ENOSPC или @c EACCES) через пользовательский callback. Это исключает 
*   жесткую зависимость от вывода в @c std::cerr и предотвращает нежелательные 
*   прерывания выполнения бизнес-логики при возникновении исключительных 
*   ситуаций на уровне ОС.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальное создание файла.
* - Добавлен класс @c FileSink, реализующий интерфейс @c ILogSink для 
*   синхронной записи логов в файловую систему.
* - Определен контракт на поддержку базовых операций: открытие файла в режиме 
*   дозаписи (@c std::ios::app), запись отформатированных сообщений и 
*   принудительный сброс буферов (@c Flush).
*/


================================================
FILE: docs/files/ilogger.hpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/json_formatter.cpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/json_formatter.hpp.dox
================================================
/**
* @file json_formatter.hpp
* @brief История изменений заголовочного файла json_formatter.hpp.
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Приватные вспомогательные методы: @c EscapeJsonString переименован в 
*   @c AppendEscapedString, @c FormatTimeIso8601 переименован в 
*   @c AppendTimeIso8601.
*   @par Обоснование
*   Переход к паттерну In-place Appending. Методы более не возвращают 
*   новый объект @c std::string, а принимают целевой буфер 
*   (@c std::string& output) и дописывают данные напрямую в него. 
*   Переименование отражает новую семантику (добавление/append вместо 
*   создания/escape). Это полностью исключает промежуточные аллокации 
*   в куче и копирования памяти при сборке итоговой JSON-строки.
* - Приватный статический метод @c LevelToString: Возвращаемый тип изменен с 
*   @c std::string на @c std::string_view.
*   @par Обоснование
*   Переход к модели Zero-Allocation. Строковые литералы уровней логирования 
*   имеют статический срок жизни, что позволяет возвращать @c std::string_view 
*   без накладных расходов на создание временных объектов @c std::string.
* - Все изменения строго изолированы в @c private секции класса. Публичный 
*   контракт метода @c Format сохранен без изменений для обеспечения полной 
*   обратной совместимости API.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальное создание файла.
* - Добавлен класс @c JsonFormatter, реализующий интерфейс @c ILogFormatter.
* - Определен контракт на сериализацию @c LogRecord в формат JSON с поддержкой 
*   экранирования специальных символов и форматирования временных меток.
*/


================================================
FILE: docs/files/logger.cpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/logger.hpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/text_formatter.cpp.dox
================================================
/**
* @file text_formatter.cpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - @c TextFormatter::TextFormatter: Изменено значение аргумента по умолчанию 
*   для параметра @c pattern (замена директив @c strftime на внутренний 
*   плейсхолдер @c %time).
*
*   **Обоснование**
*
*   Устранение критического дефекта, при котором парсер шаблонов, не распознавая 
*   директивы @c strftime, выводил их как литеральный текст из-за несовместимости 
*   с внутренним механизмом подстановки плейсхолдеров.
*
* - @c TextFormatter::Format: Оптимизирован цикл парсинга шаблонов. 
*   Длина строки извлечена в локальную константу, внедрен механизм 
*   блочного копирования (Chunk Copying) и предварительное резервирование 
*   памяти (@c reserve).
*
*   **Обоснование**
*
*   Устранение избыточных проверок границ внутри цикла и замена 
*   посимвольного @c push_back на @c std::string::append. Это позволяет 
*   использовать @c memcpy для непрерывных участков текста, снижая 
*   нагрузку на конвейер CPU и предсказатель ветвлений.
*
* - @c TextFormatter::LevelToString: Возвращаемый тип изменен с @c std::string 
*   на @c std::string_view.
*
*   **Обоснование**
*
*   Элиминация промежуточных аллокаций в куче при конвертации уровней 
*   логирования в строковые литералы.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальная реализация файла.
* - Реализован метод @c Format с парсингом пользовательских шаблонов 
*   и поддержкой внутренних плейсхолдеров (@c %msg, @c %level, @c %time и др.).
* - Использован @c std::string::compare для сопоставления плейсхолдеров 
*   без аллокаций промежуточных подстрок.
* - Реализовано форматирование временных меток через POSIX-функцию 
*   @c localtime_r для обеспечения потокобезопасности.
*/


================================================
FILE: docs/files/text_formatter.hpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/xml_formatter.cpp.dox
================================================
[Binary file]


================================================
FILE: docs/files/xml_formatter.hpp.dox
================================================
/**
* @file xml_formatter.hpp
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - Приватные вспомогательные методы: @c EscapeXmlString переименован в 
*   @c AppendEscapedString, @c FormatTimeIso8601 переименован в 
*   @c AppendTimeIso8601.
*   @par Обоснование
*   Переход к паттерну In-place Appending. Методы более не возвращают 
*   новый объект @c std::string, а принимают целевой буфер 
*   (@c std::string& output) и дописывают данные напрямую в него. 
*   Переименование отражает новую семантику (добавление/append вместо 
*   создания/escape). Это полностью исключает промежуточные аллокации 
*   в куче и копирования памяти при сборке итоговой XML-строки.
* - Приватный статический метод @c LevelToString: Возвращаемый тип изменен с 
*   @c std::string на @c std::string_view.
*   @par Обоснование
*   Переход к модели Zero-Allocation. Строковые литералы уровней логирования 
*   имеют статический срок жизни, что позволяет возвращать @c std::string_view 
*   без накладных расходов на создание временных объектов @c std::string.
* - Все изменения строго изолированы в @c private секции класса. Публичный 
*   контракт метода @c Format сохранен без изменений для обеспечения полной 
*   обратной совместимости API.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальное создание файла.
* - Добавлен класс @c XmlFormatter, реализующий интерфейс @c ILogFormatter.
* - Определен контракт на сериализацию @c LogRecord в формат XML с поддержкой 
*   экранирования специальных символов согласно спецификации XML 1.0 
*   (включая управляющие символы ASCII < 0x20) и форматирования временных меток.
*/


================================================
FILE: docs/functions/AsyncFileSink_Constructor.dox
================================================
/**
 * @fn stc::logger::AsyncFileSink::AsyncFileSink(std::string file_path, std::shared_ptr< ILogFormatter > formatter, std::shared_ptr< ILogFilter > filter=nullptr, std::shared_ptr< IRotationPolicy > rotation_policy=nullptr, std::size_t max_batch_size=64 *1024, std::chrono::milliseconds flush_interval=std::chrono::milliseconds(100), std::size_t max_queue_size=0, OverflowPolicy overflow_policy=OverflowPolicy::kDrop, ErrorCallback error_callback=nullptr)
 * @details 
 * Конструктор инициализирует асинхронный приемник, настраивает параметры 
 * пакетной записи (Batching), политики переполнения очереди и обработки 
 * ошибок, открывает целевой файл и запускает фоновый поток для обработки 
 * очереди сообщений.
 * 
 * @par Принцип Fail-Fast и валидация конфигурации
 * Конструктор строго проверяет параметр @c formatter. Если передан @c nullptr, 
 * немедленно выбрасывается исключение @c std::invalid_argument. Это предотвращает 
 * создание нежизнеспособного объекта и откладывает падение приложения 
 * (Segmentation Fault) до момента первой попытки форматирования лога.
 * 
 * @par Безопасный запуск фонового потока (Thread Startup Safety)
 * Критической архитектурной особенностью является порядок инициализации 
 * и запуска @c std::jthread:
 * 1. Сначала инициализируются все поля конфигурации, очереди (@c queue_), 
 *    мьютексы, а также новые параметры @c overflow_policy_ и @c error_callback_.
 * 2. Вызывается приватный метод @c OpenFile(). Начиная с версии 3.1.0, метод 
 *    не выбрасывает исключений при сбоях файловой системы. Ошибки маршрутизируются 
 *    через @c ErrorCallback, а объект переходит в "деградированное" состояние 
 *    с закрытым дескриптором.
 * 3. Только после инициализации всех полей инициализируется поле 
 *    @c worker_thread_ (которое объявлено в классе последним). Это гарантирует, 
 *    что к моменту старта функции @c WorkerLoop все структуры данных полностью 
 *    сконструированы и готовы к безопасному использованию, а механизм 
 *    самовосстановления (Self-Healing) сможет корректно обработать отсутствие 
 *    дескриптора и предпринять попытки его повторного открытия.
 * 
 * @par Семантика параметров Batching
 * - @c max_batch_size: Задает порог в байтах. Фоновый поток будет накапливать 
 *   сообщения в локальном буфере и вызывать @c write() в файл только когда 
 *   размер буфера достигнет этого значения. Это минимизирует системные вызовы.
 * - @c flush_interval: Задает максимальное время ожидания. Если интенсивность 
 *   логов низкая и @c max_batch_size не набирается, поток все равно выполнит 
 *   запись и сброс буферов по истечении этого интервала. Это предотвращает 
 *   ситуацию, при которой критические логи "зависают" в памяти неопределенное 
 *   время.
 * 
 * @par Семантика опциональных параметров и политик
 * - @c filter: Если передан @c nullptr, локальная фильтрация для данного 
 *   Sink'а не выполняется.
 * - @c rotation_policy: Если передан @c nullptr, приемник работает в режиме 
 *   простого дописывания (append-only) без ротации.
 * - @c overflow_policy: Определяет поведение Producer'а (метода @c Write) при 
 *   достижении лимита @c max_queue_size_ (@c kDrop, @c kFailFast, @c kBlock).
 * - @c error_callback: Опциональный коллбэк для маршрутизации критических 
 *   ошибок ввода-вывода из фонового потока. Если не задан (@c nullptr), 
 *   используется встроенный fallback (вывод в @c std::cerr).
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - В сигнатуру добавлены опциональные параметры @c OverflowPolicy и 
 *   @c ErrorCallback.
 * - Интеграция с @c ErrorCallback: Конструктор делегирует обработку ошибок 
 *   открытия файла фоновому потоку, отказываясь от выброса исключений при 
 *   сбоях @c OpenFile().
 *   @par Обоснование
 *   Повышение отказоустойчивости (Fault Tolerance). Предотвращение прерывания 
 *   инициализации хост-приложения из-за временных проблем с файловой системой 
 *   и обеспечение наблюдаемости (Observability) через пользовательский callback, 
 *   при сохранении гарантий безопасного запуска фонового потока.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация конструктора.
 * - Внедрен безопасный порядок инициализации @c std::jthread (поле объявлено 
 *   последним в классе для гарантии готовности всех зависимостей).
 * - Настройка параметров пакетной записи (Batching) и интервалов сброса.
 * - Реализована строгая валидация параметра @c formatter (Fail-Fast).
 */


================================================
FILE: docs/functions/AsyncFileSink_Flush.dox
================================================
/**
 * @fn void stc::logger::AsyncFileSink::Flush()
 * @details 
 * Метод выступает в роли строгого синхронизационного барьера (Synchronization 
 * Barrier), гарантируя, что все сообщения, помещенные в очередь до момента 
 * вызова @c Flush, будут физически записаны в файл и переданы в буферы 
 * операционной системы.
 * 
 * @par Механизм барьерной синхронизации (Barrier Synchronization)
 * Поскольку физическая запись происходит в фоновом потоке (@c WorkerLoop), 
 * метод @c Flush не может просто вызвать @c file_stream_.flush() напрямую — 
 * это привело бы к гонке данных (data race) с фоновым потоком и нарушило бы 
 * порядок записи. Вместо этого используется протокол строгой координации:
 * 1. @b Запрос (Producer): Вызывающий поток захватывает @c flush_mutex_, 
 *    устанавливает атомарный флаг @c flush_requested_ в @c true и блокируется 
 *    в ожидании на @c flush_cv_.
 * 2. @b Обработка (Consumer): Фоновый поток, завершив запись текущего пакета, 
 *    проверяет флаг @c flush_requested_. Обнаружив его, он вызывает 
 *    @c file_stream_.flush(), сбрасывает флаг в @c false и отправляет сигнал 
 *    @c flush_cv_.notify_all().
 * 3. @b Подтверждение: Вызывающий поток пробуждается, освобождает мьютекс 
 *    и возвращает управление.
 * 
 * @par Использование notify_all и устранение гонок данных
 * Механизм уведомления фонового потока использует @c notify_all вместо 
 * @c notify_one. Это критически важно для предотвращения состояний гонки 
 * (race conditions) при одновременном вызове @c Flush из множества потоков 
 * или при возникновении ложных пробуждений (spurious wakeups) в 
 * @c std::condition_variable. Барьерная синхронизация гарантирует, что 
 * вызывающий поток получит контроль только после полного завершения 
 * операции сброса буферов в ядро ОС.
 * 
 * @par Блокирующий характер и предостережения
 * Метод является @b синхронным и @b блокирующим. Вызывающий поток "замораживается" 
 * на время, необходимое фоновому потоку для обработки накопившейся очереди 
 * и выполнения системного вызова сброса буферов. Использование @c Flush в 
 * "горячих" путях (hot paths) или в высоконагруженных циклах категорически 
 * не рекомендуется, так как это сводит на нет преимущества асинхронной 
 * архитектуры и может привести к деградации производительности бизнес-логики.
 * 
 * @par Гарантии консистентности (Consistency Guarantees)
 * На момент возврата управления вызывающему потоку гарантируется, что:
 * - Очередь @c queue_ полностью пуста (все сообщения, поставленные до вызова, обработаны).
 * - Внутренние буферы @c std::ofstream сброшены в буферы ядра ОС (user-space 
 *   to kernel-space transfer completed).
 * - Порядок записи сообщений строго сохранен (happens-before).
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Устранены гонки данных (data races) при конкурентном вызове метода.
 * - Механизм уведомления фонового потока переведен с @c notify_one на 
 *   @c notify_all для обеспечения надежной барьерной синхронизации.
 *   @par Обоснование
 *   Предотвращение ложных пробуждений и гарантирование того, что вызывающий 
 *   поток получит управление строго после физического сброса буферов 
 *   @c std::ofstream в ядро ОС. Это критично для корректного завершения 
 *   работы (graceful shutdown) и аудита событий.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен базовый механизм двухфазного рукопожатия (Two-Phase Handshake) 
 *   с использованием @c flush_mutex_ и @c flush_cv_ для координации с 
 *   фоновым потоком @c WorkerLoop.
 */


================================================
FILE: docs/functions/AsyncFileSink_OpenFile.dox
================================================
/**
 * @fn void stc::logger::AsyncFileSink::OpenFile()
 * @details 
 * Приватный метод, отвечающий за физическое открытие файлового дескриптора 
 * и инициализацию внутреннего счетчика размера файла. Вызывается из 
 * конструктора класса для первичной инициализации, а также из фонового 
 * потока (@c WorkerLoop) в рамках механизма самовосстановления (Self-Healing) 
 * при потере дескриптора.
 * 
 * @par Режимы открытия файла (app и ate)
 * Метод открывает файл с использованием комбинации флагов: 
 * @c std::ios::out | @c std::ios::app | @c std::ios::ate.
 * - @c std::ios::app: Гарантирует атомарное добавление данных в конец 
 *   файла на уровне операционной системы.
 * - @c std::ios::ate: Принудительно перемещает указатель позиции в конец 
 *   файла сразу после открытия.
 * 
 * @par Инициализация current_size_ (Отказ от stat)
 * Благодаря флагу @c ate, метод вызывает @c file_stream_.tellp() для получения 
 * точного начального размера файла. Это значение кастуется к @c std::uint64_t 
 * и сохраняется в @c current_size_. Оптимизация полностью исключает 
 * необходимость выполнения системного вызова @c stat() в конструкторе, 
 * обеспечивая предсказуемую задержку при запуске приложения.
 * 
 * @par Контекст вызова и потокобезопасность
 * При первичном вызове из конструктора метод выполняется @b до инициализации 
 * и запуска @c std::jthread. Это означает отсутствие конкурентного доступа 
 * к @c file_stream_ на этапе старта. При повторных вызовах из @c WorkerLoop 
 * синхронизация гарантируется тем, что фоновый поток является единственным 
 * потребителем файлового дескриптора. Метод намеренно не захватывает 
 * внутренних мьютексов.
 * 
 * @par Обработка ошибок файловой системы (Отказ от исключений)
 * Начиная с версии 3.1.0, метод не выбрасывает исключений при сбоях 
 * открытия файла (например, @c EACCES, @c ENOENT). В случае неудачи 
 * поток остается закрытым, а факт ошибки маршрутизируется через 
 * вспомогательную функцию @c ReportError (вызов @c ErrorCallback). 
 * Это позволяет объекту @c AsyncFileSink перейти в "деградированное" 
 * состояние. Фоновый поток (@c WorkerLoop) будет периодически 
 * предпринимать попытки повторного вызова @c OpenFile() (Self-Healing), 
 * если права доступа или структура файлов будут восстановлены ОС.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Обработка ошибок: Исключен выброс исключений при неудачном открытии. 
 *   Ошибки теперь маршрутизируются через @c ReportError и @c ErrorCallback.
 * - Интеграция с Self-Healing: Метод адаптирован для безопасных повторных 
 *   вызовов из фонового потока (@c WorkerLoop) при временном восстановлении 
 *   файловой системы.
 *   @par Обоснование
 *   Повышение отказоустойчивости (Fault Tolerance). Предотвращение 
 *   прерывания инициализации хост-приложения из-за временных сбоев ОС 
 *   и обеспечение наблюдаемости (Observability) через пользовательский callback.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрено открытие с флагами @c app и @c ate для элиминации 
 *   системных вызовов @c stat() при инициализации @c current_size_.
 * - Реализована строгая проверка состояния потока с выбросом исключений 
 *   при невозможности открытия файла (Fail-Fast).
 */


================================================
FILE: docs/functions/AsyncFileSink_RotateIfNeeded.dox
================================================
/**
 * @fn void stc::logger::AsyncFileSink::RotateIfNeeded(std::chrono::system_clock::time_point now)
 * @details 
 * Приватный метод, выполняющий проверку условий ротации и физическое 
 * переименование файлов. В контексте асинхронного приемника данный метод 
 * вызывается исключительно из фонового потока (@c WorkerLoop) после успешной 
 * записи очередного пакета (batch) данных на диск и обновления @c current_size_.
 * 
 * @par Отсутствие необходимости в синхронизации (Lock-Free Execution)
 * Поскольку метод выполняется строго в рамках одного выделенного фонового 
 * потока (Consumer), он имеет эксклюзивный доступ к @c file_stream_, 
 * @c current_size_ и @c rotation_policy_. Следовательно, метод не захватывает 
 * ни @c queue_mutex_, ни какие-либо другие мьютексы. Это исключает contention 
 * (конкуренцию за блокировки) и гарантирует, что потенциально долгие операции 
 * файловой системы (переименование, создание нового файла) не заблокируют 
 * потоки-производители (Producer), продолжающие помещать логи в очередь.
 * 
 * @par Изоляция бизнес-потоков (Zero Impact on Producers)
 * В синхронном @c FileSink процесс ротации блокирует вызывающий поток. 
 * В @c AsyncFileSink вся тяжесть конвейера ротации (включая вызов 
 * @c OnRotationCompleted, который может выполнять операции удаления старых 
 * архивов через @c std::filesystem::remove) полностью абстрагирована от 
 * бизнес-логики приложения. Задержка, вносимая ротацией, влияет только 
 * на латентность фонового потока, но не на время отклика основных потоков.
 * 
 * @par Обработка ошибок I/O и самовосстановление (Self-Healing)
 * Начиная с версии 3.1.0, метод не допускает проброса исключений из 
 * @c OpenFile() в случае сбоя ротации (например, @c ENOSPC, @c EACCES). 
 * Ошибки маршрутизируются через вспомогательную функцию @c ReportError 
 * и пользовательский @c ErrorCallback. Объект @c AsyncFileSink переходит 
 * в "деградированное" состояние (с закрытым дескриптором), а механизм 
 * самовосстановления (Self-Healing) в последующих итерациях @c WorkerLoop 
 * предпримет попытки повторного открытия файла, если проблемы с файловой 
 * системой будут устранены операционной системой. Это реализует принцип 
 * отказоустойчивости (Fault Tolerance), предотвращая аварийное завершение 
 * процесса (@c std::terminate) из-за временных сбоев диска.
 * 
 * @par Управление состоянием (current_size_)
 * Аналогично синхронной версии, сразу после успешного открытия нового файла 
 * внутренний счетчик @c current_size_ принудительно сбрасывается в @c 0, 
 * так как новый файл физически пуст и готов к приему следующих пакетов.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Обработка ошибок: Исключен проброс исключений из @c OpenFile() при 
 *   сбоях ротации. Ошибки теперь маршрутизируются через @c ReportError 
 *   и @c ErrorCallback.
 * - Интеграция с Self-Healing: Адаптация конвейера для безопасного перехода 
 *   в деградированное состояние с последующим восстановлением дескриптора 
 *   в фоновом потоке.
 *   @par Обоснование
 *   Переход от Fail-Fast (через @c std::terminate) к отказоустойчивости 
 *   (Fault Tolerance). Предотвращение краха хост-приложения из-за временных 
 *   сбоев файловой системы и обеспечение наблюдаемости (Observability) 
 *   через пользовательский callback.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрена изоляция бизнес-потоков: конвейер ротации выполняется 
 *   исключительно в фоновом потоке (@c WorkerLoop) без захвата мьютексов 
 *   очереди.
 * - Реализован принудительный сброс @c current_size_ в @c 0 после 
 *   успешного открытия нового файла.
 * - Зафиксирована семантика Fail-Fast: проброс исключений из @c OpenFile() 
 *   для немедленного обрушения процесса при фатальных ошибках I/O.
 */


================================================
FILE: docs/functions/AsyncFileSink_WorkerLoop.dox
================================================
/**
 * @fn void stc::logger::AsyncFileSink::WorkerLoop(std::stop_token stoken)
 * @details 
 * Приватный метод, представляющий собой основной цикл фонового потока 
 * (Consumer) в паттерне "Producer-Consumer". Он выполняется исключительно 
 * в контексте @c std::jthread и берет на себя всю тяжелую работу по 
 * физическому вводу-выводу, пакетной записи и ротации файлов.
 * 
 * @par Алгоритм пакетной записи и тайминги (Batching & Timing)
 * Метод использует @c queue_cv_.wait_for() с таймаутом, равным @c flush_interval_. 
 * Это позволяет потоку пробуждаться по двум событиям:
 * 1. @b Поступление новых данных: Producer уведомил через @c queue_cv_.notify_one().
 * 2. @b Истечение таймера: Прошло время @c flush_interval_, что гарантирует 
 *    запись логов на диск даже при низкой интенсивности генерации сообщений.
 * При пробуждении метод извлекает доступные сообщения из @c queue_ и конкатенирует 
 * их во внутренний строковый буфер. Если размер буфера достигает @c max_batch_size_, 
 * или сработал таймер, буфер одним системным вызовом @c write() записывается в 
 * @c file_stream_, после чего буфер очищается.
 * 
 * @par Обработка ошибок I/O и самовосстановление (Self-Healing)
 * Поскольку @c WorkerLoop является единственным владельцем файлового дескриптора, 
 * вся логика обработки сбоев ввода-вывода (например, @c ENOSPC, @c EIO при вызове 
 * @c write() или @c RotateIfNeeded) инкапсулирована здесь. При возникновении 
 * ошибки метод не прерывает цикл и не выбрасывает исключений. Вместо этого факт 
 * ошибки маршрутизируется через вспомогательную функцию @c ReportError в 
 * пользовательский @c ErrorCallback. Далее метод инициирует механизм 
 * самовосстановления: предпринимает попытки повторного вызова @c OpenFile() 
 * в следующих итерациях цикла, позволяя сервису продолжить работу после 
 * устранения временных сбоев файловой системы.
 * 
 * @par Координация принудительного Flush (Barrier Synchronization)
 * После каждой записи батча на диск метод проверяет атомарный флаг 
 * @c flush_requested_. Если он установлен в @c true (сигнал от Producer'а), 
 * метод вызывает @c file_stream_.flush(), сбрасывает флаг в @c false и 
 * отправляет уведомление через @c flush_cv_.notify_all(). 
 * Использование @c notify_all (вместо @c notify_one) является критическим 
 * архитектурным решением: оно устраняет гонки данных (data races) и ложные 
 * пробуждения (spurious wakeups), гарантируя, что вызывающий поток в методе 
 * @c Flush() получит контроль строго после физического сброса буферов в ядро ОС.
 * 
 * @par Graceful Shutdown и C++20 std::stop_token
 * Цикл продолжается до тех пор, пока @c stoken.stop_requested() не вернет 
 * @c true (сигнал поступает из деструктора @c AsyncFileSink при уничтожении 
 * объекта). При получении сигнала метод переходит в фазу "drain" (опустошение):
 * 1. Захватывает @c queue_mutex_ и переносит все оставшиеся сообщения из 
 *    @c queue_ в локальный буфер.
 * 2. Записывает их на диск (с применением механизмов Self-Healing, если 
 *    дескриптор был потерян к моменту остановки).
 * 3. Вызывает @c file_stream_.flush() и закрывает поток.
 * Это гарантирует отсутствие потери данных (data loss) и устраняет 
 * неопределенное поведение (UB) при штатном завершении работы приложения.
 * 
 * @par Потокобезопасность и изоляция ресурсов
 * Поскольку метод выполняется строго в одном выделенном потоке, доступ к 
 * @c file_stream_ и @c current_size_ не требует мьютексов. Синхронизация 
 * требуется только для взаимодействия с общими структурами данных: 
 * очередью (@c queue_mutex_) и механизмом flush (@c flush_mutex_).
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Координация Flush: Механизм уведомления Producer'а переведен с 
 *   @c notify_one на @c notify_all для обеспечения надежной барьерной 
 *   синхронизации.
 * - Обработка ошибок: Внедрена маршрутизация сбоев @c write() и ротации 
 *   через @c ReportError и @c ErrorCallback.
 * - Самовосстановление (Self-Healing): Добавлена логика периодических 
 *   попыток повторного открытия файла (@c OpenFile) при потере дескриптора 
 *   во время выполнения цикла.
 * - Graceful Shutdown: Уточнена фаза "drain" для гарантированного сохранения 
 *   оставшихся данных и предотвращения неопределенного поведения (UB) 
 *   при разрушении @c std::jthread.
 *   @par Обоснование
 *   Устранение гонок данных при конкурентном вызове @c Flush. Переход от 
 *   фатального завершения потока при ошибках I/O к отказоустойчивости 
 *   (Fault Tolerance) и наблюдаемости (Observability). Обеспечение 
 *   корректного кооперативного завершения фонового потока без потери 
 *   буферизованных сообщений.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен цикл ожидания с таймаутом (@c wait_for) для поддержки 
 *   пакетной записи (Batching) и таймеров сброса.
 * - Интегрирован вызов конвейера ротации (@c RotateIfNeeded) после 
 *   успешной записи пакета.
 * - Реализована базовая фаза "drain" для обработки сигнала @c stop_token.
 */


================================================
FILE: docs/functions/AsyncFileSink_Write.dox
================================================
[Binary file]


================================================
FILE: docs/functions/CircularRotationPolicy_Constructor.dox
================================================
[Binary file]


================================================
FILE: docs/functions/CircularRotationPolicy_GenerateRotatedFileName.dox
================================================
[Binary file]


================================================
FILE: docs/functions/CircularRotationPolicy_OnRotationCompleted.dox
================================================
/**
 * @fn void stc::logger::CircularRotationPolicy::OnRotationCompleted(const std::string& original_file_path, const std::string& rotated_file_path)
 * @details 
 * Метод реализует хук пост-обработки, обновляющий внутренний атомарный 
 * счетчик слотов после успешного завершения физической ротации файла 
 * приемником (`FileSink`).
 * 
 * @par Алгоритм работы (Lock-Free Increment)
 * Единственное действие метода — атомарный инкремент поля `next_index_` 
 * (с использованием `std::atomic::fetch_add` или `operator++`). Это гарантирует, 
 * что при следующем вызове `GenerateRotatedFileName` будет вычислен индекс 
 * следующего слота кольцевого буфера. Операция выполняется полностью в 
 * режиме lock-free, без системных вызовов и блокировок мьютексов.
 * 
 * @par Игнорирование параметров (Отсутствие Retention Policy)
 * Параметры `original_file_path` и `rotated_file_path` в данной реализации 
 * **полностью игнорируются**. В отличие от `SizeRotationPolicy`, которой 
 * необходимо сканировать файловую систему и удалять устаревшие архивы 
 * (Retention Policy), кольцевая стратегия не требует обслуживания. 
 * Перезапись старых файлов происходит автоматически за счет математической 
 * природы модульной арифметики и системного вызова `rename` (или `open` с 
 * флагом `O_TRUNC`), который физически перезаписывает файл с тем же именем 
 * на диске.
 * 
 * @par Гарантии производительности
 * Метод является предельно легковесным:
 * - **Вычислительная сложность**: O(1).
 * - **Операции ввода-вывода**: Отсутствуют (No I/O).
 * - **Аллокации**: Отсутствуют (no-alloc).
 * Это делает хук пост-обработки абсолютно прозрачным для производительности 
 * системы, даже если ротация происходит с высокой частотой.
 */


================================================
FILE: docs/functions/CircularRotationPolicy_RequiresArchiving.dox
================================================
/**
 * @fn bool stc::logger::CircularRotationPolicy::RequiresArchiving() const noexcept
 * @details 
 * Метод возвращает константное значение `true`, указывая приемнику 
 * (`FileSink`) на необходимость выполнения физической операции архивации 
 * (переименования) активного файла в путь целевого слота кольцевого буфера.
 * 
 * @par Архитектурная семантика и реализация slot-based ротации
 * Возврат `true` диктует `FileSink` закрыть текущий дескриптор и выполнить 
 * системный вызов переименования (rename) файла в вычисленный слот 
 * (например, `app.log.0`). 
 * Это критически важно для корректной работы механизма именованных слотов. 
 * Если бы метод возвращал `false` (как это предполагается для некоторых 
 * циклических политик в упрощенном описании базового интерфейса), `FileSink` 
 * попытался бы усечь (truncate) или перезаписать файл на месте без изменения 
 * его имени. Это сделало бы невозможным сохранение истории логов в виде 
 * отдельных файлов-слотов и полностью нарушило бы логику, заложенную в 
 * `GenerateRotatedFileName`.
 * 
 * @par Гарантии производительности
 * Метод является предельно легковесным и не оказывает влияния на 
 * пропускную способность системы:
 * - **Вычислительная сложность**: O(1).
 * - **Аллокации**: Отсутствуют (no-alloc).
 * - **Исключения**: `noexcept`.
 * Это позволяет `FileSink` безопасно вызывать метод в момент принятия 
 * решения о ротации без каких-либо накладных расходов.
 */


================================================
FILE: docs/functions/CircularRotationPolicy_ShouldRotate.dox
================================================
/**
 * @fn bool stc::logger::CircularRotationPolicy::ShouldRotate(std::uint64_t current_file_size_bytes, std::chrono::system_clock::time_point current_time) const
 * @details 
 * Метод реализует проверку достижения лог-файлом порогового размера, 
 * инициируя процесс ротации и последующей перезаписи следующего слота 
 * кольцевого буфера.
 * 
 * @par Логика работы
 * Метод сравнивает переданный параметр `current_file_size_bytes` с внутренним 
 * порогом `max_size_bytes_`. Если текущий размер файла больше или равен 
 * заданному лимиту, метод возвращает `true`. В противном случае возвращается 
 * `false`.
 * 
 * @par Использование параметров
 * Параметр `current_time` в данной реализации **полностью игнорируется**, 
 * так как стратегия циклической ротации зависит исключительно от объема 
 * записанных данных, а не от временных интервалов. Это сделано для унификации 
 * сигнатуры с базовым интерфейсом `IRotationPolicy` и позволяет использовать 
 * полиморфные контейнеры политик.
 * 
 * @par Гарантии производительности (Hot Path)
 * Метод вызывается `FileSink` с высокой частотой. Его реализация гарантирует:
 * - **Вычислительная сложность**: O(1). Выполняется одна операция сравнения 
 *   целых чисел (`>=`).
 * - **Аллокации**: Отсутствуют (no-alloc).
 * - **Исключения**: `noexcept`. Метод никогда не выбрасывает исключения, 
 *   что критически важно для стабильности процесса логирования.
 */


================================================
FILE: docs/functions/CompositeFilter_Constructor.dox
================================================
[Binary file]


================================================
FILE: docs/functions/CompositeFilter_ShouldPass.dox
================================================
[Binary file]


================================================
FILE: docs/functions/ConsoleSink_Constructor.dox
================================================
[Binary file]


================================================
FILE: docs/functions/ConsoleSink_Flush.dox
================================================
/**
 * @fn void stc::logger::ConsoleSink::Flush()
 * @details 
 * Метод принудительно сбрасывает внутренние буферы стандартных потоков 
 * C (stdout и stderr), гарантируя, что все ранее записанные сообщения 
 * физически отображены в терминале или переданы в перенаправленный пайп.
 * 
 * @par Блокирующий характер (Blocking I/O)
 * Вызов `Flush` является **синхронным и блокирующим**. Под капотом метод 
 * использует `std::fflush`. Если вывод перенаправлен в файл, сетевой сокет 
 * или терминал, который временно не отвечает (например, из-за нажатия Ctrl+S 
 * в консоли Linux), вызов `Flush` заблокирует вызывающий поток до тех пор, 
 * пока операционная система не освободит буфер или не восстановит связь.
 * 
 * @par Синхронизация с методом Write()
 * Для обеспечения строгого порядка (happens-before) и гарантии того, что 
 * на момент вызова `Flush` все предыдущие вызовы `Write` из других потоков 
 * уже завершили свою атомарную операцию вывода, метод `Flush` захватывает 
 * тот же внутренний `std::mutex`, что и `Write`. Это предотвращает ситуацию, 
 * при которой `Flush` сбрасывает буфер, в то время как другой поток еще 
 * формирует ANSI-последовательность.
 * 
 * @par Предостережения по производительности
 * Из-за блокирующей природы операций ввода-вывода консоли, вызов `Flush` 
 * в "горячих" путях (hot paths) или в высоконагруженных циклах 
 * категорически не рекомендуется. Стандартные потоки `stdout`/`stderr` 
 * по умолчанию буферизуются и сбрасываются автоматически при встрече 
 * символа новой строки (`\n`) или при заполнении буфера. Используйте 
 * явный `Flush` только в точках контроля (например, перед завершением 
 * приложения или при обработке фатальных ошибок уровня `kCritical`).
 */


================================================
FILE: docs/functions/ConsoleSink_Write.dox
================================================
[Binary file]


================================================
FILE: docs/functions/FileSink_Constructor.dox
================================================
/**
 * @fn stc::logger::FileSink::FileSink(std::string file_path, std::shared_ptr<ILogFormatter> formatter, std::shared_ptr<ILogFilter> filter, std::shared_ptr<IRotationPolicy> rotation_policy, ErrorCallback error_callback)
 * @details 
 * Конструктор инициализирует файловый приемник, открывает целевой файл 
 * и вычисляет его начальный размер для корректной работы механизма ротации.
 * 
 * @par Принцип Fail-Fast и валидация конфигурации
 * Конструктор строго проверяет параметр @c formatter. Если передан @c nullptr, 
 * немедленно выбрасывается исключение @c std::invalid_argument. Это предотвращает 
 * создание нежизнеспособного объекта и откладывает падение приложения 
 * (Segmentation Fault) до момента первой попытки записи лога, упрощая 
 * отладку конфигурации на этапе инициализации.
 * 
 * @par Инициализация файлового потока и оптимизация current_size_
 * Конструктор вызывает приватный метод @c OpenFile(), который открывает файл 
 * в режиме добавления (@c std::ios::app | @c std::ios::ate). Использование флага 
 * @c ate (at end) позволяет сразу переместить указатель в конец файла и 
 * вызвать @c tellg() для получения точного начального размера. Это значение 
 * записывается в @c current_size_. 
 * Такой подход критически важен: если приложение перезапускается и начинает 
 * дописывать логи в существующий файл, @c current_size_ будет корректно 
 * инициализирован, и политика ротации (например, @c SizeRotationPolicy) 
 * сможет точно определить, сколько байт осталось до достижения лимита, 
 * без необходимости выполнения дорогостоящего системного вызова @c stat().
 * 
 * @par Семантика опциональных параметров
 * - @c filter: Если передан @c nullptr (значение по умолчанию), диспетчер 
 *   (@c Logger) будет пропускать этап локальной фильтрации для данного Sink'а.
 * - @c rotation_policy: Если передан @c nullptr, приемник работает в режиме 
 *   простого дописывания (append-only) без какой-либо ротации. Вызовы 
 *   @c RotateIfNeeded в методе @c Write будут игнорироваться.
 * - @c error_callback: Если передан @c nullptr, ошибки ввода-вывода 
 *   маршрутизируются во встроенный fallback-обработчик (вывод в @c std::cerr).
 * 
 * @par Обработка ошибок файловой системы (Отказ от исключений)
 * Начиная с версии 3.1.0, конструктор **не выбрасывает исключений** при 
 * ошибках открытия файла (например, @c EACCES или @c ENOENT). Вместо этого 
 * ошибка фиксируется и маршрутизируется через вспомогательную функцию 
 * @c ReportError, которая вызывает предоставленный @c error_callback. 
 * Это архитектурное решение обеспечивает отказоустойчивость (Fault Tolerance): 
 * объект @c FileSink создается в "деградированном" состоянии, а механизм 
 * самовосстановления (Self-Healing) в методе @c Write предпримет попытки 
 * повторного открытия файла в рантайме, если права доступа или структура 
 * файлов будут восстановлены.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - В сигнатуру добавлен опциональный параметр @c ErrorCallback.
 * - Поведение при ошибках открытия файла изменено: вместо выброса исключений 
 *   (@c std::runtime_error / @c std::ios_base::failure) ошибки теперь 
 *   маршрутизируются через @c ReportError и пользовательский @c ErrorCallback.
 *   @par Обоснование
 *   Интеграция в общую архитектуру изоляции исключений (Exception Isolation). 
 *   Предотвращение прерывания инициализации хост-приложения из-за временных 
 *   проблем с файловой системой и предоставление возможности программной 
 *   обработки алертов (Observability) без нарушения контракта инфраструктурного кода.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация конструктора.
 * - Внедрена строгая валидация параметра @c formatter (Fail-Fast).
 * - Реализована инициализация @c current_size_ через открытие файла с флагом 
 *   @c std::ios::ate для элиминации системных вызовов @c stat() в "горячем" пути.
 * - Добавлена поддержка опциональных @c filter и @c rotation_policy.
 */


================================================
FILE: docs/functions/FileSink_Flush.dox
================================================
/**
 * @fn void stc::logger::FileSink::Flush()
 * @details 
 * Метод принудительно сбрасывает внутренние буферы файлового потока 
 * (@c std::ofstream), гарантируя передачу накопленных данных в буфер 
 * операционной системы.
 * 
 * @par Потокобезопасность и синхронизация (Concurrency)
 * Для обеспечения строгого порядка (happens-before) и предотвращения 
 * гонок данных (data races) с методом @c Write, метод @c Flush захватывает 
 * тот же внутренний @c std::mutex (@c mutex_). Это гарантирует, что на момент 
 * вызова @c flush() все предыдущие операции записи из других потоков 
 * полностью завершены, и в буфере не осталось "потерянных" фрагментов.
 * 
 * @par Семантика буферизации и ограничения стандарта C++
 * Под капотом метод вызывает @c std::ofstream::flush(). Важно понимать 
 * архитектурное ограничение: стандарт C++ гарантирует лишь очистку 
 * буферов пользовательского пространства (user-space) и передачу данных 
 * в буферы ядра операционной системы (kernel-space). 
 * Данный метод не гарантирует физическую запись данных на 
 * энергонезависимое устройство (диск). Для обеспечения аппаратной 
 * гарантии (например, вызова POSIX @c fsync() или @c fdatasync()) 
 * потребовалось бы использование платформо-зависимых системных вызовов 
 * и извлечение нативного файлового дескриптора (@c file_stream_.rdbuf()->fd()), 
 * что выходит за рамки кроссплатформенного дизайна библиотеки.
 * 
 * @par Предостережения по производительности (Blocking I/O)
 * Операция сброса буферов является синхронной и блокирующей. Если 
 * операционная система испытывает высокую нагрузку на подсистему 
 * ввода-вывода, или если файл расположен на сетевом хранилище (NFS/SMB), 
 * вызов @c Flush может заблокировать вызывающий поток на значительное время.
 * В связи с этим, явный вызов @c Flush в "горячих" путях (hot paths) 
 * категорически не рекомендуется. Стандартный механизм буферизации 
 * @c std::ofstream самостоятельно сбрасывает данные при заполнении буфера 
 * или при закрытии потока.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрена синхронизация через захват @c mutex_ для обеспечения 
 *   потокобезопасности при конкурентном вызове с методом @c Write.
 * - Реализован вызов @c std::ofstream::flush() для принудительного 
 *   сброса пользовательских буферов в ядро ОС.
 */


================================================
FILE: docs/functions/FileSink_OpenFile.dox
================================================
/**
 * @fn void stc::logger::FileSink::OpenFile()
 * @details 
 * Приватный метод, отвечающий за физическое открытие файлового дескриптора 
 * и инициализацию внутреннего счетчика размера файла. Вызывается из 
 * конструктора класса, а также из метода @c Write в рамках механизма 
 * самовосстановления (Self-Healing) при потере дескриптора.
 * 
 * @par Режимы открытия файла (app и ate)
 * Метод открывает файл с использованием комбинации флагов: 
 * @c std::ios::out | @c std::ios::app | @c std::ios::ate.
 * - @c std::ios::app (append): Гарантирует, что все операции записи 
 *   будут выполняться в конец файла. Это критически важно для атомарности 
 *   добавления данных на уровне ОС, даже если файл открыт другими процессами.
 * - @c std::ios::ate (at end): Принудительно перемещает указатель позиции 
 *   в конец файла сразу после открытия. Это позволяет мгновенно получить 
 *   точный размер файла без дополнительных системных вызовов.
 * 
 * @par Инициализация current_size_ (Отказ от stat)
 * Благодаря флагу @c ate, метод вызывает @c file_stream_.tellp() для получения 
 * текущей позиции указателя записи (которая равна размеру файла в байтах). 
 * Полученное значение кастуется к @c std::uint64_t и сохраняется в поле 
 * @c current_size_. 
 * Эта оптимизация полностью исключает необходимость выполнения дорогостоящего 
 * системного вызова @c stat() или @c fstat() в конструкторе и в дальнейшем 
 * "горячем" пути (hot path), обеспечивая предсказуемую задержку при запуске 
 * и перезапуске приложения.
 * 
 * @par Обработка ошибок файловой системы (Отказ от исключений)
 * Начиная с версии 3.1.0, метод не выбрасывает исключений при сбоях 
 * открытия файла (например, @c EACCES или @c ENOENT). В случае неудачи 
 * поток остается закрытым, а факт ошибки маршрутизируется через 
 * вспомогательную функцию @c ReportError (вызов @c ErrorCallback). 
 * Это позволяет объекту @c FileSink перейти в "деградированное" состояние 
 * и предпринять попытки повторного открытия (Self-Healing) в методе 
 * @c Write, если права доступа или структура файлов будут восстановлены 
 * операционной системой.
 * 
 * @par Потокобезопасность и синхронизация
 * Метод не захватывает @c mutex_ самостоятельно. Синхронизация 
 * гарантируется вызывающим кодом: при вызове из конструктора гонки 
 * данных исключены семантикой языка C++, а при вызове из @c Write 
 * (в рамках Self-Healing) вызывающий поток уже удерживает эксклюзивную 
 * блокировку.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Обработка ошибок: Исключен выброс исключений (@c std::runtime_error / 
 *   @c std::ios_base::failure) при неудачном открытии файла. Ошибки теперь 
 *   маршрутизируются через @c ReportError и @c ErrorCallback.
 * - Интеграция с Self-Healing: Метод адаптирован для безопасных повторных 
 *   вызовов из @c Write при временном восстановлении файловой системы.
 *   @par Обоснование
 *   Повышение отказоустойчивости (Fault Tolerance). Предотвращение 
 *   прерывания инициализации или падения потока из-за временных сбоев 
 *   ОС и обеспечение наблюдаемости (Observability) через пользовательский callback.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрено открытие с флагами @c app и @c ate для элиминации 
 *   системных вызовов @c stat() при инициализации @c current_size_.
 * - Реализована строгая проверка состояния потока с выбросом исключений 
 *   при невозможности открытия файла (Fail-Fast).
 */


================================================
FILE: docs/functions/FileSink_RotateIfNeeded.dox
================================================
/**
 * @fn void stc::logger::FileSink::RotateIfNeeded(std::chrono::system_clock::time_point now)
 * @details 
 * Приватный метод, инкапсулирующий логику принятия решения о ротации 
 * и физическое выполнение конвейера переименования или усечения файла. 
 * Метод выступает в роли "дирижера", координирующего взаимодействие между 
 * файловым потоком (@c std::ofstream) и абстрактной стратегией (@c IRotationPolicy).
 * 
 * @par Конвейер ротации (Rotation Pipeline)
 * Если @c rotation_policy_ инициализирован, метод выполняет следующие шаги:
 * 1. Проверка условия: Вызывается @c ShouldRotate(current_size_, now). 
 *    Если возвращается @c false, метод немедленно завершается.
 * 2. Закрытие дескриптора: Текущий @c file_stream_ закрывается, чтобы 
 *    снять блокировку с файла и сбросить буферы перед переименованием.
 * 3. Генерация пути и физическое переименование: Если @c RequiresArchiving() 
 *    возвращает @c true, вызывается @c GenerateRotatedFileName, после чего 
 *    выполняется системный вызов переименования (например, через 
 *    @c std::filesystem::rename). Если @c RequiresArchiving() возвращает @c false 
 *    (циклическая ротация), файл просто удаляется или остается на месте 
 *    для перезаписи.
 * 4. Открытие нового файла: Вызывается приватный метод @c OpenFile() для 
 *    создания нового файлового дескриптора с исходным именем @c file_path_.
 * 5. Хук пост-обработки: Вызывается @c OnRotationCompleted, передавая 
 *    управление политике для выполнения фоновых задач (например, удаления 
 *    устаревших архивов в @c SizeRotationPolicy).
 * 
 * @par Управление состоянием (current_size_)
 * Сразу после успешного вызова @c OpenFile() внутренний счетчик @c current_size_ 
 * принудительно сбрасывается в @c 0. Это критически важно, так как новый файл 
 * физически пуст, и последующие вызовы @c ShouldRotate должны оценивать размер 
 * именно нового файла, а не накапливать размер старого.
 * 
 * @par Потокобезопасность и семантика блокировок
 * Метод намеренно не захватывает @c mutex_ самостоятельно. Он полагается 
 * на то, что вызывается исключительно из метода @c Write(), который уже 
 * удерживает @c std::lock_guard<std::mutex>. Это предотвращает рекурсивные 
 * блокировки (deadlocks) и гарантирует, что весь конвейер ротации (закрытие, 
 * переименование, открытие) выполняется как единая атомарная операция 
 * относительно других потоков, пытающихся вызвать @c Write() или @c Flush().
 * 
 * @par Обработка ошибок файловой системы (Отказ от исключений)
 * Начиная с версии 3.1.0, метод не допускает проброса исключений из 
 * @c OpenFile() в случае сбоя переименования или открытия нового файла 
 * (например, @c ENOSPC или @c EACCES). Ошибка маршрутизируется через 
 * вспомогательную функцию @c ReportError и пользовательский @c ErrorCallback. 
 * Объект @c FileSink переходит в "деградированное" состояние (с закрытым 
 * дескриптором), а механизм самовосстановления (Self-Healing) в последующих 
 * вызовах @c Write() предпримет попытки повторной инициализации файла, 
 * если проблемы с файловой системой будут устранены операционной системой.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Обработка ошибок: Исключен проброс исключений из @c OpenFile() при 
 *   сбоях ротации. Ошибки теперь маршрутизируются через @c ReportError 
 *   и @c ErrorCallback.
 * - Интеграция с Self-Healing: Адаптация конвейера для безопасного перехода 
 *   в деградированное состояние с последующим восстановлением дескриптора.
 *   @par Обоснование
 *   Повышение отказоустойчивости (Fault Tolerance). Предотвращение прерывания 
 *   потока записи из-за временных сбоев ОС (например, кратковременная потеря 
 *   прав или переполнение диска) и обеспечение наблюдаемости (Observability) 
 *   через пользовательский callback.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен конвейер ротации с интеграцией абстрактной стратегии 
 *   @c IRotationPolicy и хуком пост-обработки @c OnRotationCompleted.
 * - Реализован принудительный сброс @c current_size_ в @c 0 после 
 *   успешного открытия нового файла.
 * - Зафиксирована семантика отсутствия внутренней блокировки (метод 
 *   полагается на @c mutex_, захваченный в вызывающем @c Write()).
 */


================================================
FILE: docs/functions/FileSink_Write.dox
================================================
/**
 * @fn void stc::logger::FileSink::Write(const LogRecord& record, std::string_view formatted_message)
 * @details 
 * Метод выполняет физическую запись отформатированного сообщения в файловый 
 * поток, предварительно проверяя условия ротации и обеспечивая атомарность 
 * операции в многопоточной среде.
 * 
 * @par Потокобезопасность и атомарность (Concurrency)
 * Метод захватывает внутренний @c std::mutex (через @c std::lock_guard) на время 
 * всего выполнения. Это гарантирует, что проверка условий ротации, 
 * возможное переименование файла и сама запись данных выполняются как 
 * единая неделимая операция. Исключение блокировок на этапе записи 
 * предотвращает интерливинг (перемешивание) строк от разных потоков и 
 * защищает счетчик @c current_size_ от гонок данных (data races).
 * 
 * @par Интеграция с конвейером ротации (Rotation Pipeline)
 * Перед каждой записью метод вызывает @c RotateIfNeeded, передавая ей 
 * текущее системное время. Если активная политика ротации (@c rotation_policy_) 
 * возвращает @c true из @c ShouldRotate, метод инициирует процесс архивации 
 * или усечения файла. Только после успешного завершения ротации и открытия 
 * нового файлового дескриптора происходит запись сообщения. Это гарантирует, 
 * что каждое сообщение попадает в корректный файл (актуальный или архивный) 
 * в соответствии с временными метками и размерами.
 * 
 * @par Оптимизация производительности (Отказ от stat)
 * Критической особенностью реализации является отсутствие системных вызовов 
 * @c stat() или @c fstat() для проверки размера файла. Вместо этого метод 
 * использует переменную @c current_size_, которая инкрементируется на длину 
 * @c formatted_message после каждой успешной записи. Это снижает нагрузку 
 * на файловую систему и ядро ОС, обеспечивая предсказуемую задержку 
 * (latency) даже при высокой интенсивности логирования.
 * 
 * @par Обработка ошибок ввода-вывода и самовосстановление (Self-Healing)
 * В случае сбоя записи (например, @c ENOSPC, @c EIO) или потери дескриптора, 
 * метод не прерывает выполнение и не выбрасывает исключений. Факт ошибки 
 * фиксируется и маршрутизируется через вспомогательную функцию @c ReportError, 
 * которая вызывает пользовательский @c ErrorCallback (или fallback в @c std::cerr). 
 * Дополнительно реализован механизм самовосстановления: при обнаружении 
 * невалидного состояния потока (@c std::ofstream) метод предпринимает попытку 
 * повторного открытия файла (через вызов @c OpenFile), что позволяет продолжить 
 * логирование после устранения временных сбоев файловой системы без перезапуска 
 * приложения.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Внедрена маршрутизация ошибок ввода-вывода через @c ReportError и 
 *   пользовательский @c ErrorCallback.
 * - Реализована логика самовосстановления (Self-Healing) дескриптора: при 
 *   сбое записи метод инициирует повторное открытие файла через @c OpenFile.
 *   @par Обоснование
 *   Повышение отказоустойчивости (Fault Tolerance) и наблюдаемости (Observability). 
 *   Предотвращение безвозвратной потери логов при временных сбоях ОС (например, 
 *   переполнении диска) и предоставление хост-приложению возможности программной 
 *   реакции на инциденты без нарушения контракта @c noexcept.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрена синхронизация через @c std::mutex для обеспечения атомарности 
 *   конвейера ротации и физической записи.
 * - Реализован инкремент @c current_size_ для элиминации системных вызовов 
 *   @c stat() в "горячем" пути.
 */


================================================
FILE: docs/functions/IRotationPolicy_GenerateRotatedName.dox
================================================
/**
 * @fn std::string stc::logger::IRotationPolicy::GenerateRotatedFileName(const std::string& original_file_path, std::chrono::system_clock::time_point rotation_time) const
 * @details 
 * Метод инкапсулирует логику именования архивируемых файлов. Он вызывается 
 * приемником (`FileSink`) в момент, когда решение о ротации уже принято 
 * (`ShouldRotate` вернул `true`), но физическое переименование еще не выполнено.
 * 
 * @par Архитектурная роль и разделение ответственности
 * Интерфейс строго разделяет логику нейминга и физический ввод-вывод. 
 * `IRotationPolicy` не выполняет системных вызовов `rename` или `copy`. 
 * Она лишь вычисляет строку нового пути на основе исходного пути и времени 
 * события. `FileSink`, в свою очередь, берет эту строку и выполняет 
 * непосредственную операцию переименования в файловой системе.
 * 
 * @par Контекст вызова
 * Метод вызывается **только** если `RequiresArchiving()` возвращает `true`. 
 * Для циклических политик (где файл просто усекается или перезаписывается 
 * без изменения имени) этот метод не вызывается, что позволяет избежать 
 * лишних вычислений.
 * 
 * @par Требования к реализациям (Requirements for Implementers)
 * Классы-наследники обязаны обеспечить следующие свойства возвращаемого пути:
 * - **Уникальность**: Сгенерированный путь должен гарантированно отличаться 
 *   от путей ранее созданных архивов, чтобы предотвратить случайное 
 *   перезаписывание исторических логов. Обычно это достигается добавлением 
 *   временной метки (на основе `rotation_time`) или инкрементного счетчика.
 * - **Корректность структуры пути**: Реализация должна корректно извлекать 
 *   директорию и базовое имя файла из `original_file_path`, формировать 
 *   новое имя (например, добавляя суффикс) и собирать итоговый путь.
 * - **Допустимость аллокаций**: В отличие от `ShouldRotate`, данный метод 
 *   не является частью экстремально "горячего" пути (hot path), так как 
 *   операция ротации происходит редко. Возврат `std::string` подразумевает 
 *   допустимость динамических аллокаций памяти для конструирования пути.
 * 
 * @par Примеры стратегий именования
 * - **Time-based**: `app.log` -> `app_2026-07-17_10-00-00.log` (использует `rotation_time`).
 * - **Index-based**: `app.log` -> `app.1.log`, `app.2.log` (использует внутренний 
 *   атомарный счетчик, игнорируя `rotation_time`).
 */


================================================
FILE: docs/functions/IRotationPolicy_OnRotationCompleted.dox
================================================
[Binary file]


================================================
FILE: docs/functions/IRotationPolicy_ShouldRotate.dox
================================================
/**
 * @fn bool stc::logger::IRotationPolicy::ShouldRotate(std::uint64_t current_file_size_bytes, std::chrono::system_clock::time_point current_time) const
 * @details 
 * Метод является точкой принятия решения (Decision Point) в конвейере 
 * ротации лог-файлов. Он вызывается приемником (`FileSink`) для определения 
 * необходимости инициировать процесс архивации или усечения текущего файла.
 * 
 * @par Архитектурная роль и частота вызовов
 * Метод вызывается `FileSink` с высокой частотой (например, перед каждым 
 * сообщением или после каждого батча записей). В связи с этим, реализации 
 * в классах-наследниках должны быть максимально легковесными.
 * 
 * @par Требования к реализациям (Requirements for Implementers)
 * Классы, наследующие `IRotationPolicy`, обязаны обеспечить следующие 
 * характеристики метода `ShouldRotate`:
 * - **Вычислительная сложность**: O(1). Запрещается выполнять операции 
 *   ввода-вывода, чтение файловой системы или сложные вычисления.
 * - **Аллокации памяти**: Отсутствуют (no-alloc). Метод не должен создавать 
 *   временных объектов или обращаться к куче.
 * - **Исключения**: Рекомендуется объявлять метод как `noexcept`. 
 *   Выбрасывание исключений может прервать процесс логирования.
 * 
 * @par Семантика const и потокобезопасность
 * Метод объявлен как `const`, что подчеркивает его роль как "чистого" 
 * предиката. Если конкретная реализация политики требует изменяемого 
 * внутреннего состояния (например, счетчик уже созданных архивов для 
 * циклической ротации), класс-наследник обязан обеспечить свою 
 * потокобезопасность (thread-safe) с использованием внутренних мьютексов.
 * 
 * @par Примеры корректных реализаций
 * - **SizeRotationPolicy**: Сравнивает `current_file_size_bytes` с заданным 
 *   порогом (одна операция сравнения).
 * - **TimeRotationPolicy**: Сравнивает `current_time` с временем следующей 
 *   запланированной ротации (одно сравнение временных меток).
 * - **CompositeRotationPolicy**: Возвращает `true`, если хотя бы одна из 
 *   вложенных политик вернула `true` (логическое ИЛИ с short-circuit).
 */


================================================
FILE: docs/functions/JsonFormatter_AppendEscapeJsonString.dox
================================================
[Binary file]


================================================
FILE: docs/functions/JsonFormatter_AppendFormatTimeIso8601.dox
================================================
[Binary file]


================================================
FILE: docs/functions/JsonFormatter_Format.dox
================================================
[Binary file]


================================================
FILE: docs/functions/JsonFormatter_LevelToString.dox
================================================
/**
 * @fn std::string_view stc::logger::JsonFormatter::LevelToString(LogLevel level)
 * @details 
 * Приватный статический метод, отвечающий за маппинг значений перечисления 
 * @c LogLevel на их строковые эквиваленты (например, @c LogLevel::kInfo -> "INFO").
 * 
 * @par Оптимизация памяти (Zero-Allocation)
 * Метод возвращает @c std::string_view, а не @c std::string. Строковые представления 
 * уровней захардкожены в реализации как строковые литералы (string literals), 
 * которые имеют статический срок жизни (static storage duration). 
 * Возвращая @c std::string_view, метод **полностью исключает аллокации в куче** 
 * (heap allocation) и копирование памяти. Это критически важно, так как 
 * метод вызывается для каждого сообщения лога, и использование @c std::string 
 * привело бы к деградации производительности в high-load сценариях.
 * 
 * @par Потокобезопасность
 * Метод является @c static и не обращается к изменяемому состоянию класса. 
 * Он зависит исключительно от входного параметра @c level. Это делает метод 
 * абсолютно потокобезопасным (lock-free, thread-safe) и пригодным для 
 * одновременного вызова из множества потоков.
 * 
 * @par Защитное программирование (Defensive Programming)
 * Конструкция @c switch (level) содержит ветку @c default, которая возвращает 
 * строку "UNKNOWN" (или аналогичную). Эта ветка недостижима при использовании 
 * @c enum class в штатном режиме, но она защищает от неопределенного поведения 
 * (Undefined Behavior) и падения с Segmentation Fault в случае повреждения 
 * памяти или некорректного @c static_cast извне.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Возвращаемый тип изменен с @c std::string на @c std::string_view.
 *   @par Обоснование
 *   Элиминация промежуточных аллокаций в куче (Zero-Allocation). Строковые 
 *   литералы уровней логирования имеют статический срок жизни, что позволяет 
 *   возвращать @c std::string_view без накладных расходов на создание временных 
 *   объектов @c std::string.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен механизм маппинга значений перечисления @c LogLevel на их 
 *   строковые эквиваленты с использованием конструкции @c switch.
 * - Реализована защитная логика (Defensive Programming) через ветку 
 *   @c default для предотвращения неопределенного поведения (UB).
 */


================================================
FILE: docs/functions/LevelFilter_ShouldPass.dox
================================================
/**
 * @fn bool stc::logger::LevelFilter::ShouldPass(const LogRecord& record) const
 * @details 
 * Метод выполняет проверку приоритета сообщения путем сравнения порядковых 
 * значений перечисления `LogLevel`.
 * 
 * @par Алгоритм и гарантии производительности
 * - **Сложность**: O(1). Выполняется одна операция сравнения целых чисел 
 *   (underlying type of `enum class`).
 * - **Аллокации**: Отсутствуют (no-alloc). Метод не создает временных 
 *   объектов и не обращается к куче.
 * - **Исключения**: `noexcept`. Метод никогда не выбрасывает исключения.
 * 
 * @par Архитектурная роль (Short-Circuit)
 * Благодаря строгим гарантиям производительности, `LevelFilter` является 
 * идеальным кандидатом для использования в качестве глобального фильтра 
 * (`Logger::AddGlobalFilter`). Он реализует механизм Short-Circuit: если 
 * сообщение отбрасывается на этом этапе, библиотека полностью избегает 
 * затратных операций форматирования (аллокаций строк в `TextFormatter`/`JsonFormatter`) 
 * и физического ввода-вывода в Sink'и, что критически важно для 
 * высоконагруженных систем.
 */


================================================
FILE: docs/functions/Logger_AddSink.dox
================================================
/**
 * @fn void stc::logger::Logger::AddSink(std::shared_ptr<ILogSink> sink)
 * @details 
 * Метод регистрирует новый приемник (Sink) в цепочке диспетчеризации.
 * 
 * @par Порядок диспетчеризации (FIFO)
 * Sink'и вызываются в методе `Log` в строгом порядке их регистрации. 
 * Если требуется гарантировать определенную последовательность записи 
 * (например, сначала синхронный вывод в консоль для отладки, затем 
 * асинхронная запись в файл), необходимо вызывать `AddSink` в соответствующем порядке.
 * 
 * @par Оптимизация валидации (Fail-Fast)
 * Проверка входного указателя на `nullptr` выполняется **до** захвата 
 * эксклюзивного мьютекса. Это предотвращает ситуацию, при которой невалидный 
 * аргумент вызывал бы блокировку всех потоков, генерирующих логи, на время 
 * обработки исключения `std::invalid_argument`.
 * 
 * @par Эксклюзивная блокировка (Exclusive Lock)
 * Метод захватывает `mutex_` в эксклюзивном режиме (`std::unique_lock`) 
 * для безопасного изменения размера вектора `sinks_`. 
 * 
 * @par Влияние на конкурентность
 * На время выполнения `AddSink` все потоки, пытающиеся вызвать `Log` или `Flush`, 
 * будут заблокированы в ожидании освобождения мьютекса. Поэтому добавление 
 * Sink'ов должно происходить исключительно на этапе инициализации приложения 
 * (до начала активной многопоточной генерации логов).
 */


================================================
FILE: docs/functions/logger_flush.dox
================================================
[Binary file]


================================================
FILE: docs/functions/logger_log.dox
================================================
/**
* @fn void stc::logger::Logger::Log(LogLevel level, std::string_view message, std::source_location location) noexcept
*
* @par Архитектура изоляции исключений (Exception Isolation)
* Метод строго объявлен со спецификатором `noexcept`. Это фундаментальное
* требование к инфраструктурному коду: диспетчер логирования не имеет права
* быть причиной прерывания выполнения или падения хост-приложения, даже если
* пользовательские реализации фильтров или форматтеров генерируют исключения
* (например, `std::bad_alloc` или `std::runtime_error`).
*
* Для обеспечения отказоустойчивости (Fault Tolerance) применяется
* двухуровневая архитектура перехвата:
* 1. **Глобальный перехват**: оборачивает аллокацию `std::string` при создании
*    `LogRecord` и проверку `global_filters_`. Сбой на этом этапе делает
*    дальнейшую маршрутизацию невозможной.
* 2. **Локальный перехват** (внутри цикла диспетчеризации по `sinks_`):
*    оборачивает вызовы локальных фильтров, форматтеров и методов `Write`.
*    Это гарантирует, что сбой в одном приемнике (например, нехватка памяти
*    в `JsonFormatter`) не прервет логирование в остальные приемники.
*
* @par Механизм Fallback и наблюдаемость
* Перехваченные исключения не подавляются молча. В блоках `catch` выполняется
* вывод диагностической информации в `std::cerr`. Это критически важно для
* системного администрирования: факт сбоя подсистемы логирования будет
* зафиксирован в стандартном потоке ошибок процесса, что позволит инициировать
* алерт или диагностику, не останавливая при этом основной бизнес-процесс.
*
* @par Влияние на производительность
* Несмотря на наличие вложенных блоков `try-catch`, накладные расходы на
* "счастливом пути" (Happy Path, когда исключения не возникают) равны нулю.
* Современные компиляторы (GCC/Clang) реализуют обработку исключений через
* таблицы исключений (Zero-cost exception handling), что не добавляет
* дополнительных инструкций в основной поток выполнения.
*
* @par Конвейер обработки (Dispatch Pipeline)
* 1. **Формирование записи**: Создается `LogRecord`. Аллокация копии сообщения
*    выполняется до захвата мьютекса для минимизации времени удержания блокировки.
* 2. **Захват блокировки**: Мьютекс захватывается в режиме чтения (`shared_lock`).
* 3. **Глобальная фильтрация**: Итерация по `global_filters_` (Short-Circuit).
* 4. **Диспетчеризация по Sink'ам**: Для каждого Sink запрашивается локальный
*    фильтр и форматтер. Выполняется защитная проверка (`continue`) при получении
*    `nullptr` от `GetFormatter()`, что предотвращает Segmentation Fault.
*
* @par История изменений (Changelog)
*
* @par <b>v3.1.0 (2026-07-26)</b>
* - В сигнатуру метода добавлен спецификатор @c noexcept.
* - Реализована двухуровневая архитектура перехвата исключений (@c try-catch): 
*   глобальный (защита формирования @c LogRecord и глобальных фильтров) и 
*   локальный (защита цикла диспетчеризации по @c Sink'ам).
* - Добавлен механизм Fallback-вывода диагностики в @c std::cerr.
*   
*   **Обоснование**
*
*   Закрепление архитектуры изоляции исключений (Exception Isolation) и обеспечение 
*   отказоустойчивости (Fault Tolerance). Предотвращение каскадных отказов 
*   хост-приложения при сбоях в пользовательских компонентах форматирования или 
*   фильтрации.
*
* @par <b>v3.0.0 (2026-07-17)</b>
* - Первоначальная реализация метода @c Log.
* - Внедрен конвейер диспетчеризации с использованием @c std::shared_lock для 
*   минимизации времени удержания блокировок.
* - Реализован механизм Short-Circuit Evaluation для глобальных и локальных фильтров.
* - Добавлена защитная логика (Defensive Programming) с использованием @c continue 
*   при получении @c nullptr от @c sink->GetFormatter().
*/


================================================
FILE: docs/functions/SizeRotationPolicy_Constructor.dox
================================================
/**
 * @fn stc::logger::SizeRotationPolicy::SizeRotationPolicy(std::uint64_t max_size_bytes, std::size_t max_archives)
 * @details 
 * Конструктор инициализирует политику ротации, фиксируя пороговые значения 
 * для размера файла и количества сохраняемых архивов.
 * 
 * @par Принцип Fail-Fast и валидация конфигурации
 * Конструктор строго проверяет параметр `max_size_bytes`. Если передано 
 * значение `0`, немедленно выбрасывается исключение `std::invalid_argument`. 
 * Это критически важно, так как нулевой лимит привел бы к тому, что каждое 
 * сообщение лога триггерило бы процесс ротации, что вызвало бы деградацию 
 * производительности на порядки, бесконечный цикл переименований файлов 
 * и потенциальное зависание приложения. Ошибка конфигурации должна быть 
 * обнаружена на этапе инициализации, а не в рантайме.
 * 
 * @par Семантика параметра max_archives
 * Параметр `max_archives` задает жесткий лимит на количество файлов, 
 * которые будут сохранены на диске после ротации. Значение по умолчанию 
 * (`5`) выбрано как оптимальный баланс между сохранением истории для 
 * отладки и предотвращением переполнения дискового пространства. 
 * Если при конструировании передано значение `0`, политика не будет 
 * удалять старые архивы в методе `OnRotationCompleted`, что может 
 * привести к неконтролируемому росту занимаемого места.
 * 
 * @par Гарантии Immutable-семантики
 * После завершения работы конструктора объект переходит в неизменяемое 
 * состояние (Immutable). Поля `max_size_bytes_` и `max_archives_` 
 * инициализируются один раз и не имеют сеттеров. Это гарантирует, 
 * что политика является полностью потокобезопасной (thread-safe) 
 * и может быть безопасно передана в несколько `FileSink` одновременно 
 * без необходимости использования атомарных операций или мьютексов.
 */


================================================
FILE: docs/functions/SizeRotationPolicy_GenerateRotatedFileName.dox
================================================
/**
 * @fn std::string stc::logger::SizeRotationPolicy::GenerateRotatedFileName(const std::string& original_file_path, std::chrono::system_clock::time_point rotation_time) const
 * @details 
 * Метод реализует алгоритм генерации уникального пути для архивируемого 
 * лог-файла, предотвращая случайное перезаписывание исторических данных.
 * 
 * @par Алгоритм линейного поиска (Linear Probing)
 * Метод использует индексный суффикс для именования архивов. Алгоритм 
 * работает следующим образом:
 * 1. Извлекает директорию и базовое имя из `original_file_path`.
 * 2. Начинает перебор целочисленных индексов, начиная с `1`.
 * 3. Формирует кандидат пути (например, `app.log.1`, `app.log.2`).
 * 4. Обращается к файловой системе для проверки существования кандидата.
 * 5. Возвращает первый путь, которого не существует на диске.
 * 
 * @par Обработка параметров
 * Параметр `rotation_time` в данной реализации **полностью игнорируется**. 
 * Именование архивов опирается исключительно на монотонно возрастающий 
 * индекс, что гарантирует уникальность имен даже в случае множественных 
 * ротаций внутри одной секунды (в отличие от стратегий, основанных на 
 * временных метках).
 * 
 * @par Допустимость накладных расходов (I/O и аллокации)
 * В отличие от метода `ShouldRotate`, данный метод не является частью 
 * экстремально "горячего" пути (hot path), так как операция ротации 
 * инициируется редко (только при достижении лимита размера). 
 * Следовательно, реализация допускает:
 * - **Динамические аллокации**: Возврат `std::string` и конструирование 
 *   промежуточных путей.
 * - **Операции ввода-вывода**: Вызовы функций проверки существования файла 
 *   (например, `std::filesystem::exists` или POSIX `stat`).
 * Эти компромиссы приняты осознанно в пользу простоты и надежности 
 * сохранения истории логов.
 * 
 * @par Потокобезопасность файловой системы
 * Метод полагается на атомарность операции переименования (rename) на стороне 
 * `FileSink`. Если два процесса одновременно пытаются ротировать один и тот же 
 * файл, линейный поиск может выдать одинаковый индекс. Однако, поскольку 
 * `FileSink` удерживает мьютекс на время всего конвейера ротации, в рамках 
 * одного процесса коллизии исключены.
 */


================================================
FILE: docs/functions/SizeRotationPolicy_OnRotationCompleted.dox
================================================
/**
 * @fn void stc::logger::SizeRotationPolicy::OnRotationCompleted(const std::string& original_file_path, const std::string& rotated_file_path)
 * @details 
 * Метод реализует политику устаревания (Retention Policy), выполняя очистку 
 * директории от избыточных архивов после успешного завершения физической 
 * ротации файла приемником (`FileSink`).
 * 
 * @par Алгоритм Retention Policy
 * На момент вызова этого метода файл уже успешно переименован. Метод 
 * выполняет следующие шаги:
 * 1. Извлекает директорию и базовое имя из `original_file_path`.
 * 2. Сканирует директорию на наличие всех файлов, соответствующих паттерну 
 *    индексных архивов (например, `app.log.1`, `app.log.2`, ...).
 * 3. Подсчитывает общее количество найденных архивов.
 * 4. Если количество превышает лимит `max_archives_`, метод вычисляет 
 *    разницу и удаляет файлы с наибольшими индексами (так как при линейной 
 *    индексации наибольший индекс соответствует самому старому файлу).
 * 
 * @par Допустимость накладных расходов (Cold Path)
 * В отличие от `ShouldRotate`, данный метод не является частью "горячего" 
 * пути (hot path). Операция ротации инициируется редко (только при достижении 
 * лимита размера), поэтому выполнение операций ввода-вывода (чтение содержимого 
 * директории, системные вызовы удаления файлов) и динамические аллокации памяти 
 * для хранения списка путей допустимы и не оказывают критического влияния на 
 * общую пропускную способность системы логирования.
 * 
 * @par Устойчивость к ошибкам файловой системы (Exception Safety)
 * Операции удаления файлов могут завершиться ошибкой по причинам, не зависящим 
 * от библиотеки (например, отсутствие прав доступа, файл заблокирован антивирусом 
 * или утилитой ротации ОС). Реализация метода обязана перехватывать все 
 * исключения или проверять коды возврата системных вызовов. Метод **никогда не 
 * выбрасывает исключения наружу**. Проброс исключения в `FileSink` привел бы 
 * к прерыванию основного потока логирования, блокировке мьютекса и потере 
 * всех последующих сообщений. Ошибки очистки должны обрабатываться скрытно 
 * или логироваться через альтернативный канал.
 */


================================================
FILE: docs/functions/SizeRotationPolicy_RequiresArchiving.dox
================================================
[Binary file]


================================================
FILE: docs/functions/SizeRotationPolicy_ShouldRotate.dox
================================================
/**
 * @fn bool stc::logger::SizeRotationPolicy::ShouldRotate(std::uint64_t current_file_size_bytes, std::chrono::system_clock::time_point current_time) const
 * @details 
 * Метод реализует проверку достижения лог-файлом порогового размера, 
 * инициируя процесс ротации при его превышении.
 * 
 * @par Логика работы
 * Метод сравнивает переданный параметр `current_file_size_bytes` с внутренним 
 * порогом `max_size_bytes_`. Если текущий размер файла больше или равен 
 * заданному лимиту, метод возвращает `true`. В противном случае возвращается 
 * `false`.
 * 
 * @par Использование параметров
 * Параметр `current_time` в данной реализации **полностью игнорируется**, 
 * так как стратегия ротации по размеру не зависит от временных интервалов 
 * или расписания. Это сделано для унификации сигнатуры с базовым интерфейсом 
 * `IRotationPolicy` и позволяет использовать полиморфные контейнеры политик.
 * 
 * @par Гарантии производительности (Hot Path)
 * Метод вызывается `FileSink` с высокой частотой. Его реализация гарантирует:
 * - **Вычислительная сложность**: O(1). Выполняется одна операция сравнения 
 *   целых чисел (`>=`).
 * - **Аллокации**: Отсутствуют (no-alloc).
 * - **Исключения**: `noexcept`. Метод никогда не выбрасывает исключения, 
 *   что критически важно для стабильности процесса логирования.
 */


================================================
FILE: docs/functions/SourceFilter_Match.dox
================================================
/**
 * @fn bool stc::logger::SourceFilter::Match(std::string_view source_value) const
 * @details 
 * Приватный метод, выполняющий непосредственное сопоставление строки источника 
 * с заданным шаблоном (`pattern_`) в соответствии с выбранным режимом 
 * (`SourceMatchMode`). Все операции сравнения являются регистрозависимыми 
 * (case-sensitive).
 * 
 * @par Алгоритм и вычислительная сложность
 * - **kExact**: O(N), где N — длина строки источника. Используется оператор 
 *   `std::string_view::operator==`.
 * - **kContains**: O(N*M) в худшем случае, где M — длина шаблона. Используется 
 *   стандартный алгоритм `std::string_view::find`.
 * - **kStartsWith**: O(M), где M — длина шаблона.
 * 
 * @par Безопасность памяти (kStartsWith)
 * В режиме `kStartsWith` реализована явная проверка длины: 
 * `if (source_value.size() < pattern_.size()) return false;`. 
 * Это критически важно, так как предотвращает вызов `substr` с невалидной 
 * длиной, который мог бы привести к выходу за границы памяти или генерации 
 * исключения `std::out_of_range`. Если шаблон длиннее самой строки источника, 
 * метод безопасно возвращает `false`.
 * 
 * @par Защитное программирование (Defensive Programming)
 * Конструкция `switch (mode_)` содержит ветку `default`, которая возвращает 
 * `false`. Эта ветка недостижима при корректном использовании `enum class`, 
 * но она необходима для защиты от повреждения памяти или некорректных 
 * `static_cast` извне. Если в поле `mode_` окажется невалидное значение, 
 * фильтр не упадет с Segmentation Fault и не вернет мусор, а безопасно 
 * отклонит запись лога.
 */


================================================
FILE: docs/functions/SourceFilter_ShouldPass.dox
================================================
/**
 * @fn bool stc::logger::SourceFilter::ShouldPass(const LogRecord& record) const
 * @details 
 * Метод извлекает целевую строку из метаданных `std::source_location` 
 * и делегирует проверку сопоставления приватному методу `Match()`.
 * 
 * @par Оптимизация памяти (Zero-Allocation)
 * Извлечение имени файла (`file_name()`) и имени функции (`function_name()`) 
 * из `std::source_location` возвращает указатели на строки, сгенерированные 
 * компилятором. Они неявно конвертируются в `std::string_view`, что полностью 
 * исключает аллокации памяти в куче на этапе чтения метаданных записи.
 * 
 * @par Логика инверсии (Whitelist и Blacklist)
 * После получения булева результата от `Match()`, метод применяет флаг `invert_`.
 * - Если `invert_ == false` (Whitelist): метод возвращает `true` только если 
 *   найдено совпадение с шаблоном.
 * - Если `invert_ == true` (Blacklist): метод инвертирует результат, пропуская 
 *   только те записи, которые **не** совпали с шаблоном.
 * 
 * @par Вычислительная сложность
 * Сложность метода зависит от выбранного режима `SourceMatchMode`:
 * - **kExact**: O(N), где N — длина строки источника.
 * - **kStartsWith**: O(M), где M — длина шаблона (с защитой от выхода за границы памяти).
 * - **kContains**: O(N*M) в худшем случае (стандартный алгоритм `std::string_view::find`).
 */


================================================
FILE: docs/functions/TextFormatter_Format.dox
================================================
/**
 * @fn std::string stc::logger::TextFormatter::Format(const LogRecord& record) const
 * @details 
 * Метод выполняет парсинг шаблона (`pattern_`) и замену плейсхолдеров 
 * на соответствующие значения из `LogRecord`. Это "горячий" путь (hot path) 
 * библиотеки, вызываемый для каждого сообщения, проходящего через Sink.
 * 
 * @par Оптимизация памяти и производительности (Hot Path)
 * Для минимизации накладных расходов на аллокации в куче метод использует 
 * следующие техники:
 * 1. **Предварительное резервирование (`reserve`)**: Перед началом цикла 
 *    парсинга вычисляется примерный размер итоговой строки (длина шаблона + 
 *    длина сообщения + фиксированный запас на метаданные) и вызывается 
 *    `output.reserve()`. Это предотвращает множественные реаллокации 
 *    внутреннего буфера `std::string` при вызовах `append`.
 * 2. **Блочное копирование (Chunk Copying)**: Непрерывные участки шаблона, 
 *    не содержащие плейсхолдеров, копируются единым вызовом 
 *    `std::string::append` с передачей указателя и длины. Это позволяет 
 *    использовать `memcpy` под капотом, заменяя неэффективное посимвольное 
 *    добавление (`push_back`) и снижая нагрузку на предсказатель ветвлений CPU.
 * 3. **Быстрое сравнение**: Поиск плейсхолдеров осуществляется через 
 *    `std::string::compare` (или эквивалентные операции `std::string_view`), 
 *    что исключает создание временных подстрок (в отличие от неэффективного `substr`).
 * 
 * @par Защитное программирование (Defensive Programming)
 * Если в шаблоне встречается неизвестная последовательность (например, `%xyz`) 
 * или одиночный символ `%` в конце строки, метод **не выбрасывает исключение** 
 * и не прерывает форматирование. Символ `%` просто копируется в выходную 
 * строку как литерал. Это гарантирует устойчивость (robustness) конфигурации: 
 * опечатка в шаблоне не приведет к краху сервиса или потере логов.
 * 
 * @par Потокобезопасность времени
 * Внутри метод делегирует форматирование временной метки приватному методу 
 * `FormatTime`, который использует POSIX-функцию `localtime_r` вместо 
 * устаревшей и небезопасной `localtime`. Это делает `Format` полностью 
 * потокобезопасным (thread-safe) и позволяет безопасно использовать один 
 * экземпляр `TextFormatter` в множестве потоков одновременно.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Оптимизирован цикл парсинга шаблонов. 
 *   Внедрено предварительное резервирование памяти (@c reserve) и механизм 
 *   блочного копирования (Chunk Copying) с использованием @c std::string::append.
 *   @par Обоснование
 *   Устранение избыточных проверок границ внутри цикла и замена посимвольного 
 *   @c push_back на блочное копирование. Это позволяет использовать @c memcpy 
 *   для непрерывных участков текста, снижая нагрузку на конвейер CPU и 
 *   предсказатель ветвлений.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен механизм парсинга шаблонов с поддержкой внутренних плейсхолдеров 
 *   (@c %msg, @c %level, @c %time, @c %file, @c %func, @c %line).
 * - Использован @c std::string::compare для сопоставления плейсхолдеров 
 *   без аллокаций промежуточных подстрок.
 * - Реализовано потокобезопасное форматирование временных меток через 
 *   POSIX-функцию @c localtime_r.
 */


================================================
FILE: docs/functions/TextFormatter_FormatTime.dox
================================================
[Binary file]


================================================
FILE: docs/functions/TextFormatter_LevelToString.dox
================================================
/**
 * @fn std::string_view stc::logger::TextFormatter::LevelToString(LogLevel level)
 * @details 
 * Приватный статический метод, отвечающий за маппинг значений перечисления 
 * @c LogLevel на их строковые эквиваленты (например, @c LogLevel::kInfo -> "INFO").
 * 
 * @par Оптимизация памяти (Zero-Allocation)
 * Метод возвращает @c std::string_view, а не @c std::string. Строковые представления 
 * уровней захардкожены в реализации как строковые литералы (string literals), 
 * которые имеют статический срок жизни (static storage duration). 
 * Возвращая @c std::string_view, метод **полностью исключает аллокации в куче** 
 * (heap allocation) и копирование памяти. Это критически важно, так как 
 * метод вызывается для каждого сообщения лога, и использование @c std::string 
 * привело бы к деградации производительности в high-load сценариях.
 * 
 * @par Потокобезопасность
 * Метод является @c static и не обращается к изменяемому состоянию класса. 
 * Он зависит исключительно от входного параметра @c level. Это делает метод 
 * абсолютно потокобезопасным (lock-free, thread-safe) и пригодным для 
 * одновременного вызова из множества потоков.
 * 
 * @par Защитное программирование (Defensive Programming)
 * Конструкция @c switch (level) содержит ветку @c default, которая возвращает 
 * строку "UNKNOWN" (или аналогичную). Эта ветка недостижима при использовании 
 * @c enum class в штатном режиме, но она защищает от неопределенного поведения 
 * (Undefined Behavior) и падения с Segmentation Fault в случае повреждения 
 * памяти или некорректного @c static_cast извне.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Возвращаемый тип изменен с @c std::string на @c std::string_view.
 *   @par Обоснование
 *   Элиминация промежуточных аллокаций в куче (Zero-Allocation). Строковые 
 *   литералы имеют статический срок жизни, что позволяет возвращать 
 *   @c std::string_view без копирования памяти. Критически важное 
 *   оптимизационное решение для "горячего" пути (hot path) форматтера.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен механизм маппинга значений перечисления @c LogLevel на их 
 *   строковые эквиваленты с использованием конструкции @c switch.
 * - Реализована защитная логика (Defensive Programming) через ветку 
 *   @c default для предотвращения неопределенного поведения (UB).
 */


================================================
FILE: docs/functions/TimeRotationPolicy_Constructor.dox
================================================
/**
 * @fn stc::logger::TimeRotationPolicy::TimeRotationPolicy(std::chrono::seconds interval, std::string time_format)
 * @details 
 * Конструктор инициализирует политику ротации, фиксируя временной интервал 
 * и формат именования архивов, а также вычисляет момент первой планируемой ротации.
 * 
 * @par Принцип Fail-Fast и валидация конфигурации
 * Конструктор строго проверяет параметр `interval`. Если передано значение 
 * `<= 0`, немедленно выбрасывается исключение `std::invalid_argument`. 
 * Нулевой или отрицательный интервал привел бы к тому, что условие ротации 
 * (`ShouldRotate`) выполнялось бы непрерывно, вызывая бесконечный цикл 
 * переименований файлов, деградацию производительности и потенциальное 
 * зависание приложения. Ошибка конфигурации должна быть обнаружена на этапе 
 * инициализации, а не в рантайме.
 * 
 * @par Инициализация состояния (next_rotation_time_)
 * При конструировании объект фиксирует текущее системное время и вычисляет 
 * момент первой ротации как `current_time + interval`. Это значение 
 * сохраняется в поле `next_rotation_time_`. Последующие вызовы `ShouldRotate` 
 * будут сравнивать передаваемое время с этой точкой, а метод 
 * `OnRotationCompleted` будет инкрементировать `next_rotation_time_` на 
 * точный `interval`, предотвращая дрейф времени.
 * 
 * @par Семантика параметра time_format
 * Параметр `time_format` задает шаблон для формирования суффикса имени архива 
 * с использованием синтаксиса `std::strftime`. Значение по умолчанию 
 * (`"%Y%m%d_%H%M%S"`) выбрано как оптимальное: оно обеспечивает 
 * человекочитаемость, лексикографическую сортируемость файлов по времени 
 * и не содержит символов, которые могут быть некорректно интерпретированы 
 * файловыми системами (например, пробелов или двоеточий).
 */


================================================
FILE: docs/functions/TimeRotationPolicy_GenerateRotatedFileName.dox
================================================
/**
 * @fn std::string stc::logger::TimeRotationPolicy::GenerateRotatedFileName(const std::string& original_file_path, std::chrono::system_clock::time_point rotation_time) const
 * @details 
 * Метод реализует алгоритм генерации пути для архивируемого лог-файла 
 * на основе временной метки события ротации.
 * 
 * @par Алгоритм именования (Naming Algorithm)
 * Метод выполняет следующие шаги:
 * 1. Извлекает директорию и базовое имя из `original_file_path`.
 * 2. Форматирует параметр `rotation_time` в строку с использованием 
 *    внутреннего шаблона `time_format_` и функции `std::strftime`.
 * 3. Конкатенирует исходный путь и сформатированную временную метку, 
 *    разделенные точкой (например, `app.log.20260717_120000`).
 * 
 * @par Использование параметров
 * В отличие от индексных стратегий, параметр `rotation_time` является 
 * **критически важным** и активно используется для формирования суффикса. 
 * Это гарантирует, что имена архивов будут хронологически отсортированы 
 * при лексикографическом сравнении, что упрощает их обработку внешними 
 * утилитами и скриптами.
 * 
 * @par Уникальность и предотвращение коллизий
 * Уникальность генерируемого имени напрямую зависит от гранулярности 
 * формата `time_format_`. Если формат имеет низкую точность (например, 
 * только дата `%Y%m%d`), а ротация инициируется несколько раз в сутки, 
 * метод вернет одинаковые пути, что приведет к перезаписи архива. 
 * Значение по умолчанию (`%Y%m%d_%H%M%S`) обеспечивает уникальность 
 * с точностью до секунды. Для сред с экстремально высокой частотой 
 * ротации пользователю необходимо самостоятельно задавать формат 
 * с миллисекундной точностью.
 * 
 * @par Допустимость накладных расходов (Cold Path)
 * Операция ротации инициируется редко. Следовательно, реализация допускает 
 * динамические аллокации памяти для конструирования `std::string` и вызовы 
 * функций форматирования времени (`std::strftime`), так как это не оказывает 
 * влияния на пропускную способность основного конвейера логирования.
 */


================================================
FILE: docs/functions/TimeRotationPolicy_OnRotationCompleted.dox
================================================
[Binary file]


================================================
FILE: docs/functions/TimeRotationPolicy_RequiresArchiving.dox
================================================
/**
 * @fn bool stc::logger::TimeRotationPolicy::RequiresArchiving() const noexcept
 * @details 
 * Метод возвращает константное значение `true`, указывая приемнику 
 * (`FileSink`) на необходимость выполнения физической операции архивации 
 * (переименования) файла при срабатывании условия ротации.
 * 
 * @par Архитектурная семантика
 * Возврат `true` диктует `FileSink` следующий конвейер действий:
 * 1. Закрыть текущий дескриптор файла.
 * 2. Вызвать `GenerateRotatedFileName` для получения пути архива.
 * 3. Выполнить системный вызов переименования (rename) текущего файла 
 *    в архивный (например, `app.log` -> `app.log.20231027_153000`).
 * 4. Открыть новый пустой файл с исходным именем для продолжения записи.
 * Это фундаментальное отличие от циклических политик (которые возвращают 
 * `false`), где файл просто усекается (truncate) или перезаписывается 
 * без изменения своего имени.
 * 
 * @par Гарантии производительности
 * Метод является предельно легковесным и не оказывает влияния на 
 * пропускную способность системы:
 * - **Вычислительная сложность**: O(1).
 * - **Аллокации**: Отсутствуют (no-alloc).
 * - **Исключения**: `noexcept`.
 * Это позволяет `FileSink` безопасно вызывать метод в момент принятия 
 * решения о ротации без каких-либо накладных расходов.
 */


================================================
FILE: docs/functions/TimeRotationPolicy_ShouldRotate.dox
================================================
[Binary file]


================================================
FILE: docs/functions/XmlFormatter_AppendEscapeXmlString.dox
================================================
/**
 * @fn void stc::logger::XmlFormatter::AppendEscapedString(std::string_view str, std::string& output)
 * @details 
 * Приватный статический метод, отвечающий за санитизацию строковых данных 
 * перед их включением в значения XML-атрибутов или текстовое содержимое узлов. 
 * Вместо создания и возврата новой строки, метод дописывает экранированные данные 
 * напрямую в переданный по ссылке буфер @c output. Это критически важный 
 * компонент для обеспечения валидности итогового формата NDXML.
 * 
 * @par Алгоритм и обрабатываемые символы
 * Метод выполняет проход по входной строке (@c std::string_view) и заменяет 
 * следующие спецсимволы на их стандартные XML-мнемоники согласно спецификации XML 1.0:
 * - @c & (амперсанд) -> @c &amp; (должен экранироваться первым, чтобы не затронуть 
 *   последующие замены).
 * - @c < (меньше) -> @c &lt;
 * - @c > (больше) -> @c &gt;
 * - @c " (двойная кавычка) -> @c &quot; (критично для значений атрибутов).
 * - @c ' (одинарная кавычка) -> @c &apos;
 * - Все остальные недопустимые управляющие символы ASCII (коды < 0x20, за 
 *   исключением @c \\t, @c \\n, @c \\r) экранируются в числовые ссылки формата 
 *   @c `&#xXX;` для гарантии совместимости с парсерами XML 1.0.
 * 
 * @par Безопасность данных и предотвращение инъекций
 * Если текст лога содержит пользовательский ввод, он может включать символы, 
 * способные "сломать" структуру XML (например, символ @c < будет интерпретирован 
 * парсером как начало нового тега). Данный метод гарантирует, что любые такие 
 * символы будут безопасно экранированы, что предотвращает потерю логов из-за 
 * ошибок парсинга на стороне принимающих систем и защищает от XML-инъекций.
 * 
 * @par Оптимизация памяти (In-place Appending и Chunk Copying)
 * Метод полностью исключает промежуточные аллокации в куче (Zero-Allocation). 
 * Непрерывные участки текста, не требующие экранирования, копируются в 
 * целевой буфер @c output блоками через @c std::string::append (Chunk Copying), 
 * что позволяет использовать @c memcpy под капотом и снижает нагрузку на 
 * предсказатель ветвлений CPU. Предварительное резервирование памяти 
 * (@c reserve) выполняется вызывающим методом @c Format, что предотвращает 
 * реаллокации внутри данного метода.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Метод переименован из @c EscapeXmlString в @c AppendEscapedString.
 * - Сигнатура изменена: вместо возврата @c std::string метод принимает 
 *   целевой буфер (@c std::string& output).
 * - Добавлена строгая валидация и экранирование недопустимых управляющих 
 *   символов ASCII (коды < 0x20) в числовые ссылки @c `&#xXX;` согласно 
 *   спецификации XML 1.0.
 * - Внедрен механизм блочного копирования (Chunk Copying) для непрерывных 
 *   участков текста, не требующих экранирования.
 *   @par Обоснование
 *   Переход к паттерну In-place Appending и устранение критического дефекта, 
 *   приводившего к генерации невалидного XML-документа при наличии бинарных 
 *   мусорных данных или специфичных управляющих символов. Полная элиминация 
 *   промежуточных аллокаций в куче при сборке XML-строки.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода (под именем @c EscapeXmlString).
 * - Внедрено посимвольное экранирование базовых спецсимволов XML 
 *   (@c &, @c <, @c >, @c ", @c ') согласно спецификации XML 1.0.
 */


================================================
FILE: docs/functions/XmlFormatter_AppendFormatTimeIso8601.dox
================================================
/**
 * @fn void stc::logger::XmlFormatter::AppendTimeIso8601(std::chrono::system_clock::time_point tp, std::string& output)
 * @details 
 * Приватный статический метод, отвечающий за преобразование системного времени 
 * (@c std::chrono::system_clock::time_point) в строгий строковый формат ISO 8601 
 * с миллисекундной точностью и явным указанием часового пояса UTC, с последующей 
 * дозаписью результата в целевой буфер.
 * 
 * @par Формат вывода
 * Метод генерирует и дописывает в @c output строку вида @c YYYY-MM-DDTHH:MM:SS.mmmZ 
 * (например, "2026-07-17T10:00:00.123Z"). Использование суффикса @c Z (Zulu time) 
 * является промышленным стандартом для распределенных систем, так как 
 * исключает путаницу с часовыми поясами при агрегации логов с разных серверов.
 * 
 * @par Потокобезопасность времени
 * Для конвертации @c time_point в @c std::time_t и последующего разложения 
 * на компоненты используется POSIX-функция @c gmtime_r. В отличие от 
 * устаревшей и небезопасной @c gmtime, @c gmtime_r не использует глобальное 
 * разделяемое состояние, что делает метод полностью потокобезопасным 
 * (thread-safe) и пригодным для вызова из множества потоков одновременно.
 * 
 * @par Извлечение миллисекунд
 * Стандартная функция @c std::strftime не поддерживает форматирование долей 
 * секунды. Метод вручную извлекает миллисекунды из @c time_point с помощью 
 * @c std::chrono::duration_cast<std::chrono::milliseconds> и дописывает их 
 * в итоговую строку после базового форматирования @c strftime.
 * 
 * @par Управление памятью (In-place Appending)
 * Метод не создает и не возвращает новых объектов @c std::string. Вместо этого 
 * он использует локальный буфер фиксированного размера (32 байта) для вызова 
 * @c std::strftime, а затем дописывает (@c append) полученную строку напрямую 
 * в переданный по ссылке буфер @c output. Если @c std::strftime возвращает 0 
 * (переполнение буфера), в @c output дописывается строка "INVALID_TIME". 
 * Это полностью исключает промежуточные аллокации в куче.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Метод переименован из @c FormatTimeIso8601 в @c AppendTimeIso8601.
 * - Сигнатура изменена: вместо возврата @c std::string метод принимает 
 *   целевой буфер (@c std::string& output).
 *   @par Обоснование
 *   Переход к паттерну In-place Appending. Полная элиминация промежуточных 
 *   аллокаций в куче при форматировании временных меток.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода (под именем @c FormatTimeIso8601).
 * - Внедрено потокобезопасное форматирование через POSIX-функцию @c gmtime_r.
 * - Реализовано ручное извлечение миллисекунд для совместимости с ISO 8601.
 */


================================================
FILE: docs/functions/XmlFormatter_Format.dox
================================================
[Binary file]


================================================
FILE: docs/functions/XmlFormatter_LevelToString.dox
================================================
/**
 * @fn std::string_view stc::logger::XmlFormatter::LevelToString(LogLevel level)
 * @details 
 * Приватный статический метод, отвечающий за маппинг значений перечисления 
 * @c LogLevel на их строковые эквиваленты (например, @c LogLevel::kInfo -> "INFO").
 * 
 * @par Оптимизация памяти (Zero-Allocation)
 * Метод возвращает @c std::string_view, а не @c std::string. Строковые представления 
 * уровней захардкожены в реализации как строковые литералы (string literals), 
 * которые имеют статический срок жизни (static storage duration). 
 * Возвращая @c std::string_view, метод полностью исключает аллокации в куче 
 * (heap allocation) и копирование памяти. Это критически важно, так как 
 * метод вызывается для каждого сообщения лога, и использование @c std::string 
 * привело бы к деградации производительности в high-load сценариях.
 * 
 * @par Потокобезопасность
 * Метод является @c static и не обращается к изменяемому состоянию класса. 
 * Он зависит исключительно от входного параметра @c level. Это делает метод 
 * абсолютно потокобезопасным (lock-free, thread-safe) и пригодным для 
 * одновременного вызова из множества потоков.
 * 
 * @par Защитное программирование (Defensive Programming)
 * Конструкция @c switch (level) содержит ветку @c default, которая возвращает 
 * строку "UNKNOWN" (или аналогичную). Эта ветка недостижима при использовании 
 * @c enum class в штатном режиме, но она защищает от неопределенного поведения 
 * (Undefined Behavior) и падения с Segmentation Fault в случае повреждения 
 * памяти или некорректного @c static_cast извне.
 *
 * @par История изменений (Changelog)
 *
 * @par <b>v3.1.0 (2026-07-26)</b>
 * - Возвращаемый тип изменен с @c std::string на @c std::string_view.
 *   @par Обоснование
 *   Элиминация промежуточных аллокаций в куче (Zero-Allocation). Строковые 
 *   литералы уровней логирования имеют статический срок жизни, что позволяет 
 *   возвращать @c std::string_view без накладных расходов на создание временных 
 *   объектов @c std::string.
 *
 * @par <b>v3.0.0 (2026-07-17)</b>
 * - Первоначальная реализация метода.
 * - Внедрен механизм маппинга значений перечисления @c LogLevel на их 
 *   строковые эквиваленты с использованием конструкции @c switch.
 * - Реализована защитная логика (Defensive Programming) через ветку 
 *   @c default для предотвращения неопределенного поведения (UB).
 */


================================================
FILE: docs/groups/group_core.dox
================================================
/**
 * @defgroup group_logger_core Core (Ядро)
 * @brief Базовые компоненты, интерфейсы и диспетчер логирования.
 * @details Модуль содержит фундаментальные абстракции библиотеки: 
 * диспетчер записей, структуру лог-сообщения и контракты (интерфейсы) 
 * для приемников, форматтеров и фильтров. Все компоненты модуля 
 * являются потокобезопасными и не зависят от конкретных реализаций 
 * ввода-вывода.
 *
 * @{
 * @class stc::logger::ILogger   
 * @class stc::logger::Logger
 * @class stc::logger::LogRecord
 * @class stc::logger::ILogSink
 * @class stc::logger::ILogFormatter
 * @class stc::logger::ILogFilter
 * @}
 */


================================================
FILE: docs/groups/group_filtering.dox
================================================
/**
 * @file group_filtering.dox
 * @brief Определение группы "Filtering" (Фильтрация).
 */

/**
 * @defgroup group_logger_filtering Filtering (Фильтрация)
 * @brief Конкретные реализации фильтров лог-сообщений.
 * @details Модуль содержит прикладные реализации интерфейса ILogFilter, 
 * определенного в ядре (Core). Включает классы для отсечения 
 * нежелательных сообщений на основе заданных критериев (уровень важности, 
 * контекст, регулярные выражения) до их передачи в приемник (Sink).
 * @{
 * @class stc::logger::ILogFilter
 * @class stc::logger::LevelFilter
 * @class stc::logger::SourceFilter
 * @} 
 */


================================================
FILE: docs/groups/group_formating.dox
================================================
/**
 * @defgroup group_formatting Formatting (Форматирование)
 * @brief Конкретные реализации форматтеров лог-сообщений.
 * @details Модуль содержит прикладные реализации интерфейса ILogFormatter, 
 * определенного в ядре (Core). Включает специализированные классы для 
 * сериализации структуры LogRecord в различные форматы (например, 
 * Plain Text, JSON), определяющие конечное представление лога в приемнике.
 * @{
 * @class stc::logger::ILogFormatter
 * @class stc::logger::TextFormatter
 * @class stc::logger::JsonFormatter
 * @class stc::logger::XmlFormatter
 * @} 
 */


================================================
FILE: docs/groups/group_rotation.dox
================================================
/**
 * @file group_rotation.dox
 * @brief Определение группы "Rotation" (Стратегии ротации).
 */

/**
 * @defgroup group_logger_rotation Rotation (Стратегии ротации)
 * @brief Политики и стратегии ротации лог-файлов.
 * @details Модуль содержит интерфейс IRotationPolicy и его конкретные 
 * реализации. Отвечает за принятие решений о необходимости архивации, 
 * генерацию имен и управление жизненным циклом файлов на диске. 
 * Физическое взаимодействие с файловой системой делегировано приемникам 
 * (FileSink, AsyncFileSink).
 * @{
 * @class stc::logger::IRotationPolicy
 * @class stc::logger::SizeRotationPolicy
 * @class stc::logger::TimeRotationPolicy
 * @class stc::logger::CircularRotationPolicy
 * @} 
 */


================================================
FILE: docs/groups/group_sinks.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_architectire.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_build_system.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_testing.dox
================================================
[Binary file]


================================================
FILE: docs/types/ErrorCallback.dox
================================================
[Binary file]


================================================
FILE: include/stc/logger/ilogger.hpp
================================================
/**
 * @file ilogger.hpp
 * @brief Определение абстрактного интерфейса диспетчера логирования.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */

#pragma once

#include <source_location>
#include <string_view>

#include "stc/logger/core/log_level.hpp"

namespace stc::logger {

/**
 * @brief Абстрактный базовый класс, определяющий контракт для всех реализаций
 * логгеров.
 */
class ILogger {
 public:
  /// @brief Виртуальный деструктор по умолчанию.
  virtual ~ILogger() = default;

  /**
   * @brief Основной метод регистрации события.
   * @param level Уровень важности сообщения.
   * @param message Текстовое содержимое сообщения.
   * @param location Контекст вызова (захватывается автоматически).
   */
  virtual void Log(LogLevel level, std::string_view message,
                   std::source_location location =
                       std::source_location::current()) noexcept = 0;

  /// @brief Регистрация сообщения уровня Trace.
  virtual void Trace(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Регистрация сообщения уровня Debug.
  virtual void Debug(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Регистрация сообщения уровня Info.
  virtual void Info(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Регистрация сообщения уровня Warning.
  virtual void Warning(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Регистрация сообщения уровня Error.
  virtual void Error(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Регистрация сообщения уровня Critical.
  virtual void Critical(
      std::string_view message,
      std::source_location location = std::source_location::current()) = 0;

  /// @brief Принудительно сбрасывает внутренние буферы приемников.
  virtual void Flush() = 0;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/logger.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/core/ilog_filter.hpp
================================================
/**
 * @file ilog_filter.hpp
 * @brief Определение абстрактного интерфейса фильтра логирования.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include "stc/logger/core/log_record.hpp"

namespace stc::logger {

/**
 * @class ILogFilter
 * @brief Абстрактный базовый класс, определяющий контракт для всех
 *        реализаций фильтров.
 */
class ILogFilter {
 public:
  /// @brief Виртуальный деструктор по умолчанию.
  virtual ~ILogFilter() = default;

  /**
   * @brief Проверяет, должна ли запись быть пропущена через фильтр.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return true если запись проходит фильтр, иначе false.
   */
  virtual bool ShouldPass(const LogRecord& record) const = 0;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/core/ilog_formatter.hpp
================================================
/**
 * @file ilog_formatter.hpp
 * @brief Определение абстрактного интерфейса форматтера логирования.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <string>

#include "stc/logger/core/log_record.hpp"

namespace stc::logger {

/**
 * @class ILogFormatter
 * @brief Абстрактный базовый класс, определяющий контракт для всех реализаций
 * форматтеров.
 */
class ILogFormatter {
 public:
  virtual ~ILogFormatter() = default;

  /**
   * @brief Форматирует запись лога в строковое представление.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return Строка, содержащая отформатированное сообщение, готовое к записи в
   * Sink.
   */
  virtual std::string Format(const LogRecord& record) const = 0;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/core/ilog_sink.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/core/log_level.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/core/log_record.hpp
================================================
/**
 * @file log_record.hpp
 * @brief Определение структуры данных, представляющей атомарную запись лога.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <chrono>
#include <source_location>
#include <string>

#include "stc/logger/core/log_level.hpp"

namespace stc::logger {

/**
 * @struct stc::logger::LogRecord
 * @brief Контейнер метаданных и содержимого одного события логирования.
 */
struct LogRecord {
  std::chrono::system_clock::time_point
      timestamp;  ///< Точное время генерации события.
  LogLevel level;       ///< Уровень важности сообщения.
  std::string message;  ///< Текстовое содержимое лога.
  std::source_location location;  ///< Контекст вызова (файл, функция, строка).
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/filters/composite_filter.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/filters/level_filter.hpp
================================================
/**
 * @file level_filter.hpp
 * @brief Объявление класса фильтрации логов по уровню важности.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include "stc/logger/core/ilog_filter.hpp"
#include "stc/logger/core/log_level.hpp"

namespace stc::logger {

/**
 * @class LevelFilter
 * @brief Фильтр, пропускающий сообщения с уровнем важности не ниже заданного.
 */
class LevelFilter final : public ILogFilter {
 public:
  /**
   * @brief Конструирует фильтр с заданным минимальным порогом.
   * @param min_level Минимальный уровень логирования, который будет пропущен.
   */
  explicit constexpr LevelFilter(LogLevel min_level) noexcept
      : min_level_(min_level) {}

  ~LevelFilter() override = default;

  LevelFilter(const LevelFilter&) = delete;
  LevelFilter& operator=(const LevelFilter&) = delete;

  /**
   * @brief Проверяет, проходит ли запись фильтр по уровню.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return true если уровень записи >= min_level_, иначе false.
   */
  bool ShouldPass(const LogRecord& record) const override;

 private:
  LogLevel min_level_;  ///< Минимальный порог уровня логирования.
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/filters/source_filter.hpp
================================================
/**
 * @file source_filter.hpp
 * @brief Объявление фильтрации логов по источнику вызова (имя файла или
 * функции).
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <string>
#include <string_view>

#include "stc/logger/core/ilog_filter.hpp"

namespace stc::logger {

/**
 * @enum SourceMatchTarget
 * @brief Определяет, какую часть std::source_location использовать для
 * фильтрации.
 */
enum class SourceMatchTarget {
  kFileName,  ///< Имя файла (например, "xml_processor.cpp").
  kFunctionName  ///< Имя функции (например, "void XMLProcessor::Process()").
};

/**
 * @enum SourceMatchMode
 * @brief Определяет тип сравнения строки источника с шаблоном.
 */
enum class SourceMatchMode {
  kExact,      ///< Полное совпадение строки
  kContains,   ///< Наличие подстроки
  kStartsWith  ///< Строка начинается с шаблона
};

/**
 * @class SourceFilter
 * @brief Фильтр, отсекающий или пропускающий логи на основе имени файла или
 * функции.
 */
class SourceFilter final : public ILogFilter {
 public:
  /**
   * @brief Конструирует фильтр по источнику вызова.
   * @param pattern Строка для поиска или сравнения.
   * @param target Что сравниваем (имя файла или имя функции).
   * @param mode Режим сравнения (точное, подстрока, начало).
   * @param invert Если true, логика инвертируется (Blacklist). По умолчанию
   * false (Whitelist).
   */
  SourceFilter(std::string pattern,
               SourceMatchTarget target = SourceMatchTarget::kFileName,
               SourceMatchMode mode = SourceMatchMode::kContains,
               bool invert = false);

  ~SourceFilter() override = default;

  SourceFilter(const SourceFilter&) = delete;
  SourceFilter& operator=(const SourceFilter&) = delete;

  /**
   * @brief Проверяет, проходит ли запись фильтр по источнику вызова.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return true если запись проходит фильтр, иначе false.
   */
  bool ShouldPass(const LogRecord& record) const override;

 private:
  /** @private
   * @brief Выполняет сравнение строки источника с шаблоном согласно режиму.
   */
  bool Match(std::string_view source_value) const;

  /// @private
  std::string pattern_;  ///< Строка для поиска/сравнения.

  /// @private
  SourceMatchTarget target_;  ///< Цель сравнения (файл или функция).

  /// @private
  SourceMatchMode mode_;  ///< Режим сравнения (точное, подстрока, начало).

  /// @private
  bool invert_;  ///< Флаг инверсии логики (Blacklist).
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/formatters/json_formatter.hpp
================================================
/**
 * @file json_formatter.hpp
 * @brief Объявление форматтера логов в формате JSON (NDJSON).
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */

#pragma once

#include <string>
#include <string_view>

#include "stc/logger/core/ilog_formatter.hpp"

namespace stc::logger {

/**
 * @class JsonFormatter
 * @brief Форматтер, преобразующий LogRecord в однострочный JSON-объект
 * (NDJSON).
 */
class JsonFormatter final : public ILogFormatter {
 public:
  JsonFormatter() = default;
  ~JsonFormatter() override = default;

  JsonFormatter(const JsonFormatter&) = delete;
  JsonFormatter& operator=(const JsonFormatter&) = delete;

  /**
   * @brief Форматирует запись лога в однострочный JSON.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return Строка, содержащая валидный JSON-объект, заканчивающаяся символом
   * новой строки.
   */
  std::string Format(const LogRecord& record) const override;

 private:
  /**
   * @private
   * @brief Дозаписывает экранированную строку в целевой буфер.
   * @param output Целевой буфер, в который будет выполнена дозапись (In-place
   * Appending).
   * @param str Исходная строка для экранирования согласно стандарту RFC 8259.
   */
  static void AppendEscapedString(std::string& output, std::string_view str);

  /**
   * @private
   * @brief Дозаписывает временную метку в формате ISO 8601 в целевой буфер.
   * @param output Целевой буфер, в который будет выполнена дозапись.
   * @param tp Системное время для форматирования (UTC, с миллисекундной
   * точностью).
   */
  static void AppendTimeIso8601(std::string& output,
                                std::chrono::system_clock::time_point tp);

  /**
   * @private
   * @brief Преобразует уровень логирования в строковое представление.
   * @param level Уровень логирования из перечисления LogLevel.
   * @return Строковое представление уровня (например, "INFO").
   */
  static std::string_view LevelToString(LogLevel level);
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/formatters/text_formatter.hpp
================================================
/**
 * @file text_formatter.hpp
 * @brief Объявление классического текстового форматтера логов на основе
 * шаблонов.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */

#pragma once

#include <string>

#include "stc/logger/core/ilog_formatter.hpp"

namespace stc::logger {

/**
 * @class TextFormatter
 * @brief Форматтер, преобразующий LogRecord в строку на основе
 * пользовательского шаблона.
 */
class TextFormatter final : public ILogFormatter {
 public:
  /**
   * @brief Конструктор текстового форматтера.
   * @param pattern Шаблон строки с плейсхолдерами.
   * @param time_format Формат временной метки (совместим с std::strftime).
   */
  explicit TextFormatter(std::string pattern = "[%time] [%level] %msg\n",
                         std::string time_format = "%Y-%m-%d %H:%M:%S");

  ~TextFormatter() override = default;

  TextFormatter(const TextFormatter&) = delete;
  TextFormatter& operator=(const TextFormatter&) = delete;

  /**
   * @brief Форматирует запись лога в строку согласно шаблону.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return Отформатированная строка, готовая к записи.
   */
  std::string Format(const LogRecord& record) const override;

 private:
  /** @private
   * @brief Форматирует временную метку с использованием std::strftime.
   * @param tp Точка времени для форматирования.
   * @return Строка с отформатированным временем согласно time_format_.
   */
  std::string FormatTime(std::chrono::system_clock::time_point tp) const;

  /** @private
   * @brief Преобразует уровень логирования в строковое представление.
   * @param level Уровень логирования из перечисления LogLevel.
   * @return Строковое представление уровня (например, "INFO", "ERROR").
   */
  static std::string_view LevelToString(LogLevel level);

  std::string pattern_;
  std::string time_format_;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/formatters/xml_formatter.hpp
================================================
/**
 * @file xml_formatter.hpp
 * @brief Объявление форматтера логов в формате XML (NDXML).
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */

#pragma once

#include <string>
#include <string_view>

#include "stc/logger/core/ilog_formatter.hpp"

namespace stc::logger {

/**
 * @class XmlFormatter
 * @brief Форматтер, преобразующий LogRecord в однострочный XML-элемент (NDXML).
 */
class XmlFormatter final : public ILogFormatter {
 public:
  XmlFormatter() = default;
  ~XmlFormatter() override = default;

  XmlFormatter(const XmlFormatter&) = delete;
  XmlFormatter& operator=(const XmlFormatter&) = delete;

  /**
   * @brief Форматирует запись лога в однострочный XML.
   * @param record Константная ссылка на анализируемую запись лога.
   * @return Строка, содержащая валидный XML-элемент <log>, заканчивающаяся
   * символом новой строки.
   */
  std::string Format(const LogRecord& record) const override;

 private:
  /**
   * @private
   * @brief Добавляет экранированную строку в целевой буфер.
   * @param output Целевой буфер, в который будет выполнена дозапись (In-place
   * Appending).
   * @param str Исходная строка для экранирования согласно спецификации XML 1.0.
   */
  static void AppendEscapedString(std::string& output, std::string_view str);

  /**
   * @private
   * @brief Добавляет временную метку в формате ISO 8601 в целевой буфер.
   * @param output Целевой буфер, в который будет выполнена дозапись.
   * @param tp Системное время для форматирования (UTC, с миллисекундной
   * точностью).
   */
  static void AppendTimeIso8601(std::string& output,
                                std::chrono::system_clock::time_point tp);

  /**
   * @private
   * @brief Преобразует уровень логирования в строковое представление.
   * @param level Уровень логирования из перечисления LogLevel.
   * @return Строковое представление уровня (например, "INFO").
   */
  static std::string_view LevelToString(LogLevel level);
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/sinks/console/console_sink.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/sinks/file/async_file_sink.hpp
================================================
/**
@file async_file_sink.hpp
@brief Объявление асинхронного файлового приемника с пакетной записью.
@version 3.1.0
@author Artem Ulyanov (aka s21::provemet)
@date 2026-07-26
*/
#pragma once

#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdint>
#include <fstream>
#include <functional>
#include <memory>
#include <mutex>
#include <queue>
#include <stop_token>
#include <string>
#include <thread>

#include "stc/logger/core/ilog_filter.hpp"
#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/ilog_sink.hpp"
#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace stc::logger {

/**
@brief Тип обратного вызова для уведомления об ошибках ввода-вывода.
@param ec Код ошибки файловой системы.
@param context Контекст возникновения ошибки (например, "OpenFile").
@since 3.1.0
*/
using ErrorCallback =
    std::function<void(const std::error_code& ec, std::string_view context)>;

/**
@enum OverflowPolicy
@brief Определяет поведение асинхронного приемника при переполнении
       внутренней очереди сообщений.
@since 3.1.0
*/
enum class OverflowPolicy {
  kBlock,  ///< Блокировать вызывающий поток до освобождения места.
  kDrop,  ///< Отбрасывать новые сообщения (инкрементирует счетчик dropped).
  kFailFast  ///< Бросать std::overflow_error.
};

/**
@class AsyncFileSink
@brief Асинхронный файловый приемник с пакетной записью (Batching).
*/
class AsyncFileSink final : public ILogSink {
 public:
  /**
 @brief Конструктор асинхронного приемника.
 @param file_path Путь к лог-файлу.
 @param formatter Форматтер (используется диспетчером, здесь хранится для
 контракта).
 @param filter Опциональный локальный фильтр.
 @param rotation_policy Опциональная стратегия ротации.
 @param max_batch_size Максимальный размер пакета (в байтах) перед записью на
 диск.
 @param flush_interval Максимальное время ожидания перед записью неполного
 пакета.
 @param max_queue_size Максимальный размер очереди. 0 означает отсутствие
 ограничений.
 @param overflow_policy Поведение при достижении max_queue_size.
 @param error_callback Опциональный callback для уведомлений об ошибках I/O.
 @throw std::invalid_argument Если formatter равен nullptr.
 */
  explicit AsyncFileSink(
      std::string file_path, std::shared_ptr<ILogFormatter> formatter,
      std::shared_ptr<ILogFilter> filter = nullptr,
      std::shared_ptr<IRotationPolicy> rotation_policy = nullptr,
      std::size_t max_batch_size = 64 * 1024,
      std::chrono::milliseconds flush_interval = std::chrono::milliseconds(100),
      std::size_t max_queue_size = 0,
      OverflowPolicy overflow_policy = OverflowPolicy::kDrop,
      ErrorCallback error_callback = nullptr);

  /**
  @brief Деструктор. Запрашивает остановку фонового потока, дожидается
         записи всех оставшихся сообщений и корректно закрывает файл.
  */
  ~AsyncFileSink() override;
  AsyncFileSink(const AsyncFileSink&) = delete;
  AsyncFileSink& operator=(const AsyncFileSink&) = delete;

  /**
  @brief Помещает отформатированное сообщение в очередь.
  @param record Оригинальная запись (не используется в данной реализации).
  @param formatted_message Уже отформатированная строка для помещения в
         очередь.
  */
  void Write(const LogRecord& record,
             std::string_view formatted_message) override;

  /**
  @brief Принудительно сбрасывает буфер на диск.
  @details Блокирует вызывающий поток до завершения записи всей текущей
           очереди.
  */
  void Flush() override;

  /**
  @brief Возвращает форматтер, связанный с этим приемником.
  @return Умный указатель на реализацию ILogFormatter.
  */
  std::shared_ptr<ILogFormatter> GetFormatter() const noexcept override;

  /**
  @brief Возвращает локальный фильтр приемника.
  @return Умный указатель на реализацию ILogFilter или nullptr, если фильтр
          не задан.
  */
  std::shared_ptr<ILogFilter> GetFilter() const noexcept override;

  /**
  @brief Возвращает количество сообщений, отброшенных из-за переполнения
  очереди.
  @return Число отброшенных записей.
  */
  std::uint64_t GetDroppedRecordsCount() const noexcept;

 private:
  /**
  @private
  @brief Основной цикл фонового потока (Consumer).
  @param stoken Токен остановки для graceful shutdown (C++20 std::jthread).
  */
  void WorkerLoop(std::stop_token stoken);

  /**
  @private
  @brief Открывает файл и инициализирует current_size_.
  */
  void OpenFile();

  /**
  @private
  @brief Проверяет условия ротации и выполняет её при необходимости.
  @param now Текущее системное время для передачи в политику ротации.
  */
  void RotateIfNeeded(std::chrono::system_clock::time_point now);

  // --- Конфигурация и зависимости ---
  /// @private
  std::string file_path_;  ///< Путь к лог-файлу.
  /// @private
  std::shared_ptr<ILogFormatter>
      formatter_;  ///< Форматтер для контракта ILogSink.
  /// @private
  std::shared_ptr<ILogFilter> filter_;  ///< Локальный фильтр приемника.
  /// @private
  std::shared_ptr<IRotationPolicy>
      rotation_policy_;  ///< Стратегия ротации (может быть nullptr).
  /// @private
  std::size_t max_batch_size_;  ///< Максимальный размер пакета в байтах.
  /// @private
  std::chrono::milliseconds
      flush_interval_;  ///< Максимальное время ожидания неполного пакета.
  /// @private
  std::size_t
      max_queue_size_;  ///< Максимальный размер очереди (0 = без ограничений).
  /// @private
  OverflowPolicy
      overflow_policy_;  ///< Политика поведения при переполнении очереди.
  /// @private
  ErrorCallback error_callback_;

  // --- Файловый поток (используется ТОЛЬКО в фоновом потоке) ---
  /// @private
  std::ofstream file_stream_;  ///< Поток файлового ввода-вывода.
  /// @private
  std::uint64_t current_size_ =
      0;  ///< Текущий размер файла в байтах (отслеживается в памяти).

  // --- Очередь и синхронизация (Producer-Consumer) ---
  /// @private
  std::queue<std::string> queue_;  ///< Очередь отформатированных сообщений.
  /// @private
  std::mutex queue_mutex_;  ///< Мьютекс для защиты очереди.
  /// @private
  std::condition_variable queue_cv_;  ///< CV для уведомления Consumer о новых
                                      ///< сообщениях и освобождении места.

  // --- Механизм принудительного Flush ---
  /// @private
  std::atomic<bool> flush_requested_{
      false};  ///< Флаг запроса принудительного сброса.
  /// @private
  std::mutex flush_mutex_;  ///< Мьютекс для синхронизации ожидания Flush.
  /// @private
  std::condition_variable
      flush_cv_;  ///< CV для уведомления Producer о завершении Flush.

  // --- Метрики ---
  /// @private
  std::atomic<std::uint64_t> dropped_records_{
      0};  ///< Счетчик отброшенных сообщений.

  // --- Фоновый поток ---
  /// @private
  std::jthread worker_thread_;  ///< Фоновый поток (C++20, автоматически
                                ///< join-ится в деструкторе).
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/sinks/file/circular_rotation_policy.hpp
================================================
/**
 * @file circular_rotation_policy.hpp
 * @brief Объявление стратегии циклической (кольцевой) ротации лог-файлов.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <atomic>
#include <cstddef>
#include <cstdint>

#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace stc::logger {

/**
 * @class CircularRotationPolicy
 * @brief Стратегия циклической (кольцевой) ротации лог-файлов.
 */
class CircularRotationPolicy final : public IRotationPolicy {
 public:
  /**
   * @brief Конструктор политики циклической ротации.
   * @param max_size_bytes Максимальный размер файла в байтах перед ротацией.
   * @param max_archives Количество слотов для хранения архивов (должно быть >
   * 0).
   * @throw std::invalid_argument Если max_size_bytes == 0 или max_archives ==
   * 0.
   */
  explicit CircularRotationPolicy(std::uint64_t max_size_bytes,
                                  std::size_t max_archives);

  ~CircularRotationPolicy() override = default;

  CircularRotationPolicy(const CircularRotationPolicy&) = delete;
  CircularRotationPolicy& operator=(const CircularRotationPolicy&) = delete;

  /**
   * @brief Проверяет, превышает ли текущий размер файла заданный лимит.
   * @param current_file_size_bytes Текущий размер файла в байтах.
   * @param current_time Текущее системное время (игнорируется в данной
   * реализации).
   * @return true если current_file_size_bytes >= max_size_bytes_, иначе false.
   */
  bool ShouldRotate(
      std::uint64_t current_file_size_bytes,
      std::chrono::system_clock::time_point current_time) const override;

  /**
   * @brief Генерирует имя для следующего архива по модулю max_archives.
   * @param original_file_path Исходный путь к лог-файлу.
   * @param rotation_time Время ротации (игнорируется, используется атомарный
   * счетчик).
   * @return Путь вида "original_file_path.N", где N = next_index_ %
   * max_archives.
   */
  std::string GenerateRotatedFileName(
      const std::string& original_file_path,
      std::chrono::system_clock::time_point rotation_time) const override;

  /**
   * @brief Инкрементирует индекс следующего слота для перезаписи.
   * @param original_file_path Путь к новому (созданному) лог-файлу
   * (игнорируется).
   * @param rotated_file_path Путь к старому (переименованному) файлу
   * (игнорируется).
   */
  void OnRotationCompleted(const std::string& original_file_path,
                           const std::string& rotated_file_path) override;

  /**
   * @brief Возвращает true, так как файл должен быть переименован в
   * фиксированный слот.
   * @return Всегда true.
   */
  bool RequiresArchiving() const noexcept override;

 private:
  /// @private
  std::uint64_t max_size_bytes_;  ///< Максимальный размер файла в байтах.

  /// @private
  std::size_t max_archives_;  ///< Количество слотов для хранения архивов.

  /// @private
  std::atomic<std::size_t> next_index_{
      0};  ///< Атомарный счетчик для определения следующего слота перезаписи.
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/sinks/file/file_sink.hpp
================================================
[Binary file]


================================================
FILE: include/stc/logger/sinks/file/rotation_policy.hpp
================================================
/**
 * @file rotation_policy.hpp
 * @brief Объявление абстрактного интерфейса стратегии ротации лог-файлов.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <chrono>
#include <cstdint>
#include <string>

namespace stc::logger {

/**
 * @class IRotationPolicy
 * @brief Абстрактный интерфейс стратегии ротации лог-файлов.
 */
class IRotationPolicy {
 public:
  virtual ~IRotationPolicy() = default;

  /**
   * @brief Проверяет, необходима ли ротация на основе текущего состояния файла.
   * @param current_file_size_bytes Текущий размер файла в байтах.
   * @param current_time Текущее системное время.
   * @return true если файл должен быть ротирован, иначе false.
   */
  virtual bool ShouldRotate(
      std::uint64_t current_file_size_bytes,
      std::chrono::system_clock::time_point current_time) const = 0;

  /**
   * @brief Генерирует путь для архивируемого (ротированного) файла.
   * @param original_file_path Исходный путь к лог-файлу.
   * @param rotation_time Время, в которое инициирована ротация.
   * @return Путь для переименованного файла.
   * @note Используется только если RequiresArchiving() == true.
   */
  virtual std::string GenerateRotatedFileName(
      const std::string& original_file_path,
      std::chrono::system_clock::time_point rotation_time) const = 0;

  /**
   * @brief Вызывается FileSink после успешного переименования файла.
   * @param original_file_path Путь к новому (созданному) лог-файлу.
   * @param rotated_file_path Путь к старому (переименованному) файлу.
   */
  virtual void OnRotationCompleted(const std::string& original_file_path,
                                   const std::string& rotated_file_path) = 0;

  /**
   * @brief Определяет тип физического действия при ротации.
   * @return true для политик архивации (файл переименовывается).
   * @return false для циклических политик (файл перезаписывается или
   * усекается).
   */
  virtual bool RequiresArchiving() const noexcept = 0;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/sinks/file/size_rotation_policy.hpp
================================================
/**
 * @file size_rotation_policy.hpp
 * @brief Объявление стратегии ротации лог-файлов по достижении заданного
 * размера.
 * @version 3.0.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */

#pragma once

#include <cstddef>
#include <cstdint>

#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace stc::logger {

/**
 * @class SizeRotationPolicy
 * @brief Стратегия ротации лог-файлов по достижении заданного размера.
 */
class SizeRotationPolicy final : public IRotationPolicy {
 public:
  /**
   * @brief Конструктор политики ротации по размеру.
   * @param max_size_bytes Максимальный размер файла в байтах перед ротацией.
   * @param max_archives Максимальное количество хранимых архивов.
   * @throw std::invalid_argument Если max_size_bytes == 0.
   */
  explicit SizeRotationPolicy(std::uint64_t max_size_bytes,
                              std::size_t max_archives = 5);

  ~SizeRotationPolicy() override = default;

  SizeRotationPolicy(const SizeRotationPolicy&) = delete;
  SizeRotationPolicy& operator=(const SizeRotationPolicy&) = delete;

  /**
   * @brief Проверяет, превышает ли текущий размер файла заданный лимит.
   * @param current_file_size_bytes Текущий размер файла в байтах.
   * @param current_time Текущее системное время (игнорируется в данной
   * реализации).
   * @return true если current_file_size_bytes >= max_size_bytes_, иначе false.
   */
  bool ShouldRotate(
      std::uint64_t current_file_size_bytes,
      std::chrono::system_clock::time_point current_time) const override;

  /**
   * @brief Генерирует имя для нового архива, находя следующий свободный индекс.
   * @param original_file_path Исходный путь к лог-файлу.
   * @param rotation_time Время ротации (игнорируется, используется индексный
   * суффикс).
   * @return Путь вида "original_file_path.N", где N — наименьший свободный
   * индекс >= 1.
   */
  std::string GenerateRotatedFileName(
      const std::string& original_file_path,
      std::chrono::system_clock::time_point rotation_time) const override;

  /**
   * @brief Удаляет устаревшие архивы, если их количество превышает лимит.
   * @param original_file_path Путь к новому (созданному) лог-файлу.
   * @param rotated_file_path Путь к старому (переименованному) файлу.
   */
  void OnRotationCompleted(const std::string& original_file_path,
                           const std::string& rotated_file_path) override;

  /**
   * @brief Возвращает true, так как файл должен быть переименован
   * (архивирован).
   * @return Всегда true.
   */
  bool RequiresArchiving() const noexcept override;

 private:
  std::uint64_t max_size_bytes_;
  std::size_t max_archives_;
};

}  // namespace stc::logger


================================================
FILE: include/stc/logger/sinks/file/time_rotation_policy.hpp
================================================
[Binary file]


================================================
FILE: src/logger.cpp
================================================
/**
 * @file logger.cpp
 * @brief Реализация класса Logger
 *
 * @author Artem Ulyanov
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */
#include "stc/logger/logger.hpp"

#include <chrono>
#include <iostream>
#include <mutex>
#include <shared_mutex>
#include <stdexcept>
#include <utility>

namespace stc::logger {

Logger::Logger(std::string name) : name_(std::move(name)) {}

Logger::~Logger() = default;

void Logger::AddSink(std::shared_ptr<ILogSink> sink) {
  if (!sink) {
    throw std::invalid_argument("Logger::AddSink: sink cannot be null");
  }
  std::unique_lock lock(mutex_);
  sinks_.push_back(std::move(sink));
}

void Logger::AddGlobalFilter(std::shared_ptr<ILogFilter> filter) {
  if (!filter) {
    throw std::invalid_argument(
        "Logger::AddGlobalFilter: filter cannot be null");
  }
  std::unique_lock lock(mutex_);
  global_filters_.push_back(std::move(filter));
}

void Logger::Log(LogLevel level, std::string_view message,
                 std::source_location location) noexcept {
  try {
    // 1. Формируем запись лога.
    LogRecord record{std::chrono::system_clock::now(), level,
                     std::string(message), location};

    // 2. Захватываем мьютекс в режиме чтения (shared_lock).
    std::shared_lock lock(mutex_);

    // 3. Проверка глобальных фильтров (Short-circuit evaluation).
    for (const auto& filter : global_filters_) {
      if (!filter->ShouldPass(record)) {
        return;
      }
    }

    // 4. Диспетчеризация по Sink'ам
    for (const auto& sink : sinks_) {
      try {
        // 4.1. Проверка локального фильтра Sink'а
        auto sink_filter = sink->GetFilter();
        if (sink_filter && !sink_filter->ShouldPass(record)) {
          continue;  // Фильтр Sink'а отклонил сообщение
        }

        // 4.2. Форматирование сообщения специфичным для Sink'а форматтером
        auto formatter = sink->GetFormatter();
        if (!formatter) {
          continue;  // Нарушение контракта, но мы не должны падать
        }

        std::string formatted_msg = formatter->Format(record);

        // 4.3. Физическая запись
        sink->Write(record, formatted_msg);
      } catch (const std::exception& e) {
        std::cerr << "[Logger ERROR] Sink processing failed: " << e.what()
                  << "\n";
      } catch (...) {
        std::cerr
            << "[Logger ERROR] Sink processing failed with unknown exception\n";
      }
    }
  } catch (const std::exception& e) {
    std::cerr << "[Logger ERROR] Global routing failed: " << e.what() << "\n";
  } catch (...) {
    std::cerr
        << "[Logger ERROR] Global routing failed with unknown exception\n";
  }
}

// === Методы-обертки ===

void Logger::Trace(std::string_view message, std::source_location location) {
  Log(LogLevel::kTrace, message, location);
}

void Logger::Debug(std::string_view message, std::source_location location) {
  Log(LogLevel::kDebug, message, location);
}

void Logger::Info(std::string_view message, std::source_location location) {
  Log(LogLevel::kInfo, message, location);
}

void Logger::Warning(std::string_view message, std::source_location location) {
  Log(LogLevel::kWarning, message, location);
}

void Logger::Error(std::string_view message, std::source_location location) {
  Log(LogLevel::kError, message, location);
}

void Logger::Critical(std::string_view message, std::source_location location) {
  Log(LogLevel::kCritical, message, location);
}

void Logger::Flush() {
  std::shared_lock lock(mutex_);
  for (const auto& sink : sinks_) {
    sink->Flush();
  }
}

}  // namespace stc::logger


================================================
FILE: src/filters/composite_filter.cpp
================================================
/**
 * @file composite_filter.cpp
 * @brief Реализация композитного фильтра логов.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */
#include "stc/logger/filters/composite_filter.hpp"

#include <stdexcept>

namespace stc::logger {

CompositeFilter::CompositeFilter(
    std::vector<std::shared_ptr<ILogFilter>> filters, LogicOperator op)
    : filters_(std::move(filters)), op_(op) {
  if (filters_.empty()) {
    throw std::invalid_argument(
        "CompositeFilter: filters vector cannot be empty");
  }

  // Проверка на наличие nullptr среди дочерних фильтров
  if (std::any_of(filters_.begin(), filters_.end(),
                  [](const auto& p) { return p == nullptr; })) {
    throw std::invalid_argument(
        "CompositeFilter: filters vector cannot contain nullptr");
  }
}

bool CompositeFilter::ShouldPass(const LogRecord& record) const {
  if (op_ == LogicOperator::kAnd) {
    for (const auto& filter : filters_) {
      if (!filter->ShouldPass(record)) {
        return false;
      }
    }
    return true;
  }

  // LogicOperator::kOr
  for (const auto& filter : filters_) {
    if (filter->ShouldPass(record)) {
      return true;
    }
  }
  return false;
}

}  // namespace stc::logger


================================================
FILE: src/filters/level_filter.cpp
================================================
#include "stc/logger/filters/level_filter.hpp"

namespace stc::logger {

bool LevelFilter::ShouldPass(const LogRecord& record) const {
  // Сравнение enum class работает напрямую, так как уровни
  // упорядочены по возрастанию критичности (Trace=0 ... Critical=5).
  return record.level >= min_level_;
}

}  // namespace stc::logger


================================================
FILE: src/filters/source_filter.cpp
================================================
#include "stc/logger/filters/source_filter.hpp"

namespace stc::logger {

SourceFilter::SourceFilter(std::string pattern, SourceMatchTarget target,
                           SourceMatchMode mode, bool invert)
    : pattern_(std::move(pattern)),
      target_(target),
      mode_(mode),
      invert_(invert) {}

bool SourceFilter::ShouldPass(const LogRecord& record) const {
  // Извлекаем нужную часть source_location как string_view (без аллокаций)
  std::string_view source_value;

  if (target_ == SourceMatchTarget::kFileName) {
    source_value = record.location.file_name();
  } else {
    source_value = record.location.function_name();
  }

  bool is_match = Match(source_value);

  // Если invert == true (Blacklist), мы пропускаем только те, которые НЕ
  // совпали. Если invert == false (Whitelist), мы пропускаем только те, которые
  // совпали.
  return invert_ ? !is_match : is_match;
}

bool SourceFilter::Match(std::string_view source_value) const {
  switch (mode_) {
    case SourceMatchMode::kExact:
      return source_value == pattern_;

    case SourceMatchMode::kContains:
      return source_value.find(pattern_) != std::string_view::npos;

    case SourceMatchMode::kStartsWith:
      // Безопасное сравнение начала строки
      if (source_value.size() < pattern_.size()) {
        return false;  // LCOV_EXCL_LINE
      }
      return source_value.substr(0, pattern_.size()) == pattern_;

    default:
      return false;
  }
}

}  // namespace stc::logger


================================================
FILE: src/formatters/json_formatter.cpp
================================================
/**
 * @file json_formatter.cpp
 * @brief Реализация JSON-форматтера логов.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */
#include "stc/logger/formatters/json_formatter.hpp"

#include <cstdio>
#include <ctime>
#include <string_view>

namespace stc::logger {

std::string JsonFormatter::Format(const LogRecord& record) const {
  std::string output;

  output.reserve(256 + record.message.size() +
                 std::string_view(record.location.file_name()).size() +
                 std::string_view(record.location.function_name()).size());

  output.append("{\"timestamp\":\"");
  AppendTimeIso8601(output, record.timestamp);
  output.append("\",\"level\":\"");
  output.append(LevelToString(record.level));
  output.append("\",\"message\":\"");
  AppendEscapedString(output, record.message);
  output.append("\",\"file\":\"");
  AppendEscapedString(output, record.location.file_name());
  output.append("\",\"function\":\"");
  AppendEscapedString(output, record.location.function_name());
  output.append("\",\"line\":");
  output.append(std::to_string(record.location.line()));
  output.append("}\n");
  return output;
}

void JsonFormatter::AppendTimeIso8601(
    std::string& output, std::chrono::system_clock::time_point tp) {
  std::time_t t = std::chrono::system_clock::to_time_t(tp);
  std::tm tm{};
  localtime_r(&t, &tm);

  char buffer[32];
  std::strftime(buffer, sizeof(buffer), "%Y-%m-%dT%H:%M:%S", &tm);
  output.append(buffer);

  auto ms = std::chrono::duration_cast<std::chrono::milliseconds>(
                tp.time_since_epoch()) %
            1000;
  output.push_back('.');
  if (ms.count() < 10) {
    output.append("00");
  } else if (ms.count() < 100) {
    output.push_back('0');
  }
  output.append(std::to_string(ms.count()));
}

void JsonFormatter::AppendEscapedString(std::string& output,
                                        std::string_view str) {
  std::size_t start = 0;
  for (std::size_t i = 0; i < str.size(); ++i) {
    const char c = str[i];

    if (static_cast<unsigned char>(c) < 0x20 || c == '"' || c == '\\') {
      if (i > start) {
        output.append(str.data() + start, i - start);
      }

      switch (c) {
        case '"':
          output.append("\\\"");
          break;
        case '\\':
          output.append("\\\\");
          break;
        case '\b':
          output.append("\\b");
          break;
        case '\f':
          output.append("\\f");
          break;
        case '\n':
          output.append("\\n");
          break;
        case '\r':
          output.append("\\r");
          break;
        case '\t':
          output.append("\\t");
          break;
        default: {
          char hex[8];
          std::snprintf(hex, sizeof(hex), "\\u%04x",
                        static_cast<unsigned char>(c));
          output.append(hex);
          break;
        }
      }
      start = i + 1;
    }
  }

  if (start < str.size()) {
    output.append(str.data() + start, str.size() - start);
  }
}

std::string_view JsonFormatter::LevelToString(LogLevel level) {
  switch (level) {
    case LogLevel::kTrace:
      return "TRACE";
    case LogLevel::kDebug:
      return "DEBUG";
    case LogLevel::kInfo:
      return "INFO";
    case LogLevel::kWarning:
      return "WARNING";
    case LogLevel::kError:
      return "ERROR";
    case LogLevel::kCritical:
      return "CRITICAL";
    default:
      return "UNKNOWN";
  }
}

}  // namespace stc::logger


================================================
FILE: src/formatters/text_formatter.cpp
================================================
/**
 * @file text_formatter.cpp
 * @brief Реализация текстового форматтера логов.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-17
 */
#include "stc/logger/formatters/text_formatter.hpp"

#include <ctime>

namespace stc::logger {

TextFormatter::TextFormatter(std::string pattern, std::string time_format)
    : pattern_(std::move(pattern)), time_format_(std::move(time_format)) {}

std::string TextFormatter::Format(const LogRecord& record) const {
  std::string output;
  const std::size_t len = pattern_.size();

  output.reserve(len + record.message.size() + 64);

  std::size_t start = 0;
  for (std::size_t i = 0; i < len; ++i) {
    if (pattern_[i] == '%' && i + 1 < len) {
      if (i > start) {
        output.append(pattern_.data() + start, i - start);
      }

      if (pattern_.compare(i, 4, "%msg") == 0) {
        output.append(record.message);
        i += 3;
      } else if (pattern_.compare(i, 6, "%level") == 0) {
        output.append(LevelToString(record.level));
        i += 5;
      } else if (pattern_.compare(i, 5, "%file") == 0) {
        output.append(record.location.file_name());
        i += 4;
      } else if (pattern_.compare(i, 5, "%func") == 0) {
        output.append(record.location.function_name());
        i += 4;
      } else if (pattern_.compare(i, 5, "%line") == 0) {
        output.append(std::to_string(record.location.line()));
        i += 4;
      } else if (pattern_.compare(i, 5, "%time") == 0) {
        output.append(FormatTime(record.timestamp));
        i += 4;
      } else {
        output.push_back(pattern_[i]);
      }
      start = i + 1;
    }
  }

  if (start < len) {
    output.append(pattern_.data() + start, len - start);
  }

  return output;
}

std::string TextFormatter::FormatTime(
    std::chrono::system_clock::time_point tp) const {
  std::time_t t = std::chrono::system_clock::to_time_t(tp);
  std::tm tm{};
  localtime_r(&t, &tm);
  char buffer[64];
  std::strftime(buffer, sizeof(buffer), time_format_.c_str(), &tm);
  return std::string(buffer);
}

std::string_view TextFormatter::LevelToString(LogLevel level) {
  switch (level) {
    case LogLevel::kTrace:
      return "TRACE";
    case LogLevel::kDebug:
      return "DEBUG";
    case LogLevel::kInfo:
      return "INFO";
    case LogLevel::kWarning:
      return "WARNING";
    case LogLevel::kError:
      return "ERROR";
    case LogLevel::kCritical:
      return "CRITICAL";
    default:
      return "UNKNOWN";
  }
}

}  // namespace stc::logger


================================================
FILE: src/formatters/xml_formatter.cpp
================================================
/**
 * @file xml_formatter.cpp
 * @brief Реализация XML-форматтера логов.
 * @version 3.1.0
 * @author Artem Ulyanov (aka s21::provemet)
 * @date 2026-07-26
 */
#include "stc/logger/formatters/xml_formatter.hpp"

#include <cstdio>
#include <ctime>
#include <string_view>

namespace stc::logger {

std::string XmlFormatter::Format(const LogRecord& record) const {
  std::string output;
  output.reserve(256 + record.message.size() +
                 std::string_view(record.location.file_name()).size() +
                 std::string_view(record.location.function_name()).size());

  output.append("<log timestamp=\"");
  AppendTimeIso8601(output, record.timestamp);
  output.append("\" level=\"");
  output.append(LevelToString(record.level));
  output.append("\" file=\"");
  AppendEscapedString(output, record.location.file_name());
  output.append("\" function=\"");
  AppendEscapedString(output, record.location.function_name());
  output.append("\" line=\"");
  output.append(std::to_string(record.location.line()));
  output.append("\">");
  AppendEscapedString(output, record.message);
  output.append("</log>\n");
  return output;
}

void XmlFormatter::AppendTimeIso8601(std::string& output,
                                     std::chrono::system_clock::time_point tp) {
  std::time_t t = std::chrono::system_clock::to_time_t(tp);
  std::tm tm{};
  localtime_r(&t, &tm);
  char buffer[32];
  std::strftime(buffer, sizeof(buffer), "%Y-%m-%dT%H:%M:%S", &tm);
  output.append(buffer);

  auto ms = std::chrono::duration_cast<std::chrono::milliseconds>(
                tp.time_since_epoch()) %
            1000;
  output.push_back('.');
  if (ms.count() < 10)
    output.append("00");
  else if (ms.count() < 100)
    output.push_back('0');
  output.append(std::to_string(ms.count()));
}

void XmlFormatter::AppendEscapedString(std::string& output,
                                       std::string_view str) {
  std::size_t start = 0;
  for (std::size_t i = 0; i < str.size(); ++i) {
    const char c = str[i];
    // XML требует экранирования: & < > " ' и управляющих символов (кроме \\t
    // \\n
    // \\r)
    bool needs_escape =
        (c == '&' || c == '<' || c == '>' || c == '"' || c == '\'');
    if (!needs_escape && static_cast<unsigned char>(c) < 0x20) {
      if (c != '\t' && c != '\n' && c != '\r') {
        needs_escape = true;
      }
    }

    if (needs_escape) {
      if (i > start) output.append(str.data() + start, i - start);

      switch (c) {
        case '&':
          output.append("&amp;");
          break;
        case '<':
          output.append("&lt;");
          break;
        case '>':
          output.append("&gt;");
          break;
        case '"':
          output.append("&quot;");
          break;
        case '\'':
          output.append("&apos;");
          break;
        default: {
          char hex[16];
          std::snprintf(hex, sizeof(hex), "&#x%02X;",
                        static_cast<unsigned char>(c));
          output.append(hex);
          break;
        }
      }
      start = i + 1;
    }
  }
  if (start < str.size()) {
    output.append(str.data() + start, str.size() - start);
  }
}

std::string_view XmlFormatter::LevelToString(LogLevel level) {
  switch (level) {
    case LogLevel::kTrace:
      return "TRACE";
    case LogLevel::kDebug:
      return "DEBUG";
    case LogLevel::kInfo:
      return "INFO";
    case LogLevel::kWarning:
      return "WARNING";
    case LogLevel::kError:
      return "ERROR";
    case LogLevel::kCritical:
      return "CRITICAL";
    default:
      return "UNKNOWN";
  }
}

}  // namespace stc::logger


================================================
FILE: src/sinks/async_file_sink.cpp
================================================
#include "stc/logger/sinks/file/async_file_sink.hpp"

#include <filesystem>
#include <iostream>
#include <mutex>
#include <stdexcept>
#include <vector>

namespace fs = std::filesystem;

namespace {
void ReportError(const std::function<void(const std::error_code&,
                                          std::string_view)>& callback,
                 const std::error_code& ec, std::string_view context) {
  if (callback) {
    callback(ec, context);
  } else {
    std::cerr << "[AsyncFileSink ERROR] " << context << ": " << ec.message()
              << "\n";
  }
}
}  // namespace

namespace stc::logger {

AsyncFileSink::AsyncFileSink(std::string file_path,
                             std::shared_ptr<ILogFormatter> formatter,
                             std::shared_ptr<ILogFilter> filter,
                             std::shared_ptr<IRotationPolicy> rotation_policy,
                             std::size_t max_batch_size,
                             std::chrono::milliseconds flush_interval,
                             std::size_t max_queue_size,
                             OverflowPolicy overflow_policy,
                             ErrorCallback error_callback)
    : file_path_(std::move(file_path)),
      formatter_(std::move(formatter)),
      filter_(std::move(filter)),
      rotation_policy_(std::move(rotation_policy)),
      max_batch_size_(max_batch_size),
      flush_interval_(flush_interval),
      max_queue_size_(max_queue_size),
      overflow_policy_(overflow_policy),
      error_callback_(std::move(error_callback)) {
  if (!formatter_) {
    throw std::invalid_argument("AsyncFileSink: formatter cannot be null");
  }

  OpenFile();
  worker_thread_ =
      std::jthread([this](std::stop_token stoken) { WorkerLoop(stoken); });
}

AsyncFileSink::~AsyncFileSink() {
  worker_thread_.request_stop();
  queue_cv_.notify_all();
  flush_cv_.notify_all();

  if (worker_thread_.joinable()) {
    worker_thread_.join();
  }

  if (file_stream_.is_open()) {
    file_stream_.flush();
    file_stream_.close();
  }
}

void AsyncFileSink::Write(const LogRecord& /*record*/,
                          std::string_view formatted_message) {
  std::unique_lock lock(queue_mutex_);

  if (max_queue_size_ > 0 && queue_.size() >= max_queue_size_) {
    switch (overflow_policy_) {
      case OverflowPolicy::kDrop:
        dropped_records_.fetch_add(1, std::memory_order_relaxed);
        return;
      case OverflowPolicy::kFailFast:
        throw std::overflow_error("AsyncFileSink: queue overflow");
      case OverflowPolicy::kBlock:
        queue_cv_.wait(lock, [this] {
          return queue_.size() < max_queue_size_ ||
                 worker_thread_.get_stop_token().stop_requested();
        });
        if (queue_.size() >= max_queue_size_) {
          dropped_records_.fetch_add(1, std::memory_order_relaxed);
          return;
        }
        break;
    }
  }

  queue_.emplace(formatted_message);
  lock.unlock();
  queue_cv_.notify_one();
}

void AsyncFileSink::Flush() {
  {
    std::lock_guard lock(queue_mutex_);
    flush_requested_ = true;
  }
  // Пробуждаем фоновый поток для обработки очереди
  queue_cv_.notify_one();

  std::unique_lock lock(flush_mutex_);
  flush_cv_.wait(lock, [this] { return !flush_requested_.load(); });
}

std::shared_ptr<ILogFormatter> AsyncFileSink::GetFormatter() const noexcept {
  return formatter_;
}

std::shared_ptr<ILogFilter> AsyncFileSink::GetFilter() const noexcept {
  return filter_;
}

std::uint64_t AsyncFileSink::GetDroppedRecordsCount() const noexcept {
  return dropped_records_.load(std::memory_order_relaxed);
}

void AsyncFileSink::WorkerLoop(std::stop_token stoken) {
  std::string batch_buffer;
  batch_buffer.reserve(max_batch_size_);

  while (!stoken.stop_requested() || !queue_.empty()) {
    batch_buffer.clear();
    auto now = std::chrono::system_clock::now();

    {
      std::unique_lock lock(queue_mutex_);
      if (queue_.empty() && !stoken.stop_requested() && !flush_requested_) {
        queue_cv_.wait_for(lock, flush_interval_, [&] {
          return !queue_.empty() || stoken.stop_requested() || flush_requested_;
        });
      }

      bool space_freed = false;
      while (!queue_.empty() && batch_buffer.size() < max_batch_size_) {
        batch_buffer += std::move(queue_.front());
        queue_.pop();
        space_freed = true;
      }

      if (space_freed && max_queue_size_ > 0) {
        queue_cv_.notify_all();
      }
    }

    if (!batch_buffer.empty()) {
      if (!file_stream_.is_open() || !file_stream_.good()) {  // LCOV_EXCL_LINE
        file_stream_.clear();                                 // LCOV_EXCL_LINE
        if (file_stream_.is_open()) file_stream_.close();     // LCOV_EXCL_LINE
        OpenFile();                                           // LCOV_EXCL_LINE
      }
      if (file_stream_.is_open()) {
        RotateIfNeeded(now);
        file_stream_.write(batch_buffer.data(),
                           static_cast<std::streamsize>(batch_buffer.size()));
        current_size_ += batch_buffer.size();
      } else {
        std::cerr << "[AsyncFileSink ERROR] Cannot write, file is not open: "
                  << file_path_ << "\n";
      }
    }

    if (flush_requested_) {
      if (file_stream_.is_open()) {
        file_stream_.flush();
      }
      flush_requested_ = false;
      flush_cv_.notify_all();
    }
  }
}

void AsyncFileSink::OpenFile() {
  file_stream_.open(file_path_, std::ios::app | std::ios::binary);

  if (!file_stream_.is_open()) {
    ReportError(error_callback_, std::make_error_code(std::io_errc::stream),
                "Failed to open file: " + file_path_);
    return;
  }

  std::error_code ec;
  auto size = fs::file_size(file_path_, ec);

  if (ec) {  // LCOV_EXCL_LINE
    ReportError(error_callback_, ec,
                "Failed to get file size: " + file_path_);  // LCOV_EXCL_LINE
    current_size_ = 0;                                      // LCOV_EXCL_LINE
  } else {                                                  // LCOV_EXCL_LINE
    current_size_ = size;                                   // LCOV_EXCL_LINE
  }                                                         // LCOV_EXCL_LINE
}

void AsyncFileSink::RotateIfNeeded(std::chrono::system_clock::time_point now) {
  if (!rotation_policy_) return;
  if (!rotation_policy_->ShouldRotate(current_size_, now)) return;

  file_stream_.flush();
  file_stream_.close();

  std::string rotated_path;
  if (rotation_policy_->RequiresArchiving()) {
    rotated_path = rotation_policy_->GenerateRotatedFileName(file_path_, now);
    std::error_code ec;
    fs::rename(file_path_, rotated_path, ec);
    if (ec) {
      ReportError(error_callback_, ec, "Failed to rename file for rotation");
    }
  }
  OpenFile();
  rotation_policy_->OnRotationCompleted(file_path_, rotated_path);
}

}  // namespace stc::logger


================================================
FILE: src/sinks/circular_rotation_policy.cpp
================================================
#include "stc/logger/sinks/file/circular_rotation_policy.hpp"

#include <stdexcept>
#include <string>

namespace stc::logger {

CircularRotationPolicy::CircularRotationPolicy(std::uint64_t max_size_bytes,
                                               std::size_t max_archives)
    : max_size_bytes_(max_size_bytes), max_archives_(max_archives) {
  if (max_size_bytes_ == 0) {
    throw std::invalid_argument(
        "CircularRotationPolicy: max_size_bytes must be greater than 0");
  }
  if (max_archives_ == 0) {
    throw std::invalid_argument(
        "CircularRotationPolicy: max_archives must be greater than 0");
  }
}

bool CircularRotationPolicy::ShouldRotate(
    std::uint64_t current_file_size_bytes,
    std::chrono::system_clock::time_point /*current_time*/) const {
  return current_file_size_bytes >= max_size_bytes_;
}

std::string CircularRotationPolicy::GenerateRotatedFileName(
    const std::string& original_file_path,
    std::chrono::system_clock::time_point /*rotation_time*/) const {
  // Загружаем текущий индекс атомарно (lock-free)
  std::size_t current_idx = next_index_.load(std::memory_order_relaxed);

  // Формируем имя файла с суффиксом индекса слота
  return original_file_path + "." + std::to_string(current_idx);
}

void CircularRotationPolicy::OnRotationCompleted(
    const std::string& /*original_file_path*/,
    const std::string& /*rotated_file_path*/) {
  // Вычисляем следующий индекс по модулю количества слотов
  std::size_t current_idx = next_index_.load(std::memory_order_relaxed);
  std::size_t next_idx = (current_idx + 1) % max_archives_;

  // Атомарно сохраняем новый индекс
  next_index_.store(next_idx, std::memory_order_relaxed);
}

bool CircularRotationPolicy::RequiresArchiving() const noexcept { return true; }

}  // namespace stc::logger


================================================
FILE: src/sinks/console_sink.cpp
================================================
#include "stc/logger/sinks/console/console_sink.hpp"

#include <iostream>
#include <stdexcept>

namespace stc::logger {

namespace {
// ANSI escape codes for Linux terminals
constexpr std::string_view kColorReset = "\033[0m";
constexpr std::string_view kColorTrace = "\033[36m";       // Cyan
constexpr std::string_view kColorDebug = "\033[32m";       // Green
constexpr std::string_view kColorWarning = "\033[33m";     // Yellow
constexpr std::string_view kColorError = "\033[31m";       // Red
constexpr std::string_view kColorCritical = "\033[1;31m";  // Bold Red
}  // namespace

ConsoleSink::ConsoleSink(std::shared_ptr<ILogFormatter> formatter,
                         std::shared_ptr<ILogFilter> filter, bool use_colors)
    : formatter_(std::move(formatter)),
      filter_(std::move(filter)),
      use_colors_(use_colors) {
  if (!formatter_) {
    throw std::invalid_argument("ConsoleSink: formatter cannot be null");
  }
}

void ConsoleSink::Write(const LogRecord& record,
                        std::string_view formatted_message) {
  std::lock_guard<std::mutex> lock(mutex_);

  // Маршрутизация: WARNING и выше идут в stderr, остальные в stdout
  std::ostream& out =
      (record.level >= LogLevel::kWarning) ? std::cerr : std::cout;

  // Применение цвета к конкретному потоку
  if (use_colors_) {
    switch (record.level) {
      case LogLevel::kTrace:
        out << kColorTrace;
        break;
      case LogLevel::kDebug:
        out << kColorDebug;
        break;
      case LogLevel::kWarning:
        out << kColorWarning;
        break;
      case LogLevel::kError:
        out << kColorError;
        break;
      case LogLevel::kCritical:
        out << kColorCritical;
        break;
      default:
        break;  // kInfo не имеет цвета (используется стандартный)
    }
  }

  out << formatted_message;

  // Сброс цвета в том же потоке
  if (use_colors_) {
    out << kColorReset;
  }

  // Критические сообщения должны быть немедленно видны, даже если буфер не
  // полон
  if (record.level == LogLevel::kCritical) {
    out.flush();
  }
}

void ConsoleSink::Flush() {
  std::lock_guard<std::mutex> lock(mutex_);
  std::cout.flush();
  std::cerr.flush();
}

std::shared_ptr<ILogFormatter> ConsoleSink::GetFormatter() const noexcept {
  return formatter_;
}

std::shared_ptr<ILogFilter> ConsoleSink::GetFilter() const noexcept {
  return filter_;
}

}  // namespace stc::logger


================================================
FILE: src/sinks/file_sink.cpp
================================================
#include "stc/logger/sinks/file/file_sink.hpp"

#include <filesystem>
#include <iostream>
#include <stdexcept>

namespace fs = std::filesystem;

namespace {
// Вспомогательная функция для маршрутизации ошибок: в callback или в std::cerr
void ReportError(const std::function<void(const std::error_code&,
                                          std::string_view)>& callback,
                 const std::error_code& ec, std::string_view context) {
  if (callback) {
    callback(ec, context);
  } else {
    std::cerr << "[FileSink ERROR] " << context << ": " << ec.message() << "\n";
  }
}
}  // namespace

namespace stc::logger {

FileSink::FileSink(std::string file_path,
                   std::shared_ptr<ILogFormatter> formatter,
                   std::shared_ptr<ILogFilter> filter,
                   std::shared_ptr<IRotationPolicy> rotation_policy,
                   ErrorCallback error_callback)
    : file_path_(std::move(file_path)),
      formatter_(std::move(formatter)),
      filter_(std::move(filter)),
      rotation_policy_(std::move(rotation_policy)),
      error_callback_(std::move(error_callback)) {
  if (!formatter_) {
    throw std::invalid_argument("FileSink: formatter cannot be null");
  }
  OpenFile();
}

FileSink::~FileSink() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (file_stream_.is_open()) {
    file_stream_.flush();
    file_stream_.close();
  }
}

void FileSink::Write([[maybe_unused]] const LogRecord& record,
                     std::string_view formatted_message) {
  std::lock_guard<std::mutex> lock(mutex_);

  // Самовосстановление (Self-Healing): если поток в состоянии ошибки, пробуем
  // переоткрыть
  if (!file_stream_.is_open() || !file_stream_.good()) {  // LCOV_EXCL_LINE
    file_stream_.clear();                                 // LCOV_EXCL_LINE
    if (file_stream_.is_open()) {                         // LCOV_EXCL_LINE
      file_stream_.close();                               // LCOV_EXCL_LINE
    }                                                     // LCOV_EXCL_LINE
    OpenFile();                                           // LCOV_EXCL_LINE
    if (!file_stream_.is_open()) {                        // LCOV_EXCL_LINE
      std::cerr
          << "[FileSink ERROR] Cannot write, file is not open: "  // LCOV_EXCL_LINE
          << file_path_ << "\n";  // LCOV_EXCL_LINE
      return;                     // LCOV_EXCL_LINE
    }                             // LCOV_EXCL_LINE
  }                               // LCOV_EXCL_LINE

  // Проверка необходимости ротации
  auto now = std::chrono::system_clock::now();
  RotateIfNeeded(now);

  // Физическая запись данных (используем binary для отсутствия накладных
  // расходов на конвертацию)
  file_stream_.write(formatted_message.data(),
                     static_cast<std::streamsize>(formatted_message.size()));

  // Инкремент размера в памяти
  current_size_ += formatted_message.size();
}

void FileSink::Flush() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (file_stream_.is_open()) {
    file_stream_.flush();
  }
}

std::shared_ptr<ILogFormatter> FileSink::GetFormatter() const noexcept {
  return formatter_;
}

std::shared_ptr<ILogFilter> FileSink::GetFilter() const noexcept {
  return filter_;
}

void FileSink::OpenFile() {
  file_stream_.open(file_path_, std::ios::app | std::ios::binary);
  if (!file_stream_.is_open()) {
    ReportError(error_callback_, std::make_error_code(std::io_errc::stream),
                "Failed to open file: " + file_path_);
    return;
  }

  std::error_code ec;
  auto size = fs::file_size(file_path_, ec);
  if (ec) {  // LCOV_EXCL_LINE
    ReportError(error_callback_, ec,
                "Failed to get file size: " + file_path_);  // LCOV_EXCL_LINE
    current_size_ = 0;                                      // LCOV_EXCL_LINE
  } else {                                                  // LCOV_EXCL_LINE
    current_size_ = size;                                   // LCOV_EXCL_LINE
  }
}

void FileSink::RotateIfNeeded(std::chrono::system_clock::time_point now) {
  if (!rotation_policy_) {
    return;
  }
  if (!rotation_policy_->ShouldRotate(current_size_, now)) {
    return;
  }

  file_stream_.flush();
  file_stream_.close();

  std::string rotated_path;
  if (rotation_policy_->RequiresArchiving()) {
    rotated_path = rotation_policy_->GenerateRotatedFileName(file_path_, now);
    std::error_code ec;
    fs::rename(file_path_, rotated_path, ec);
    if (ec) {
      ReportError(error_callback_, ec, "Failed to rename file for rotation");
    }
  }

  OpenFile();
  rotation_policy_->OnRotationCompleted(file_path_, rotated_path);
}

}  // namespace stc::logger


================================================
FILE: src/sinks/size_rotation_policy.cpp
================================================
#include "stc/logger/sinks/file/size_rotation_policy.hpp"

#include <algorithm>
#include <cctype>
#include <filesystem>
#include <stdexcept>
#include <string>
#include <vector>

namespace fs = std::filesystem;

namespace stc::logger {

SizeRotationPolicy::SizeRotationPolicy(std::uint64_t max_size_bytes,
                                       std::size_t max_archives)
    : max_size_bytes_(max_size_bytes), max_archives_(max_archives) {
  if (max_size_bytes_ == 0) {
    throw std::invalid_argument(
        "SizeRotationPolicy: max_size_bytes must be greater than 0");
  }
}

bool SizeRotationPolicy::ShouldRotate(
    std::uint64_t current_file_size_bytes,
    std::chrono::system_clock::time_point /*current_time*/) const {
  return current_file_size_bytes >= max_size_bytes_;
}

std::string SizeRotationPolicy::GenerateRotatedFileName(
    const std::string& original_file_path,
    std::chrono::system_clock::time_point /*rotation_time*/) const {
  fs::path orig_path(original_file_path);
  fs::path dir = orig_path.parent_path();
  std::string stem = orig_path.filename().string();

  std::size_t max_index = 0;
  std::error_code ec;

  // Сканируем директорию для поиска существующих архивов
  if (fs::exists(dir, ec) && fs::is_directory(dir, ec)) {
    for (const auto& entry : fs::directory_iterator(dir, ec)) {
      if (!entry.is_regular_file(ec)) continue;

      std::string name = entry.path().filename().string();
      // Проверяем, начинается ли имя файла с базового имени + "."
      if (name.starts_with(stem + ".")) {
        std::string suffix = name.substr(stem.length() + 1);
        try {
          // Пытаемся преобразовать суффикс в число
          std::size_t idx = std::stoul(suffix);
          if (idx > max_index) {
            max_index = idx;
          }
        } catch (const std::exception&) {
          // Игнорируем файлы с нечисловыми суффиксами (например, app.log.tmp)
        }
      }
    }
  }

  // Возвращаем путь с следующим по порядку индексом
  return original_file_path + "." + std::to_string(max_index + 1);
}

void SizeRotationPolicy::OnRotationCompleted(
    const std::string& original_file_path,
    const std::string& /*rotated_file_path*/) {
  fs::path orig_path(original_file_path);
  fs::path dir = orig_path.parent_path();
  std::string stem = orig_path.filename().string();

  std::vector<fs::path> archives;
  std::error_code ec;

  if (!fs::exists(dir, ec) || !fs::is_directory(dir, ec)) {
    return;  // Директория недоступна, очистку не производим
  }

  // Собираем все валидные архивы
  for (const auto& entry : fs::directory_iterator(dir, ec)) {
    if (!entry.is_regular_file(ec)) continue;

    std::string name = entry.path().filename().string();
    if (name.starts_with(stem + ".")) {
      std::string suffix = name.substr(stem.length() + 1);

      // Убеждаемся, что суффикс строго числовой
      bool is_numeric =
          !suffix.empty() &&
          std::all_of(suffix.begin(), suffix.end(),
                      [](unsigned char c) { return std::isdigit(c); });
      if (is_numeric) {
        archives.push_back(entry.path());
      }
    }
  }

  // Если архивов меньше или равно лимиту, ничего не удаляем
  if (archives.size() <= max_archives_) {
    return;
  }

  // Сортируем архивы по времени последней модификации (от старых к новым)
  std::sort(archives.begin(), archives.end(),
            [](const fs::path& a, const fs::path& b) {
              std::error_code ec_a, ec_b;
              auto time_a = fs::last_write_time(a, ec_a);
              auto time_b = fs::last_write_time(b, ec_b);
              // Если время не удалось получить, считаем файл "старым"
              if (ec_a) return true;
              if (ec_b) return false;
              return time_a < time_b;
            });

  // Удаляем самые старые файлы, пока не останемся в рамках лимита
  std::size_t files_to_delete = archives.size() - max_archives_;
  for (std::size_t i = 0; i < files_to_delete; ++i) {
    fs::remove(
        archives[i],
        ec);  // Игнорируем ошибки удаления (например, если файл уже удален)
  }
}

bool SizeRotationPolicy::RequiresArchiving() const noexcept { return true; }

}  // namespace stc::logger


================================================
FILE: src/sinks/time_rotation_policy.cpp
================================================
#include "stc/logger/sinks/file/time_rotation_policy.hpp"

#include <ctime>
#include <stdexcept>

namespace stc::logger {

TimeRotationPolicy::TimeRotationPolicy(std::chrono::seconds interval,
                                       std::string time_format)
    : interval_(interval),
      time_format_(std::move(time_format)),
      // Инициализируем время первой ротации: текущее время + интервал
      next_rotation_time_(std::chrono::system_clock::now() + interval_) {
  if (interval_.count() <= 0) {
    throw std::invalid_argument(
        "TimeRotationPolicy: interval must be greater than 0");
  }
  if (time_format_.empty()) {
    throw std::invalid_argument(
        "TimeRotationPolicy: time_format cannot be empty");
  }
}

bool TimeRotationPolicy::ShouldRotate(
    std::uint64_t /*current_file_size_bytes*/,
    std::chrono::system_clock::time_point current_time) const {
  std::lock_guard<std::mutex> lock(mutex_);
  return current_time >= next_rotation_time_;
}

std::string TimeRotationPolicy::GenerateRotatedFileName(
    const std::string& original_file_path,
    std::chrono::system_clock::time_point rotation_time) const {
  std::time_t t = std::chrono::system_clock::to_time_t(rotation_time);
  std::tm tm{};

  // Потокобезопасная версия localtime для POSIX (Linux)
  localtime_r(&t, &tm);

  char buffer[64];
  std::strftime(buffer, sizeof(buffer), time_format_.c_str(), &tm);

  // Формируем имя: original_path + "." + formatted_time
  return original_file_path + "." + buffer;
}

void TimeRotationPolicy::OnRotationCompleted(
    const std::string& /*original_file_path*/,
    const std::string& /*rotated_file_path*/) {
  std::lock_guard<std::mutex> lock(mutex_);

  // Предотвращение дрейфа: прибавляем интервал к ЗАПЛАНИРОВАННОМУ времени,
  // а не к текущему. Это гарантирует строгую периодичность (например, ровно в
  // 00:00).
  next_rotation_time_ += interval_;
}

bool TimeRotationPolicy::RequiresArchiving() const noexcept { return true; }

}  // namespace stc::logger


================================================
FILE: tests/benchmark_logger_test.cpp
================================================
#include <benchmark/benchmark.h>

#include <filesystem>
#include <memory>

#include "stc/logger/formatters/text_formatter.hpp"
#include "stc/logger/logger.hpp"
#include "stc/logger/sinks/file/async_file_sink.hpp"

namespace fs = std::filesystem;
using namespace stc::logger;

class LoggerFixture : public benchmark::Fixture {
 public:
  fs::path log_file_;
  void SetUp(const ::benchmark::State& state) {
    log_file_ = fs::temp_directory_path() /
                ("bench_" + std::to_string(state.thread_index()) + ".log");
  }
  void TearDown(const ::benchmark::State&) {
    std::error_code ec;
    fs::remove(log_file_, ec);
  }
};

// Базовый сценарий: очередь без ограничений (эмуляция текущего поведения)
BENCHMARK_DEFINE_F(LoggerFixture, AsyncSink_Unlimited)
(benchmark::State& state) {
  auto formatter = std::make_shared<TextFormatter>("%msg\n");
  auto sink = std::make_shared<AsyncFileSink>(
      log_file_.string(), formatter, nullptr, nullptr, 64 * 1024,
      std::chrono::milliseconds(100), 0, OverflowPolicy::kDrop);

  Logger logger("Bench");
  logger.AddSink(sink);

  for (auto _ : state) {
    logger.Info("Benchmark message for unlimited queue testing");
  }
  logger.Flush();
}
BENCHMARK_REGISTER_F(LoggerFixture, AsyncSink_Unlimited)
    ->Threads(4)
    ->Threads(16);

// Сценарий kDrop: искусственное ограничение очереди для измерения стоимости
// проверки и дропа
BENCHMARK_DEFINE_F(LoggerFixture, AsyncSink_DropPolicy)
(benchmark::State& state) {
  auto formatter = std::make_shared<TextFormatter>("%msg\n");
  auto sink = std::make_shared<AsyncFileSink>(
      log_file_.string(), formatter, nullptr, nullptr, 64 * 1024,
      std::chrono::milliseconds(5000),  // Длинный интервал для накопления
      100, OverflowPolicy::kDrop);

  Logger logger("Bench");
  logger.AddSink(sink);

  for (auto _ : state) {
    logger.Info("Benchmark message for drop policy");
  }
  logger.Flush();
}
BENCHMARK_REGISTER_F(LoggerFixture, AsyncSink_DropPolicy)
    ->Threads(4)
    ->Threads(16);

// Сценарий kBlock: измерение стоимости переключения контекста и ожидания
// мьютекса/CV
BENCHMARK_DEFINE_F(LoggerFixture, AsyncSink_BlockPolicy)
(benchmark::State& state) {
  auto formatter = std::make_shared<TextFormatter>("%msg\n");
  auto sink = std::make_shared<AsyncFileSink>(
      log_file_.string(), formatter, nullptr, nullptr, 64 * 1024,
      std::chrono::milliseconds(100), 100, OverflowPolicy::kBlock);

  Logger logger("Bench");
  logger.AddSink(sink);

  for (auto _ : state) {
    logger.Info("Benchmark message for block policy");
  }
  logger.Flush();
}
BENCHMARK_REGISTER_F(LoggerFixture, AsyncSink_BlockPolicy)
    ->Threads(4)
    ->Threads(16);

BENCHMARK_MAIN();


================================================
FILE: tests/CMakeLists.txt
================================================
[Binary file]


================================================
FILE: tests/filters_test.cpp
================================================
#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <chrono>
#include <memory>
#include <source_location>
#include <vector>

#include "stc/logger/core/ilog_filter.hpp"
#include "stc/logger/core/log_level.hpp"
#include "stc/logger/core/log_record.hpp"
#include "stc/logger/filters/composite_filter.hpp"
#include "stc/logger/filters/level_filter.hpp"
#include "stc/logger/filters/source_filter.hpp"

namespace stc::logger::test {

using ::testing::_;
using ::testing::Return;
using ::testing::StrictMock;

// ============================================================================
// Mock-объект для тестирования CompositeFilter
// ============================================================================
class MockLogFilter : public ILogFilter {
 public:
  MOCK_METHOD(bool, ShouldPass, (const LogRecord& record), (const, override));
};

// ============================================================================
// Фикстура теста
// ============================================================================
class FiltersTest : public ::testing::Test {
 protected:
  // Вспомогательный метод для создания записи лога с заданным уровнем
  // и автоматическим захватом source_location из места вызова.
  LogRecord CreateRecord(LogLevel level, std::source_location loc =
                                             std::source_location::current()) {
    return LogRecord{std::chrono::system_clock::now(), level, "Test message",
                     loc};
  }
};

// ============================================================================
// 1. Тесты LevelFilter
// ============================================================================

TEST_F(FiltersTest, LevelFilter_Pass_WhenLevelIsHigher) {
  LevelFilter filter(LogLevel::kWarning);
  auto record = CreateRecord(LogLevel::kError);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, LevelFilter_Pass_WhenLevelIsEqual) {
  LevelFilter filter(LogLevel::kInfo);
  auto record = CreateRecord(LogLevel::kInfo);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, LevelFilter_Block_WhenLevelIsLower) {
  LevelFilter filter(LogLevel::kWarning);
  auto record = CreateRecord(LogLevel::kDebug);
  EXPECT_FALSE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, LevelFilter_Boundary_Trace) {
  LevelFilter filter(LogLevel::kTrace);
  auto record = CreateRecord(LogLevel::kTrace);
  EXPECT_TRUE(filter.ShouldPass(record));
}

// ============================================================================
// 2. Тесты SourceFilter
// ============================================================================
// Примечание: Так как std::source_location захватывает реальные данные,
// мы используем имя этого файла ("filters_test.cpp") и имена тестов
// (которые содержат "SourceFilter") для проверки.

TEST_F(FiltersTest, SourceFilter_FileName_ExactMatch_Success) {
  auto record = CreateRecord(LogLevel::kInfo);

  // std::source_location::file_name() возвращает полный путь (абсолютный или
  // относительный). Для точного совпадения (kExact) паттерн должен в точности
  // повторять этот путь.
  std::string full_path = record.location.file_name();

  SourceFilter filter(full_path, SourceMatchTarget::kFileName,
                      SourceMatchMode::kExact);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_FileName_ExactMatch_Failure) {
  auto record = CreateRecord(LogLevel::kInfo);
  // Заведомо неверное точное имя
  SourceFilter filter("completely_different_file.cpp",
                      SourceMatchTarget::kFileName, SourceMatchMode::kExact);
  EXPECT_FALSE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_StartsWith_PatternLongerThanSource_Fails) {
  auto record = CreateRecord(LogLevel::kInfo);
  // Шаблон заведомо длиннее любого возможного имени файла или функции в этом
  // тесте
  std::string long_pattern =
      "ThisIsAVeryLongPatternThatWillNeverMatchAnySourceLocation";

  SourceFilter filter(long_pattern, SourceMatchTarget::kFileName,
                      SourceMatchMode::kStartsWith);
  EXPECT_FALSE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_FileName_Contains) {
  SourceFilter filter("filters_test", SourceMatchTarget::kFileName,
                      SourceMatchMode::kContains);
  auto record = CreateRecord(LogLevel::kInfo);
  EXPECT_TRUE(filter.ShouldPass(record));  // Файл называется filters_test.cpp
}

TEST_F(FiltersTest, SourceFilter_FunctionName_StartsWith) {
  auto record = CreateRecord(LogLevel::kInfo);
  // В GCC/Clang имя тестовой функции начинается с "virtual void"
  SourceFilter filter("virtual void", SourceMatchTarget::kFunctionName,
                      SourceMatchMode::kStartsWith);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_FileName_ContainsExactName) {
  auto record = CreateRecord(LogLevel::kInfo);
  // Используем kContains с точным именем файла, чтобы избежать проблем с
  // абсолютными путями
  SourceFilter filter("filters_test.cpp", SourceMatchTarget::kFileName,
                      SourceMatchMode::kContains);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_FunctionName_Contains) {
  // Имя тестовой функции содержит подстроку "FunctionName_Contains"
  SourceFilter filter("FunctionName_Contains", SourceMatchTarget::kFunctionName,
                      SourceMatchMode::kContains);
  auto record = CreateRecord(LogLevel::kInfo);
  EXPECT_TRUE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_Inversion_Blacklist) {
  // invert = true означает "пропускать всё, КРОМЕ совпадений" (Blacklist)
  SourceFilter filter("filters_test", SourceMatchTarget::kFileName,
                      SourceMatchMode::kContains, true);
  auto record = CreateRecord(LogLevel::kInfo);

  // Так как имя файла совпадает с "filters_test", а мы в режиме Blacklist,
  // фильтр должен отклонить (вернуть false) эту запись.
  EXPECT_FALSE(filter.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_NoMatch_WithInversion) {
  // Ищем несуществующую строку в режиме Blacklist (invert = true)
  SourceFilter filter("non_existent_string", SourceMatchTarget::kFileName,
                      SourceMatchMode::kContains, true);
  auto record = CreateRecord(LogLevel::kInfo);

  // Совпадения нет -> в режиме Blacklist это означает "пропустить"
  EXPECT_TRUE(filter.ShouldPass(record));
}

// ============================================================================
// 3. Тесты CompositeFilter
// ============================================================================

TEST_F(FiltersTest, CompositeFilter_EmptyVector_Throws) {
  std::vector<std::shared_ptr<ILogFilter>> empty_filters;
  EXPECT_THROW(CompositeFilter(empty_filters, LogicOperator::kAnd),
               std::invalid_argument);
}

TEST_F(FiltersTest, CompositeFilter_NullptrInVector_Throws) {
  std::vector<std::shared_ptr<ILogFilter>> filters = {
      std::make_shared<LevelFilter>(LogLevel::kInfo),
      nullptr,  // Намеренное внедрение nullptr для проверки валидации
      std::make_shared<LevelFilter>(LogLevel::kError)};

  EXPECT_THROW(CompositeFilter(std::move(filters), LogicOperator::kAnd),
               std::invalid_argument);
}

TEST_F(FiltersTest, CompositeFilter_And_ShortCircuit) {
  auto mock1 = std::make_shared<StrictMock<MockLogFilter>>();
  auto mock2 = std::make_shared<StrictMock<MockLogFilter>>();

  std::vector<std::shared_ptr<ILogFilter>> filters = {mock1, mock2};
  CompositeFilter composite(filters, LogicOperator::kAnd);

  auto record = CreateRecord(LogLevel::kInfo);

  // ИСПРАВЛЕНО: Используем _ вместо record
  EXPECT_CALL(*mock1, ShouldPass(_)).WillOnce(Return(false));
  EXPECT_CALL(*mock2, ShouldPass(_)).Times(0);

  EXPECT_FALSE(composite.ShouldPass(record));
}

TEST_F(FiltersTest, CompositeFilter_Or_ShortCircuit) {
  auto mock1 = std::make_shared<StrictMock<MockLogFilter>>();
  auto mock2 = std::make_shared<StrictMock<MockLogFilter>>();

  std::vector<std::shared_ptr<ILogFilter>> filters = {mock1, mock2};
  CompositeFilter composite(filters, LogicOperator::kOr);

  auto record = CreateRecord(LogLevel::kInfo);

  EXPECT_CALL(*mock1, ShouldPass(_)).WillOnce(Return(true));
  EXPECT_CALL(*mock2, ShouldPass(_)).Times(0);

  EXPECT_TRUE(composite.ShouldPass(record));
}

TEST_F(FiltersTest, CompositeFilter_And_AllPass) {
  auto mock1 = std::make_shared<StrictMock<MockLogFilter>>();
  auto mock2 = std::make_shared<StrictMock<MockLogFilter>>();

  std::vector<std::shared_ptr<ILogFilter>> filters = {mock1, mock2};
  CompositeFilter composite(filters, LogicOperator::kAnd);

  auto record = CreateRecord(LogLevel::kInfo);

  EXPECT_CALL(*mock1, ShouldPass(_)).WillOnce(Return(true));
  EXPECT_CALL(*mock2, ShouldPass(_)).WillOnce(Return(true));

  EXPECT_TRUE(composite.ShouldPass(record));
}

TEST_F(FiltersTest, CompositeFilter_Or_AllFail) {
  auto mock1 = std::make_shared<StrictMock<MockLogFilter>>();
  auto mock2 = std::make_shared<StrictMock<MockLogFilter>>();

  std::vector<std::shared_ptr<ILogFilter>> filters = {mock1, mock2};
  CompositeFilter composite(filters, LogicOperator::kOr);

  auto record = CreateRecord(LogLevel::kInfo);

  EXPECT_CALL(*mock1, ShouldPass(_)).WillOnce(Return(false));
  EXPECT_CALL(*mock2, ShouldPass(_)).WillOnce(Return(false));

  EXPECT_FALSE(composite.ShouldPass(record));
}

TEST_F(FiltersTest, SourceFilter_InvalidMatchMode_ReturnsFalse) {
  auto record = CreateRecord(LogLevel::kInfo);

  // Форсируем невалидное значение enum для проверки ветки 'default' в switch
  SourceMatchMode invalid_mode = static_cast<SourceMatchMode>(99);

  SourceFilter filter("dummy_pattern", SourceMatchTarget::kFileName,
                      invalid_mode);

  // Ожидаем, что защитный механизм вернет false, а не упадет или вернет true
  EXPECT_FALSE(filter.ShouldPass(record));
}

}  // namespace stc::logger::test


================================================
FILE: tests/formatters_test.cpp
================================================
#include <gtest/gtest.h>

#include <chrono>
#include <source_location>
#include <string>

#include "stc/logger/core/log_level.hpp"
#include "stc/logger/core/log_record.hpp"
#include "stc/logger/formatters/json_formatter.hpp"
#include "stc/logger/formatters/text_formatter.hpp"
#include "stc/logger/formatters/xml_formatter.hpp"

namespace stc::logger::test {

// ============================================================================
// Helper для создания LogRecord с захватом source_location из места вызова
// ============================================================================
LogRecord MakeRecord(
    LogLevel level, std::string msg,
    std::source_location loc = std::source_location::current()) {
  return LogRecord{std::chrono::system_clock::now(), level, std::move(msg),
                   loc};
}

// ============================================================================
// 1. Тесты TextFormatter
// ============================================================================

TEST(FormattersTest, TextFormatter_AllPlaceholders) {
  TextFormatter fmt("[%level] %msg | %file:%line in %func | %time", "%H:%M:%S");
  auto record = MakeRecord(LogLevel::kWarning, "Test message");

  std::string result = fmt.Format(record);

  EXPECT_NE(result.find("[WARNING]"), std::string::npos);
  EXPECT_NE(result.find("Test message"), std::string::npos);
  EXPECT_NE(result.find("formatters_test.cpp"), std::string::npos);
  // Проверяем, что время отформатировалось (должны быть двоеточия от %H:%M:%S)
  EXPECT_NE(result.find(":"), std::string::npos);
}

TEST(FormattersTest, TextFormatter_UnknownPlaceholder) {
  TextFormatter fmt("%msg %unknown %%");
  auto record = MakeRecord(LogLevel::kInfo, "Data");

  std::string result = fmt.Format(record);

  // Неизвестные плейсхолдеры должны оставаться в строке без изменений
  EXPECT_EQ(result, "Data %unknown %%");
}

TEST(FormattersTest, TextFormatter_EmptyPattern) {
  TextFormatter fmt("");
  auto record = MakeRecord(LogLevel::kError, "Ignored");

  std::string result = fmt.Format(record);
  EXPECT_TRUE(result.empty());
}

TEST(FormattersTest, TextFormatter_LevelStrings_AllLevels) {
  // Используем шаблон, состоящий только из плейсхолдера уровня,
  // чтобы результат форматирования был равен строго строковому представлению.
  TextFormatter fmt("%level");

  // Проверка TRACE
  auto record_trace = MakeRecord(LogLevel::kTrace, "msg");
  EXPECT_EQ(fmt.Format(record_trace), "TRACE");

  // Проверка ERROR
  auto record_error = MakeRecord(LogLevel::kError, "msg");
  EXPECT_EQ(fmt.Format(record_error), "ERROR");

  // Проверка CRITICAL
  auto record_critical = MakeRecord(LogLevel::kCritical, "msg");
  EXPECT_EQ(fmt.Format(record_critical), "CRITICAL");

  // Проверка UNKNOWN (ветка default)
  // Форсируем невалидное значение enum через static_cast
  auto record_unknown = MakeRecord(static_cast<LogLevel>(99), "msg");
  EXPECT_EQ(fmt.Format(record_unknown), "UNKNOWN");
}

// ============================================================================
// 2. Тесты JsonFormatter
// ============================================================================

TEST(FormattersTest, JsonFormatter_BasicStructure) {
  JsonFormatter fmt;
  auto record = MakeRecord(LogLevel::kError, "Error occurred");

  std::string result = fmt.Format(record);

  // Проверка базовой структуры NDJSON
  EXPECT_EQ(result.front(), '{');
  EXPECT_EQ(result.back(), '\n');
  EXPECT_NE(result.find("\"level\":\"ERROR\""), std::string::npos);
  EXPECT_NE(result.find("\"message\":\"Error occurred\""), std::string::npos);
  EXPECT_NE(result.find("\"file\":\""), std::string::npos);
}

TEST(FormattersTest, JsonFormatter_EscapeSpecialChars) {
  JsonFormatter fmt;
  // Сообщение с кавычками, обратными слешами, переносами строк и табуляцией
  auto record = MakeRecord(LogLevel::kInfo, "Line1\nLine2\t\"Quoted\"\\Slash");

  std::string result = fmt.Format(record);

  EXPECT_NE(result.find("\\n"), std::string::npos) << "Newline must be escaped";
  EXPECT_NE(result.find("\\t"), std::string::npos) << "Tab must be escaped";
  EXPECT_NE(result.find("\\\"Quoted\\\""), std::string::npos)
      << "Quotes must be escaped";
  EXPECT_NE(result.find("\\\\Slash"), std::string::npos)
      << "Backslash must be escaped";
}

TEST(FormattersTest, JsonFormatter_EscapeControlChars) {
  JsonFormatter fmt;
  // Сообщение с управляющими символами ASCII < 0x20
  std::string msg = "Control\x01\x02\x1F";
  auto record = MakeRecord(LogLevel::kDebug, msg);

  std::string result = fmt.Format(record);

  EXPECT_NE(result.find("\\u0001"), std::string::npos);
  EXPECT_NE(result.find("\\u0002"), std::string::npos);
  EXPECT_NE(result.find("\\u001f"), std::string::npos);
}

TEST(FormattersTest, JsonFormatter_EscapeControlChars_BFR) {
  JsonFormatter fmt;
  // Сообщение с backspace, form feed и carriage return
  auto record = MakeRecord(LogLevel::kInfo, "BS:\b FF:\f CR:\r");

  std::string result = fmt.Format(record);

  EXPECT_NE(result.find("\\b"), std::string::npos)
      << "Backspace must be escaped";
  EXPECT_NE(result.find("\\f"), std::string::npos)
      << "Form feed must be escaped";
  EXPECT_NE(result.find("\\r"), std::string::npos)
      << "Carriage return must be escaped";
}

TEST(FormattersTest, JsonFormatter_TimeFormat_MillisecondsPadding) {
  JsonFormatter fmt;

  // Создаем время, где миллисекунды равны 15 (т.е. < 100 и >= 10)
  // Это покроет ветку else if (ms.count() < 100) { result.append("0"); }
  auto tp_15ms =
      std::chrono::system_clock::time_point(std::chrono::milliseconds(1015));
  LogRecord record_15{tp_15ms, LogLevel::kInfo, "msg",
                      std::source_location::current()};
  std::string result_15 = fmt.Format(record_15);
  EXPECT_NE(result_15.find(".015"), std::string::npos)
      << "Milliseconds should be padded to 015";

  // Создаем время, где миллисекунды равны 5 (т.е. < 10)
  // Это покроет ветку if (ms.count() < 10) { result.append("00"); }
  auto tp_5ms =
      std::chrono::system_clock::time_point(std::chrono::milliseconds(1005));
  LogRecord record_5{tp_5ms, LogLevel::kInfo, "msg",
                     std::source_location::current()};
  std::string result_5 = fmt.Format(record_5);
  EXPECT_NE(result_5.find(".005"), std::string::npos)
      << "Milliseconds should be padded to 005";
}

TEST(FormattersTest, JsonFormatter_LevelStrings_TraceCriticalUnknown) {
  JsonFormatter fmt;

  // Проверка TRACE
  auto record_trace = MakeRecord(LogLevel::kTrace, "trace");
  std::string res_trace = fmt.Format(record_trace);
  EXPECT_NE(res_trace.find("\"level\":\"TRACE\""), std::string::npos);

  // Проверка CRITICAL
  auto record_critical = MakeRecord(LogLevel::kCritical, "critical");
  std::string res_critical = fmt.Format(record_critical);
  EXPECT_NE(res_critical.find("\"level\":\"CRITICAL\""), std::string::npos);

  // Проверка UNKNOWN (невалидный уровень через static_cast)
  auto record_unknown = MakeRecord(static_cast<LogLevel>(99), "unknown");
  std::string res_unknown = fmt.Format(record_unknown);
  EXPECT_NE(res_unknown.find("\"level\":\"UNKNOWN\""), std::string::npos);
}
// ============================================================================
// 3. Тесты XmlFormatter
// ============================================================================

TEST(FormattersTest, XmlFormatter_BasicStructure) {
  XmlFormatter fmt;
  auto record = MakeRecord(LogLevel::kWarning, "Warning msg");

  std::string result = fmt.Format(record);

  // Проверка базовой структуры NDXML
  EXPECT_EQ(result.find("<log "), 0);
  EXPECT_NE(result.find("</log>\n"), std::string::npos);
  EXPECT_NE(result.find("level=\"WARNING\""), std::string::npos);
  EXPECT_NE(result.find(">Warning msg</log>"), std::string::npos);
}

TEST(FormattersTest, XmlFormatter_TimeFormat_MillisecondsPadding) {
  XmlFormatter fmt;

  // Создаем время, где миллисекунды равны 15 (т.е. < 100 и >= 10)
  auto tp_15ms =
      std::chrono::system_clock::time_point(std::chrono::milliseconds(1015));
  LogRecord record_15{tp_15ms, LogLevel::kInfo, "msg",
                      std::source_location::current()};
  std::string result_15 = fmt.Format(record_15);
  EXPECT_NE(result_15.find(".015"), std::string::npos)
      << "Milliseconds should be padded to 015";

  // Создаем время, где миллисекунды равны 5 (т.е. < 10)
  auto tp_5ms =
      std::chrono::system_clock::time_point(std::chrono::milliseconds(1005));
  LogRecord record_5{tp_5ms, LogLevel::kInfo, "msg",
                     std::source_location::current()};
  std::string result_5 = fmt.Format(record_5);
  EXPECT_NE(result_5.find(".005"), std::string::npos)
      << "Milliseconds should be padded to 005";
}

TEST(FormattersTest, XmlFormatter_EscapeSpecialChars) {
  XmlFormatter fmt;
  // Сообщение с символами, имеющими специальное значение в XML
  auto record = MakeRecord(LogLevel::kInfo, "A & B < C > D \"E\" 'F'");

  std::string result = fmt.Format(record);

  EXPECT_NE(result.find("&amp;"), std::string::npos)
      << "Ampersand must be escaped";
  EXPECT_NE(result.find("&lt;"), std::string::npos)
      << "Less-than must be escaped";
  EXPECT_NE(result.find("&gt;"), std::string::npos)
      << "Greater-than must be escaped";
  EXPECT_NE(result.find("&quot;"), std::string::npos)
      << "Double quote must be escaped";
  EXPECT_NE(result.find("&apos;"), std::string::npos)
      << "Single quote must be escaped";
}

TEST(FormattersTest, XmlFormatter_EscapeControlChars) {
  XmlFormatter fmt;
  // Сообщение с недопустимыми в XML управляющими символами ASCII < 0x20
  // (кроме \t, \n, \r, которые должны остаться без изменений)
  std::string msg = "Valid:\t\n\r Invalid:\x01\x0B\x1F";
  auto record = MakeRecord(LogLevel::kDebug, msg);
  std::string result = fmt.Format(record);

  // Проверка, что недопустимые символы преобразованы в числовые ссылки
  EXPECT_NE(result.find("&#x01;"), std::string::npos)
      << "0x01 must be escaped as &#x01;";
  EXPECT_NE(result.find("&#x0B;"), std::string::npos)
      << "0x0B must be escaped as &#x0B;";
  EXPECT_NE(result.find("&#x1F;"), std::string::npos)
      << "0x1F must be escaped as &#x1F;";

  // Проверка, что валидные управляющие символы остались нетронутыми
  // (в NDXML они будут внутри тега <log>...</log>)
  EXPECT_NE(result.find("Valid:\t\n\r Invalid:"), std::string::npos);
}

TEST(FormattersTest, XmlFormatter_NoEscapingForNormalText) {
  XmlFormatter fmt;
  auto record = MakeRecord(LogLevel::kTrace, "Normal text 123");

  std::string result = fmt.Format(record);

  // Убеждаемся, что обычные символы не были искажены
  EXPECT_NE(result.find(">Normal text 123</log>"), std::string::npos);
}

TEST(FormattersTest, XmlFormatter_LevelStrings_AllLevels) {
  XmlFormatter fmt;

  // Проверка DEBUG
  auto record_debug = MakeRecord(LogLevel::kDebug, "debug");
  std::string res_debug = fmt.Format(record_debug);
  EXPECT_NE(res_debug.find("level=\"DEBUG\""), std::string::npos);

  // Проверка ERROR
  auto record_error = MakeRecord(LogLevel::kError, "error");
  std::string res_error = fmt.Format(record_error);
  EXPECT_NE(res_error.find("level=\"ERROR\""), std::string::npos);

  // Проверка CRITICAL
  auto record_critical = MakeRecord(LogLevel::kCritical, "critical");
  std::string res_critical = fmt.Format(record_critical);
  EXPECT_NE(res_critical.find("level=\"CRITICAL\""), std::string::npos);

  // Проверка UNKNOWN (ветка default)
  auto record_unknown = MakeRecord(static_cast<LogLevel>(99), "unknown");
  std::string res_unknown = fmt.Format(record_unknown);
  EXPECT_NE(res_unknown.find("level=\"UNKNOWN\""), std::string::npos);
}

}  // namespace stc::logger::test


================================================
FILE: tests/logger_test.cpp
================================================
#include "stc/logger/logger.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <memory>
#include <string>
#include <thread>
#include <vector>

#include "stc/logger/core/ilog_filter.hpp"
#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/ilog_sink.hpp"
#include "stc/logger/core/log_level.hpp"

namespace stc::logger::test {

using ::testing::_;
using ::testing::NiceMock;
using ::testing::Return;
using ::testing::SaveArg;
using ::testing::StrictMock;

// ============================================================================
// Mock-объекты для изоляции тестов
// ============================================================================

class MockLogFormatter : public ILogFormatter {
 public:
  MOCK_METHOD(std::string, Format, (const LogRecord& record),
              (const, override));
};

class MockLogFilter : public ILogFilter {
 public:
  MOCK_METHOD(bool, ShouldPass, (const LogRecord& record), (const, override));
};

class MockLogSink : public ILogSink {
 public:
  MOCK_METHOD(void, Write,
              (const LogRecord& record, std::string_view formatted_message),
              (override));
  MOCK_METHOD(void, Flush, (), (override));
  MOCK_METHOD(std::shared_ptr<ILogFormatter>, GetFormatter, (),
              (const, noexcept, override));
  MOCK_METHOD(std::shared_ptr<ILogFilter>, GetFilter, (),
              (const, noexcept, override));
};

// ============================================================================
// Фикстура теста
// ============================================================================

class LoggerTest : public ::testing::Test {
 protected:
  void SetUp() override {
    logger_ = std::make_unique<Logger>("TestLogger");

    // ИСПРАВЛЕНО: Заменяем StrictMock на NiceMock для форматтера и sink'а
    mock_formatter_ = std::make_shared<NiceMock<MockLogFormatter>>();
    mock_filter_ =
        std::make_shared<StrictMock<MockLogFilter>>();  // Фильтр оставляем
                                                        // строгим для проверки
                                                        // short-circuit
    mock_sink_ = std::make_shared<NiceMock<MockLogSink>>();

    ON_CALL(*mock_sink_, GetFormatter()).WillByDefault(Return(mock_formatter_));
    ON_CALL(*mock_sink_, GetFilter()).WillByDefault(Return(nullptr));
  }

  std::unique_ptr<Logger> logger_;
  std::shared_ptr<MockLogFormatter> mock_formatter_;
  std::shared_ptr<MockLogFilter> mock_filter_;
  std::shared_ptr<MockLogSink> mock_sink_;
};

// ============================================================================
// 1. Тесты конструирования и добавления зависимостей
// ============================================================================

TEST_F(LoggerTest, Construction_DoesNotThrow) {
  EXPECT_NO_THROW(Logger("MyLogger"));
}

TEST_F(LoggerTest, AddSink_ValidSink_Succeeds) {
  EXPECT_NO_THROW(logger_->AddSink(mock_sink_));
}

TEST_F(LoggerTest, AddSink_Nullptr_ThrowsInvalidArgument) {
  EXPECT_THROW(logger_->AddSink(nullptr), std::invalid_argument);
}

TEST_F(LoggerTest, AddGlobalFilter_ValidFilter_Succeeds) {
  EXPECT_NO_THROW(logger_->AddGlobalFilter(mock_filter_));
}

TEST_F(LoggerTest, AddGlobalFilter_Nullptr_ThrowsInvalidArgument) {
  EXPECT_THROW(logger_->AddGlobalFilter(nullptr), std::invalid_argument);
}

// ============================================================================
// 2. Тесты маршрутизации и Short-Circuit Evaluation
// ============================================================================

TEST_F(LoggerTest, Routing_HappyPath_FormatsAndWrites) {
  logger_->AddSink(mock_sink_);

  // Ожидаем, что форматтер будет вызван, а затем Write с отформатированной
  // строкой
  EXPECT_CALL(*mock_formatter_, Format(_)).WillOnce(Return("FORMATTED_MSG"));
  EXPECT_CALL(*mock_sink_, Write(_, "FORMATTED_MSG")).Times(1);

  logger_->Info("Test message");
}

TEST_F(LoggerTest, Routing_GlobalFilterBlocks_SkipsFormattingAndWriting) {
  logger_->AddGlobalFilter(mock_filter_);
  logger_->AddSink(mock_sink_);

  // Глобальный фильтр отклоняет сообщение
  EXPECT_CALL(*mock_filter_, ShouldPass(_)).WillOnce(Return(false));

  // Форматтер и Sink НЕ должны быть вызваны (Short-circuit)
  EXPECT_CALL(*mock_formatter_, Format(_)).Times(0);
  EXPECT_CALL(*mock_sink_, Write(_, _)).Times(0);

  logger_->Info("This should be blocked");
}

TEST_F(LoggerTest, Routing_LocalFilterBlocks_SkipsWritingForThatSink) {
  auto local_filter = std::make_shared<StrictMock<MockLogFilter>>();

  // Настраиваем Sink, чтобы он возвращал локальный фильтр
  ON_CALL(*mock_sink_, GetFilter()).WillByDefault(Return(local_filter));

  logger_->AddSink(mock_sink_);

  // Локальный фильтр отклоняет сообщение
  EXPECT_CALL(*local_filter, ShouldPass(_)).WillOnce(Return(false));

  // Форматтер не должен вызываться, так как локальный фильтр сработал до него
  EXPECT_CALL(*mock_formatter_, Format(_)).Times(0);
  EXPECT_CALL(*mock_sink_, Write(_, _)).Times(0);

  logger_->Warning("Blocked by local filter");
}

// ============================================================================
// 3. Тесты методов-оберток (Wrapper Methods)
// ============================================================================

TEST_F(LoggerTest, WrapperMethods_MapToCorrectLevels) {
  logger_->AddSink(mock_sink_);

  // Разрешаем форматирование и записываем в переменную для проверки
  LogRecord captured_record;
  ON_CALL(*mock_formatter_, Format(_)).WillByDefault(Return(""));
  EXPECT_CALL(*mock_sink_, Write(_, _))
      .WillRepeatedly(SaveArg<0>(&captured_record));

  logger_->Trace("t");
  EXPECT_EQ(captured_record.level, LogLevel::kTrace);
  logger_->Debug("d");
  EXPECT_EQ(captured_record.level, LogLevel::kDebug);
  logger_->Info("i");
  EXPECT_EQ(captured_record.level, LogLevel::kInfo);
  logger_->Warning("w");
  EXPECT_EQ(captured_record.level, LogLevel::kWarning);
  logger_->Error("e");
  EXPECT_EQ(captured_record.level, LogLevel::kError);
  logger_->Critical("c");
  EXPECT_EQ(captured_record.level, LogLevel::kCritical);
}

// ============================================================================
// 4. Тесты захвата контекста (std::source_location)
// ============================================================================

TEST_F(LoggerTest, SourceLocation_IsCapturedCorrectly) {
  logger_->AddSink(mock_sink_);

  LogRecord captured_record;
  ON_CALL(*mock_formatter_, Format(_)).WillByDefault(Return(""));
  EXPECT_CALL(*mock_sink_, Write(_, _)).WillOnce(SaveArg<0>(&captured_record));

  // Вызываем логгер на конкретной строке
  logger_->Info("Check location");  // <--- Запомним номер этой строки!
  int expected_line = __LINE__ - 1;

  EXPECT_EQ(captured_record.location.line(), expected_line);
  EXPECT_NE(
      std::string(captured_record.location.file_name()).find("logger_test.cpp"),
      std::string::npos);
}

// ============================================================================
// 5. Тесты Flush
// ============================================================================

TEST_F(LoggerTest, Flush_PropagatesToAllSinks) {
  auto mock_sink_2 = std::make_shared<StrictMock<MockLogSink>>();
  ON_CALL(*mock_sink_2, GetFormatter()).WillByDefault(Return(mock_formatter_));

  logger_->AddSink(mock_sink_);
  logger_->AddSink(mock_sink_2);

  EXPECT_CALL(*mock_sink_, Flush()).Times(1);
  EXPECT_CALL(*mock_sink_2, Flush()).Times(1);

  logger_->Flush();
}

// ============================================================================
// 6. Тесты потокобезопасности (Stress Test)
// ============================================================================

TEST_F(LoggerTest, Concurrency_StressTest_NoCrashesOrDataLoss) {
  // Используем NiceMock, чтобы не спамить предупреждениями о множественных
  // вызовах
  auto nice_sink = std::make_shared<NiceMock<MockLogSink>>();
  auto nice_formatter = std::make_shared<NiceMock<MockLogFormatter>>();
  ON_CALL(*nice_sink, GetFormatter()).WillByDefault(Return(nice_formatter));
  ON_CALL(*nice_formatter, Format(_)).WillByDefault(Return("ok"));

  logger_->AddSink(nice_sink);

  constexpr int kNumThreads = 20;
  constexpr int kMessagesPerThread = 500;
  std::vector<std::jthread> threads;

  for (int i = 0; i < kNumThreads; ++i) {
    threads.emplace_back([this, i]() {
      for (int j = 0; j < kMessagesPerThread; ++j) {
        logger_->Info("Thread " + std::to_string(i) + " msg " +
                      std::to_string(j));
      }
    });
  }

  // std::jthread автоматически делает join при выходе из области видимости.
  // Если внутри Logger есть Data Race или Deadlock, тест зависнет или упадет.
}

TEST_F(LoggerTest, Routing_NullFormatter_SkipsWritingAndDoesNotCrash) {
  // Используем NiceMock, чтобы избежать ошибок на вызовах геттеров,
  // которые не являются фокусом данного теста.
  auto bad_sink = std::make_shared<NiceMock<MockLogSink>>();

  // Настраиваем мок так, чтобы он нарушал контракт и возвращал nullptr
  ON_CALL(*bad_sink, GetFilter()).WillByDefault(Return(nullptr));
  ON_CALL(*bad_sink, GetFormatter()).WillByDefault(Return(nullptr));

  logger_->AddSink(bad_sink);

  // Ожидаем, что Logger запросит форматтер
  EXPECT_CALL(*bad_sink, GetFormatter()).Times(1);

  // Критически важно: метод Write НЕ должен быть вызван,
  // так как выполнение должно прерваться на continue
  EXPECT_CALL(*bad_sink, Write(_, _)).Times(0);

  // Вызов не должен приводить к исключениям или падениям (segfault)
  EXPECT_NO_THROW(logger_->Info("Message that should be silently dropped"));
}

TEST_F(LoggerTest, Log_ExceptionInFormatter_IsolatedAndDoesNotThrow) {
  // Настраиваем форматтер на выброс исключения
  auto bad_formatter = std::make_shared<StrictMock<MockLogFormatter>>();
  EXPECT_CALL(*bad_formatter, Format(_))
      .WillOnce(testing::Throw(std::runtime_error("Formatter crash")));

  auto bad_sink = std::make_shared<NiceMock<MockLogSink>>();
  ON_CALL(*bad_sink, GetFormatter()).WillByDefault(Return(bad_formatter));
  ON_CALL(*bad_sink, GetFilter()).WillByDefault(Return(nullptr));

  logger_->AddSink(bad_sink);

  // Критическая проверка: вызов не должен выбрасывать исключение наружу
  // благодаря noexcept и внутреннему try-catch
  EXPECT_NO_THROW(logger_->Info("Message that causes formatter crash"));

  // Write не должен быть вызван, так как Format упал
  EXPECT_CALL(*bad_sink, Write(_, _)).Times(0);
}

// ============================================================================
// 7. Тесты изоляции исключений (Exception Isolation)
// ============================================================================

TEST_F(LoggerTest, Log_SinkThrowsNonStdException_IsolatedAndDoesNotThrow) {
  auto bad_formatter = std::make_shared<StrictMock<MockLogFormatter>>();
  // Намеренно бросаем int, который не наследуется от std::exception
  EXPECT_CALL(*bad_formatter, Format(_)).WillOnce(testing::Throw(42));

  auto bad_sink = std::make_shared<NiceMock<MockLogSink>>();
  ON_CALL(*bad_sink, GetFormatter()).WillByDefault(Return(bad_formatter));
  ON_CALL(*bad_sink, GetFilter()).WillByDefault(Return(nullptr));
  logger_->AddSink(bad_sink);

  // Метод не должен пробросить исключение наружу благодаря noexcept и try-catch
  EXPECT_NO_THROW(logger_->Info("Message causing non-std exception in sink"));
}

TEST_F(LoggerTest, Log_GlobalFilterThrowsStdException_IsolatedAndDoesNotThrow) {
  auto bad_global_filter = std::make_shared<StrictMock<MockLogFilter>>();
  EXPECT_CALL(*bad_global_filter, ShouldPass(_))
      .WillOnce(
          testing::Throw(std::runtime_error("Global filter std::exception")));

  logger_->AddGlobalFilter(bad_global_filter);

  EXPECT_NO_THROW(
      logger_->Info("Message causing std::exception in global routing"));
}

TEST_F(LoggerTest,
       Log_GlobalFilterThrowsNonStdException_IsolatedAndDoesNotThrow) {
  auto bad_global_filter = std::make_shared<StrictMock<MockLogFilter>>();
  // Намеренно бросаем std::string, который не наследуется от std::exception
  EXPECT_CALL(*bad_global_filter, ShouldPass(_))
      .WillOnce(testing::Throw(std::string("Global filter non-std exception")));

  logger_->AddGlobalFilter(bad_global_filter);

  EXPECT_NO_THROW(
      logger_->Info("Message causing non-std exception in global routing"));
}

}  // namespace stc::logger::test


================================================
FILE: tests/rotation_policies_test.cpp
================================================
#include <gtest/gtest.h>

#include <chrono>
#include <filesystem>
#include <fstream>
#include <thread>

#include "stc/logger/sinks/file/circular_rotation_policy.hpp"
#include "stc/logger/sinks/file/size_rotation_policy.hpp"
#include "stc/logger/sinks/file/time_rotation_policy.hpp"

namespace fs = std::filesystem;
namespace stc::logger::test {

// ============================================================================
// Фикстура теста
// ============================================================================

class RotationPoliciesTest : public ::testing::Test {
 protected:
  fs::path test_dir_;
  fs::path log_file_;

  void SetUp() override {
    // Генерируем уникальное имя директории на основе времени
    auto unique_id =
        std::chrono::steady_clock::now().time_since_epoch().count();
    test_dir_ = fs::temp_directory_path() /
                ("stc_logger_rot_test_" + std::to_string(unique_id));
    fs::create_directories(test_dir_);
    log_file_ = test_dir_ / "test.log";

    // Создаем пустой лог-файл для тестов
    std::ofstream(log_file_).close();
  }

  void TearDown() override {
    std::error_code ec;
    fs::remove_all(test_dir_, ec);
  }

  // Helper для создания файла с заданным размером
  void CreateFileWithSize(const fs::path& path, std::uint64_t size_bytes) {
    std::ofstream ofs(path, std::ios::binary);
    std::vector<char> buffer(size_bytes, 'A');
    ofs.write(buffer.data(), buffer.size());
  }
};

// ============================================================================
// 1. Тесты SizeRotationPolicy
// ============================================================================

TEST_F(RotationPoliciesTest, SizeRotationPolicy_ShouldRotate_Threshold) {
  SizeRotationPolicy policy(100);  // 100 bytes limit

  EXPECT_FALSE(policy.ShouldRotate(50, std::chrono::system_clock::now()));
  EXPECT_FALSE(policy.ShouldRotate(99, std::chrono::system_clock::now()));
  EXPECT_TRUE(policy.ShouldRotate(100, std::chrono::system_clock::now()));
  EXPECT_TRUE(policy.ShouldRotate(150, std::chrono::system_clock::now()));
}

TEST_F(RotationPoliciesTest, SizeRotationPolicy_ZeroSize_Throws) {
  EXPECT_THROW(SizeRotationPolicy(0), std::invalid_argument);
}

TEST_F(RotationPoliciesTest, SizeRotationPolicy_Naming_IncrementalIndex) {
  SizeRotationPolicy policy(100, 5);

  // Создаем фиктивные архивы
  CreateFileWithSize(test_dir_ / "test.log.1", 50);
  CreateFileWithSize(test_dir_ / "test.log.2", 50);
  // Посторонний файл, который не должен влиять на индексацию
  CreateFileWithSize(test_dir_ / "test.log.tmp", 10);

  std::string rotated_name = policy.GenerateRotatedFileName(
      log_file_.string(), std::chrono::system_clock::now());

  EXPECT_EQ(rotated_name, (test_dir_ / "test.log.3").string());
}

TEST_F(RotationPoliciesTest, SizeRotationPolicy_Cleanup_RemovesOldest) {
  SizeRotationPolicy policy(100, 2);  // Лимит 2 архива

  // Создаем 3 архива с разными временами модификации
  fs::path f1 = test_dir_ / "test.log.1";
  fs::path f2 = test_dir_ / "test.log.2";
  fs::path f3 = test_dir_ / "test.log.3";

  CreateFileWithSize(f1, 50);
  std::this_thread::sleep_for(
      std::chrono::milliseconds(50));  // Гарантируем разное время
  CreateFileWithSize(f2, 50);
  std::this_thread::sleep_for(std::chrono::milliseconds(50));
  CreateFileWithSize(f3, 50);

  // Имитируем завершение ротации (создание нового архива)
  policy.OnRotationCompleted(log_file_.string(),
                             (test_dir_ / "test.log.4").string());

  // Проверяем, что самый старый файл (f1) удален
  EXPECT_FALSE(fs::exists(f1)) << "Oldest archive should be removed";
  EXPECT_TRUE(fs::exists(f2));
  EXPECT_TRUE(fs::exists(f3));
}

TEST_F(RotationPoliciesTest,
       SizeRotationPolicy_OnRotationCompleted_InvalidDir_ReturnsEarly) {
  SizeRotationPolicy policy(100, 2);

  // Путь, родительская директория которого заведомо не существует
  std::string invalid_path = "/non_existent_directory_xyz_123/test.log";

  // Вызов не должен приводить к падениям, исключениям или попыткам сканирования
  EXPECT_NO_THROW(policy.OnRotationCompleted(invalid_path, ""));
}

// ============================================================================
// 2. Тесты TimeRotationPolicy
// ============================================================================

TEST_F(RotationPoliciesTest, TimeRotationPolicy_ShouldRotate_Threshold) {
  auto now = std::chrono::system_clock::now();
  TimeRotationPolicy policy(std::chrono::seconds(3600));  // 1 hour

  // Время еще не наступило
  EXPECT_FALSE(policy.ShouldRotate(0, now));

  // Время наступило (или прошло)
  auto future = now + std::chrono::seconds(7200);
  EXPECT_TRUE(policy.ShouldRotate(0, future));
}

TEST_F(RotationPoliciesTest, TimeRotationPolicy_InvalidInterval_Throws) {
  EXPECT_THROW(TimeRotationPolicy(std::chrono::seconds(0)),
               std::invalid_argument);
  EXPECT_THROW(TimeRotationPolicy(std::chrono::seconds(-10)),
               std::invalid_argument);
}

TEST_F(RotationPoliciesTest, TimeRotationPolicy_Naming_TimestampFormat) {
  TimeRotationPolicy policy(std::chrono::hours(24), "%Y%m%d");

  // Фиксированное время: 2023-10-27 15:30:00
  auto tp = std::chrono::system_clock::from_time_t(1698420600);

  std::string rotated_name =
      policy.GenerateRotatedFileName(log_file_.string(), tp);

  // Ожидаем суффикс с датой
  EXPECT_NE(rotated_name.find("20231027"), std::string::npos);
}

TEST_F(RotationPoliciesTest, TimeRotationPolicy_DriftPrevention) {
  // Критический тест: проверяем, что время следующей ротации
  // инкрементируется на ТОЧНЫЙ интервал, а не на текущее время.
  TimeRotationPolicy policy(std::chrono::seconds(100));

  auto now = std::chrono::system_clock::now();

  // Имитируем 3 цикла ротации
  policy.OnRotationCompleted(log_file_.string(), "dummy");
  policy.OnRotationCompleted(log_file_.string(), "dummy");
  policy.OnRotationCompleted(log_file_.string(), "dummy");

  // Проверяем, что ShouldRotate срабатывает строго через 3 * interval
  auto expected_trigger_time =
      now +
      std::chrono::seconds(
          400);  // 4 * 100s (1 от конструктора + 3 от OnRotationCompleted)

  // Чуть раньше не должно срабатывать (с учетом погрешности выполнения теста)
  EXPECT_FALSE(
      policy.ShouldRotate(0, expected_trigger_time - std::chrono::seconds(5)));

  // В ожидаемое время и позже - должно
  EXPECT_TRUE(
      policy.ShouldRotate(0, expected_trigger_time + std::chrono::seconds(5)));
}

TEST_F(RotationPoliciesTest, TimeRotationPolicy_RequiresArchiving_ReturnsTrue) {
  TimeRotationPolicy policy(std::chrono::seconds(10));
  // Метод должен возвращать true, так как временные метки уникальны
  // и файлы должны переименовываться, а не перезаписываться.
  EXPECT_TRUE(policy.RequiresArchiving());
}

TEST_F(RotationPoliciesTest, TimeRotationPolicy_EmptyFormat_Throws) {
  // Передаем валидный интервал, но пустую строку в качестве формата времени
  EXPECT_THROW(TimeRotationPolicy(std::chrono::seconds(10), ""),
               std::invalid_argument);
}

// ============================================================================
// 3. Тесты CircularRotationPolicy
// ============================================================================

TEST_F(RotationPoliciesTest, CircularRotationPolicy_ShouldRotate_Threshold) {
  CircularRotationPolicy policy(100, 3);

  EXPECT_FALSE(policy.ShouldRotate(50, std::chrono::system_clock::now()));
  EXPECT_TRUE(policy.ShouldRotate(100, std::chrono::system_clock::now()));
}

TEST_F(RotationPoliciesTest, CircularRotationPolicy_ZeroLimits_Throws) {
  EXPECT_THROW(CircularRotationPolicy(0, 3), std::invalid_argument);
  EXPECT_THROW(CircularRotationPolicy(100, 0), std::invalid_argument);
}

TEST_F(RotationPoliciesTest, CircularRotationPolicy_Modulo_Indexing) {
  CircularRotationPolicy policy(100, 3);  // 3 слота: 0, 1, 2

  auto now = std::chrono::system_clock::now();

  // Цикл 1: Индекс 0
  EXPECT_EQ(policy.GenerateRotatedFileName(log_file_.string(), now),
            (test_dir_ / "test.log.0").string());
  policy.OnRotationCompleted(log_file_.string(), "dummy");

  // Цикл 2: Индекс 1
  EXPECT_EQ(policy.GenerateRotatedFileName(log_file_.string(), now),
            (test_dir_ / "test.log.1").string());
  policy.OnRotationCompleted(log_file_.string(), "dummy");

  // Цикл 3: Индекс 2
  EXPECT_EQ(policy.GenerateRotatedFileName(log_file_.string(), now),
            (test_dir_ / "test.log.2").string());
  policy.OnRotationCompleted(log_file_.string(), "dummy");

  // Цикл 4: Возврат к Индексу 0 (перезапись)
  EXPECT_EQ(policy.GenerateRotatedFileName(log_file_.string(), now),
            (test_dir_ / "test.log.0").string());
}

TEST_F(RotationPoliciesTest,
       CircularRotationPolicy_RequiresArchiving_ReturnsTrue) {
  CircularRotationPolicy policy(100, 3);
  // CircularRotationPolicy всегда требует архивации (перезаписи слота),
  // чтобы гарантировать, что старые данные будут корректно затерты новыми.
  EXPECT_TRUE(policy.RequiresArchiving());
}

}  // namespace stc::logger::test


================================================
FILE: tests/integration/logger_integration_test.cpp
================================================
#include <gtest/gtest.h>

#include <filesystem>
#include <fstream>
#include <string>
#include <thread>
#include <vector>

#include "stc/logger/filters/composite_filter.hpp"
#include "stc/logger/filters/level_filter.hpp"
#include "stc/logger/filters/source_filter.hpp"
#include "stc/logger/formatters/json_formatter.hpp"
#include "stc/logger/formatters/text_formatter.hpp"
#include "stc/logger/formatters/xml_formatter.hpp"
#include "stc/logger/logger.hpp"
#include "stc/logger/sinks/console/console_sink.hpp"
#include "stc/logger/sinks/file/async_file_sink.hpp"
#include "stc/logger/sinks/file/file_sink.hpp"
#include "stc/logger/sinks/file/size_rotation_policy.hpp"

namespace fs = std::filesystem;
using namespace stc::logger;

// Вспомогательная функция для чтения всего файла в строку
std::string ReadFileToString(const fs::path& path) {
  std::ifstream ifs(path);
  return std::string((std::istreambuf_iterator<char>(ifs)),
                     (std::istreambuf_iterator<char>()));
}

// Фикстура теста для управления временной директорией
class LoggerIntegrationTest : public ::testing::Test {
 protected:
  fs::path test_dir_;

  void SetUp() override {
    test_dir_ =
        fs::temp_directory_path() / fs::path("stc_logger_test_") /
        fs::path(std::to_string(
            std::chrono::steady_clock::now().time_since_epoch().count()));
    fs::create_directories(test_dir_);
  }

  void TearDown() override {
    std::error_code ec;
    fs::remove_all(test_dir_, ec);
  }
};

// ============================================================================
// Тест 1: Базовая маршрутизация, фильтрация и форматирование (Text)
// ============================================================================
TEST_F(LoggerIntegrationTest, BasicRoutingAndFiltering) {
  fs::path log_file = test_dir_ / "basic.log";
  auto formatter =
      std::make_shared<TextFormatter>("[%level] %msg\n", "%H:%M:%S");
  auto console_filter = std::make_shared<LevelFilter>(LogLevel::kInfo);
  auto file_filter = std::make_shared<LevelFilter>(LogLevel::kDebug);

  auto console_sink =
      std::make_shared<ConsoleSink>(formatter, console_filter, false);
  auto file_sink =
      std::make_shared<FileSink>(log_file.string(), formatter, file_filter);

  Logger logger("IntegrationTest");
  logger.AddSink(console_sink);
  logger.AddSink(file_sink);

  logger.Debug("Debug message");
  logger.Info("Info message");
  logger.Warning("Warning message");
  logger.Flush();

  std::string file_content = ReadFileToString(log_file);
  EXPECT_NE(file_content.find("[DEBUG] Debug message"), std::string::npos);
  EXPECT_NE(file_content.find("[INFO] Info message"), std::string::npos);
  EXPECT_NE(file_content.find("[WARNING] Warning message"), std::string::npos);
}

// ============================================================================
// Тест 2: JsonFormatter и корректность экранирования (NDJSON)
// ============================================================================
TEST_F(LoggerIntegrationTest, JsonFormatterEscapingAndFormat) {
  fs::path log_file = test_dir_ / "json_test.log";
  auto formatter = std::make_shared<JsonFormatter>();
  auto sink = std::make_shared<FileSink>(log_file.string(), formatter);

  Logger logger("JsonTest");
  logger.AddSink(sink);

  // Сообщение с кавычками, переносами строк и обратными слешами
  logger.Info("Message with \"quotes\", \nnewlines, and \\backslashes");
  // Сообщение с XML-подобными тегами (в JSON < и > не обязаны экранироваться,
  // но амперсанды и контрольные символы должны)
  logger.Warning("XML-like tags: <tag attr=\"val\"> & </tag>");
  logger.Flush();

  std::string content = ReadFileToString(log_file);

  // Проверка корректности экранирования
  EXPECT_NE(content.find("\\\"quotes\\\""), std::string::npos)
      << "Quotes must be escaped";
  EXPECT_NE(content.find("\\nnewlines"), std::string::npos)
      << "Newlines must be escaped";
  EXPECT_NE(content.find("\\\\backslashes"), std::string::npos)
      << "Backslashes must be escaped";

  // Проверка структуры JSON
  EXPECT_NE(content.find("\"level\":\"INFO\""), std::string::npos);
  EXPECT_NE(content.find("\"level\":\"WARNING\""), std::string::npos);
  EXPECT_NE(content.find("\"message\":\""), std::string::npos);

  // Проверка, что каждая строка заканчивается переносом (NDJSON)
  EXPECT_EQ(content.back(), '\n');
}

// ============================================================================
// Тест 3: XmlFormatter и корректность экранирования (NDXML)
// ============================================================================
TEST_F(LoggerIntegrationTest, XmlFormatterEscapingAndFormat) {
  fs::path log_file = test_dir_ / "xml_test.log";
  auto formatter = std::make_shared<XmlFormatter>();
  auto sink = std::make_shared<FileSink>(log_file.string(), formatter);

  Logger logger("XmlTest");
  logger.AddSink(sink);

  // Сообщение с символами, ломающими XML-разметку
  logger.Info("Test & <verify> \"escaping\" 'single'");
  logger.Flush();

  std::string content = ReadFileToString(log_file);

  // Проверка корректности XML-экранирования
  EXPECT_NE(content.find("&amp;"), std::string::npos)
      << "Ampersand must be escaped";
  EXPECT_NE(content.find("&lt;verify&gt;"), std::string::npos)
      << "Brackets must be escaped";
  EXPECT_NE(content.find("&quot;escaping&quot;"), std::string::npos)
      << "Double quotes must be escaped";
  EXPECT_NE(content.find("&apos;single&apos;"), std::string::npos)
      << "Single quotes must be escaped";

  // Проверка структуры NDXML
  EXPECT_NE(content.find("<log timestamp="), std::string::npos);
  EXPECT_NE(content.find("</log>"), std::string::npos);
  EXPECT_EQ(content.back(), '\n');
}

// ============================================================================
// Тест 4: AsyncFileSink (Пакетная запись и гарантированный Flush)
// ============================================================================
TEST_F(LoggerIntegrationTest, AsyncFileSinkBatchingAndFlush) {
  fs::path log_file = test_dir_ / "async_test.log";
  auto formatter = std::make_shared<TextFormatter>("%msg\n");

  // Настраиваем малый размер батча и короткий интервал для быстрого
  // срабатывания
  auto sink = std::make_shared<AsyncFileSink>(
      log_file.string(), formatter, nullptr, nullptr,
      1024,                          // max_batch_size = 1 KB
      std::chrono::milliseconds(50)  // flush_interval = 50 ms
  );

  Logger logger("AsyncTest");
  logger.AddSink(sink);

  constexpr int kThreads = 5;
  constexpr int kMsgsPerThread = 100;
  std::vector<std::thread> threads;

  // Многопоточная генерация логов
  for (int i = 0; i < kThreads; ++i) {
    threads.emplace_back([&logger, i]() {
      for (int j = 0; j < kMsgsPerThread; ++j) {
        logger.Info("Async msg " + std::to_string(i) + "-" + std::to_string(j));
      }
    });
  }

  for (auto& t : threads) {
    t.join();
  }

  // Критически важно: вызываем явный Flush, чтобы дождаться_drain_ очереди
  // и записи всех батчей на диск фоновым потоком.
  logger.Flush();

  // Проверяем, что ни одно сообщение не потеряно
  std::ifstream ifs(log_file);
  int line_count = std::count(std::istreambuf_iterator<char>(ifs),
                              std::istreambuf_iterator<char>(), '\n');

  EXPECT_EQ(line_count, kThreads * kMsgsPerThread)
      << "AsyncFileSink must guarantee delivery of all messages after Flush()";
}

// ============================================================================
// Тест 5: Механика ротации файлов по размеру (SizeRotationPolicy)
// ============================================================================
TEST_F(LoggerIntegrationTest, FileSizeRotation) {
  fs::path log_file = test_dir_ / "rotating.log";
  auto rotation_policy = std::make_shared<SizeRotationPolicy>(100, 2);
  auto formatter = std::make_shared<TextFormatter>("%msg\n");
  auto file_sink = std::make_shared<FileSink>(log_file.string(), formatter,
                                              nullptr, rotation_policy);

  Logger logger("RotationTest");
  logger.AddSink(file_sink);

  for (int i = 1; i <= 7; ++i) {
    logger.Info("Message " + std::to_string(i) +
                ": Lorem ipsum dolor sit amet");
  }
  logger.Flush();

  EXPECT_TRUE(fs::exists(log_file));

  int archive_count = 0;
  for (const auto& entry : fs::directory_iterator(test_dir_)) {
    if (entry.path().filename().string().find("rotating.log.") !=
        std::string::npos) {
      archive_count++;
    }
  }
  EXPECT_LE(archive_count, 2) << "Should not keep more than 2 archives";
}


================================================
FILE: tests/sinks/async_file_sink_test.cpp
================================================
/**
@file async_file_sink.hpp
@brief Реализация асинхронного файлового приемника логов.
@version 3.1.0
@author Artem Ulyanov (aka s21::provemet)
@date 2026-07-26
*/
#include "stc/logger/sinks/file/async_file_sink.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <algorithm>
#include <chrono>
#include <filesystem>
#include <fstream>
#include <memory>
#include <string>
#include <thread>
#include <vector>

#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/log_level.hpp"
#include "stc/logger/core/log_record.hpp"
#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace fs = std::filesystem;
namespace stc::logger::test {

using ::testing::_;
using ::testing::AtLeast;
using ::testing::NiceMock;
using ::testing::Return;
using ::testing::StrictMock;

// ============================================================================
// Mock-объекты
// ============================================================================

class MockFormatter : public ILogFormatter {
 public:
  MOCK_METHOD(std::string, Format, (const LogRecord&), (const, override));
};

class MockRotationPolicy : public IRotationPolicy {
 public:
  MOCK_METHOD(bool, ShouldRotate,
              (std::uint64_t, std::chrono::system_clock::time_point),
              (const, override));
  MOCK_METHOD(std::string, GenerateRotatedFileName,
              (const std::string&, std::chrono::system_clock::time_point),
              (const, override));
  MOCK_METHOD(void, OnRotationCompleted,
              (const std::string&, const std::string&), (override));
  MOCK_METHOD(bool, RequiresArchiving, (), (const, noexcept, override));
};

// ============================================================================
// Helper
// ============================================================================

inline LogRecord MakeRecord(LogLevel level, const std::string& msg) {
  return LogRecord{std::chrono::system_clock::now(), level, msg,
                   std::source_location::current()};
}

inline std::string ReadFile(const fs::path& path) {
  std::ifstream ifs(path);
  return std::string((std::istreambuf_iterator<char>(ifs)),
                     (std::istreambuf_iterator<char>()));
}

// ============================================================================
// Фикстура теста
// ============================================================================

class AsyncFileSinkTest : public ::testing::Test {
 protected:
  fs::path test_dir_;
  fs::path log_file_;

  void SetUp() override {
    auto unique_id =
        std::chrono::steady_clock::now().time_since_epoch().count();
    test_dir_ = fs::temp_directory_path() /
                ("stc_logger_async_test_" + std::to_string(unique_id));
    fs::create_directories(test_dir_);
    log_file_ = test_dir_ / "async_test.log";
  }

  void TearDown() override {
    std::error_code ec;
    fs::remove_all(test_dir_, ec);
  }
};

// ============================================================================
// 1. Тесты конструирования
// ============================================================================

TEST_F(AsyncFileSinkTest, Construction_CreatesFile) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  {
    AsyncFileSink sink(log_file_.string(), formatter);
    EXPECT_TRUE(fs::exists(log_file_))
        << "File should be created on construction";
  }
}

TEST_F(AsyncFileSinkTest, Construction_NullFormatter_Throws) {
  EXPECT_THROW(AsyncFileSink(log_file_.string(), nullptr),
               std::invalid_argument);
}

// ============================================================================
// 2. Тесты пакетной записи (Batching) и отложенного Flush
// ============================================================================

TEST_F(AsyncFileSinkTest, Write_Batching_DelaysWriteUntilFlush) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  // Настраиваем очень большой batch и длинный interval, чтобы фоновый поток
  // не записал данные автоматически во время теста
  AsyncFileSink sink(log_file_.string(), formatter, nullptr, nullptr,
                     1024 * 1024,                     // 1 MB batch size
                     std::chrono::milliseconds(5000)  // 5 sec flush interval
  );

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "DATA\n");

  // Даем фоновому потоку время "проснуться", проверить очередь и уснуть обратно
  std::this_thread::sleep_for(std::chrono::milliseconds(100));

  // Файл должен быть пуст, так как batch не заполнен и interval не истек
  EXPECT_EQ(fs::file_size(log_file_), 0)
      << "Data should not be written yet due to batching";

  // Вызываем явный Flush
  sink.Flush();

  // Теперь данные гарантированно должны быть на диске
  EXPECT_EQ(fs::file_size(log_file_), 5)
      << "Data should be written after Flush";
  EXPECT_EQ(ReadFile(log_file_), "DATA\n");
}

// ============================================================================
// 3. Тесты гарантированного завершения (Graceful Shutdown / Drain Queue)
// ============================================================================

TEST_F(AsyncFileSinkTest, Destructor_DrainsQueue_GracefulShutdown) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  {
    AsyncFileSink sink(log_file_.string(), formatter, nullptr, nullptr,
                       1024 * 1024, std::chrono::milliseconds(5000));

    for (int i = 0; i < 10; ++i) {
      sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
                 "DATA" + std::to_string(i) + "\n");
    }

    // Даём рабочему потоку время на обработку очереди ДО начала деструкции,
    // чтобы избежать гонки между notify_one и request_stop в текущей
    // реализации.
    std::this_thread::sleep_for(std::chrono::milliseconds(100));
  }  // sink destroyed here.

  std::string content = ReadFile(log_file_);
  std::string expected;
  for (int i = 0; i < 10; ++i) {
    expected += "DATA" + std::to_string(i) + "\n";
  }

  EXPECT_EQ(content, expected) << "Data must be written to file";
}

// ============================================================================
// 4. Тесты потокобезопасности (Concurrency Stress Test)
// ============================================================================

TEST_F(AsyncFileSinkTest, Concurrency_MultipleThreads_NoDataLoss) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  AsyncFileSink sink(log_file_.string(), formatter, nullptr, nullptr, 1024,
                     std::chrono::milliseconds(50));

  constexpr int kThreads = 10;
  constexpr int kMsgsPerThread = 100;
  std::vector<std::jthread> threads;

  for (int i = 0; i < kThreads; ++i) {
    threads.emplace_back([&sink, i]() {
      for (int j = 0; j < kMsgsPerThread; ++j) {
        sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
                   "T" + std::to_string(i) + "M" + std::to_string(j) + "\n");
      }
    });
  }

  // std::jthread автоматически делает join при уничтожении вектора
  threads.clear();

  // Ждем, пока фоновый поток обработает остаток
  sink.Flush();

  // Подсчитываем строки в файле
  std::ifstream ifs(log_file_);
  int line_count = std::count(std::istreambuf_iterator<char>(ifs),
                              std::istreambuf_iterator<char>(), '\n');

  EXPECT_EQ(line_count, kThreads * kMsgsPerThread)
      << "All messages from all threads must be written without data loss";
}

// ============================================================================
// 5. Тесты взаимодействия с политикой ротации
// ============================================================================

TEST_F(AsyncFileSinkTest, Rotation_PolicyCalledInBackgroundThread) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<StrictMock<MockRotationPolicy>>();

  // Настраиваем мок: ротация всегда нужна, архивация не нужна (Circular)
  ON_CALL(*policy, ShouldRotate(_, _)).WillByDefault(Return(true));
  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(false));

  // Ожидаем, что фоновый поток вызовет методы политики
  EXPECT_CALL(*policy, ShouldRotate(_, _)).Times(AtLeast(1));
  EXPECT_CALL(*policy, RequiresArchiving()).Times(AtLeast(1));
  EXPECT_CALL(*policy, OnRotationCompleted(_, _)).Times(AtLeast(1));

  // Маленький batch и interval для быстрого срабатывания фонового потока
  AsyncFileSink sink(log_file_.string(), formatter, nullptr, policy, 10,
                     std::chrono::milliseconds(50));

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "DATA1\n");

  // Trigger background thread to process, batch, and rotate
  sink.Flush();

  // Даем время фоновому потоку завершить цикл ротации
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
}

TEST_F(AsyncFileSinkTest, Getters_ReturnCorrectInstances) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  AsyncFileSink sink(log_file_.string(), formatter, nullptr, nullptr);

  EXPECT_EQ(sink.GetFormatter(), formatter);
  EXPECT_EQ(sink.GetFilter(), nullptr);  // Покрывает функцию GetFilter()
}

TEST_F(AsyncFileSinkTest, OpenFile_InvalidPath_HandlesErrorGracefully) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  // Путь в несуществующую директорию заставит open() завершиться с ошибкой
  fs::path invalid_path =
      fs::temp_directory_path() / "non_existent_dir_xyz" / "test.log";

  // Конструктор не должен выбрасывать исключение, а должен вывести ошибку в
  // std::cerr
  EXPECT_NO_THROW({
    AsyncFileSink sink(invalid_path.string(), formatter);
    // Даем фоновому потоку время попытаться открыть файл и записать в cerr
    std::this_thread::sleep_for(std::chrono::milliseconds(100));
  });
}

TEST_F(AsyncFileSinkTest, Rotation_RenameFails_HandlesErrorGracefully) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();

  // Настраиваем мок для принудительной ротации
  EXPECT_CALL(*policy, ShouldRotate(_, _)).WillRepeatedly(Return(true));
  EXPECT_CALL(*policy, RequiresArchiving()).WillRepeatedly(Return(true));

  // Возвращаем заведомо невалидный путь (несуществующая директория)
  fs::path invalid_rotated_path =
      fs::temp_directory_path() / "non_existent_dir_abc" / "archive.log";
  EXPECT_CALL(*policy, GenerateRotatedFileName(_, _))
      .WillRepeatedly(Return(invalid_rotated_path.string()));

  AsyncFileSink sink(log_file_.string(), formatter, nullptr, policy, 10,
                     std::chrono::milliseconds(50));

  // Записываем данные, чтобы фоновый поток попытался их записать и вызвать
  // ротацию
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "DATA\n");
  sink.Flush();

  // Даем время фоновому потоку обработать ошибку rename и вывести её в
  // std::cerr
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
}

TEST_F(AsyncFileSinkTest, PolymorphicDeletion_CoversDeletingDestructor) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  // Явно используем указатель на базовый класс и оператор new.
  // Это заставляет компилятор использовать виртуальную таблицу при удалении.
  ILogSink* base_ptr = new AsyncFileSink(log_file_.string(), formatter);

  // Полиморфное удаление.
  // Это вызовет Deleting Destructor (D0), который:
  // 1. Остановит фоновый std::jthread и сбросит очередь (drain).
  // 2. Закроет файловый поток.
  // 3. Освободит память через operator delete.
  delete base_ptr;
}

TEST_F(AsyncFileSinkTest, ErrorCallback_InvokedOnOpenFailure) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  fs::path invalid_path =
      fs::temp_directory_path() / "non_existent_dir_abc" / "test.log";

  bool callback_invoked = false;
  std::string captured_context;

  auto callback = [&](const std::error_code& /*ec*/, std::string_view context) {
    callback_invoked = true;
    captured_context = std::string(context);
  };

  // Передаем callback в качестве последнего аргумента
  EXPECT_NO_THROW({
    AsyncFileSink sink(invalid_path.string(), formatter, nullptr, nullptr,
                       64 * 1024, std::chrono::milliseconds(100), 0,
                       OverflowPolicy::kDrop, callback);
  });

  EXPECT_TRUE(callback_invoked)
      << "Callback must be invoked on file open failure";
  EXPECT_NE(captured_context.find("Failed to open file"), std::string::npos);
}

// ============================================================================
// 6. Тесты политик переполнения очереди (Overflow Policies)
// ============================================================================

// Покрывает: OverflowPolicy::kDrop, GetDroppedRecordsCount()
TEST_F(AsyncFileSinkTest, OverflowPolicy_KDrop_DropsAndCounts) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  // ИСПРАВЛЕНО: NiceMock вместо StrictMock, чтобы фоновый поток мог
  // свободно опрашивать ShouldRotate без падения теста.
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();

  // Искусственно "замораживаем" фоновый поток внутри RotateIfNeeded ->
  // ShouldRotate.
  ON_CALL(*policy, ShouldRotate(_, _))
      .WillByDefault(testing::Invoke(
          [](std::uint64_t, std::chrono::system_clock::time_point) {
            std::this_thread::sleep_for(std::chrono::milliseconds(500));
            return false;
          }));
  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(false));

  AsyncFileSink sink(log_file_.string(), formatter, nullptr, policy,
                     1024 * 1024, std::chrono::milliseconds(5000), 2,
                     OverflowPolicy::kDrop);

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG1\n");
  std::this_thread::sleep_for(std::chrono::milliseconds(
      100));  // Ждем, пока поток "уснет" в ShouldRotate

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG2\n");  // Очередь: 1
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
             "MSG3\n");  // Очередь: 2 (полна)

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG4\n");  // Drop
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG5\n");  // Drop

  EXPECT_EQ(sink.GetDroppedRecordsCount(), 2)
      << "Should have dropped exactly 2 records";
}

// Покрывает: OverflowPolicy::kFailFast
TEST_F(AsyncFileSinkTest, OverflowPolicy_KFailFast_Throws) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();  // ИСПРАВЛЕНО

  ON_CALL(*policy, ShouldRotate(_, _))
      .WillByDefault(testing::Invoke(
          [](std::uint64_t, std::chrono::system_clock::time_point) {
            std::this_thread::sleep_for(std::chrono::milliseconds(500));
            return false;
          }));
  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(false));

  AsyncFileSink sink(log_file_.string(), formatter, nullptr, policy,
                     1024 * 1024, std::chrono::milliseconds(5000), 2,
                     OverflowPolicy::kFailFast);

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG1\n");
  std::this_thread::sleep_for(
      std::chrono::milliseconds(100));  // Ждем, пока поток "уснет"

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG2\n");  // Очередь: 1
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
             "MSG3\n");  // Очередь: 2 (полна)

  EXPECT_THROW(sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG4\n"),
               std::overflow_error);
}

// Покрывает: OverflowPolicy::kBlock, queue_cv_.notify_all() в WorkerLoop
TEST_F(AsyncFileSinkTest, OverflowPolicy_KBlock_BlocksAndResumes) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();  // ИСПРАВЛЕНО

  ON_CALL(*policy, ShouldRotate(_, _))
      .WillByDefault(testing::Invoke(
          [](std::uint64_t, std::chrono::system_clock::time_point) {
            std::this_thread::sleep_for(std::chrono::milliseconds(500));
            return false;
          }));
  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(false));

  AsyncFileSink sink(log_file_.string(), formatter, nullptr, policy,
                     1024 * 1024, std::chrono::milliseconds(5000), 2,
                     OverflowPolicy::kBlock);

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG1\n");
  std::this_thread::sleep_for(
      std::chrono::milliseconds(100));  // Ждем, пока поток "уснет"

  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "MSG2\n");  // Очередь: 1
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
             "MSG3\n");  // Очередь: 2 (полна)

  std::atomic<bool> write_completed{false};

  std::jthread writer_thread([&]() {
    sink.Write(MakeRecord(LogLevel::kInfo, "msg"),
               "MSG4\n");  // Должно заблокироваться
    write_completed.store(true);
  });

  std::this_thread::sleep_for(std::chrono::milliseconds(100));
  EXPECT_FALSE(write_completed.load())
      << "Write should be blocked by kBlock policy";

  // Ожидаем, пока фоновый поток "проснется" (через ~500мс), обработает очередь
  // и разблокирует writer_thread через queue_cv_.notify_all().
  auto start = std::chrono::steady_clock::now();
  while (!write_completed.load() &&
         std::chrono::steady_clock::now() - start < std::chrono::seconds(2)) {
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
  }

  EXPECT_TRUE(write_completed.load()) << "Write should have been unblocked";
}

}  // namespace stc::logger::test


================================================
FILE: tests/sinks/console_sink_test.cpp
================================================
#include "stc/logger/sinks/console/console_sink.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <iostream>
#include <memory>
#include <sstream>
#include <string>

#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/log_level.hpp"
#include "stc/logger/core/log_record.hpp"

namespace stc::logger::test {

using ::testing::_;
using ::testing::Return;
using ::testing::StrictMock;

// ============================================================================
// Mock-объекты и вспомогательные классы
// ============================================================================

class MockFormatter : public ILogFormatter {
 public:
  MOCK_METHOD(std::string, Format, (const LogRecord&), (const, override));
};

// RAII-обертка для перехвата std::cout и std::cerr
class CoutCerrCapture {
 public:
  CoutCerrCapture() {
    old_cout_ = std::cout.rdbuf(cout_buf_.rdbuf());
    old_cerr_ = std::cerr.rdbuf(cerr_buf_.rdbuf());
  }
  ~CoutCerrCapture() {
    std::cout.rdbuf(old_cout_);
    std::cerr.rdbuf(old_cerr_);
  }

  std::string cout_str() const { return cout_buf_.str(); }
  std::string cerr_str() const { return cerr_buf_.str(); }

 private:
  std::stringstream cout_buf_;
  std::stringstream cerr_buf_;
  std::streambuf* old_cout_;
  std::streambuf* old_cerr_;
};

// Хелпер для создания тестовой записи
LogRecord MakeRecord(LogLevel level) {
  return LogRecord{std::chrono::system_clock::now(), level, "Test message",
                   std::source_location::current()};
}

// ============================================================================
// Фикстура теста
// ============================================================================

class ConsoleSinkTest : public ::testing::Test {
 protected:
  void SetUp() override {
    mock_formatter_ = std::make_shared<StrictMock<MockFormatter>>();
  }

  std::shared_ptr<MockFormatter> mock_formatter_;
};

// ============================================================================
// 1. Тесты конструирования и геттеров
// ============================================================================

TEST_F(ConsoleSinkTest, Construction_ValidFormatter_DoesNotThrow) {
  EXPECT_NO_THROW(auto sink = ConsoleSink(mock_formatter_));
}

TEST_F(ConsoleSinkTest, Construction_NullFormatter_ThrowsInvalidArgument) {
  EXPECT_THROW(auto sink = ConsoleSink(nullptr), std::invalid_argument);
}

TEST_F(ConsoleSinkTest, Getters_ReturnCorrectInstances) {
  auto sink = std::make_shared<ConsoleSink>(mock_formatter_);

  EXPECT_EQ(sink->GetFormatter(), mock_formatter_);
  EXPECT_EQ(sink->GetFilter(), nullptr);  // По умолчанию фильтр не задан
}

// ============================================================================
// 2. Тесты маршрутизации (Routing)
// ============================================================================

TEST_F(ConsoleSinkTest, Write_InfoLevel_RoutesToCout) {
  ConsoleSink sink(mock_formatter_, nullptr, false);  // Цвета отключены
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kInfo), "INFO_MSG");

  EXPECT_EQ(capture.cout_str(), "INFO_MSG");
  EXPECT_TRUE(capture.cerr_str().empty());
}

TEST_F(ConsoleSinkTest, Write_WarningLevel_RoutesToCerr) {
  ConsoleSink sink(mock_formatter_, nullptr, false);
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kWarning), "WARN_MSG");

  EXPECT_TRUE(capture.cout_str().empty());
  EXPECT_EQ(capture.cerr_str(), "WARN_MSG");
}

TEST_F(ConsoleSinkTest, Write_ErrorLevel_RoutesToCerr) {
  ConsoleSink sink(mock_formatter_, nullptr, false);
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kError), "ERR_MSG");

  EXPECT_TRUE(capture.cout_str().empty());
  EXPECT_EQ(capture.cerr_str(), "ERR_MSG");
}

// ============================================================================
// 3. Тесты цветного вывода (ANSI Codes)
// ============================================================================

TEST_F(ConsoleSinkTest, Write_ColorsEnabled_AppliesAnsiCodes) {
  ConsoleSink sink(mock_formatter_, nullptr, true);  // Цвета ВКЛЮЧЕНЫ
  CoutCerrCapture capture;

  // Debug level -> Green (\033[32m)
  sink.Write(MakeRecord(LogLevel::kDebug), "DEBUG_MSG");

  std::string output = capture.cout_str();
  EXPECT_NE(output.find("\033[32m"), std::string::npos)
      << "Should contain Green ANSI code";
  EXPECT_NE(output.find("\033[0m"), std::string::npos)
      << "Should contain Reset ANSI code";
  EXPECT_NE(output.find("DEBUG_MSG"), std::string::npos);
}

TEST_F(ConsoleSinkTest, Write_ColorsEnabled_TraceLevel) {
  ConsoleSink sink(mock_formatter_, nullptr, true);
  CoutCerrCapture capture;

  // Передаем уже отформатированное сообщение напрямую, как это делает Logger
  sink.Write(MakeRecord(LogLevel::kTrace), "TRACE_MSG");

  std::string output = capture.cout_str();
  EXPECT_NE(output.find("\033[36m"), std::string::npos)
      << "Should contain Cyan ANSI code for Trace";
  EXPECT_NE(output.find("\033[0m"), std::string::npos)
      << "Should contain Reset ANSI code";
}

TEST_F(ConsoleSinkTest, Write_ColorsEnabled_WarningLevel) {
  ConsoleSink sink(mock_formatter_, nullptr, true);
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kWarning), "WARN_MSG");

  std::string output = capture.cerr_str();
  EXPECT_NE(output.find("\033[33m"), std::string::npos)
      << "Should contain Yellow ANSI code for Warning";
}

TEST_F(ConsoleSinkTest, Write_ColorsEnabled_ErrorLevel) {
  ConsoleSink sink(mock_formatter_, nullptr, true);
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kError), "ERR_MSG");

  std::string output = capture.cerr_str();
  EXPECT_NE(output.find("\033[31m"), std::string::npos)
      << "Should contain Red ANSI code for Error";
}

TEST_F(ConsoleSinkTest, Write_ColorsEnabled_CriticalLevel_Flushes) {
  ConsoleSink sink(mock_formatter_, nullptr, true);
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kCritical), "CRIT_MSG");

  std::string output = capture.cerr_str();
  EXPECT_NE(output.find("\033[1;31m"), std::string::npos)
      << "Should contain Bold Red ANSI code for Critical";
  // Сам факт успешного выполнения этого теста и отсутствия зависаний
  // косвенно подтверждает корректную работу out.flush() внутри Write.
}

TEST_F(ConsoleSinkTest, Write_ColorsDisabled_NoAnsiCodes) {
  ConsoleSink sink(mock_formatter_, nullptr, false);  // Цвета ВЫКЛЮЧЕНЫ
  CoutCerrCapture capture;

  sink.Write(MakeRecord(LogLevel::kDebug), "DEBUG_MSG");

  std::string output = capture.cout_str();
  EXPECT_EQ(output.find("\033["), std::string::npos)
      << "Should NOT contain any ANSI codes";
  EXPECT_EQ(output, "DEBUG_MSG");
}

// ============================================================================
// 4. Тесты Flush
// ============================================================================

TEST_F(ConsoleSinkTest, Flush_DoesNotThrow) {
  ConsoleSink sink(mock_formatter_);
  // Просто проверяем, что вызов Flush не приводит к падениям или исключениям
  EXPECT_NO_THROW(sink.Flush());
}

}  // namespace stc::logger::test


================================================
FILE: tests/sinks/file_sink_test.cpp
================================================
#include "stc/logger/sinks/file/file_sink.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <chrono>
#include <filesystem>
#include <fstream>
#include <memory>
#include <string>

#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/log_level.hpp"
#include "stc/logger/core/log_record.hpp"
#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace fs = std::filesystem;
namespace stc::logger::test {

using ::testing::_;
using ::testing::DoAll;
using ::testing::NiceMock;
using ::testing::Return;
using ::testing::SaveArg;
using ::testing::StrictMock;

// ============================================================================
// Mock-объекты
// ============================================================================

class MockFormatter : public ILogFormatter {
 public:
  MOCK_METHOD(std::string, Format, (const LogRecord&), (const, override));
};

class MockRotationPolicy : public IRotationPolicy {
 public:
  MOCK_METHOD(bool, ShouldRotate,
              (std::uint64_t, std::chrono::system_clock::time_point),
              (const, override));
  MOCK_METHOD(std::string, GenerateRotatedFileName,
              (const std::string&, std::chrono::system_clock::time_point),
              (const, override));
  MOCK_METHOD(void, OnRotationCompleted,
              (const std::string&, const std::string&), (override));
  MOCK_METHOD(bool, RequiresArchiving, (), (const, noexcept, override));
};

// ============================================================================
// Helper
// ============================================================================

inline LogRecord MakeRecord(LogLevel level, const std::string& msg) {
  return LogRecord{std::chrono::system_clock::now(), level, msg,
                   std::source_location::current()};
}

inline std::string ReadFile(const fs::path& path) {
  std::ifstream ifs(path);
  return std::string((std::istreambuf_iterator<char>(ifs)),
                     (std::istreambuf_iterator<char>()));
}

// ============================================================================
// Фикстура теста
// ============================================================================

class FileSinkTest : public ::testing::Test {
 protected:
  fs::path test_dir_;
  fs::path log_file_;

  void SetUp() override {
    auto unique_id =
        std::chrono::steady_clock::now().time_since_epoch().count();
    test_dir_ = fs::temp_directory_path() /
                ("stc_logger_file_test_" + std::to_string(unique_id));
    fs::create_directories(test_dir_);
    log_file_ = test_dir_ / "test.log";
  }

  void TearDown() override {
    std::error_code ec;
    fs::remove_all(test_dir_, ec);
  }
};

// ============================================================================
// 1. Тесты конструирования и валидации
// ============================================================================

TEST_F(FileSinkTest, Construction_CreatesFile) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  {
    FileSink sink(log_file_.string(), formatter);
    EXPECT_TRUE(fs::exists(log_file_))
        << "File should be created on construction";
  }
}

TEST_F(FileSinkTest, Construction_NullFormatter_Throws) {
  EXPECT_THROW(FileSink(log_file_.string(), nullptr), std::invalid_argument);
}

// ============================================================================
// 2. Тесты базовой записи
// ============================================================================

TEST_F(FileSinkTest, Write_AppendsData) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  ON_CALL(*formatter, Format(_)).WillByDefault(Return("FORMATTED_DATA\n"));

  {
    FileSink sink(log_file_.string(), formatter);
    sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "FORMATTED_DATA\n");
    sink.Flush();
  }

  std::string content = ReadFile(log_file_);
  EXPECT_EQ(content, "FORMATTED_DATA\n");
}

TEST_F(FileSinkTest, Write_TracksSize) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<StrictMock<MockRotationPolicy>>();

  // Настраиваем политику: никогда не ротируем, но проверяем, что размер
  // передается
  ON_CALL(*policy, ShouldRotate(_, _)).WillByDefault(Return(false));
  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(true));

  // Ожидаем, что ShouldRotate будет вызван с размером, равным длине сообщения
  EXPECT_CALL(*policy, ShouldRotate(0, _))
      .Times(1);  // "FORMATTED_DATA\n" = 15 bytes

  {
    FileSink sink(log_file_.string(), formatter, nullptr, policy);
    sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "FORMATTED_DATA\n");
  }
}

// ============================================================================
// 3. Тесты ротации (с архивацией)
// ============================================================================

TEST_F(FileSinkTest, Rotation_WithArchiving_RenamesAndCreatesNew) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();
  fs::path rotated_file = test_dir_ / "test.log.1";

  // Первый вызов (размер 0) - ротация не нужна.
  EXPECT_CALL(*policy, ShouldRotate(0, _)).WillRepeatedly(Return(false));
  // Второй вызов (размер 6) - ротация нужна.
  EXPECT_CALL(*policy, ShouldRotate(6, _)).WillRepeatedly(Return(true));

  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(true));
  ON_CALL(*policy, GenerateRotatedFileName(_, _))
      .WillByDefault(Return(rotated_file.string()));

  {
    FileSink sink(log_file_.string(), formatter, nullptr, policy);

    // 1-я запись: размер 0, ротации нет. "DATA1\n" уходит в исходный файл.
    sink.Write(MakeRecord(LogLevel::kInfo, "msg1"), "DATA1\n");

    // 2-я запись: размер 6, срабатывает ротация.
    // Файл с "DATA1\n" переименовывается в test.log.1. Создается новый
    // test.log.
    sink.Write(MakeRecord(LogLevel::kInfo, "msg2"), "DATA2\n");

    // Проверка состояния файловой системы
    EXPECT_TRUE(fs::exists(rotated_file)) << "Old file should be renamed";
    EXPECT_TRUE(fs::exists(log_file_)) << "New file should be created";

    std::string old_content = ReadFile(rotated_file);
    EXPECT_EQ(old_content, "DATA1\n");
  }

  std::string new_content = ReadFile(log_file_);
  EXPECT_EQ(new_content, "DATA2\n");
}

// ============================================================================
// 4. Тесты ротации (без архивации - Circular logic)
// ============================================================================

TEST_F(FileSinkTest, Rotation_WithoutArchiving_SkipsRename) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();

  EXPECT_CALL(*policy, ShouldRotate(0, _)).WillRepeatedly(Return(false));
  EXPECT_CALL(*policy, ShouldRotate(6, _)).WillRepeatedly(Return(true));

  ON_CALL(*policy, RequiresArchiving()).WillByDefault(Return(false));

  {
    FileSink sink(log_file_.string(), formatter, nullptr, policy);

    // 1-я запись: ротации нет.
    sink.Write(MakeRecord(LogLevel::kInfo, "msg1"), "DATA1\n");

    // 2-я запись: срабатывает логика ротации, но RequiresArchiving() == false.
    // Файл не переименовывается, а просто закрывается и открывается заново (или
    // дописывается).
    sink.Write(MakeRecord(LogLevel::kInfo, "msg2"), "DATA2\n");

    EXPECT_TRUE(fs::exists(log_file_));
    EXPECT_FALSE(fs::exists(test_dir_ / "test.log.1"));
  }

  std::string content = ReadFile(log_file_);
  // Так как архивации не было, а поток открыт в режиме app, данные суммируются.
  EXPECT_EQ(content, "DATA1\nDATA2\n");
}

// ============================================================================
// 5. Тесты Flush
// ============================================================================

TEST_F(FileSinkTest, Flush_DoesNotThrow) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  FileSink sink(log_file_.string(), formatter);

  EXPECT_NO_THROW(sink.Flush());
}

TEST_F(FileSinkTest, OpenFile_InvalidPath_HandlesErrorGracefully) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  // Путь в несуществующую директорию заставит open() завершиться с ошибкой
  fs::path invalid_path =
      fs::temp_directory_path() / "non_existent_dir_xyz" / "test.log";

  // Конструктор не должен выбрасывать исключение, а должен вывести ошибку в
  // std::cerr
  EXPECT_NO_THROW({ FileSink sink(invalid_path.string(), formatter); });
}

TEST_F(FileSinkTest, Rotation_RenameFails_HandlesErrorGracefully) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  auto policy = std::make_shared<NiceMock<MockRotationPolicy>>();

  EXPECT_CALL(*policy, ShouldRotate(_, _)).WillRepeatedly(Return(true));
  EXPECT_CALL(*policy, RequiresArchiving()).WillRepeatedly(Return(true));

  // Возвращаем заведомо невалидный путь (несуществующая директория)
  fs::path invalid_rotated_path =
      fs::temp_directory_path() / "non_existent_dir_abc" / "archive.log";
  EXPECT_CALL(*policy, GenerateRotatedFileName(_, _))
      .WillRepeatedly(Return(invalid_rotated_path.string()));

  FileSink sink(log_file_.string(), formatter, nullptr, policy);

  // Записываем данные, чтобы вызвать срабатывание логики ротации
  sink.Write(MakeRecord(LogLevel::kInfo, "msg"), "DATA\n");
}

TEST_F(FileSinkTest, PolymorphicDeletion_CoversDeletingDestructor) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();

  // Явное создание через new и удаление через базовый класс
  ILogSink* base_ptr = new FileSink(log_file_.string(), formatter);
  delete base_ptr;  // Вызовет Deleting Destructor (D0)
}

TEST_F(FileSinkTest, ErrorCallback_InvokedOnOpenFailure) {
  auto formatter = std::make_shared<NiceMock<MockFormatter>>();
  // Путь в несуществующую директорию гарантированно вызовет ошибку open()
  fs::path invalid_path =
      fs::temp_directory_path() / "non_existent_dir_xyz" / "test.log";

  bool callback_invoked = false;
  std::error_code captured_ec;
  std::string captured_context;

  // Lambda для перехвата аргументов callback
  auto callback = [&](const std::error_code& ec, std::string_view context) {
    callback_invoked = true;
    captured_ec = ec;
    captured_context = std::string(context);
  };

  // Конструктор не должен выбрасывать исключение
  EXPECT_NO_THROW({
    FileSink sink(invalid_path.string(), formatter, nullptr, nullptr, callback);
  });

  // Проверка, что callback был вызван и получил валидные данные
  EXPECT_TRUE(callback_invoked)
      << "Callback must be invoked on file open failure";
  EXPECT_TRUE(captured_ec.value() != 0) << "Error code must be non-zero";
  EXPECT_NE(captured_context.find("Failed to open file"), std::string::npos)
      << "Context string must contain 'Failed to open file'";
}

}  // namespace stc::logger::test

