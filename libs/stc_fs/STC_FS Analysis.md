# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/libs/stc_fs
Files analyzed: 62

Estimated tokens: 60.7k

## Directory Structure

Directory structure:
└── stc_fs/
    ├── README.md
    ├── CMakeLists.txt
    ├── Doxyfile
    ├── docs/
    │   ├── classes/
    │   │   ├── DirectoryMonitor.dox
    │   │   ├── IDirectoryMonitor.dox
    │   │   ├── IFileSystemSystemCalls.dox
    │   │   ├── InotifyMonitor.dox
    │   │   ├── NativeInotifySystemCalls.dox
    │   │   └── PollingMonitor.dox
    │   ├── enumerations/
    │   │   └── enum_directory_monitor_strategy.dox
    │   ├── examples/
    │   │   ├── example_basic_usage.dox
    │   │   ├── example_error_handling.dox
    │   │   └── example_testing_with_mocks.dox
    │   ├── functions/
    │   │   ├── func_directory_monitor_create.dox
    │   │   ├── func_directory_monitor_create_with_strategy.dox
    │   │   ├── func_idirectory_monitor_destructor.dox
    │   │   ├── func_idirectory_monitor_start.dox
    │   │   ├── func_idirectory_monitor_stop.dox
    │   │   ├── func_ifile_system_system_calls_addwatch.dox
    │   │   ├── func_ifile_system_system_calls_close.dox
    │   │   ├── func_ifile_system_system_calls_init.dox
    │   │   ├── func_ifile_system_system_calls_read.dox
    │   │   ├── func_ifile_system_system_calls_removewatch.dox
    │   │   ├── func_ifile_system_system_calls_statfs.dox
    │   │   ├── func_inotify_monitor_constructor.dox
    │   │   ├── func_inotify_monitor_destructor.dox
    │   │   ├── func_inotify_monitor_get_exception.dox
    │   │   ├── func_inotify_monitor_start.dox
    │   │   ├── func_inotify_monitor_stop.dox
    │   │   ├── func_nativeinotify_system_calls_addwatch.dox
    │   │   ├── func_nativeinotify_system_calls_close.dox
    │   │   ├── func_nativeinotify_system_calls_destructor.dox
    │   │   ├── func_nativeinotify_system_calls_init.dox
    │   │   ├── func_nativeinotify_system_calls_read.dox
    │   │   ├── func_nativeinotify_system_calls_removewatch.dox
    │   │   ├── func_nativeinotify_system_calls_statfs.dox
    │   │   ├── func_polling_monitor_constructor.dox
    │   │   ├── func_polling_monitor_destructor.dox
    │   │   ├── func_polling_monitor_get_exception.dox
    │   │   ├── func_polling_monitor_run.dox
    │   │   ├── func_polling_monitor_start.dox
    │   │   ├── func_polling_monitor_stop.dox
    │   │   └── IFileSystemSystemCalls_destructor.dox
    │   ├── groups/
    │   │   └── group_fs.dox
    │   └── pages/
    │       ├── page_architecture.dox
    │       ├── page_build_system.dox
    │       └── page_testing.dox
    ├── include/
    │   └── stc/
    │       └── fs/
    │           ├── directory_monitor.hpp
    │           ├── i_directory_monitor.hpp
    │           └── i_file_system_system_calls.hpp
    ├── src/
    │   ├── directory_monitor.cpp
    │   ├── inotify_monitor.cpp
    │   ├── inotify_monitor.hpp
    │   ├── native_inotify_system_calls.cpp
    │   ├── native_inotify_system_calls.hpp
    │   ├── polling_monitor.cpp
    │   └── polling_monitor.hpp
    └── tests/
        ├── CMakeLists.txt
        ├── directory_monitor_test.cpp
        ├── inotify_monitor_test.cpp
        ├── mock_system_calls.hpp
        └── polling_monitor_test.cpp


## Files Content

================================================
FILE: README.md
================================================
[Empty file]


================================================
FILE: CMakeLists.txt
================================================
cmake_minimum_required(VERSION 3.20)
project(stc_fs VERSION 1.0.0 LANGUAGES CXX)

# ==============================================================================
# Глобальные настройки и стандарт C++20
# ==============================================================================
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Опции для специализированных сборок
option(STC_FS_ENABLE_COVERAGE "Enable code coverage flags (--coverage)" OFF)
option(STC_FS_ENABLE_SANITIZERS "Enable Address and UndefinedBehavior Sanitizers" OFF)
option(STC_FS_BUILD_TESTS "Build unit tests for stc_fs" ON)

# ==============================================================================
# Определение цели библиотеки
# ==============================================================================
set(STC_FS_SOURCES
    src/directory_monitor.cpp
    src/inotify_monitor.cpp
    src/polling_monitor.cpp
    src/native_inotify_system_calls.cpp
)

add_library(stc_fs STATIC ${STC_FS_SOURCES})
add_library(stc::fs ALIAS stc_fs)

# ==============================================================================
# Применение флагов специализированных сборок
# ==============================================================================
if(STC_FS_ENABLE_COVERAGE)
    target_compile_options(stc_fs PRIVATE --coverage -O0 -g -fprofile-arcs -ftest-coverage)
    target_link_options(stc_fs PUBLIC --coverage)
endif()

if(STC_FS_ENABLE_SANITIZERS)
    target_compile_options(stc_fs PRIVATE -fsanitize=address,undefined -fno-omit-frame-pointer -O0 -g)
    target_link_options(stc_fs PUBLIC -fsanitize=address,undefined)
endif()

# ==============================================================================
# Директории включения и зависимости
# ==============================================================================
target_include_directories(stc_fs
    PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<INSTALL_INTERFACE:include>
)

# stc::fs использует только стандартную библиотеку C++20 и системные вызовы POSIX.
# Явная линковка с pthread не требуется при использовании C++20 std::thread/jthread.

# ==============================================================================
# Конфигурация тестирования (Google Test)
# ==============================================================================
if(STC_FS_BUILD_TESTS)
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
install(TARGETS stc_fs
    EXPORT stc_fs_targets
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)
install(DIRECTORY include/stc
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)
install(EXPORT stc_fs_targets
    FILE stc_fs_targets.cmake
    NAMESPACE stc::
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/stc_fs
)

# ==============================================================================
# Сбор списка исходных файлов для линтеров
# ==============================================================================
if(STC_FS_BUILD_TESTS)
    file(GLOB_RECURSE STC_FS_LINT_FILES
        ${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp
        ${CMAKE_CURRENT_SOURCE_DIR}/include/stc/fs/*.hpp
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
        COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_FS_LINT_FILES}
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
        ${STC_FS_LINT_FILES}
        COMMENT "Running cppcheck static analysis..."
    )
endif()

add_custom_target(linter-test
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: clang-format ==="
    COMMAND ${CLANG_FORMAT_BIN} --style=Google --dry-run --Werror ${STC_FS_LINT_FILES}
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: cppcheck ==="
    COMMAND ${CPPCHECK_BIN} --enable=warning,style,performance,portability --std=c++20 --error-exitcode=1 --inline-suppr -i${CMAKE_CURRENT_BINARY_DIR} ${STC_FS_LINT_FILES}
    COMMENT "=== Running linter checks sequentially ==="
)

# ==============================================================================
# 2. UNIT-TEST (Сборка с покрытием и запуск)
# ==============================================================================
add_custom_target(unit-test
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/coverage_build
        -DSTC_FS_ENABLE_COVERAGE=ON -DSTC_FS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --target stc_fs_test
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/coverage_build --output-on-failure
    COMMENT "=== Building with coverage and running Unit Tests ==="
)

# ==============================================================================
# 3. MEM-TEST (Sanitizers + Valgrind)
# ==============================================================================
find_program(VALGRIND_BIN valgrind)

add_custom_target(mem-test
    # --- Этап 1: Sanitizers ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 1: Running Sanitizers [ASan/UBSan] ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build
        -DSTC_FS_ENABLE_SANITIZERS=ON -DSTC_FS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --target stc_fs_test
    COMMAND ${CMAKE_CTEST_COMMAND} --test-dir ${CMAKE_CURRENT_BINARY_DIR}/sanitizer_build --output-on-failure
    
    # --- Этап 2: Valgrind ---
    COMMAND ${CMAKE_COMMAND} -E echo "=== Phase 2: Running Valgrind ==="
    COMMAND ${CMAKE_COMMAND} -E make_directory ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
    COMMAND ${CMAKE_COMMAND} -S ${CMAKE_CURRENT_SOURCE_DIR} -B ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build
        -DSTC_FS_BUILD_TESTS=ON -DCMAKE_BUILD_TYPE=Debug
    COMMAND ${CMAKE_COMMAND} --build ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build --target stc_fs_test
    COMMAND ${VALGRIND_BIN} --leak-check=full --show-leak-kinds=definite,indirect,possible --error-exitcode=1
        ${CMAKE_CURRENT_BINARY_DIR}/valgrind_build/tests/stc_fs_test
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
            '/usr/*' '*/third_party/*' '*/tests/*' '*/gtest/*' '*/include/*' '*/_deps/*'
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

PROJECT_NAME           = "STC: Directory monitor project"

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

EXCLUDE_PATTERNS       = *_test.cpp *_test.hpp mock_system_calls.hpp */build/*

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
FILE: docs/classes/DirectoryMonitor.dox
================================================
[Binary file]


================================================
FILE: docs/classes/IDirectoryMonitor.dox
================================================
[Binary file]


================================================
FILE: docs/classes/IFileSystemSystemCalls.dox
================================================
/**
@class stc::fs::IFileSystemSystemCalls
@ingroup stc_fs
@brief Интерфейс для абстрагирования системных вызовов файловой системы.

Реализует принцип инверсии зависимостей (Dependency Inversion Principle), 
отделяя высокоуровневую логику мониторинга файловой системы от низкоуровневых 
системных вызовов операционной системы.

@par Архитектурное обоснование:
1. @b Тестируемость (Testability): Прямой вызов системных функций ядра делает 
   код нетестируемым без создания реальных файловых систем или эмуляции среды. 
   Инъекция этого интерфейса позволяет использовать Mock-объекты в unit-тестах 
   для симуляции специфичных состояний (исчерпание лимитов дескрипторов, ошибки 
   чтения, специфичные типы файловых систем) без обращения к реальному ядру ОС.
2. @b Изоляция платформенно-зависимого кода: Интерфейс скрывает специфичные для 
   ОС типы данных (дескрипторы, маски событий, структуры метаданных) за общим 
   контрактом. Это теоретически позволяет в будущем реализовать адаптеры для 
   других операционных систем (например, kqueue для BSD или ReadDirectoryChangesW 
   для Windows), не затрагивая высокоуровневую логику мониторов.

@par Требования к реализациям:
1. @b Обработка ошибок: Все методы, возвращающие целочисленные значения (кроме 
   Read), обязаны возвращать 0 или положительный дескриптор/идентификатор при 
   успешном выполнении, и -1 при ошибке. Метод Read обязан возвращать количество 
   прочитанных байт или -1 при ошибке. При возврате -1 реализация обязана 
   корректно установить стандартный код ошибки (errno) для передачи диагностической 
   информации вызывающему коду.
2. @b Управление ресурсами: Реализация не должна неявно захватывать глобальные 
   ресурсы. Все выделенные системные ресурсы (дескрипторы, буферы) должны быть 
   строго привязаны к жизненному циклу объектов, возвращаемых методами Init(), 
   и обязаны освобождаться при вызове Close() или в деструкторе конкретной 
   реализации.
3. @b Потокобезопасность: Методы интерфейса не обязаны быть потокобезопасными 
   сами по себе, если это не продиктовано семантикой базового системного API. 
   Однако, реализация обязана гарантировать, что одновременные вызовы методов 
   для разных дескрипторов не приводят к гонкам данных (data race) во внутреннем 
   состоянии объекта-обертки.
*/


================================================
FILE: docs/classes/InotifyMonitor.dox
================================================
/**
@class stc::fs::InotifyMonitor
@ingroup stc_fs
@private Внутренний класс, инкапсулирующий Linux-специфичную логику.

@details
Реализует интерфейс stc::fs::IDirectoryMonitor, используя подсистему ядра Linux 
inotify для событийного мониторинга файловой системы. Предназначен для использования 
исключительно через фабрику stc::fs::DirectoryMonitor, которая автоматически выбирает 
эту стратегию для локальных файловых систем (ext4, xfs, btrfs).

@par Архитектурное обоснование и гарантии:
1. @b Инкапсуляция и Dependency Injection: Класс является внутренним (@private) и 
   не экспортируется в публичный API. Вся работа с системными вызовами (inotify_init1, 
   inotify_add_watch, read) делегирована интерфейсу stc::fs::IFileSystemSystemCalls. 
   Это позволяет внедрять mock-объекты для модульного тестирования фабрики и монитора 
   без необходимости создания реальных файловых событий или эмуляции среды ядра.
2. @b Потоковая модель и кооперативная остановка: Фоновый поток создается с использованием 
   std::jthread (C++20), что гарантирует автоматическое присоединение (join) в деструкторе 
   и поддержку кооперативной остановки через std::stop_token. Поскольку файловый дескриптор 
   inotify создается с флагом IN_NONBLOCK, операция чтения не блокирует поток навсегда. 
   Вместо этого используется цикл с проверкой флага остановки и короткими задержками 
   (sleep_for), что позволяет потоку корректно и быстро реагировать на запросы Stop() 
   без применения принудительного прерывания (detach/terminate).
3. @b Изоляция исключений (Exception Containment): Фоновый поток не имеет права выбрасывать 
   исключения за свои границы, так как это приведет к вызову std::terminate и аварийному 
   завершению процесса. Все исключения, возникшие в цикле обработки событий (например, 
   критическая ошибка чтения EFAULT), перехватываются на границе потока и сохраняются 
   во внутреннем состоянии. Метод GetException() предоставляет безопасный механизм для 
   вызывающего кода (бизнес-логики) для извлечения и обработки этих фатальных ошибок.
4. @b Строгий откат ресурсов (Rollback) и RAII: Метод Start() реализует строгий порядок 
   выделения ресурсов. Если регистрация наблюдения (AddWatch) завершается с ошибкой после 
   успешной инициализации inotify (Init), метод обязан явно закрыть дескриптор и сбросить 
   состояние, предотвращая утечки. Деструктор класса гарантирует вызов Stop(), обеспечивая 
   полное освобождение дескрипторов и завершение потока даже при неявном уничтожении объекта.
5. @b Обработка частичного чтения и выравнивание: Метод Run() корректно обрабатывает ситуацию, 
   когда системный вызов read() возвращает объем данных, меньший размера буфера (Partial Read). 
   Буфер выделяется с учетом требований выравнивания (alignas) для безопасного приведения 
   указателей к структуре struct inotify_event, что предотвращает неопределенное поведение (UB) 
   при чтении бинарных данных ядра.
*/


================================================
FILE: docs/classes/NativeInotifySystemCalls.dox
================================================
/**
@class stc::fs::NativeInotifySystemCalls
@ingroup stc_fs
@private Внутренний класс, не экспортируемый в публичный API.

@details
Реализует интерфейс stc::fs::IFileSystemSystemCalls путем прямой трансляции вызовов 
в системные функции ядра Linux (inotify_init1, inotify_add_watch, read, inotify_rm_watch, 
close, statfs).

@par Архитектурное обоснование:
1. @b Тонкая обертка (Thin Wrapper): Класс не содержит никакой дополнительной логики, 
   валидации параметров или управления состоянием. Его единственная задача — обеспечить 
   точку инъекции зависимостей (Dependency Injection) для высокоуровневого кода 
   (stc::fs::InotifyMonitor, stc::fs::DirectoryMonitor), позволяя подменять нативные 
   системные вызовы mock-объектами в unit-тестах.
2. @b Отсутствие внутреннего состояния: Класс не захватывает и не владеет системными 
   ресурсами (файловыми дескрипторами, буферами памяти). Все дескрипторы создаются 
   методами Init() и AddWatch(), возвращаются вызывающему коду и освобождаются через 
   методы Close() и RemoveWatch(). Это гарантирует, что жизненный цикл ресурсов 
   полностью контролируется высокоуровневой логикой мониторов.
3. @b Потокобезопасность: Поскольку класс не имеет изменяемого состояния (mutable state), 
   все его методы являются потокобезопасными (thread-safe) по своей природе. Однако 
   вызывающий код обязан гарантировать, что операции с одним и тем же файловым дескриптором 
   (например, одновременные вызовы Read() и Close()) не приводят к гонкам данных (data race) 
   на уровне пользовательского пространства.
4. @b Обработка ошибок: Все методы прозрачно возвращают коды ошибок системных вызовов 
   (значение -1) и не модифицируют глобальную переменную errno. Это позволяет вышестоящему 
   коду корректно формировать диагностические исключения std::system_error на основе 
   актуального значения errno, установленного ядром.

@par Интеграция с тестированием:
Для модульного тестирования фабрики stc::fs::DirectoryMonitor и мониторов используется 
mock-реализация stc::fs::testing::MockFileSystemSystemCalls, которая наследуется от того 
же интерфейса IFileSystemSystemCalls. Это позволяет симулировать ошибки инициализации 
(EMFILE, ENOSPC), сбои чтения (EFAULT) и специфичные типы файловых систем без обращения 
к реальному ядру ОС.
*/


================================================
FILE: docs/classes/PollingMonitor.dox
================================================
[Binary file]


================================================
FILE: docs/enumerations/enum_directory_monitor_strategy.dox
================================================
[Binary file]


================================================
FILE: docs/examples/example_basic_usage.dox
================================================
/**
@page example_basic_usage stc::fs: Базовое использование DirectoryMonitor

Демонстрация создания монитора через фабрику, запуска, обработки событий 
и корректной остановки.

@par Сценарий:
Приложение должно отслеживать появление, удаление и модификацию файлов 
в локальной директории. Фабрика автоматически определяет тип файловой 
системы и выбирает оптимальную стратегию мониторинга.

@code{.cpp}
#include "stc/fs/directory_monitor.hpp"
#include <iostream>
#include <thread>
#include <chrono>

void on_file_event(stc::fs::IDirectoryMonitor::Event event,
                   const std::string& path) {
    switch (event) {
        case stc::fs::IDirectoryMonitor::Event::Created:
            std::cout << "[CREATED]  " << path << "\n";
            break;
        case stc::fs::IDirectoryMonitor::Event::Deleted:
            std::cout << "[DELETED]  " << path << "\n";
            break;
        case stc::fs::IDirectoryMonitor::Event::Modified:
            std::cout << "[MODIFIED] " << path << "\n";
            break;
        case stc::fs::IDirectoryMonitor::Event::Renamed:
            std::cout << "[RENAMED]  " << path << "\n";
            break;
    }
}

int main() {
    const std::string watch_path = "/var/data/incoming";

    try {
        // Фабрика автоматически выберет InotifyMonitor для ext4/xfs/btrfs
        // или PollingMonitor для CIFS/NFS/FUSE на основе statfs.
        auto monitor = stc::fs::DirectoryMonitor::Create(
            watch_path,
            on_file_event,
            std::chrono::seconds(5) // Интервал опроса (игнорируется для Inotify)
        );

        monitor->Start();
        std::cout << "Monitoring started on: " << watch_path << "\n";

        // Основной поток выполняет бизнес-логику
        std::this_thread::sleep_for(std::chrono::minutes(10));

        // Корректная остановка: блокирует до завершения фонового потока
        monitor->Stop();
        std::cout << "Monitoring stopped.\n";

    } catch (const std::system_error& e) {
        std::cerr << "System error: " << e.what()
                  << " (code: " << e.code() << ")\n";
        return 1;
    } catch (const std::runtime_error& e) {
        std::cerr << "Runtime error: " << e.what() << "\n";
        return 1;
    }

    return 0;
}
@endcode

@par Ключевые моменты:
- Фабрика `DirectoryMonitor::Create` возвращает `std::unique_ptr<IDirectoryMonitor>`, 
  передавая исключительное владение вызывающему коду.
- Callback вызывается из фонового потока. Если обработчик обращается к общим данным, 
  необходимо использовать синхронизацию (например, `std::mutex`).
- Метод `Stop()` является блокирующим и гарантирует полное завершение фонового потока 
  до возврата управления.
- Деструктор `IDirectoryMonitor` автоматически вызывает `Stop()`, если он не был вызван 
  явно, что обеспечивает безопасность при выходе из области видимости.
*/


================================================
FILE: docs/examples/example_error_handling.dox
================================================
/**
@page example_error_handling stc::fs: Обработка ошибок и отказоустойчивость

Демонстрация перехвата исключений на этапах создания и запуска монитора, 
а также стратегии восстановления при сбоях файловой системы.

@par Сценарий:
Приложение работает с сетевой шарой (SMB/CIFS), которая может быть 
временно недоступна. Необходимо корректно обработать ошибки монтирования 
и инициализации, не допуская аварийного завершения процесса.

@code{.cpp}
#include "stc/fs/directory_monitor.hpp"
#include <iostream>
#include <thread>
#include <chrono>

void on_file_event(stc::fs::IDirectoryMonitor::Event event,
                   const std::string& path) {
    // Обработка событий (должна быть потокобезопасной)
    std::cout << "Event on: " << path << "\n";
}

bool try_start_monitoring(const std::string& path,
                          int max_retries = 3) {
    for (int attempt = 1; attempt <= max_retries; ++attempt) {
        try {
            auto monitor = stc::fs::DirectoryMonitor::Create(
                path,
                on_file_event,
                std::chrono::seconds(10) // Больший интервал для сетевой ФС
            );

            monitor->Start();
            std::cout << "Monitoring active (attempt " << attempt << ")\n";

            // Цикл обработки до получения сигнала остановки
            std::this_thread::sleep_for(std::chrono::hours(1));

            monitor->Stop();
            return true; // Штатное завершение

        } catch (const std::system_error& e) {
            // Ошибка системного вызова (statfs, inotify_init1 и др.)
            std::cerr << "Attempt " << attempt
                      << " failed: " << e.what()
                      << " (errno: " << e.code().value() << ")\n";
        } catch (const std::runtime_error& e) {
            // Путь недоступен или не является директорией
            std::cerr << "Attempt " << attempt
                      << " failed: " << e.what() << "\n";
        }

        if (attempt < max_retries) {
            std::cerr << "Retrying in 30 seconds...\n";
            std::this_thread::sleep_for(std::chrono::seconds(30));
        }
    }

    std::cerr << "All retry attempts exhausted.\n";
    return false;
}

int main() {
    const std::string smb_path = "/mnt/remote_share/incoming";

    if (!try_start_monitoring(smb_path)) {
        return 1; // Критический сбой, эскалация на уровень systemd
    }

    return 0;
}
@endcode

@par Ключевые моменты:
- `DirectoryMonitor::Create` выбрасывает `std::system_error`, если системный вызов 
  `statfs` завершается с ошибкой (например, точка монтирования не существует — `ENOENT`).
- `Start()` выбрасывает `std::system_error` при исчерпании системных лимитов 
  (например, `EMFILE` — лимит файловых дескрипторов, `ENOSPC` — лимит inotify watches).
- Исключения содержат код ошибки (`e.code()`), что позволяет бизнес-логике 
  дифференцировать типы сбоев и принимать решения о восстановлении.
- Повторное создание монитора после ошибки безопасно: предыдущий объект уничтожается 
  через RAII, освобождая все частично выделенные ресурсы.
*/


================================================
FILE: docs/examples/example_testing_with_mocks.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_directory_monitor_create.dox
================================================
/**
@fn static std::unique_ptr<stc::fs::IDirectoryMonitor> stc::fs::DirectoryMonitor::Create(
    const std::string& path,
    IDirectoryMonitor::Callback callback,
    std::chrono::seconds polling_interval,
    std::shared_ptr<IFileSystemSystemCalls> sys_calls)

@details
Статический метод-фабрика, инкапсулирующий логику выбора оптимальной стратегии 
мониторинга файловой системы. Реализует паттерн Factory Method, скрывая от потребителя 
необходимость ручного определения типа файловой системы и выбора соответствующей реализации.

@par Архитектурное обоснование:
1. @b Паттерн Фабрика: Библиотека предоставляет две стратегии мониторинга: событийную 
   (на базе inotify) и опросную (на базе периодического сканирования). Событийная стратегия 
   обеспечивает мгновенную реакцию с нулевой нагрузкой на CPU, но не поддерживается сетевыми 
   и FUSE-файловыми системами. Опросная стратегия универсальна, но создает нагрузку на I/O 
   подсистему. Фабрика автоматически определяет тип файловой системы и выбирает оптимальную 
   стратегию, предотвращая ошибки конфигурации и "немое" зависание монитора.

2. @b Эвристика выбора стратегии: Метод использует системный вызов statfs для чтения 
   магического числа типа файловой системы (поле f_type структуры statfs). Если магическое 
   число соответствует сетевым (CIFS/SMB, NFS) или FUSE-файловым системам, автоматически 
   выбирается опросная стратегия. Во всех остальных случаях (ext4, xfs, btrfs) создается 
   событийная стратегия. Это избавляет разработчика от необходимости вручную указывать тип 
   мониторинга в конфигурации.

3. @b Dependency Injection (DI): Параметр sys_calls позволяет инжектировать mock-объекты 
   для модульного тестирования фабрики без обращения к реальной файловой системе. Если 
   параметр равен nullptr (значение по умолчанию), фабрика использует нативную реализацию 
   системных вызовов. Это обеспечивает 100% тестируемость логики выбора стратегии.

4. @b Атрибут [[nodiscard]]: Метод помечен этим атрибутом, чтобы предотвратить случайное 
   игнорирование возвращаемого умного указателя. Создание монитора без сохранения ссылки 
   на него приведет к немедленному уничтожению объекта и освобождению ресурсов, что сделает 
   мониторинг бессмысленным.

@par Обоснование дефолтных значений:
- @b polling_interval = 5 секунд: Компромисс между скоростью обнаружения изменений и 
  нагрузкой на I/O подсистему. Для сетевых файловых систем (SMB, NFS) более частый опрос 
  создает значительную нагрузку на сеть и сервер. При необходимости разработчик может 
  явно указать меньший интервал.

- @b sys_calls = nullptr: Значение по умолчанию указывает на использование нативной 
  реализации. Это упрощает API для типовых сценариев использования, где тестирование не требуется.

@par Обработка ошибок:
Метод выбрасывает исключения вместо возврата кодов ошибок, что соответствует идиомам 
современного C++ и гарантирует, что ошибка не будет проигнорирована. Исключение std::system_error 
содержит код ошибки errno и диагностическое сообщение, что упрощает отладку.

@throw std::runtime_error Если целевой путь недоступен, ресурсы исчерпаны или тип файловой 
       системы не может быть определен.
@throw std::system_error Если системный вызов statfs завершился с ошибкой.
*/


================================================
FILE: docs/functions/func_directory_monitor_create_with_strategy.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_idirectory_monitor_destructor.dox
================================================
/**
@fn virtual stc::fs::IDirectoryMonitor::~IDirectoryMonitor()
@brief Виртуальный деструктор.

Обеспечивает корректное и полное уничтожение объектов производных классов через указатель 
на базовый интерфейс, предотвращая утечки ресурсов и неопределенное поведение (UB).

@par Требования к реализациям:
1. @b Семантика RAII: Деструктор конкретной реализации обязан гарантировать полную остановку 
   фонового потока мониторинга и освобождение всех захваченных системных дескрипторов, 
   даже если метод Stop() не был вызван явно до момента уничтожения объекта. Это делает 
   использование монитора безопасным при выходе из области видимости (Scope-bound resource management).
2. @b Блокирующий характер: Деструктор является блокирующим. Он возвращает управление только 
   после полного завершения фонового потока (join) и закрытия всех файловых дескрипторов.
3. @b Потокобезопасность: На момент вызова деструктора фоновый поток не должен обращаться 
   к членам класса. Реализация обязана использовать механизмы кооперативной остановки 
   (например, std::stop_token), чтобы фоновый поток гарантированно завершился до начала 
   разрушения внутренних структур данных производного класса.
*/


================================================
FILE: docs/functions/func_idirectory_monitor_start.dox
================================================
/**
@fn virtual void stc::fs::IDirectoryMonitor::Start() = 0

@details
Инициирует выделение системных ресурсов и запуск фонового потока, осуществляющего 
непрерывный мониторинг целевой директории.

@par Требования к реализации:
1. @b Неблокирующий характер: Метод не должен блокировать вызывающий поток на время 
   работы монитора. Вся логика наблюдения должна быть делегирована во внутренний 
   фоновый поток. Возврат управления вызывающему коду допускается только после 
   успешной инициализации всех необходимых дескрипторов и подтверждения 
   работоспособности фонового потока.
2. @b Выделение ресурсов: Конструктор реализации не должен запускать фоновые процессы 
   или захватывать системные ресурсы. Инициализация (открытие файловых дескрипторов, 
   регистрация масок наблюдения, запуск потоков) должна происходить 
   исключительно в этом методе.
3. @b Обязательность выброса исключений и откат (Rollback): Реализация не имеет права 
   проглатывать ошибки инициализации. Если системные вызовы, необходимые для запуска, 
   завершаются с ошибкой на промежуточном этапе, метод обязан освободить все частично 
   выделенные ресурсы (закрыть открытые дескрипторы, остановить запущенные потоки) и 
   выбросить соответствующее исключение (std::runtime_error или std::system_error). 
   Состояние объекта после выброса исключения должно быть эквивалентно состоянию до 
   вызова Start(), чтобы деструктор мог безопасно уничтожить объект.
4. @b Идемпотентность: Если монитор уже находится в запущенном состоянии, повторный 
   вызов метода должен быть безопасной операцией (no-op) и не приводить к созданию 
   дублирующих фоновых потоков или утечкам ресурсов.
5. @b Перехват исключений в потоке: Реализация должна гарантировать, что 
   необработанные исключения, возникшие в фоновом потоке во время выполнения, не 
   приведут к вызову std::terminate. Механизм безопасной передачи таких исключений 
   в основной поток (например, через сохранение std::exception_ptr) является 
   обязанностью конкретной реализации и должен быть документирован в её описании.
*/


================================================
FILE: docs/functions/func_idirectory_monitor_stop.dox
================================================
/**
@fn virtual void stc::fs::IDirectoryMonitor::Stop() = 0

@details
Инициирует процедуру кооперативной остановки фонового потока мониторинга и 
гарантирует освобождение всех захваченных системных дескрипторов.

@par Требования к реализации:
1. @b Блокирующий характер: Метод является блокирующим. Он возвращает управление 
   вызывающему потоку только после полного завершения фонового потока и освобождения 
   всех ресурсов. Это гарантирует безопасное уничтожение объекта монитора сразу 
   после возврата из метода.
2. @b Кооперативная остановка: Реализация должна использовать механизмы кооперативной 
   остановки (например, токены отмены или атомарные флаги), чтобы фоновый поток 
   мог корректно завершить текущую итерацию наблюдения и освободить ресурсы без 
   принудительного прерывания.
3. @b Освобождение ресурсов: Метод обязан закрыть все файловые дескрипторы и 
   дескрипторы наблюдения, ассоциированные с монитором, до момента возврата 
   управления вызывающему коду.
4. @b Идемпотентность: Вызов метода для уже остановленного монитора или для монитора, 
   который не был запущен (метод Start() не вызывался), не должен приводить к ошибкам, 
   блокировкам или попыткам повторного освобождения ресурсов. Операция должна быть 
   безопасной (no-op).

@par Взаимодействие с деструктором:
Деструктор любой реализации интерфейса обязан гарантировать вызов логики остановки 
фонового потока и освобождения ресурсов, даже если метод Stop() не был вызван явно. 
Это обеспечивает строгую семантику RAII и предотвращает утечки файловых дескрипторов 
или "висящие" фоновые потоки при выходе объекта из области видимости.
*/


================================================
FILE: docs/functions/func_ifile_system_system_calls_addwatch.dox
================================================
/**
@fn virtual int stc::fs::IFileSystemSystemCalls::AddWatch(int fd, const std::string& path, uint32_t mask) = 0

@details
Связывает конкретный путь с ранее инициализированным механизмом мониторинга, 
настраивая фильтр отслеживаемых событий.

@par Требования к реализации:
1. @b Валидация дескриптора: Реализация обязана убедиться, что переданный дескриптор 
   @p fd является валидным и принадлежит ранее инициализированному механизму мониторинга. 
   В случае невалидного дескриптора метод должен вернуть -1 и установить соответствующий 
   код ошибки.
2. @b Трансляция маски событий: Битовая маска @p mask должна быть строго и однозначно 
   транслирована в формат, понятный базовому системному API. Реализация не имеет права 
   молча игнорировать запрошенные биты маски, если они поддерживаются базовым API.
3. @b Обработка ошибок: В случае невозможности регистрации наблюдения (например, 
   отсутствие прав доступа к директории, исчерпание системных лимитов на количество 
   наблюдений или несуществующий путь), метод обязан вернуть -1 и установить 
   стандартный код ошибки (errno) для предоставления диагностической информации 
   вызывающему коду.
4. @b Уникальность идентификатора: При успешном выполнении метод обязан вернуть 
   уникальный целочисленный идентификатор (дескриптор наблюдения), который 
   впоследствии может быть использован вызывающей стороной для точечного удаления 
   этого наблюдения через метод RemoveWatch().
5. @b Неблокирующий характер: Метод не должен блокировать вызывающий поток на 
   неопределенное время. Операция регистрации должна выполняться синхронно и 
   возвращать управление немедленно после завершения базовой системной операции.
*/


================================================
FILE: docs/functions/func_ifile_system_system_calls_close.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_ifile_system_system_calls_init.dox
================================================
/**
@fn virtual int stc::fs::IFileSystemSystemCalls::Init() = 0

@details
Выделяет и инициализирует системные ресурсы, необходимые для начала 
отслеживания событий файловой системы.

@par Требования к реализации:
1. @b Выделение ресурсов: Реализация обязана создать необходимый дескриптор 
   или контекст мониторинга на уровне операционной системы.
2. @b Обработка ошибок: В случае невозможности инициализации (например, 
   исчерпание системных лимитов или отсутствие прав), метод обязан вернуть 
   значение -1 и установить стандартный код ошибки (errno) для предоставления 
   диагностической информации вызывающему коду.
3. @b Флаги безопасности: Если базовый системный API поддерживает это, 
   реализация должна применять флаги, предотвращающие утечку дескрипторов 
   при вызовах exec (например, CLOEXEC) и обеспечивающие неблокирующий 
   характер последующих операций чтения, чтобы не блокировать поток 
   инициализации.
4. @b Отсутствие побочных эффектов: Метод не должен запускать фоновые потоки 
   или изменять глобальное состояние процесса. Его задача — исключительно 
   подготовка базового дескриптора для последующего использования методами 
   AddWatch() и Read().
*/


================================================
FILE: docs/functions/func_ifile_system_system_calls_read.dox
================================================
/**
@fn virtual ssize_t stc::fs::IFileSystemSystemCalls::Read(int fd, void* buffer, std::size_t count) = 0

@details
Выполняет операцию чтения накопленных данных о событиях файловой системы 
из ранее инициализированного дескриптора в предоставленный пользовательский буфер.

@par Требования к реализации:
1. @b Семантика неблокирующего чтения: Если базовый дескриптор настроен как 
   неблокирующий и в данный момент нет данных для чтения, реализация обязана 
   немедленно вернуть -1 и установить стандартный код ошибки, указывающий на 
   отсутствие данных (например, EAGAIN или EWOULDBLOCK). Это критически важно 
   для того, чтобы вызывающий код (цикл обработки событий) мог корректно 
   организовать ожидание (например, через sleep) без ухода в бесконечный 
   цикл активного ожидания (busy-wait).
2. @b Безопасность памяти: Реализация обязана гарантировать, что объем данных, 
   записанных в буфер @p buffer, строго не превышает значение @p count. 
   Переполнение буфера недопустимо и должно рассматриваться как фатальная 
   ошибка реализации.
3. @b Обработка ошибок: В случае возникновения системной ошибки при чтении 
   (например, невалидный дескриптор, ошибка адресации памяти), метод обязан 
   вернуть -1 и установить соответствующий код ошибки (errno) для предоставления 
   диагностической информации вызывающему коду.
4. @b Точность возвращаемого значения: При успешном выполнении метод обязан 
   вернуть точное количество байт, фактически записанных в буфер. Вызывающая 
   сторона полагается на это значение для итеративного разбора бинарных 
   структур событий, находящихся в буфере. Частичное чтение (когда возвращается 
   значение меньше @p count, но не -1) должно корректно обрабатываться.
*/


================================================
FILE: docs/functions/func_ifile_system_system_calls_removewatch.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_ifile_system_system_calls_statfs.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_inotify_monitor_constructor.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_inotify_monitor_destructor.dox
================================================
/**
@fn stc::fs::InotifyMonitor::~InotifyMonitor()

@details
Обеспечивает строгую семантику RAII (Resource Acquisition Is Initialization), 
гарантируя, что все системные ресурсы (файловые дескрипторы inotify, дескрипторы 
наблюдения) и фоновый поток будут корректно освобождены и завершены при уничтожении 
объекта, независимо от того, был ли метод Stop() вызван явно.

@par Архитектурное обоснование и особенности реализации:
1. @b Делегирование методу Stop(): Деструктор не содержит собственной логики очистки. 
   Вместо этого он делегирует всю работу методу Stop(), который реализует полный 
   цикл остановки: кооперативное прерывание фонового потока, закрытие дескрипторов 
   наблюдения и механизма мониторинга, а также блокирующее ожидание завершения 
   потока (join). Это исключает дублирование кода и гарантирует идентичность 
   поведения при явной и неявной остановке.
2. @b Явное разрешение области видимости: Вызов Stop() в деструкторе осуществляется 
   через явное разрешение имени (InotifyMonitor::Stop()), что отключает механизм 
   динамического связывания (virtual dispatch). Это необходимо для подавления 
   предупреждения статического анализатора cppcheck [virtualCallInConstructor], 
   так как вызов виртуального метода в деструкторе разрешается статически на уровне 
   текущего класса, и динамическая диспетчеризация не используется.
3. @b Блокирующий характер: Деструктор является блокирующим. Он возвращает управление 
   только после полного завершения фонового потока (через std::jthread::join() внутри 
   Stop()). Это гарантирует, что после уничтожения объекта не останется «висящих» 
   потоков, обращающихся к уже освобожденной памяти.
4. @b Идемпотентность: Если метод Stop() был вызван явно до деструктора, повторный 
   вызов внутри деструктора является безопасной операцией (no-op), так как Stop() 
   проверяет состояние дескриптора (inotify_fd_ == -1) и немедленно возвращается, 
   если ресурсы уже освобождены.
*/


================================================
FILE: docs/functions/func_inotify_monitor_get_exception.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_inotify_monitor_start.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_inotify_monitor_stop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_nativeinotify_system_calls_addwatch.dox
================================================
/**
@fn int stc::fs::NativeInotifySystemCalls::AddWatch(int fd, const std::string& path, uint32_t mask)

@details
Реализует контракт интерфейса stc::fs::IFileSystemSystemCalls путем прямого вызова 
системного API ядра Linux (inotify_add_watch).

@par Архитектурное обоснование и особенности реализации:
1. @b Прямая трансляция параметров: Метод выступает в роли тонкой обертки (thin wrapper). 
   Он не выполняет предварительной валидации пути (например, проверок существования директории 
   или прав доступа), так как ядро ОС выполнит эти проверки атомарно в момент системного вызова. 
   Это предотвращает состояние гонки (TOCTOU - Time-of-Check to Time-of-Use) между проверкой 
   пути в пользовательском пространстве и фактическим добавлением наблюдения ядром.
2. @b Битовая маска событий: Параметр @p mask напрямую передается в ядро. Высокоуровневый 
   код (stc::fs::InotifyMonitor) отвечает за формирование корректной маски (например, 
   IN_CREATE | IN_DELETE | IN_MODIFY), класс-обертка не накладывает никаких ограничений 
   или модификаций на запрашиваемые события.
3. @b Обработка ошибок: В случае ошибки (например, отсутствие прав доступа ENOSYS, 
   исчерпание лимита inotify watches ENOSPC или невалидный дескриптор EBADF), системный 
   вызов возвращает -1. Метод прозрачно возвращает это значение вызывающему коду, 
   сохраняя стандартный код ошибки в глобальной переменной errno, что позволяет 
   stc::fs::InotifyMonitor::Start() корректно сформировать диагностическое исключение 
   std::system_error.
*/


================================================
FILE: docs/functions/func_nativeinotify_system_calls_close.dox
================================================
/**
@fn int stc::fs::NativeInotifySystemCalls::Close(int fd)

@details
Реализует контракт интерфейса stc::fs::IFileSystemSystemCalls путем прямого вызова 
системного API ядра Linux (close).

@par Архитектурное обоснование и особенности реализации:
1. @b Прямая трансляция вызова: Метод является тонкой оберткой (thin wrapper) над 
   POSIX-вызовом close(). Он не выполняет предварительной валидации дескриптора в 
   пользовательском пространстве, делегируя эту задачу ядру ОС, что исключает 
   лишние накладные расходы и состояние гонки (TOCTOU).
2. @b Семантика неявного освобождения ресурсов: При успешном закрытии файлового 
   дескриптора inotify ядро автоматически освобождает все структуры данных, 
   ассоциированные с этим дескриптором, включая все ранее добавленные дескрипторы 
   наблюдения (watch descriptors). Это гарантирует отсутствие утечек ресурсов ядра 
   даже в случае, если высокоуровневый код (stc::fs::InotifyMonitor::Stop) не успел 
   или не смог явно вызвать RemoveWatch() для каждого пути перед остановкой.
3. @b Обработка ошибок: Если переданный дескриптор @p fd является невалидным (например, 
   уже был закрыт), системный вызов возвращает -1 и устанавливает errno в значение 
   EBADF. Метод прозрачно возвращает это значение вызывающему коду. Высокоуровневый 
   код обязан корректно интерпретировать такие ошибки (например, игнорировать EBADF 
   при штатной остановке монитора), не считая их фатальными сбоями.
*/


================================================
FILE: docs/functions/func_nativeinotify_system_calls_destructor.dox
================================================
/**
@fn stc::fs::NativeInotifySystemCalls::~NativeInotifySystemCalls()

@details
Обеспечивает корректное полиморфное уничтожение объектов через указатель на базовый 
интерфейс stc::fs::IFileSystemSystemCalls.

@par Архитектурное обоснование:
Класс NativeInotifySystemCalls реализован как легковесная обертка (wrapper) над 
системными вызовами POSIX/Linux (inotify_init1, statfs и др.). Он не захватывает и 
не владеет системными ресурсами (такими как файловые дескрипторы inotify или аллоцированные 
буферы) на уровне своего внутреннего состояния. Все дескрипторы создаются и возвращаются 
вызывающему коду через метод Init(), а их освобождение осуществляется через метод Close().

Поскольку класс не владеет ресурсами, требующими явной очистки в деструкторе, его 
определение через `= default` является архитектурно верным, достаточным и предотвращает 
написание избыточного кода. При этом деструктор остается виртуальным (наследуя спецификацию 
от базового интерфейса), что гарантирует безопасное полиморфное удаление объекта, например, 
при использовании std::shared_ptr<IFileSystemSystemCalls> в механизме Dependency Injection.
*/


================================================
FILE: docs/functions/func_nativeinotify_system_calls_init.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_nativeinotify_system_calls_read.dox
================================================
/**
@fn ssize_t stc::fs::NativeInotifySystemCalls::Read(int fd, void* buffer, std::size_t count)

@details
Реализует контракт интерфейса stc::fs::IFileSystemSystemCalls путем прямого вызова 
системного API ядра Linux (read).

@par Архитектурное обоснование и особенности реализации:
1. @b Прямая трансляция вызова: Метод является тонкой оберткой (thin wrapper) над 
   POSIX-вызовом read(). Он не выполняет никакой предварительной обработки буфера 
   или дескриптора, передавая параметры непосредственно в ядро, что исключает 
   лишние накладные расходы в критичном по производительности цикле обработки событий.
2. @b Неблокирующий ввод-вывод: Поскольку файловый дескриптор создается с флагом 
   IN_NONBLOCK (в методе Init()), данный вызов read() никогда не заблокирует 
   вызывающий поток, если очередь событий ядра пуста. Вместо этого он немедленно 
   вернет -1 и установит errno в значение EAGAIN или EWOULDBLOCK. Это критически 
   важно для архитектуры stc::fs::InotifyMonitor, позволяя фоновому потоку 
   проверять std::stop_token и корректно завершаться без принудительного прерывания.
3. @b Частичное чтение (Partial Read): Системный вызов read() может вернуть 
   количество байт, меньшее, чем запрошенное @p count. Метод прозрачно возвращает 
   фактическое количество прочитанных байт. Высокоуровневый код (stc::fs::InotifyMonitor) 
   обязан использовать это возвращаемое значение для итеративного разбора бинарных 
   структур struct inotify_event, учитывая их переменную длину (поле len).
4. @b Выравнивание памяти: Метод не гарантирует выравнивание переданного буфера. 
   Ответственность за выделение буфера с правильным выравниванием (например, через 
   alignas) для безопасного приведения указателей к struct inotify_event лежит 
   исключительно на вызывающей стороне.
*/


================================================
FILE: docs/functions/func_nativeinotify_system_calls_removewatch.dox
================================================
/**
@fn int stc::fs::NativeInotifySystemCalls::RemoveWatch(int fd, int wd)

@details
Реализует контракт интерфейса stc::fs::IFileSystemSystemCalls путем прямого вызова 
системного API ядра Linux (inotify_rm_watch).

@par Архитектурное обоснование и особенности реализации:
1. @b Прямая трансляция параметров: Метод выступает в роли тонкой обертки (thin wrapper). 
   Он не выполняет предварительной валидации дескрипторов @p fd и @p wd в пользовательском 
   пространстве, так как ядро ОС выполнит эти проверки атомарно в момент системного вызова. 
   Это предотвращает состояние гонки (TOCTOU) и исключает лишние накладные расходы.
2. @b Семантика остановки уведомлений: После успешного возврата из системного вызова ядро 
   немедленно прекращает генерацию новых событий для указанного @p wd. Однако события, 
   которые уже были помещены ядром в очередь чтения (доступную через метод Read()) до 
   момента вызова RemoveWatch(), остаются валидными и могут быть прочитаны высокоуровневым 
   кодом. Класс-обертка не предпринимает попыток искусственной очистки очереди.
3. @b Обработка ошибок: В случае ошибки (например, невалидный дескриптор наблюдения EBADF 
   или невалидный дескриптор механизма мониторинга EBADF), системный вызов возвращает -1. 
   Метод прозрачно возвращает это значение вызывающему коду, сохраняя стандартный код 
   ошибки в глобальной переменной errno, что позволяет stc::fs::InotifyMonitor::Stop() 
   корректно обработать ситуацию или зафиксировать её в логах.
*/


================================================
FILE: docs/functions/func_nativeinotify_system_calls_statfs.dox
================================================
[Binary file]


================================================
FILE: docs/functions/func_polling_monitor_constructor.dox
================================================
/**
@fn stc::fs::PollingMonitor::PollingMonitor(const std::string& path, Callback callback, std::chrono::seconds polling_interval)

@details
Инициализирует внутреннее состояние опросного монитора, выполняя строгую валидацию 
целевого пути и подготавливая объект к запуску фонового потока через метод Start().

@par Архитектурное обоснование и особенности реализации:
1. @b Ранняя валидация пути (Fail-Fast): В отличие от событийных мониторов, опросный 
   монитор требует гарантированного наличия директории на момент создания. Конструктор 
   использует стандартную библиотеку файловой системы для проверки существования пути 
   и его принадлежности к типу директории. Если проверка не пройдена, немедленно 
   выбрасывается std::runtime_error. Это предотвращает создание заведомо 
   неработоспособного объекта и запуск фонового потока, который неизбежно столкнулся 
   бы с фатальной ошибкой на первой же итерации цикла опроса.
2. @b Нормализация пути: Переданный путь @p path принудительно преобразуется в 
   абсолютный вид. Это критически важно для инфраструктурного кода, так как устраняет 
   неявную зависимость от текущего рабочего каталога процесса (CWD). Если бы 
   использовался относительный путь, изменение CWD основным потоком приложения 
   привело бы к некорректному опросу директорий или сбоям итераторов файловой системы.
3. @b Отложенный запуск потока: В строгом соответствии с контрактом базового интерфейса 
   stc::fs::IDirectoryMonitor, конструктор не создает и не запускает фоновые потоки. 
   Его задача — валидация входных данных, нормализация пути и сохранение конфигурации 
   (callback, polling_interval). Это гарантирует безопасное создание объекта и передачу 
   его владения вызывающему коду до момента, когда бизнес-логика будет готова к 
   потреблению событий через явный вызов Start().
4. @b Конфигурация интервала опроса: Значение @p polling_interval сохраняется для 
   последующего использования в цикле ожидания фонового потока. Выбор интервала 
   является компромиссом между скоростью обнаружения изменений и нагрузкой на I/O 
   подсистему, что особенно критично для сетевых файловых систем (CIFS, NFS), для 
   которых данный монитор преимущественно и предназначен.
*/


================================================
FILE: docs/functions/func_polling_monitor_destructor.dox
================================================
/**
@fn stc::fs::PollingMonitor::~PollingMonitor()

@details
Обеспечивает строгую семантику RAII (Resource Acquisition Is Initialization), 
гарантируя, что фоновый поток опроса будет корректно остановлен, а все внутренние 
ресурсы освобождены при уничтожении объекта, независимо от того, был ли метод Stop() 
вызван явно.

@par Архитектурное обоснование и особенности реализации:
1. @b Делегирование методу Stop(): Деструктор не содержит собственной логики очистки. 
   Вместо этого он делегирует всю работу методу Stop(), который реализует полный 
   цикл остановки: кооперативное прерывание фонового потока (через std::stop_token) 
   и блокирующее ожидание его завершения (join). Это исключает дублирование кода 
   и гарантирует идентичность поведения при явной и неявной остановке.
2. @b Явное разрешение области видимости: Вызов Stop() в деструкторе осуществляется 
   через явное разрешение имени (PollingMonitor::Stop()), что отключает механизм 
   динамического связывания (virtual dispatch). Это необходимо для подавления 
   предупреждения статического анализатора cppcheck [virtualCallInConstructor], 
   так как вызов виртуального метода в деструкторе разрешается статически на уровне 
   текущего класса, и динамическая диспетчеризация не используется.
3. @b Блокирующий характер: Деструктор является блокирующим. Он возвращает управление 
   только после полного завершения фонового потока (через std::jthread::join() внутри 
   Stop()). Это гарантирует, что после уничтожения объекта не останется «висящих» 
   потоков, обращающихся к уже освобожденной памяти или файловым дескрипторам.
4. @b Идемпотентность: Если метод Stop() был вызван явно до деструктора, повторный 
   вызов внутри деструктора является безопасной операцией (no-op), так как Stop() 
   проверяет состояние внутреннего флага или потока и немедленно возвращается, 
   если ресурсы уже освобождены.
*/


================================================
FILE: docs/functions/func_polling_monitor_get_exception.dox
================================================
/**
@fn std::exception_ptr stc::fs::PollingMonitor::GetException() const noexcept

@details
Предоставляет безопасный механизм для вызывающего кода (бизнес-логики) для проверки 
и получения исключений, возникших и перехваченных внутри фонового потока опроса.

@par Архитектурное обоснование и гарантии:
1. @b Изоляция исключений (Exception Containment): Фоновый поток (std::jthread) 
   не имеет права выбрасывать исключения за свои границы, так как это приведет 
   к немедленному вызову std::terminate и аварийному завершению всего процесса. 
   Операции обхода директории (std::filesystem::directory_iterator) могут генерировать 
   std::filesystem::filesystem_error, если точка монтирования отключается или сетевая 
   шара становится недоступной. Все такие исключения перехватываются на границе потока 
   и сохраняются во внутреннем состоянии. Данный метод является единственным 
   легитимным способом для бизнес-логики узнать о фатальном сбое мониторинга и 
   инициировать процедуру восстановления (например, переподключения SMB-ресурса).
2. @b Потокобезопасность: Чтение и запись std::exception_ptr не являются атомарными 
   операциями. Метод использует внутренний мьютекс (exception_mutex_) для 
   синхронизации доступа к указателю, гарантируя отсутствие гонок данных (data race) 
   при одновременном вызове из основного потока и сохранении исключения из фонового.
3. @b Атрибут [[nodiscard]]: Метод помечен этим атрибутом, чтобы принудить 
   компилятор выдать предупреждение, если вызывающий код проигнорирует возвращаемое 
   значение. Игнорирование этого метода означает согласие на "немую" остановку 
   мониторинга в случае сбоя файловой системы, что недопустимо для отказоустойчивой 
   инфраструктуры.
4. @b Спецификатор noexcept: Метод гарантированно не выбрасывает исключений. 
   Это позволяет безопасно вызывать его в любых контекстах, включая деструкторы 
   или блоки очистки ресурсов, без риска возникновения вложенных исключений и 
   последующего вызова std::terminate.
*/


================================================
FILE: docs/functions/func_polling_monitor_run.dox
================================================
/**
@fn void stc::fs::PollingMonitor::Run(std::stop_token stoken)

@details
Реализует непрерывный цикл обхода целевой директории, сравнения текущего 
состояния файловой системы с ранее сохраненным снимком (snapshot) и генерации 
соответствующих событий до момента запроса остановки потока или возникновения 
фатальной ошибки.

@par Архитектурное обоснование и гарантии:
1. @b Механизм снимков (Snapshot Mechanism): В начале каждой итерации метод 
   формирует текущий снимок состояния директории, используя 
   std::filesystem::directory_iterator. Для каждого файла фиксируется его путь 
   и время последней записи (std::filesystem::last_write_time). Затем текущий 
   снимок сравнивается с предыдущим:
   - Пути, присутствующие в текущем, но отсутствующие в предыдущем снимке, 
     классифицируются как событие Created.
   - Пути, отсутствующие в текущем, но присутствующие в предыдущем, 
     классифицируются как событие Deleted.
   - Пути, присутствующие в обоих снимках, но с отличающимся last_write_time, 
     классифицируются как событие Modified.
2. @b Изоляция исключений файловой системы (Exception Containment): Операции 
   обхода директории (особенно на сетевых файловых системах, таких как CIFS/SMB 
   или NFS) могут генерировать std::filesystem::filesystem_error при обрыве 
   сетевого соединения, потере прав доступа или размонтировании шары. Метод 
   оборачивает итератор в блок try-catch. При перехвате исключения оно 
   сохраняется в std::exception_ptr (через внутренний мьютекс), цикл прерывается, 
   и поток завершается. Это предотвращает вызов std::terminate и позволяет 
   бизнес-логике извлечь ошибку через GetException() для инициирования процедуры 
   переподключения.
3. @b Кооперативная остановка и ожидание: Цикл регулярно проверяет 
   stoken.stop_requested(). Ожидание между итерациями опроса (интервал 
   polling_interval) реализуется через цикл коротких задержек (sleep_for) с 
   постоянной проверкой токена. Это гарантирует, что запрос на остановку будет 
   обработан почти мгновенно, без ожидания завершения полного интервала опроса 
   или блокировки на системных вызовах.
4. @b Атомарность обновления состояния: Обновление внутреннего снимка (snapshot) 
   происходит только после успешного завершения полного обхода директории и 
   генерации всех событий. Это предотвращает рассинхронизацию состояния в случае, 
   если обход будет прерван или если в процессе итерации произойдет изменение 
   файлов, которое может привести к неконсистентному чтению.
*/


================================================
FILE: docs/functions/func_polling_monitor_start.dox
================================================
/**
@fn void stc::fs::PollingMonitor::Start()

@details
Инициирует создание фонового потока на базе std::jthread, который выполняет 
циклический обход целевой директории, сравнивая текущее состояние файловой 
системы с ранее сохраненным снимком (snapshot) для выявления событий.

@par Архитектурное обоснование и гарантии:
1. @b Идемпотентность: Метод начинается с проверки состояния фонового потока. 
   Если монитор уже находится в запущенном состоянии, метод немедленно возвращает 
   управление (no-op). Это предотвращает создание дублирующих потоков опроса и 
   утечки ресурсов при случайном повторном вызове из бизнес-логики.
2. @b Формирование базового состояния (Initial Snapshot): Перед входом в основной 
   цикл сравнения, фоновый поток обязан выполнить первичный обход директории и 
   зафиксировать начальный снимок (список файлов и их атрибуты). Это критически 
   важно для корректной генерации событий Created и Deleted при первой же итерации 
   опроса, так как без базового состояния любой существующий файл был бы ошибочно 
   классифицирован как новый.
3. @b Изоляция исключений (Exception Containment): Операции обхода директории 
   (std::filesystem::directory_iterator) могут выбрасывать исключения 
   (std::filesystem::filesystem_error), если точка монтирования отключается, 
   сетевая шара становится недоступной или изменяются права доступа. Фоновый 
   поток оборачивается в блок try-catch(...), чтобы перехватить любые исключения 
   и сохранить их в std::exception_ptr. Это строгое требование для предотвращения 
   вызова std::terminate и возможности последующего извлечения ошибки через 
   метод GetException() в основном потоке.
4. @b Кооперативная остановка: Поток использует std::stop_token для регулярной 
   проверки запроса на остановку. Ожидание между итерациями опроса (интервал 
   polling_interval) реализуется с поддержкой прерывания, что гарантирует 
   быструю и безопасную реакцию на вызов Stop() без блокировок и задержек.
*/


================================================
FILE: docs/functions/func_polling_monitor_stop.dox
================================================
/**
@fn void stc::fs::PollingMonitor::Stop()

@details
Реализует контракт базового интерфейса stc::fs::IDirectoryMonitor, гарантируя 
детерминированное завершение фонового потока и подготовку объекта к безопасному 
уничтожению или повторному запуску.

@par Архитектурное обоснование и гарантии:
1. @b Кооперативная остановка (Cooperative Cancellation): Метод инициирует остановку 
   путем вызова request_stop() у внутреннего std::jthread. Фоновый поток регулярно 
   проверяет std::stop_token в начале каждой итерации цикла опроса и во время ожидания 
   (sleep). Это исключает необходимость принудительного прерывания потока (detach), 
   которое могло бы привести к утечке ресурсов или обращению к уже уничтоженным 
   структурам данных (например, к внутреннему снимку состояния файловой системы).
2. @b Блокирующий характер и синхронизация: После отправки запроса на остановку метод 
   вызывает join() для фонового потока. Это делает Stop() блокирующим: он возвращает 
   управление вызывающему коду только после того, как фоновый поток полностью завершит 
   свою текущую итерацию, освободит локальные ресурсы (итераторы директорий) и выйдет 
   из функции. Это гарантирует, что после возврата из Stop() объект находится в 
   стабильном состоянии и может быть безопасно уничтожен.
3. @b Идемпотентность: Метод защищен от повторных вызовов. Перед выполнением операций 
   остановки и join() проверяется состояние потока (например, через joinable()). Если 
   поток уже остановлен или не был запущен, метод немедленно возвращает управление 
   (no-op). Это позволяет безопасно вызывать Stop() как из бизнес-логики, так и 
   неявно из деструктора.
4. @b Отсутствие исключений (No-throw guarantee): Метод не выбрасывает исключений. 
   Все потенциальные ошибки (например, если поток уже завершился самостоятельно из-за 
   фатальной ошибки файловой системы и был сохранен в exception_ptr) игнорируются 
   на этапе остановки. Приоритетом является гарантированная очистка потока, что 
   обязательно для безопасного вызова метода из деструктора, где исключения недопустимы.
5. @b Сброс состояния: После успешного завершения потока метод сбрасывает внутренние 
   флаги состояния, подготавливая объект к потенциальному повторному вызову Start() 
   (если это требуется бизнес-логикой) или к безопасному вызову деструктора, который 
   очистит сохраненный снимок файловой системы (snapshot).
*/


================================================
FILE: docs/functions/IFileSystemSystemCalls_destructor.dox
================================================
/**
@fn virtual stc::fs::IFileSystemSystemCalls::~IFileSystemSystemCalls()
@brief Виртуальный деструктор.

Обеспечивает корректное полиморфное уничтожение объектов производных классов через указатель 
на базовый интерфейс.

@par Требования к реализации:
1. @b Виртуальность: Любая реализация обязана сохранить виртуальность деструктора, чтобы 
   гарантировать вызов деструктора фактического производного класса при удалении объекта 
   через указатель на базовый интерфейс (например, при обнулении счетчика ссылок 
   std::shared_ptr<IFileSystemSystemCalls>).
2. @b Полнота освобождения ресурсов: Разработчик производного класса обязан гарантировать, 
   что его деструктор полностью освобождает все системные ресурсы (файловые дескрипторы, 
   аллоцированные буферы памяти, дескрипторы потоков), захваченные данной конкретной 
   реализацией. Утечка ресурсов при полиморфном удалении недопустима.
3. @b Отсутствие исключений: Деструктор реализации не должен выбрасывать исключения. 
   Любые системные вызовы по освобождению ресурсов, способные завершиться с ошибкой, 
   должны быть корректно обработаны внутри деструктора, чтобы предотвратить вызов 
   std::terminate.
*/


================================================
FILE: docs/groups/group_fs.dox
================================================
/**
@defgroup stc_fs stc::fs
@brief Инфраструктурная библиотека для кроссплатформенного мониторинга изменений в файловой системе.

Библиотека инкапсулирует низкоуровневые системные вызовы (inotify, statfs) и предоставляет 
унифицированный интерфейс для обнаружения событий создания, модификации и удаления файлов. 
Реализует паттерн Стратегия с автоматическим выбором механизма мониторинга на основе 
эвристики типа файловой системы.

@{
*/
// Классы будут добавлены в эту группу через @addtogroup в соответствующих .dox файлах
/** @} */ // end of stc_fs


================================================
FILE: docs/pages/page_architecture.dox
================================================
/**
@page page_architecture Архитектура stc::fs

Библиотека `stc::fs` спроектирована с упором на изоляцию системно-зависимого кода, 
тестируемость и отказоустойчивость при работе с разнородными файловыми системами.

@section sec_patterns Паттерны проектирования

1. @b Стратегия (Strategy): Интерфейс stc::fs::IDirectoryMonitor определяет контракт 
   мониторинга, который реализуется двумя конкретными стратегиями:
   - stc::fs::InotifyMonitor: Событийная модель на базе подсистемы ядра Linux inotify. 
     Обеспечивает мгновенную реакцию и нулевую нагрузку на CPU. Применима исключительно 
     для локальных файловых систем (ext4, xfs, btrfs).
   - stc::fs::PollingMonitor: Опросная модель на базе std::filesystem::directory_iterator. 
     Формирует снимки состояния директории и вычисляет дельту. Применима для любых ФС, 
     но создает нагрузку на I/O подсистему.

2. @b Фабричный метод (Factory Method): Класс stc::fs::DirectoryMonitor инкапсулирует 
   логику инстанцирования стратегий, скрывая от бизнес-логики необходимость ручного 
   выбора механизма мониторинга.

3. @b Инверсия зависимостей (DIP): Интерфейс stc::fs::IFileSystemSystemCalls абстрагирует 
   прямые вызовы ядра (inotify_init1, statfs). Это позволяет внедрять Mock-объекты в 
   конструкторы мониторов, обеспечивая 100% покрытие unit-тестами без создания реальных 
   файлов на диске или эмуляции сетевых сбоев.

@section sec_heuristic Эвристика автоматического выбора стратегии

Фабрика stc::fs::DirectoryMonitor::Create использует системный вызов statfs для чтения 
магического числа типа файловой системы (поле f_type структуры statfs). 

@par Обоснование решения:
Сетевые (CIFS/SMB, NFS) и FUSE-файловые системы не поддерживают или некорректно 
проксируют события inotify. Попытка использовать событийную стратегию на таких ресурсах 
приводит к «немому» зависанию монитора. Эвристика на уровне фабрики предотвращает эту 
ошибку конфигурации на этапе инициализации.

@par Алгоритм:
Если f_type соответствует одному из следующих значений, автоматически инстанцируется 
stc::fs::PollingMonitor:
- CIFS_MAGIC_NUMBER (0xFF534D42)
- SMB2_SUPER_MAGIC (0xFE534D42)
- NFS_SUPER_MAGIC (0x6969)
- FUSE_SUPER_MAGIC (0x65735546)

Во всех остальных случаях создается stc::fs::InotifyMonitor.

@section sec_threading Многопоточность и изоляция исключений

1. @b Кооперативная остановка: Фоновые потоки создаются через std::jthread (C++20) 
   с передачей std::stop_token. Это гарантирует, что поток не будет прерван принудительно 
   (как при использовании pthread_cancel), а сможет корректно завершить текущую итерацию 
   чтения/опроса и освободить ресурсы. Деструктор монитора блокирует вызывающий поток 
   до полного завершения фонового (join), обеспечивая строгую семантику RAII.

2. @b Изоляция исключений (Exception Containment): Фоновый поток не имеет права 
   выбрасывать исключения за свои границы, так как это приведет к вызову std::terminate 
   и аварийному завершению процесса. Операции обхода директории (особенно на сетевых 
   ресурсах) могут генерировать std::filesystem::filesystem_error при обрыве соединения. 
   Все исключения перехватываются на границе потока, сохраняются в std::exception_ptr 
   и могут быть безопасно извлечены в основном потоке через метод GetException().

@section sec_diagram Диаграмма классов

@dot
digraph stc_fs_arch {
    rankdir=BT;
    splines=ortho;
    nodesep=0.8;
    ranksep=1.2;
    node [shape=record, fontname="Helvetica", fontsize=10];

    // Interfaces
    IDirMon [label="«interface»\nIDirectoryMonitor|+ Start()\l+ Stop()\l"];
    ISysCalls [label="«interface»\nIFileSystemSystemCalls|+ Init()\l+ StatFs()\l"];

    // Factory
    Factory [label="DirectoryMonitor|+ Create()\l"];

    // Strategies
    Inotify [label="InotifyMonitor|- Run()\l"];
    Polling [label="PollingMonitor|- Run()\l"];

    // Implementations
    NativeSys [label="NativeInotifySystemCalls"];

    // Inheritance
    Inotify -> IDirMon [arrowhead=empty];
    Polling -> IDirMon [arrowhead=empty];
    NativeSys -> ISysCalls [arrowhead=empty];

    // Dependencies
    Factory -> IDirMon [style=dashed, label="creates", constraint=false];
    Inotify -> ISysCalls [style=dashed, label="delegates", constraint=false];
    Polling -> ISysCalls [style=dashed, label="delegates", constraint=false];

    // Alignment
    {rank=same; Inotify; Polling;}
    {rank=same; IDirMon; ISysCalls;}
}
@enddot
*/


================================================
FILE: docs/pages/page_build_system.dox
================================================
/**
@page page_build_system Система сборки и верификации

Система сборки библиотеки `stc::fs` базируется на CMake (минимум версии 3.20) 
и требует компилятора с полной поддержкой стандарта C++20 (GCC 11+, Clang 13+). 
Архитектура целей (targets) строго разделена на этапы верификации, тестирования 
и генерации документации, обеспечивая принцип Fail-Fast при отсутствии необходимых 
инструментов или нарушении стандартов кодирования.

@section sec_verification Цели верификации и тестирования

@subsection sec_linter Статический анализ и форматирование (linter-test)
Цель @c linter-test последовательно выполняет проверку исходного кода.
1. @c clang-format: Проверяет соответствие стилю Google. При обнаружении 
   отклонений сборка прерывается.
2. @c cppcheck: Выполняет статический анализ с флагом @c --error-exitcode=1. 
   Любое предупреждение или ошибка анализатора приводят к немедленному провалу 
   цели (Fail-Fast), что гарантирует интеграцию с CI/CD пайплайнами.

@subsection sec_unit Модульное тестирование (unit-test)
Цель @c unit-test компилирует тестовый набор с флагами покрытия кода 
(@c --coverage) и запускает его через @c ctest. Требует наличия GoogleTest.

@subsection sec_mem Анализ памяти (mem-test)
Цель @c mem-test запускает скомпилированные тесты под управлением @c Valgrind 
с флагами @c --leak-check=full и @c --error-exitcode=1. Цель считается 
проваленной при обнаружении утечек памяти или некорректных операций чтения/записи.

@subsection sec_coverage Отчет о покрытии (gcov-report)
Цель @c gcov-report агрегирует данные @c .gcda и @c .gcno с помощью @c lcov и 
генерирует интерактивный HTML-отчет через @c genhtml. Для обеспечения точности 
метрик из отчета автоматически исключаются системные заголовки, директории 
тестов и сторонние зависимости (паттерны исключения: @c /usr/* , @c */tests/* , 
@c */_deps/* ).

@subsection sec_aggregate Агрегированная верификация (test-all)
Цель @c test-all последовательно вызывает @c linter-test , @c unit-test , 
@c mem-test и @c gcov-report. Прерывание на любом из этапов предотвращает 
выполнение последующих, экономя вычислительные ресурсы.

@section sec_docs Генерация документации (docs)
Цель @c docs инициирует генерацию данного руководства через @c Doxygen. 
В @c CMakeLists.txt реализована строгая проверка @c find_package(Doxygen REQUIRED). 
Если инструмент не найден в системе, конфигурация CMake прерывается с 
диагностическим сообщением, предотвращая создание неработающих целей.

@section sec_integration Интеграция через FetchContent

При подключении @c stc::fs к основному проекту необходимо принудительно отключить 
сборку тестов, санитайзеров и целей верификации библиотеки. Это предотвращает 
конфликты версий GoogleTest, дублирование целей @c gcov-report и засорение графа 
сборки родительского проекта.

@code{.cmake}
include(FetchContent)
FetchContent_Declare(
    stc_fs
    GIT_REPOSITORY https://github.com/your-org/stc_fs.git
    GIT_TAG        v1.0.0
)

# Принудительное отключение тестов и верификации библиотеки
set(STC_FS_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_FS_ENABLE_SANITIZERS OFF CACHE BOOL "" FORCE)
set(STC_FS_ENABLE_COVERAGE OFF CACHE BOOL "" FORCE)

FetchContent_MakeAvailable(stc_fs)

target_link_libraries(your_target PRIVATE stc::fs)
@endcode

@section sec_commands Базовые команды сборки

@code{.bash}
# Конфигурация с включенными тестами и покрытием (для локальной разработки)
cmake -B build -S . -DSTC_FS_BUILD_TESTS=ON -DSTC_FS_ENABLE_COVERAGE=ON

# Запуск полного цикла верификации
cmake --build build --target test-all

# Генерация документации
cmake --build build --target docs
@endcode
*/


================================================
FILE: docs/pages/page_testing.dox
================================================
/**
@page page_testing Стратегия тестирования и верификации

Тестирование библиотеки `stc::fs` базируется на принципе строгой изоляции 
системных зависимостей, детерминированности сценариев и автоматизированной 
верификации метрик качества. Архитектура тестового набора исключает 
необходимость ручного вмешательства, создания специфичных окружений или 
наличия привилегий суперпользователя.

@section sec_philosophy Философия изоляции и Dependency Injection

Ключевым архитектурным решением, обеспечивающим 100% тестируемость, является 
интерфейс stc::fs::IFileSystemSystemCalls. Он инкапсулирует все прямые вызовы 
ядра ОС (inotify_init1, statfs, read и др.) и внедряется в мониторы и фабрику 
через механизм Dependency Injection (DI).

Это позволяет разделить тестовый набор на два независимых слоя:
1. @b Модульные тесты (Unit Tests): Используют mock-объекты 
   (stc::fs::testing::MockFileSystemSystemCalls, реализованные через GoogleMock) 
   для симуляции поведения ядра. Позволяют верифицировать логику выбора стратегии 
   фабрикой, обработку кодов ошибок (errno) и корректность вызовов системного API 
   без обращения к реальной файловой системе.
2. @b Интеграционные тесты (Integration Tests): Используют нативную реализацию 
   системных вызовов и реальную файловую систему (локальную tmpfs или ext4). 
   Позволяют верифицировать фактическую доставку событий inotify и корректность 
   вычисления дельты состояний в опросном мониторе.

@section sec_scenarios Архитектура тестовых сценариев

Тестовый набор (GoogleTest) структурирован по функциональным областям и покрывает 
следующие критические сценарии:

@subsection sec_factory Тестирование фабрики и эвристики
Верификация того, что stc::fs::DirectoryMonitor::Create корректно интерпретирует 
магические числа (f_type), возвращаемые mock-объектом StatFs. Тесты гарантируют 
выбор событийной стратегии для EXT4_SUPER_MAGIC и опросной для SMB2_SUPER_MAGIC, 
CIFS_MAGIC_NUMBER и FUSE_SUPER_MAGIC.

@subsection sec_events Тестирование событийного мониторинга (Inotify)
Тесты создают временную директорию (std::filesystem::temp_directory_path), 
запускают InotifyMonitor и генерируют файловые события (создание, запись, удаление, 
переименование) из основного потока. Верифицируется факт, порядок и содержимое 
(абсолютные пути) вызовов пользовательского callback.

@subsection sec_polling Тестирование опросного мониторинга
Тесты верифицируют механизм снимков (snapshot). Файловая система модифицируется 
с задержкой, превышающей polling_interval. Тесты подтверждают корректную классификацию 
событий Created, Modified и Deleted на основе сравнения last_write_time и наличия 
путей в хеш-таблице known_files_.

@subsection sec_exceptions Тестирование отказоустойчивости и RAII
Сценарии инъекции ошибок:
- Симуляция исчерпания лимитов (EMFILE, ENOSPC) через Mock для проверки выброса 
  std::system_error на этапах Start() и Create().
- Проверка идемпотентности методов Start() и Stop().
- Верификация того, что деструктор гарантированно освобождает ресурсы (файловые 
  дескрипторы) и завершает фоновый поток (join), даже если Start() не был вызван 
  или завершился с ошибкой.

@section sec_metrics Критерии качества и метрики верификации

Приемка кода и интеграция в CI/CD пайплайн жестко привязаны к следующим метрикам, 
контролируемым целями системы сборки (см. @ref page_build_system):

@subsection sec_coverage Покрытие кода (gcov-report)
- @b Функции: Требование 100% покрытия (25/25 функций).
- @b Строки: Требование >95% покрытия. Недостигаемые строки (артефакты компилятора 
  для inline-деструкторов в заголовочных файлах) допускаются только при наличии 
  документированного обоснования.
- @b Исключения: Из отчетов lcov/genhtml автоматически исключаются директории 
  сторонних зависимостей (_deps), системные заголовки (/usr/*) и сами файлы 
  тестов (*/tests/*), чтобы метрики отражали только качество бизнес-логики 
  и инфраструктуры библиотеки.

@subsection sec_memory Анализ памяти (mem-test)
Запуск тестов под управлением Valgrind с флагами --leak-check=full и 
--error-exitcode=1. Критерии прохождения:
- @c definitely lost: 0 bytes.
- @c indirectly lost: 0 bytes.
- @c ERROR SUMMARY: 0 errors.
- @c Invalid read/write: 0 (отсутствие обращений к освобожденной памяти или 
  выходу за границы буферов при парсинге бинарных структур inotify_event).
Примечание: Блоки "still reachable" (стандартные аллокаторы glibc, внутренние 
структуры GoogleTest) не считаются утечками и не прерывают сборку.

@subsection sec_static Статический анализ (linter-test)
- @c clang-format: Строгое соответствие стилю Google (проверка через 
  --dry-run --Werror).
- @c cppcheck: Запуск с флагом --error-exitcode=1. Любое предупреждение 
  (включая style и performance) интерпретируется как ошибка сборки. 
  Особое внимание уделяется проверкам [virtualCallInConstructor], 
  [memleak] и [uninitvar].
*/


================================================
FILE: include/stc/fs/directory_monitor.hpp
================================================
/**
@file directory_monitor.hpp
@brief Фабрика для создания мониторов файловой системы с автоматическим выбором
стратегии.
@version 1.1.0
@date 2026-07-23
*/
#pragma once

#include <chrono>
#include <memory>
#include <string>

#include "i_directory_monitor.hpp"
#include "i_file_system_system_calls.hpp"

namespace stc::fs {

/**
@class DirectoryMonitor
@brief Предоставляет статические методы для инстанцирования стратегий
мониторинга.
*/
class DirectoryMonitor {
 public:
  /**
    @enum MonitoringStrategy
    @brief Стратегии мониторинга файловой системы.
    */
  enum class MonitoringStrategy {
    Auto,  ///< Автоматический выбор на основе эвристики statfs.
    Inotify,  ///< Принудительное использование событийного мониторинга.
    Polling  ///< Принудительное использование опросного мониторинга.
  };

  /**
  @brief Создает монитор, автоматически выбирая стратегию на основе типа
  файловой системы.
  @param[in] path Абсолютный путь к директории.
  @param[in] callback Функция-обработчик событий.
  @param[in] polling_interval Интервал опроса (используется только для
  PollingMonitor).
  @param[in] sys_calls Опциональная инъекция системных вызовов (для DI и
  тестирования).
  @return std::unique_ptr<IDirectoryMonitor> Умный указатель на созданный
  монитор.
  @throw std::runtime_error При невозможности определить тип ФС или
  инициализировать стратегию.
  @throw std::system_error При ошибках системных вызовов (statfs, inotify).
  */
  [[nodiscard]] static std::unique_ptr<IDirectoryMonitor> Create(
      const std::string& path, IDirectoryMonitor::Callback callback,
      std::chrono::seconds polling_interval = std::chrono::seconds(5),
      std::shared_ptr<IFileSystemSystemCalls> sys_calls = nullptr);

  /**
    @brief Создает монитор, поддерживая как явный, так и автоматический выбор
    стратегии.
    @param[in] strategy Стратегия мониторинга. При значении Auto делегирует
    вызов методу Create().
    @param[in] path Абсолютный путь к директории.
    @param[in] callback Функция-обработчик событий.
    @param[in] polling_interval Интервал опроса (игнорируется для Inotify).
    @param[in] sys_calls Инъекция системных вызовов.
    @return std::unique_ptr<IDirectoryMonitor> Умный указатель на монитор.
    @throw std::system_error При ошибках инициализации выбранной стратегии или
    сбое эвристики (для Auto).
    */
  [[nodiscard]] static std::unique_ptr<IDirectoryMonitor> CreateWithStrategy(
      MonitoringStrategy strategy, const std::string& path,
      IDirectoryMonitor::Callback callback,
      std::chrono::seconds polling_interval = std::chrono::seconds(5),
      std::shared_ptr<IFileSystemSystemCalls> sys_calls = nullptr);
};

}  // namespace stc::fs


================================================
FILE: include/stc/fs/i_directory_monitor.hpp
================================================
[Binary file]


================================================
FILE: include/stc/fs/i_file_system_system_calls.hpp
================================================
/**
@file i_file_system_system_calls.hpp
@brief Интерфейс для абстрагирования системных вызовов файловой системы.
@version 1.0.0
@date 2026-07-22
*/
#pragma once

#include <cstddef>
#include <cstdint>
#include <string>

// Опережающее объявление структуры statfs для избежания включения системных
// заголовков в публичный API
struct statfs;

namespace stc::fs {

/**
@class IFileSystemSystemCalls
@brief Абстрагирует низкоуровневые системные вызовы (inotify, statfs) для
обеспечения тестируемости.
*/
class IFileSystemSystemCalls {
 public:
  /// @brief Виртуальный деструктор.
  virtual ~IFileSystemSystemCalls() = default;

  /**
  @brief Инициализирует механизм мониторинга (аналог inotify_init1).
  @return int Файловый дескриптор или -1 при ошибке.
  */
  virtual int Init() = 0;

  /**
  @brief Добавляет наблюдение за директорией (аналог inotify_add_watch).
  @param[in] fd Файловый дескриптор механизма мониторинга.
  @param[in] path Абсолютный путь к директории.
  @param[in] mask Битовая маска событий.
  @return int Дескриптор наблюдения (watch descriptor) или -1 при ошибке.
  */
  virtual int AddWatch(int fd, const std::string& path, uint32_t mask) = 0;

  /**
  @brief Читает буфер событий (аналог read для inotify_fd).
  @param[in] fd Файловый дескриптор.
  @param[out] buffer Указатель на буфер для чтения.
  @param[in] count Размер буфера.
  @return ssize_t Количество прочитанных байт или -1 при ошибке.
  */
  virtual ssize_t Read(int fd, void* buffer, std::size_t count) = 0;

  /**
  @brief Удаляет наблюдение за директорией (аналог inotify_rm_watch).
  @param[in] fd Файловый дескриптор механизма мониторинга.
  @param[in] wd Дескриптор наблюдения.
  @return int 0 при успехе, -1 при ошибке.
  */
  virtual int RemoveWatch(int fd, int wd) = 0;

  /**
    @brief Закрывает файловый дескриптор механизма мониторинга.
    @param[in] fd Дескриптор, ранее полученный от Init().
    @return int 0 при успешном выполнении или -1 при ошибке.
    */
  virtual int Close(int fd) = 0;

  /**
    @brief Получает информацию о файловой системе для указанного пути.
    @param[in] path Путь к файлу или директории внутри целевой файловой системы.
    @param[out] buf Указатель на структуру для приема метаданных файловой
    системы.
    @return int 0 при успешном выполнении или -1 при ошибке.
    */
  virtual int StatFs(const std::string& path, struct statfs* buf) = 0;
};

}  // namespace stc::fs


================================================
FILE: src/directory_monitor.cpp
================================================
/**
@file directory_monitor.cpp
@brief Реализация фабрики мониторов с эвристикой выбора стратегии.
@version 1.1.2
@date 2026-07-22
*/
#include "stc/fs/directory_monitor.hpp"

#include <sys/statfs.h>

#include <stdexcept>
#include <system_error>

#include "inotify_monitor.hpp"
#include "native_inotify_system_calls.hpp"
#include "polling_monitor.hpp"

namespace stc::fs {

std::unique_ptr<IDirectoryMonitor> DirectoryMonitor::Create(
    const std::string& path, IDirectoryMonitor::Callback callback,
    std::chrono::seconds polling_interval,
    std::shared_ptr<IFileSystemSystemCalls> sys_calls) {
  if (!sys_calls) {
    sys_calls = std::make_shared<NativeInotifySystemCalls>();  // LCOV_EXCL_LINE
  }

  struct statfs stat_buf {};
  if (sys_calls->StatFs(path, &stat_buf) == 0) {
    // Эвристика: сетевые и FUSE файловые системы не поддерживают inotify.
    // Магические числа захардкожены для независимости от версий
    // <linux/magic.h>.
    const long f_type_val = static_cast<long>(stat_buf.f_type);

    if (f_type_val == 0x517BL ||      // SMB_SUPER_MAGIC
        f_type_val == 0xFF534D42L ||  // CIFS_MAGIC_NUMBER
        f_type_val == 0x65735546L ||  // FUSE_SUPER_MAGIC
        f_type_val == 0x6969L)        // NFS_SUPER_MAGIC
    {
      return std::make_unique<PollingMonitor>(path, std::move(callback),
                                              polling_interval);
    }
  } else {
    throw std::system_error(
        errno, std::system_category(),
        "DirectoryMonitor: statfs failed for path: " + path);
  }

  return std::make_unique<InotifyMonitor>(path, std::move(callback),
                                          std::move(sys_calls));
}

std::unique_ptr<IDirectoryMonitor> DirectoryMonitor::CreateWithStrategy(
    MonitoringStrategy strategy, const std::string& path,
    IDirectoryMonitor::Callback callback, std::chrono::seconds polling_interval,
    std::shared_ptr<IFileSystemSystemCalls> sys_calls) {
  if (strategy == MonitoringStrategy::Auto) {
    return Create(path, std::move(callback), polling_interval, sys_calls);
  }

  if (!sys_calls) {
    sys_calls = std::make_shared<NativeInotifySystemCalls>();
  }

  if (strategy == MonitoringStrategy::Inotify) {
    return std::make_unique<InotifyMonitor>(path, std::move(callback),
                                            sys_calls);
  }

  return std::make_unique<PollingMonitor>(path, std::move(callback),
                                          polling_interval);
}

}  // namespace stc::fs


================================================
FILE: src/inotify_monitor.cpp
================================================
/**
@file inotify_monitor.cpp
@brief Реализация событийного монитора на базе inotify.
@version 1.1.2
@date 2026-07-22
*/
#include "inotify_monitor.hpp"

#include <sys/inotify.h>

#include <cerrno>
#include <filesystem>
#include <stdexcept>
#include <system_error>

namespace stc::fs {

InotifyMonitor::InotifyMonitor(
    const std::string& path, Callback callback,
    std::shared_ptr<IFileSystemSystemCalls> sys_calls)
    : path_(std::filesystem::absolute(path).string()),
      callback_(std::move(callback)),
      sys_calls_(std::move(sys_calls)) {
  if (!sys_calls_) {
    throw std::invalid_argument(
        "InotifyMonitor: System calls interface cannot be null");
  }
}

InotifyMonitor::~InotifyMonitor() { InotifyMonitor::Stop(); }

void InotifyMonitor::Start() {
  if (inotify_fd_ != -1) return;

  inotify_fd_ = sys_calls_->Init();
  if (inotify_fd_ < 0) {
    throw std::system_error(
        errno, std::system_category(),
        "InotifyMonitor: Failed to initialize inotify for " + path_);
  }

  uint32_t mask =
      IN_CLOSE_WRITE | IN_MOVED_TO | IN_DELETE | IN_MOVED_FROM | IN_MODIFY;

  watch_descriptor_ = sys_calls_->AddWatch(inotify_fd_, path_, mask);
  if (watch_descriptor_ < 0) {
    sys_calls_->Close(inotify_fd_);
    inotify_fd_ = -1;
    throw std::system_error(errno, std::system_category(),
                            "InotifyMonitor: Failed to add watch for " + path_);
  }

  // Перехватываем исключения на границе потока, чтобы избежать std::terminate
  worker_thread_ = std::jthread([this](std::stop_token stoken) {
    try {
      Run(stoken);
    } catch (...) {
      std::lock_guard<std::mutex> lock(exception_mutex_);
      exception_ = std::current_exception();
    }
  });
}

void InotifyMonitor::Stop() {
  if (inotify_fd_ == -1) return;

  worker_thread_.request_stop();

  if (watch_descriptor_ >= 0) {
    sys_calls_->RemoveWatch(inotify_fd_, watch_descriptor_);
    watch_descriptor_ = -1;
  }
  sys_calls_->Close(inotify_fd_);
  inotify_fd_ = -1;

  if (worker_thread_.joinable()) {
    worker_thread_.join();
  }
}

void InotifyMonitor::Run(std::stop_token stoken) {
  constexpr std::size_t kBufferSize = 4096;
  alignas(struct inotify_event) char buffer[kBufferSize];

  while (!stoken.stop_requested()) {
    ssize_t length = sys_calls_->Read(inotify_fd_, buffer, kBufferSize);

    if (length < 0) {
      if (stoken.stop_requested()) break;
      if (errno == EAGAIN || errno == EWOULDBLOCK) {
        std::this_thread::sleep_for(std::chrono::milliseconds(100));
        continue;
      }
      throw std::system_error(errno, std::system_category(),
                              "InotifyMonitor: read failed");
    }

    std::size_t offset = 0;
    while (offset < static_cast<std::size_t>(length)) {
      const struct inotify_event* event =
          reinterpret_cast<const struct inotify_event*>(&buffer[offset]);

      if (event->len > 0) {
        std::string full_path =
            (std::filesystem::path(path_) / event->name).string();

        if (event->mask & (IN_CLOSE_WRITE | IN_MOVED_TO)) {
          callback_(Event::Created, full_path);
        }
        if (event->mask & (IN_DELETE | IN_MOVED_FROM)) {
          callback_(Event::Deleted, full_path);
        }
        if (event->mask & IN_MODIFY) {
          callback_(Event::Modified, full_path);
        }
      }
      offset += sizeof(struct inotify_event) + event->len;
    }
  }
}

std::exception_ptr InotifyMonitor::GetException() const noexcept {
  std::lock_guard<std::mutex> lock(exception_mutex_);
  return exception_;
}

}  // namespace stc::fs


================================================
FILE: src/inotify_monitor.hpp
================================================
/**
@file inotify_monitor.hpp
@brief Событийный монитор на базе inotify.
@version 1.1.2
@date 2026-07-22
*/
#pragma once

#include <exception>
#include <memory>
#include <mutex>
#include <string>
#include <thread>

#include "stc/fs/i_directory_monitor.hpp"
#include "stc/fs/i_file_system_system_calls.hpp"

namespace stc::fs {

/**
@class InotifyMonitor
@brief Обеспечивает мгновенное обнаружение событий через inotify.
@internal Внутренний класс, инкапсулирующий Linux-специфичную логику.
*/
class InotifyMonitor : public IDirectoryMonitor {
 public:
  /**
    @brief Конструктор монитора.
    @param[in] path Путь к наблюдаемой директории.
    @param[in] callback Функция-обработчик событий.
    @param[in] sys_calls Инъекция системных вызовов (для DI и тестирования).
    @throw std::invalid_argument Если sys_calls равен nullptr.
    */
  InotifyMonitor(const std::string& path, Callback callback,
                 std::shared_ptr<IFileSystemSystemCalls> sys_calls);

  /// @brief Деструктор. Гарантирует остановку потока и освобождение ресурсов.
  ~InotifyMonitor() override;

  InotifyMonitor(const InotifyMonitor&) = delete;
  InotifyMonitor& operator=(const InotifyMonitor&) = delete;

  /**
    @brief Запускает фоновый поток событийного мониторинга.
    @throw std::system_error При ошибках инициализации механизма мониторинга или
    регистрации наблюдения.
    */
  void Start() override;

  /// @brief Останавливает фоновый поток мониторинга и освобождает системные
  /// ресурсы.
  void Stop() override;

  /**
    @brief Извлекает состояние фонового потока на наличие фатальных ошибок.
    @return std::exception_ptr Указатель на перехваченное исключение или
    nullptr, если поток работает штатно.
    */
  [[nodiscard]] std::exception_ptr GetException() const noexcept;

 private:
  /**
    @brief Основной цикл обработки событий inotify.
    @param[in] stoken Токен кооперативной остановки потока.
    @private Внутренний метод, вызываемый из фонового std::jthread.
    */
  void Run(std::stop_token stoken);

  /// @private Абсолютный путь к наблюдаемой директории. Нормализуется в
  /// конструкторе для исключения зависимости от текущего рабочего каталога
  /// (CWD).
  std::string path_;

  /// @private Пользовательская функция обратного вызова для асинхронной
  /// обработки событий файловой системы.
  Callback callback_;

  /// @private Интерфейс системных вызовов, внедряемый для реализации паттерна
  /// инверсии зависимостей (DI) и обеспечения 100% тестируемости.
  std::shared_ptr<IFileSystemSystemCalls> sys_calls_;

  /// @private Файловый дескриптор экземпляра inotify. Значение -1 является
  /// инвариантом, указывающим на неинициализированное или корректно
  /// остановленное состояние.
  int inotify_fd_{-1};

  /// @private Дескриптор наблюдения (watch descriptor), возвращаемый системным
  /// вызовом регистрации пути. Используется для точечного удаления наблюдения.
  int watch_descriptor_{-1};

  /// @private Фоновый поток обработки событий на базе std::jthread. Гарантирует
  /// поддержку кооперативной остановки (std::stop_token) и автоматический join
  /// в деструкторе.
  std::jthread worker_thread_;

  /// @private Мьютекс для обеспечения потокобезопасного доступа (чтения и
  /// записи) к указателю на исключение из разных потоков.
  mutable std::mutex exception_mutex_;

  /// @private Указатель на исключение, перехваченное в фоновом потоке.
  /// Предотвращает вызов std::terminate и позволяет основному потоку извлечь
  /// ошибку через GetException().
  std::exception_ptr exception_{nullptr};
};

}  // namespace stc::fs


================================================
FILE: src/native_inotify_system_calls.cpp
================================================
/**
@file native_inotify_system_calls.cpp
@brief Реализация нативных системных вызовов Linux.
@version 1.0.0
@date 2026-07-22
*/
#include "native_inotify_system_calls.hpp"

#include <linux/magic.h>
#include <sys/inotify.h>
#include <sys/statfs.h>
#include <unistd.h>

namespace stc::fs {

int NativeInotifySystemCalls::Init() {
  return inotify_init1(IN_NONBLOCK | IN_CLOEXEC);
}

int NativeInotifySystemCalls::AddWatch(int fd, const std::string& path,
                                       uint32_t mask) {
  return inotify_add_watch(fd, path.c_str(), mask);
}

ssize_t NativeInotifySystemCalls::Read(int fd, void* buffer,
                                       std::size_t count) {
  return read(fd, buffer, count);
}

int NativeInotifySystemCalls::RemoveWatch(int fd, int wd) {
  return inotify_rm_watch(fd, wd);
}

int NativeInotifySystemCalls::Close(int fd) { return close(fd); }

int NativeInotifySystemCalls::StatFs(const std::string& path,
                                     struct statfs* buf) {
  return statfs(path.c_str(), buf);
}

NativeInotifySystemCalls::~NativeInotifySystemCalls() = default;

}  // namespace stc::fs


================================================
FILE: src/native_inotify_system_calls.hpp
================================================
/**
@file native_inotify_system_calls.hpp
@brief Нативная реализация системных вызовов для Linux (inotify, statfs).
@version 1.0.0
@date 2026-07-22
*/
#pragma once

#include "stc/fs/i_file_system_system_calls.hpp"

namespace stc::fs {

/**
@class NativeInotifySystemCalls
@brief Делегирует вызовы непосредственно в API ядра Linux.
@private Внутренний класс, не экспортируемый в публичный API.
*/
class NativeInotifySystemCalls : public IFileSystemSystemCalls {
 public:
  /// @brief Виртуальный деструктор.
  ~NativeInotifySystemCalls() override;

  /**
    @brief Инициализирует низкоуровневый механизм мониторинга файловой системы.
    @return int Дескриптор механизма мониторинга или -1 при ошибке.
    */
  int Init() override;

  /**
    @brief Регистрирует наблюдение за изменениями в указанной директории.
    @param[in] fd Дескриптор механизма мониторинга.
    @param[in] path Абсолютный путь к наблюдаемой директории.
    @param[in] mask Битовая маска типов событий.
    @return int Дескриптор наблюдения (watch descriptor) или -1 при ошибке.
    */
  int AddWatch(int fd, const std::string& path, uint32_t mask) override;

  /**
    @brief Читает данные о событиях из механизма мониторинга в указанный буфер.
    @param[in] fd Дескриптор механизма мониторинга.
    @param[out] buffer Указатель на буфер памяти для приема данных.
    @param[in] count Максимальный размер буфера в байтах.
    @return ssize_t Количество успешно прочитанных байт или -1 при ошибке.
    */
  ssize_t Read(int fd, void* buffer, std::size_t count) override;

  /**
    @brief Отменяет наблюдение за ранее зарегистрированным путем.
    @param[in] fd Дескриптор механизма мониторинга.
    @param[in] wd Дескриптор наблюдения, полученный от AddWatch().
    @return int 0 при успешном выполнении или -1 при ошибке.
    */
  int RemoveWatch(int fd, int wd) override;

  /**
    @brief Закрывает файловый дескриптор механизма мониторинга.
    @param[in] fd Файловый дескриптор, ранее полученный от Init().
    @return int 0 при успешном выполнении или -1 при ошибке.
    */
  int Close(int fd) override;

  /**
    @brief Получает статистическую информацию о файловой системе для указанного
    пути.
    @param[in] path Путь к файлу или директории внутри целевой файловой системы.
    @param[out] buf Указатель на структуру для приема метаданных файловой
    системы.
    @return int 0 при успешном выполнении или -1 при ошибке.
    */
  int StatFs(const std::string& path, struct statfs* buf) override;
};

}  // namespace stc::fs


================================================
FILE: src/polling_monitor.cpp
================================================
/**
@file polling_monitor.cpp
@brief Реализация универсального монитора на базе опроса.
@version 1.1.1
@date 2026-07-22
*/
#include "polling_monitor.hpp"

#include <filesystem>
#include <stdexcept>

namespace stc::fs {

PollingMonitor::PollingMonitor(const std::string& path, Callback callback,
                               std::chrono::seconds polling_interval)
    : path_(std::filesystem::absolute(path).string()),
      callback_(std::move(callback)),
      polling_interval_(polling_interval) {
  if (!std::filesystem::exists(path_) ||
      !std::filesystem::is_directory(path_)) {
    throw std::runtime_error(
        "PollingMonitor: Path does not exist or is not a directory: " +
        path_);  // LCOV_EXCL_LINE
  }
}

PollingMonitor::~PollingMonitor() { PollingMonitor::Stop(); }

void PollingMonitor::Start() {
  if (worker_thread_.joinable()) return;

  for (const auto& entry : std::filesystem::directory_iterator(path_)) {
    if (entry.is_regular_file()) {
      known_files_[entry.path().string()] = entry.last_write_time();
    }
  }

  worker_thread_ = std::jthread([this](std::stop_token stoken) {
    try {
      Run(stoken);
    } catch (...) {
      std::lock_guard<std::mutex> lock(exception_mutex_);
      exception_ = std::current_exception();
    }
  });
}

void PollingMonitor::Stop() {
  if (!worker_thread_.joinable()) return;

  worker_thread_.request_stop();
  worker_thread_.join();
}

void PollingMonitor::Run(std::stop_token stoken) {
    while (!stoken.stop_requested()) {
        auto deadline = std::chrono::steady_clock::now() + polling_interval_;
        while (std::chrono::steady_clock::now() < deadline && !stoken.stop_requested()) {
            std::this_thread::sleep_for(std::chrono::milliseconds(100));
        }
        if (stoken.stop_requested()) break;

        if (!std::filesystem::exists(path_)) {
            throw std::runtime_error("PollingMonitor: Path disappeared: " + path_);
        }

        try {
            // 1. Формируем текущий снимок директории
            std::unordered_map<std::string, FileState> current_files;
            for (const auto& entry : std::filesystem::directory_iterator(path_)) {
                if (entry.is_regular_file()) {
                    try {
                        current_files[entry.path().string()] = {
                            entry.file_size(),
                            entry.last_write_time()
                        };
                    } catch (const std::filesystem::filesystem_error&) {
                        // Файл мог быть удален между итерациями iterator
                        continue;
                    }
                }
            }

            // 2. Обработка известных (уже стабилизированных) файлов
            for (auto it = known_files_.begin(); it != known_files_.end(); ) {
                auto curr_it = current_files.find(it->first);
                if (curr_it == current_files.end()) {
                    callback_(Event::Deleted, it->first);
                    it = known_files_.erase(it);
                } else {
                    if (curr_it->second.mtime != it->second) {
                        callback_(Event::Modified, it->first);
                        it->second = curr_it->second.mtime; // Обновляем mtime
                    }
                    ++it;
                }
            }

            // 3. Обработка новых и ожидающих (pending) файлов
            for (const auto& [file, state] : current_files) {
                if (known_files_.find(file) != known_files_.end()) {
                    continue; // Файл уже стабилен и обработан
                }

                auto pending_it = pending_files_.find(file);
                if (pending_it == pending_files_.end()) {
                    // Первый раз видим файл — добавляем в pending
                    pending_files_[file] = state;
                } else {
                    // Второй раз видим файл — сравниваем состояние
                    if (pending_it->second.size == state.size && 
                        pending_it->second.mtime == state.mtime) {
                        // Состояние не изменилось за интервал polling_interval — файл готов
                        callback_(Event::Created, file);
                        known_files_[file] = state.mtime;
                        pending_files_.erase(pending_it);
                    } else {
                        // Файл все еще пишется — обновляем pending-состояние
                        pending_it->second = state;
                    }
                }
            }

            // 4. Очистка pending-файлов, которые исчезли из директории
            for (auto it = pending_files_.begin(); it != pending_files_.end(); ) {
                if (current_files.find(it->first) == current_files.end()) {
                    it = pending_files_.erase(it);
                } else {
                    ++it;
                }
            }

        } catch (const std::filesystem::filesystem_error& e) {
            throw std::runtime_error("PollingMonitor filesystem error: " + std::string(e.what()));
        }
    }
}

std::exception_ptr PollingMonitor::GetException() const noexcept {
  std::lock_guard<std::mutex> lock(exception_mutex_);
  return exception_;
}

}  // namespace stc::fs


================================================
FILE: src/polling_monitor.hpp
================================================
/**
@file polling_monitor.hpp
@brief Универсальный монитор на базе опроса директории (polling).
@version 1.1.0
@date 2026-07-22
*/
#pragma once

#include <chrono>
#include <filesystem>
#include <mutex>
#include <string>
#include <thread>
#include <unordered_map>

#include "stc/fs/i_directory_monitor.hpp"

namespace stc::fs {

/**
@class PollingMonitor
@brief Обеспечивает обнаружение событий путем периодического опроса директории.
@internal Внутренний класс, не экспортируемый в публичный API.
*/
class PollingMonitor : public IDirectoryMonitor {
 public:
  /**
    @brief Конструктор монитора.
    @param[in] path Абсолютный путь к директории.
    @param[in] callback Функция-обработчик событий.
    @param[in] polling_interval Интервал между опросами.
    @throw std::runtime_error Если путь не существует или не является
    директорией.
    */
  PollingMonitor(const std::string& path, Callback callback,
                 std::chrono::seconds polling_interval);

  /// @brief Деструктор. Гарантирует освобождение системных ресурсов и остановку
  /// фонового потока.
  ~PollingMonitor() override;

  PollingMonitor(const PollingMonitor&) = delete;
  PollingMonitor& operator=(const PollingMonitor&) = delete;

  /**
    @brief Запускает фоновый поток периодического опроса директории.
    @throw std::system_error При ошибках создания или запуска фонового потока.
    */
  void Start() override;

  /// @brief Останавливает фоновый поток периодического опроса.
  void Stop() override;

  /**
    @brief Извлекает состояние фонового потока на наличие фатальных ошибок.
    @return std::exception_ptr Указатель на перехваченное исключение или
    nullptr, если поток работает штатно.
    */
  [[nodiscard]] std::exception_ptr GetException() const noexcept;

 private:
  /**
    @brief Основной цикл периодического опроса и сравнения состояния директории.
    @param[in] stoken Токен кооперативной остановки потока.
    @private Внутренний метод, вызываемый из фонового std::jthread.
    */
  void Run(std::stop_token stoken);

  /// @private Абсолютный путь к наблюдаемой директории. Нормализуется в
  /// конструкторе для исключения зависимости от текущего рабочего каталога
  /// (CWD).
  std::string path_;

  /// @private Пользовательская функция обратного вызова для асинхронной
  /// обработки событий файловой системы.
  Callback callback_;

  /// @private Интервал времени между последовательными итерациями опроса
  /// состояния директории.
  std::chrono::seconds polling_interval_;

  /// @private Фоновый поток периодического опроса на базе std::jthread.
  /// Гарантирует поддержку кооперативной остановки (std::stop_token) и
  /// автоматический join в деструкторе.
  std::jthread worker_thread_;

  /// @private Снимок (snapshot) состояния директории, хранящий пути и время
  /// последней модификации файлов. Используется для вычисления дельты событий
  /// (Created, Modified, Deleted) между итерациями опроса.
  std::unordered_map<std::string, std::filesystem::file_time_type> known_files_;

  /// @private Структура для хранения состояния файла в процессе проверки стабильности.
  struct FileState {
    std::uintmax_t size;
    std::filesystem::file_time_type mtime;
  };

  /// @private Карта файлов, ожидающих подтверждения стабильности (два
  /// последовательных снимка).
  std::unordered_map<std::string, FileState> pending_files_;

  /// @private Мьютекс для обеспечения потокобезопасного доступа (чтения и
  /// записи) к указателю на исключение из разных потоков.
  mutable std::mutex exception_mutex_;

  /// @private Указатель на исключение, перехваченное в фоновом потоке
  /// (например, std::filesystem::filesystem_error). Предотвращает вызов
  /// std::terminate и позволяет основному потоку извлечь ошибку через
  /// GetException().
  std::exception_ptr exception_{nullptr};
};

}  // namespace stc::fs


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

add_executable(stc_fs_test
    directory_monitor_test.cpp
    inotify_monitor_test.cpp
    polling_monitor_test.cpp
    mock_system_calls.hpp
)

# Указываем пути к внутренним заголовкам (src/) и к самим тестам
target_include_directories(stc_fs_test PRIVATE 
    ${CMAKE_CURRENT_SOURCE_DIR}/../src
    ${CMAKE_CURRENT_SOURCE_DIR}
)

target_link_libraries(stc_fs_test PRIVATE 
    stc::fs 
    GTest::gtest_main 
    GTest::gmock_main
)

add_test(NAME stc_fs_test COMMAND stc_fs_test)


================================================
FILE: tests/directory_monitor_test.cpp
================================================
/**
@file directory_monitor_test.cpp
@brief Тесты фабрики DirectoryMonitor и эвристики statfs.
@version 1.0.2
@date 2026-07-24
*/
#include "stc/fs/directory_monitor.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>
#include <sys/statfs.h>

#include <filesystem>
#include <system_error>

#include "mock_system_calls.hpp"
// Подключение внутренних заголовков для проверки типов через dynamic_cast
#include "inotify_monitor.hpp"
#include "polling_monitor.hpp"

namespace stc::fs {

class DirectoryMonitorTest : public ::testing::Test {
 protected:
  std::string temp_dir_;
  std::shared_ptr<testing::MockFileSystemSystemCalls> mock_sys_calls_;
  IDirectoryMonitor::Callback dummy_callback_;

  void SetUp() override {
    temp_dir_ =
        (std::filesystem::temp_directory_path() / "stc_fs_dir_test").string();
    std::filesystem::create_directories(temp_dir_);

    mock_sys_calls_ = std::make_shared<testing::MockFileSystemSystemCalls>();
    dummy_callback_ = [](IDirectoryMonitor::Event, const std::string&) {};
  }

  void TearDown() override { std::filesystem::remove_all(temp_dir_); }
};

// ============================================================================
// Тесты автоматического выбора стратегии (Create)
// ============================================================================

TEST_F(DirectoryMonitorTest, CreateInotifyMonitorForExt4) {
  struct statfs fake_stat {};
  fake_stat.f_type = 0xEF53;  // EXT4_SUPER_MAGIC

  EXPECT_CALL(*mock_sys_calls_, StatFs(temp_dir_, ::testing::_))
      .WillOnce(::testing::DoAll(::testing::SetArgPointee<1>(fake_stat),
                                 ::testing::Return(0)));

  auto monitor = DirectoryMonitor::Create(
      temp_dir_, dummy_callback_, std::chrono::seconds(1), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<InotifyMonitor*>(monitor.get()), nullptr);
}

TEST_F(DirectoryMonitorTest, CreatePollingMonitorForSmb) {
  struct statfs fake_stat {};
  fake_stat.f_type = 0xFF534D42;  // CIFS_MAGIC_NUMBER

  EXPECT_CALL(*mock_sys_calls_, StatFs(temp_dir_, ::testing::_))
      .WillOnce(::testing::DoAll(::testing::SetArgPointee<1>(fake_stat),
                                 ::testing::Return(0)));

  auto monitor = DirectoryMonitor::Create(
      temp_dir_, dummy_callback_, std::chrono::seconds(1), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<PollingMonitor*>(monitor.get()), nullptr);
}

TEST_F(DirectoryMonitorTest, CreatePollingMonitorForFuse) {
  struct statfs fake_stat {};
  fake_stat.f_type = 0x65735546;  // FUSE_SUPER_MAGIC

  EXPECT_CALL(*mock_sys_calls_, StatFs(temp_dir_, ::testing::_))
      .WillOnce(::testing::DoAll(::testing::SetArgPointee<1>(fake_stat),
                                 ::testing::Return(0)));

  auto monitor = DirectoryMonitor::Create(
      temp_dir_, dummy_callback_, std::chrono::seconds(1), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<PollingMonitor*>(monitor.get()), nullptr);
}

TEST_F(DirectoryMonitorTest, ThrowSystemErrorOnStatFsFailure) {
  EXPECT_CALL(*mock_sys_calls_, StatFs(temp_dir_, ::testing::_))
      .WillOnce(::testing::Return(-1));

  EXPECT_THROW(
      DirectoryMonitor::Create(temp_dir_, dummy_callback_,
                               std::chrono::seconds(1), mock_sys_calls_),
      std::system_error);
}

// ============================================================================
// Тесты явного выбора стратегии (CreateWithStrategy)
// ============================================================================

TEST_F(DirectoryMonitorTest, CreateWithStrategy_Inotify_ReturnsInotifyMonitor) {
  auto monitor = DirectoryMonitor::CreateWithStrategy(
      DirectoryMonitor::MonitoringStrategy::Inotify, temp_dir_, dummy_callback_,
      std::chrono::seconds(5), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<InotifyMonitor*>(monitor.get()), nullptr);
}

TEST_F(DirectoryMonitorTest, CreateWithStrategy_Polling_ReturnsPollingMonitor) {
  auto monitor = DirectoryMonitor::CreateWithStrategy(
      DirectoryMonitor::MonitoringStrategy::Polling, temp_dir_, dummy_callback_,
      std::chrono::seconds(5), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<PollingMonitor*>(monitor.get()), nullptr);
}

TEST_F(DirectoryMonitorTest,
       CreateWithStrategy_Auto_DelegatesToCreateAndCallsStatFs) {
  // Настраиваем Mock для возврата локальной ФС (EXT4)
  struct statfs fake_stat {};
  fake_stat.f_type = 0xEF53;  // EXT4_SUPER_MAGIC

  EXPECT_CALL(*mock_sys_calls_, StatFs(::testing::_, ::testing::_))
      .WillOnce(::testing::DoAll(::testing::SetArgPointee<1>(fake_stat),
                                 ::testing::Return(0)));

  // Вызов с Auto должен успешно делегировать вызов в Create() и вернуть
  // InotifyMonitor
  auto monitor = DirectoryMonitor::CreateWithStrategy(
      DirectoryMonitor::MonitoringStrategy::Auto, temp_dir_, dummy_callback_,
      std::chrono::seconds(5), mock_sys_calls_);

  ASSERT_NE(monitor, nullptr);
  EXPECT_NE(dynamic_cast<InotifyMonitor*>(monitor.get()), nullptr);
}

}  // namespace stc::fs


================================================
FILE: tests/inotify_monitor_test.cpp
================================================
/**
@file inotify_monitor_test.cpp
@brief Тесты событийного монитора InotifyMonitor.
@version 1.0.2
@date 2026-07-22
*/
#include "inotify_monitor.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>
#include <sys/statfs.h>

#include <cerrno>
#include <chrono>
#include <condition_variable>
#include <filesystem>
#include <fstream>
#include <mutex>
#include <thread>
#include <vector>

#include "mock_system_calls.hpp"
#include "native_inotify_system_calls.hpp"
#include "stc/fs/i_directory_monitor.hpp"

namespace stc::fs {

class InotifyMonitorTest : public ::testing::Test {
 protected:
  std::string temp_dir_;
  std::mutex mtx_;
  std::condition_variable cv_;
  std::vector<std::pair<IDirectoryMonitor::Event, std::string>> events_;

  void SetUp() override {
    temp_dir_ = (std::filesystem::temp_directory_path() / "stc_fs_inotify_test")
                    .string();
    std::filesystem::create_directories(temp_dir_);
  }

  void TearDown() override { std::filesystem::remove_all(temp_dir_); }

  void OnEvent(IDirectoryMonitor::Event event, const std::string& path) {
    std::lock_guard<std::mutex> lock(mtx_);
    events_.emplace_back(event, path);
    cv_.notify_all();
  }

  bool WaitForEvents(size_t count, std::chrono::seconds timeout) {
    std::unique_lock<std::mutex> lock(mtx_);
    return cv_.wait_for(lock, timeout,
                        [this, count] { return events_.size() >= count; });
  }
};

TEST_F(InotifyMonitorTest, DetectsNewFile) {
  auto sys_calls = std::make_shared<NativeInotifySystemCalls>();
  InotifyMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); }, sys_calls);
  monitor.Start();

  std::string new_file =
      (std::filesystem::path(temp_dir_) / "test.txt").string();
  std::ofstream(new_file).close();

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(2)));
  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Created);
  EXPECT_EQ(events_[0].second, new_file);
  monitor.Stop();
}

TEST_F(InotifyMonitorTest, DetectsDeletedFile) {
  std::string existing_file =
      (std::filesystem::path(temp_dir_) / "existing.txt").string();
  std::ofstream(existing_file).close();

  auto sys_calls = std::make_shared<NativeInotifySystemCalls>();
  InotifyMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); }, sys_calls);
  monitor.Start();

  std::filesystem::remove(existing_file);

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(2)));
  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Deleted);
  EXPECT_EQ(events_[0].second, existing_file);
  monitor.Stop();
}

TEST_F(InotifyMonitorTest, DetectsModifiedFile) {
  std::string existing_file =
      (std::filesystem::path(temp_dir_) / "modify.txt").string();
  std::ofstream(existing_file).close();

  auto sys_calls = std::make_shared<NativeInotifySystemCalls>();
  InotifyMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); }, sys_calls);
  monitor.Start();

  std::ofstream(existing_file, std::ios::app) << "data";

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(2)));
  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Modified);
  EXPECT_EQ(events_[0].second, existing_file);
  monitor.Stop();
}

// --- Тесты для покрытия строк обработки ошибок и валидации ---

TEST_F(InotifyMonitorTest, ThrowsOnNullSystemCalls) {
  // Покрытие строки: System calls interface cannot be null
  EXPECT_THROW(InotifyMonitor(
                   temp_dir_, [](auto, auto) {}, nullptr),
               std::invalid_argument);
}

TEST_F(InotifyMonitorTest, ThrowsOnInitFailure) {
  // Покрытие строк: Failed to initialize inotify
  auto mock_sys =
      std::make_shared<stc::fs::testing::MockFileSystemSystemCalls>();

  EXPECT_CALL(*mock_sys, Init()).WillOnce(::testing::Return(-1));

  errno = EMFILE;

  EXPECT_THROW(InotifyMonitor(
                   temp_dir_, [](auto, auto) {}, mock_sys)
                   .Start(),
               std::system_error);
}

TEST_F(InotifyMonitorTest, ThrowsOnAddWatchFailure) {
  // Покрытие строк: Failed to add watch (и корректный Close inotify_fd)
  auto mock_sys =
      std::make_shared<stc::fs::testing::MockFileSystemSystemCalls>();

  EXPECT_CALL(*mock_sys, Init())
      .WillOnce(::testing::Return(5));  // Успешный init, вернули fd = 5

  EXPECT_CALL(*mock_sys, AddWatch(5, temp_dir_, ::testing::_))
      .WillOnce(::testing::Return(-1));  // Ошибка add_watch

  // Ожидаем, что при ошибке add_watch будет вызван Close для освобождения
  // ресурса
  EXPECT_CALL(*mock_sys, Close(5)).Times(1);

  errno = ENOSPC;

  InotifyMonitor monitor(
      temp_dir_, [](auto, auto) {}, mock_sys);

  EXPECT_THROW(monitor.Start(), std::system_error);
}

TEST_F(InotifyMonitorTest, ThrowsOnReadFailure) {
  // Покрытие строки: read failed
  auto mock_sys =
      std::make_shared<stc::fs::testing::MockFileSystemSystemCalls>();

  EXPECT_CALL(*mock_sys, Init()).WillOnce(::testing::Return(5));

  EXPECT_CALL(*mock_sys, AddWatch(5, temp_dir_, ::testing::_))
      .WillOnce(::testing::Return(10));  // Успешный add_watch

  // Симулируем критическую ошибку чтения (не EAGAIN, а например EFAULT)
  EXPECT_CALL(*mock_sys, Read(5, ::testing::_, ::testing::_))
      .WillRepeatedly(::testing::DoAll(
          ::testing::Invoke([](int, void*, size_t) { errno = EFAULT; }),
          ::testing::Return(-1)));

  // Ожидаем, что поток завершится с исключением, которое будет перехвачено в
  // GetException
  InotifyMonitor monitor(
      temp_dir_, [](auto, auto) {}, mock_sys);
  monitor.Start();

  // Даем фоновому потоку время столкнуться с ошибкой чтения
  std::this_thread::sleep_for(std::chrono::milliseconds(200));

  auto ex = monitor.GetException();
  ASSERT_NE(ex, nullptr)
      << "Expected an exception to be captured from the background thread";

  try {
    std::rethrow_exception(ex);
    FAIL() << "Expected std::system_error";
  } catch (const std::system_error& e) {
    EXPECT_THAT(e.what(), ::testing::HasSubstr("read failed"));
  }

  monitor.Stop();
}

TEST_F(InotifyMonitorTest, NativeSystemCallsDestructorsCoverage) {
  // 1. Покрытие базового деструктора (D2Ev)
  // Создание объекта на стеке. Деструктор вызывается при выходе из блока.
  {
    NativeInotifySystemCalls sys_stack;
    (void)sys_stack;  // Подавляем предупреждение об неиспользуемой переменной
  }

  // 2. Покрытие deleting деструктора (D0Ev)
  // Явное создание в куче и удаление через указатель на базовый класс.
  // Это единственный способ заставить компилятор сгенерировать и gcov
  // зафиксировать D0Ev.
  IFileSystemSystemCalls* base_ptr = new NativeInotifySystemCalls();
  delete base_ptr;
}

TEST_F(InotifyMonitorTest, NativeSystemCallsStatFsAndDestruction) {
  struct statfs buf {};
  {
    // Инстанцируем нативную реализацию на стеке
    NativeInotifySystemCalls sys;

    // Вызываем StatFs для реальной временной директории
    int result = sys.StatFs(temp_dir_, &buf);

    // Проверяем успешность выполнения и корректность заполнения буфера
    EXPECT_EQ(result, 0);
    EXPECT_NE(buf.f_type, 0);  // f_type не должен быть нулевым для валидной ФС
  }  // <-- При выходе из блока объект `sys` уничтожается,
     //     что гарантирует вызов деструктора ~NativeInotifySystemCalls()
}

}  // namespace stc::fs


================================================
FILE: tests/mock_system_calls.hpp
================================================
/**
@file mock_system_calls.hpp
@brief Мок для IFileSystemSystemCalls, используемый в unit-тестах фабрики.
@version 1.0.0
@date 2026-07-22
*/
#pragma once

#include <gmock/gmock.h>
#include <sys/statfs.h>

#include "stc/fs/i_file_system_system_calls.hpp"

namespace stc::fs::testing {

class MockFileSystemSystemCalls : public IFileSystemSystemCalls {
 public:
  MOCK_METHOD(int, Init, (), (override));
  MOCK_METHOD(int, AddWatch, (int fd, const std::string& path, uint32_t mask),
              (override));
  MOCK_METHOD(ssize_t, Read, (int fd, void* buffer, std::size_t count),
              (override));
  MOCK_METHOD(int, RemoveWatch, (int fd, int wd), (override));
  MOCK_METHOD(int, Close, (int fd), (override));
  MOCK_METHOD(int, StatFs, (const std::string& path, struct statfs* buf),
              (override));
};

}  // namespace stc::fs::testing


================================================
FILE: tests/polling_monitor_test.cpp
================================================
/**
@file polling_monitor_test.cpp
@brief Тесты универсального монитора PollingMonitor.
@version 1.0.3
@date 2026-07-22
*/
#include "polling_monitor.hpp"

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <chrono>
#include <condition_variable>
#include <filesystem>
#include <fstream>
#include <mutex>
#include <thread>
#include <vector>

#include "stc/fs/i_directory_monitor.hpp"

namespace stc::fs {

class PollingMonitorTest : public ::testing::Test {
 protected:
  std::string temp_dir_;
  std::mutex mtx_;
  std::condition_variable cv_;
  std::vector<std::pair<IDirectoryMonitor::Event, std::string>> events_;

  void SetUp() override {
    temp_dir_ = (std::filesystem::temp_directory_path() / "stc_fs_polling_test")
                    .string();
    std::filesystem::create_directories(temp_dir_);
  }

  void TearDown() override { std::filesystem::remove_all(temp_dir_); }

  void OnEvent(IDirectoryMonitor::Event event, const std::string& path) {
    std::lock_guard<std::mutex> lock(mtx_);
    events_.emplace_back(event, path);
    cv_.notify_all();
  }

  bool WaitForEvents(size_t count, std::chrono::seconds timeout) {
    std::unique_lock<std::mutex> lock(mtx_);
    return cv_.wait_for(lock, timeout,
                        [this, count] { return events_.size() >= count; });
  }
};

// --- Базовые тесты обнаружения событий ---

TEST_F(PollingMonitorTest, DetectsNewFile) {
  PollingMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); },
      std::chrono::seconds(1));
  monitor.Start();

  std::string new_file =
      (std::filesystem::path(temp_dir_) / "test.txt").string();
  std::ofstream(new_file).close();

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(3)));
  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Created);
  EXPECT_EQ(events_[0].second, new_file);
  monitor.Stop();
}

TEST_F(PollingMonitorTest, DetectsDeletedFile) {
  std::string existing_file =
      (std::filesystem::path(temp_dir_) / "existing.txt").string();
  std::ofstream(existing_file).close();

  PollingMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); },
      std::chrono::seconds(1));
  monitor.Start();

  std::filesystem::remove(existing_file);

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(3)));
  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Deleted);
  EXPECT_EQ(events_[0].second, existing_file);
  monitor.Stop();
}

TEST_F(PollingMonitorTest, DetectsModifiedFile) {
  std::string existing_file =
      (std::filesystem::path(temp_dir_) / "modify.txt").string();
  std::ofstream(existing_file).close();

  PollingMonitor monitor(
      temp_dir_, [this](auto e, const auto& p) { OnEvent(e, p); },
      std::chrono::seconds(1));
  monitor.Start();

  // Принудительно изменяем время модификации файла, чтобы обойти проблемы
  // с низким разрешением last_write_time в WSL2/DrvFs и гарантировать триггер
  // события.
  auto future_time =
      std::filesystem::file_time_type::clock::now() + std::chrono::hours(1);
  std::filesystem::last_write_time(existing_file, future_time);

  ASSERT_TRUE(WaitForEvents(1, std::chrono::seconds(3)));

  std::lock_guard<std::mutex> lock(mtx_);
  EXPECT_EQ(events_[0].first, IDirectoryMonitor::Event::Modified);
  EXPECT_EQ(events_[0].second, existing_file);

  monitor.Stop();
}

// --- Тесты для покрытия строк валидации и обработки ошибок (Строка 22 и 64)
// ---

TEST_F(PollingMonitorTest, ThrowsOnNonExistentPath) {
  // Покрытие строки 22: Path does not exist
  EXPECT_THROW(PollingMonitor(
                   "/non/existent/path/12345", [](auto, auto) {},
                   std::chrono::seconds(1)),
               std::runtime_error);
}

TEST_F(PollingMonitorTest, ThrowsOnFilePathInsteadOfDirectory) {
  // Покрытие строки 22: Path is not a directory
  std::string file_path =
      (std::filesystem::path(temp_dir_) / "not_a_dir.txt").string();
  std::ofstream(file_path).close();

  EXPECT_THROW(PollingMonitor(
                   file_path, [](auto, auto) {}, std::chrono::seconds(1)),
               std::runtime_error);
}

TEST_F(PollingMonitorTest, ThrowsWhenPathDisappears) {
  std::string disappearing_dir =
      (std::filesystem::temp_directory_path() / "stc_fs_disappear_test")
          .string();
  std::filesystem::create_directories(disappearing_dir);

  PollingMonitor monitor(
      disappearing_dir, [](auto, auto) {}, std::chrono::seconds(1));
  monitor.Start();

  std::filesystem::remove_all(disappearing_dir);

  // Ждем 3 секунды: 1 сек на интервал опроса + запас на планировщик ОС и I/O
  std::this_thread::sleep_for(std::chrono::seconds(3));

  auto ex = monitor.GetException();
  ASSERT_NE(ex, nullptr)
      << "Expected an exception to be captured from the background thread";

  try {
    std::rethrow_exception(ex);
    FAIL() << "Expected std::runtime_error";
  } catch (const std::runtime_error& e) {
    EXPECT_THAT(e.what(), ::testing::HasSubstr("Path disappeared"));
  }

  monitor.Stop();
}

}  // namespace stc::fs

