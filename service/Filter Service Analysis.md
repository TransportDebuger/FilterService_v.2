# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/service
Files analyzed: 126

Estimated tokens: 215.7k

## Directory Structure

Directory structure:
└── service/
    ├── CMakeLists.txt
    ├── comparison_list.csv
    ├── config.json
    ├── Doxyfile
    ├── stage5.md
    ├── xmlfilter
    ├── xmlfilter.service.txt
    ├── xmlservice
    ├── docs/
    │   ├── classes/
    │   │   ├── class_argument_parser.dox
    │   │   ├── class_ifile_storage.dox
    │   │   ├── class_master.dox
    │   │   ├── class_metrics_http_server.dox
    │   │   ├── class_service_controller.dox
    │   │   ├── class_worker.dox
    │   │   └── class_workers_container.dox
    │   ├── functions/
    │   │   ├── fn_argument_parser_parse.dox
    │   │   ├── fn_argument_parser_parse_config_file.dox
    │   │   ├── fn_argument_parser_parse_environment.dox
    │   │   ├── fn_argument_parser_parse_override.dox
    │   │   ├── fn_master_destructor.dox
    │   │   ├── fn_master_get_or_create_source_metrics.dox
    │   │   ├── fn_master_get_state.dox
    │   │   ├── fn_master_get_worker_count.dox
    │   │   ├── fn_master_health_check.dox
    │   │   ├── fn_master_master.dox
    │   │   ├── fn_master_reload.dox
    │   │   ├── fn_master_restart_all_monitoring.dox
    │   │   ├── fn_master_spawn_workers.dox
    │   │   ├── fn_master_start.dox
    │   │   ├── fn_master_stop.dox
    │   │   ├── fn_master_terminate_workers.dox
    │   │   ├── fn_metrics_http_server_handle_client.dox
    │   │   ├── fn_metrics_http_server_stop.dox
    │   │   ├── fn_metrics_http_server_worker_loop.dox
    │   │   ├── fn_service_controller_handle_shutdown.dox
    │   │   ├── fn_service_controller_handle_sighup.dox
    │   │   ├── fn_service_controller_initialize.dox
    │   │   ├── fn_service_controller_main_loop.dox
    │   │   ├── fn_service_controller_register_global_metrics.dox
    │   │   ├── fn_service_controller_run.dox
    │   │   ├── fn_worker_constructor.dox
    │   │   ├── fn_worker_destructor.dox
    │   │   ├── fn_worker_get_config.dox
    │   │   ├── fn_worker_get_file_hash.dox
    │   │   ├── fn_worker_get_filtered_file_path.dox
    │   │   ├── fn_worker_handle_file_error.dox
    │   │   ├── fn_worker_is_alive.dox
    │   │   ├── fn_worker_is_paused.dox
    │   │   ├── fn_worker_move_to_processed.dox
    │   │   ├── fn_worker_pause.dox
    │   │   ├── fn_worker_process_file.dox
    │   │   ├── fn_worker_restart.dox
    │   │   ├── fn_worker_restart_monitoring.dox
    │   │   ├── fn_worker_resume.dox
    │   │   ├── fn_worker_run.dox
    │   │   ├── fn_worker_start.dox
    │   │   ├── fn_worker_stop.dox
    │   │   ├── fn_worker_stop_gracefully.dox
    │   │   ├── fn_worker_update_average_duration.dox
    │   │   └── fn_worker_validate_paths.dox
    │   ├── pages/
    │   │   ├── page_argument_parser.dox
    │   │   ├── page_ifile_storage.dox
    │   │   ├── page_logging_config.dox
    │   │   ├── page_master.dox
    │   │   ├── page_metrics_descriptors.dox
    │   │   ├── page_metrics_http_server.dox
    │   │   ├── page_service_controller.dox
    │   │   ├── page_smb_integration.dox
    │   │   ├── page_worker.dox
    │   │   └── page_worker_container.dox
    │   └── structs/
    │       ├── struct_application_configuration.dox
    │       ├── struct_cli_arguments.dox
    │       ├── struct_global_metrics_descriptors.dox
    │       ├── struct_logger_sink_config.dox
    │       ├── struct_rotation_config.dox
    │       ├── struct_source_config.dox
    │       ├── struct_source_config_record_count_config.dox
    │       ├── struct_source_config_xml_filter_criterion.dox
    │       ├── struct_source_config_xml_namespace.dox
    │       └── struct_source_metrics_descriptors.dox
    ├── src/
    │   ├── filterservice.cpp
    │   ├── Repository Analysis.md
    │   ├── application/
    │   │   ├── argumentparser.cpp
    │   │   ├── argumentparser.hpp
    │   │   ├── master.cpp
    │   │   ├── master.hpp
    │   │   ├── service_controller.cpp
    │   │   ├── service_controller.hpp
    │   │   ├── worker.cpp
    │   │   ├── worker.hpp
    │   │   ├── workercontainer.hpp
    │   │   ├── XMLProcessor.cpp
    │   │   └── XMLProcessor.hpp
    │   ├── domain/
    │   │   ├── application_configuration.hpp
    │   │   ├── FilterListManager.cpp
    │   │   ├── FilterListManager.hpp
    │   │   ├── logging_config.hpp
    │   │   ├── sourceconfig.cpp
    │   │   ├── sourceconfig.hpp
    │   │   ├── DTO/
    │   │   │   └── metrics_descriptors.hpp
    │   │   └── ports/
    │   │       └── Ifilestorage.hpp
    │   └── infrastructure/
    │       ├── configuration/
    │       │   ├── config_reload_transaction.cpp
    │       │   ├── config_reload_transaction.hpp
    │       │   ├── configloader.cpp
    │       │   ├── configloader.hpp
    │       │   ├── configuration_service.cpp
    │       │   ├── configuration_service.hpp
    │       │   ├── configvalidator.cpp
    │       │   ├── configvalidator.hpp
    │       │   ├── enviromentprocessor.cpp
    │       │   └── enviromentprocessor.hpp
    │       ├── logging/
    │       │   ├── logger_factory.cpp
    │       │   └── logger_factory.hpp
    │       ├── metrics/
    │       │   ├── metrics_http_server.cpp
    │       │   └── metrics_http_server.hpp
    │       ├── storage/
    │       │   ├── AdapterFactory.cpp
    │       │   ├── AdapterFactory.hpp
    │       │   ├── FtpFileAdapter.cpp
    │       │   ├── FtpFileAdapter.hpp
    │       │   ├── LocalStorageAdapter.cpp
    │       │   └── LocalStorageAdapter.hpp
    │       └── system/
    │           ├── pid_file_manager.cpp
    │           ├── pid_file_manager.hpp
    │           └── signal_mask_guard.hpp
    └── tests/
        ├── config.json
        └── conftest.cpp


## Files Content

================================================
FILE: CMakeLists.txt
================================================
cmake_minimum_required(VERSION 3.20)
project(XmlFilterService VERSION 2.1.0 LANGUAGES CXX)

# ==============================================================================
# 1. Настройки компиляции
# ==============================================================================
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Включаем строгие предупреждения компилятора для раннего выявления ошибок
add_compile_options(-Wall -Wextra -Wpedantic)

# ==============================================================================
# 2. Внешние зависимости (Системные библиотеки)
# ==============================================================================
# Библиотеки для работы с XML и FTP
find_package(LibXml2 REQUIRED)
find_package(SQLite3 REQUIRED)
find_package(CURL REQUIRED)
find_package(OpenSSL REQUIRED)

# nlohmann/json: Пытаемся найти в системе, если нет - подтягиваем через FetchContent
find_package(nlohmann_json QUIET)
if(NOT nlohmann_json_FOUND)
    include(FetchContent)
    FetchContent_Declare(
        nlohmann_json
        GIT_REPOSITORY https://github.com/nlohmann/json.git
        GIT_TAG        v3.11.3
    )
    # Отключаем сборку тестов и примеров самой библиотеки json
    set(JSON_BuildTests OFF CACHE INTERNAL "")
    FetchContent_MakeAvailable(nlohmann_json)
endif()

# ==============================================================================
# 3. Инфраструктурные библиотеки (Монорепозиторий)
# ==============================================================================
# Принудительно отключаем тесты и санитайзеры для инфраструктурных библиотек,
# чтобы не засорять граф сборки основного сервиса и избежать конфликтов версий.
set(STC_FS_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_LOGGER_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_SIGNALS_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(STC_METRICS_BUILD_TESTS OFF CACHE BOOL "" FORCE)

# Подключаем исходники библиотек из директории libs/
add_subdirectory(${CMAKE_CURRENT_SOURCE_DIR}/../libs/stc_fs ${CMAKE_BINARY_DIR}/stc_fs)
add_subdirectory(${CMAKE_CURRENT_SOURCE_DIR}/../libs/stc_logger ${CMAKE_BINARY_DIR}/stc_logger)
add_subdirectory(${CMAKE_CURRENT_SOURCE_DIR}/../libs/stc_signal_router ${CMAKE_BINARY_DIR}/stc_signal_router)
add_subdirectory(${CMAKE_CURRENT_SOURCE_DIR}/../libs/stc_metrics_collector ${CMAKE_BINARY_DIR}/stc_metrics_collector)

# ==============================================================================
# 4. Сборка исходных файлов сервиса
# ==============================================================================
# Используем GLOB_RECURSE для автоматического включения всех .cpp файлов 
# из новой многослойной структуры (application, domain, infrastructure).
# Это избавляет от необходимости вручную прописывать каждый перемещенный файл.
file(GLOB_RECURSE SERVICE_SOURCES 
    "${CMAKE_CURRENT_SOURCE_DIR}/src/*.cpp"
)

# ==============================================================================
# 5. Целевой исполняемый файл
# ==============================================================================
add_executable(xmlfilter ${SERVICE_SOURCES})

# ==============================================================================
# 6. Настройка путей и линковка
# ==============================================================================
# Указываем src/ как корневую директорию для include.
# Это позволяет использовать короткие пути в коде: 
# #include "sourceconfig.hpp" или #include "configmanager.hpp"
target_include_directories(xmlfilter PRIVATE 
    ${CMAKE_CURRENT_SOURCE_DIR}/src
)

# Линкуем системные и инфраструктурные библиотеки.
# Примечание: Если в CMakeLists.txt библиотек не созданы алиасы (stc::fs), 
# замените их на реальные имена целей: stc_fs, stc_logger, stc_signal_router, stc_metrics_collector.
target_link_libraries(xmlfilter PRIVATE 
    # Системные зависимости
    LibXml2::LibXml2
    CURL::libcurl
    nlohmann_json::nlohmann_json
    OpenSSL::Crypto
    SQLite::SQLite3  # Добавлено для работы со списками сравнения
    
    # Инфраструктурные библиотеки проекта
    stc::fs
    stc::logger
    stc::signals
    stc::metrics
)

# ==============================================================================
# 7. Установка (Опционально, для сборки дистрибутива)
# ==============================================================================
install(TARGETS xmlfilter DESTINATION bin)


================================================
FILE: comparison_list.csv
================================================
lname,fname,patronymic,bdate,ndoc
ПУЕРОВ,СЕРГЕЙ,ГРИГОРЬЕВИЧ,1957-06-09,3703795485
ULYANOV,ARTEM,VLADIMIROVICH,1979-11-15,7802571832
ГЛУЩЕНКО,МИХАИЛ,СЕРГЕЕВИЧ,1998-08-13,6018374094
СЕМЕНОВ,АЛИ,ХАДЖИ МУРАТОВИЧ,1972-10-19,9111628299
СЛАСТИН,СТЕПАН,АЛЕКСАНДРОВИЧ,2000-06-07,649495745
HAM,SUYEON,,1979-09-11,M63752528
LIN,SIZI,,1993-08-08,G61336580
PROKHORENKO,ANTON,ANTON,1965-11-02,753229183
СУХАРЕВ,РУСЛАН,ВАЛЕРИЕВИЧ,1979-12-10,2503602890
УТКИНА,ТАТЬЯНА,ЮРЬЕВНА,1979-03-13,5600188984
ALIEVA,FARIDA,,1994-02-08,730575948



================================================
FILE: config.json
================================================
{
  "defaults": {
    "logging": {
      "level": "info",
      "max_file_size": 10485760
    },
    "sources": {
      "file_mask": "*.xml",
      "processed_dir": "/backup/processed",
      "bad_dir": "/data/bad",
      "excluded_dir": "/data/excluded",
      "filtered_template": "{filename}_filtered.{ext}",
      "excluded_template": "{filename}_excluded.{ext}"
    }
  },
  "environments": {
    "production": {
      "logging": [
        {
          "type": "async_file",
          "level": "debug",
          "file": "./prod_app.log",
          "rotated": true,
          "max_file_size": 10485760
        },
        {
          "type": "console",
          "level": "info"
        }
      ],
      "sources": [
        {
          "name": "local_bypass",
          "type": "local",
          "path": "/opt/test/data/bypass",
          "file_mask": "*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}.{ext}",
          "filtering_enabled": false,
          "check_interval": 10,
          "enabled": true
        },
        {
          "name": "local_ship_processing",
          "type": "local",
          "path": "/opt/test/data/ship",
          "file_mask": "PD_SHIP*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "namespaces": [
              {
                "prefix": "ns2",
                "uri": "http://www.egis-otb.ru/data/pdp/"
              },
              {
                "prefix": "ns4",
                "uri": "http://www.egis-otb.ru/export/"
              }
            ],
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_auto_processing",
          "type": "local",
          "path": "/opt/test/data/auto",
          "file_mask": "PD_AUTO*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_rail_processing",
          "type": "local",
          "path": "/opt/test/data/rail",
          "file_mask": "PD_RAIL*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_avia_processing",
          "type": "local",
          "path": "/opt/test/data/avia",
          "file_mask": "PD_AVIA*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "record_count": {
              "xpath": "//Export",
              "attribute": "recordCount"
            },
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.7,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//pdp/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//pdp/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        }
      ],
      "comparison_list": "./comparison_list.csv"
    }
  }
}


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

PROJECT_NAME           = "Brickgames Tetris"

# The PROJECT_NUMBER tag can be used to enter a project or revision number. This
# could be handy for archiving the generated documentation or if some version
# control system is used.

PROJECT_NUMBER         =  C7_1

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

PYTHON_DOCSTRING       = YES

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

INTERNAL_DOCS          = NO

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

EXCLUDE_PATTERNS       =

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

USE_MDFILE_AS_MAINPAGE =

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

USE_MATHJAX            = NO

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

MATHJAX_EXTENSIONS     =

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

GENERATE_LATEX         = YES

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
FILE: stage5.md
================================================
[Binary file]


================================================
FILE: xmlfilter
================================================
[Binary file]


================================================
FILE: xmlfilter.service.txt
================================================
[Binary file]


================================================
FILE: xmlservice
================================================
[Binary file]


================================================
FILE: docs/classes/class_argument_parser.dox
================================================
/**
 * @class stc::ArgumentParser
 *
 * @details
 * Класс инкапсулирует логику разбора аргументов командной строки
 * и трансляции их в строгий типобезопасный DTO
 * @ref stc::CliArguments. Является первой точкой входа в
 * конвейере инициализации @ref stc::ServiceController.
 *
 * Архитектурное решение возврата структуры DTO вместо прямой
 * модификации полей контроллера реализует принцип единственной
 * ответственности (SRP). Парсер не знает о существовании
 * файловой системы, сетевых портов или подсистемы логирования;
 * его единственная задача — синтаксическая валидация входного
 * потока символов и семантическое сопоставление ключей со
 * значениями.
 *
 * Механизм переопределений конфигурации (--override) использует
 * карту @c std::unordered_map для накопления произвольного
 * количества пар ключ-значение. Это позволяет гибко модифицировать
 * любую ветвь JSON-конфигурации без необходимости создания
 * специализированных CLI-флагов для каждого параметра.
 * Синтаксис @c key:value жестко фиксируется для исключения
 * неоднозначности при парсинге.
 *
 * Поддержка двух форматов передачи значений для флагов
 * @c --config-file и @c --environment (через знак равенства
 * или пробел) реализована посредством явной проверки префиксов
 * и управления индексом @c i в цикле обхода массива @c argv.
 *
 * @pre Метод @c Parse вызывается исключительно из основного
 *      потока на этапе старта приложения до инициализации
 *      любых фоновых подсистем и записи PID-файла.
 *
 * @note Класс не имеет изменяемого состояния (stateless).
 *       Метод @c Parse использует только локальные переменные
 *       стека, что делает его потокобезопасным для вызова из
 *       любых контекстов, хотя фактически он используется
 *       исключительно в основном потоке при старте.
 *
 * @code
 * stc::ArgumentParser parser;
 * try {
 *     stc::CliArguments args = parser.Parse(argc, argv);
 *     if (args.help_requested) { /* ... */ }
 * } catch (const std::invalid_argument& e) {
 *     std::cerr << e.what() << '\n';
 *     return EXIT_FAILURE;
 * }
 * @endcode
 *
 * @see stc::CliArguments
 * @see stc::ServiceController::Run
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 3.0.0
 */


================================================
FILE: docs/classes/class_ifile_storage.dox
================================================
[Binary file]


================================================
FILE: docs/classes/class_master.dox
================================================
[Binary file]


================================================
FILE: docs/classes/class_metrics_http_server.dox
================================================
/**
 * @class stc::MetricsHttpServer
 *
 * @details
 * Класс является инфраструктурным адаптером и не имеет жесткой
 * привязки к @ref stc::metrics::MetricsRegistry. Для получения
 * текстового дампа используется делегат
 * @c std::function<std::string()>. Это реализует принцип
 * Dependency Inversion Principle (DIP), обеспечивая слабую
 * связанность и возможность изолированного тестирования.
 *
 * Сетевой ввод-вывод инкапсулирован в фоновом потоке
 * (@c std::jthread). Поток использует системный вызов
 * @c poll() с таймаутом 500 мс для ожидания соединений.
 * Использование @c poll() вместо @c epoll обосновано тем,
 * что сервер обслуживает единственный эндпоинт, опрашиваемый
 * с низким интервалом. Таймаут необходим для периодической
 * проверки @c std::stop_token, что гарантирует кооперативную
 * остановку потока без зависания на блокирующем @c accept().
 *
 * Класс строго следует идиоме RAII. Деструктор гарантирует
 * корректное завершение фонового потока и освобождение
 * файлового дескриптора. Метод @c Stop() выполняет строгую
 * последовательность для разблокировки потока:
 * 1. Вызов @c request_stop() у @c std::jthread.
 * 2. Системный вызов @c shutdown(fd, SHUT_RDWR).
 * 3. Системный вызов @c close(fd).
 * Вызов @c shutdown() критичен: он принудительно прерывает
 * блокирующий @c poll(), возвращая управление в цикл проверки
 * токена остановки.
 *
 * Обработка HTTP-запросов намеренно минималистична. Сервер
 * читает до 1024 байт и проверяет только первую строку на
 * наличие паттерна @c GET /metrics. Поддержка HTTP Keep-Alive
 * отсутствует; каждый ответ завершается заголовком
 * @c Connection: close.
 *
 * Аллокации памяти на «горячем пути» минимизированы. Буфер
 * HTTP-ответа предварительно резервируется через
 * @c std::string::reserve() на основе размера payload, что
 * исключает реаллокации при конкатенации строк.
 *
 * Вызов делегата получения payload из потока HTTP-сервера
 * потокобезопасен. Внутренний реестр метрик использует
 * @c std::shared_lock при экспорте, что не блокирует рабочие
 * потоки, обновляющие метрики через lock-free атомики.
 *
 * @see stc::ServiceController
 * @see stc::metrics::MetricsRegistry
 *
 * @since 4.1.0
 */


================================================
FILE: docs/classes/class_service_controller.dox
================================================
/**
 * @class stc::ServiceController
 *
 * @details
 * Класс является корнем композиции (Composition Root) и
 * оркестратором жизненного цикла приложения XmlFilterService.
 * Он инкапсулирует инициализацию, связывание зависимостей и
 * управление завершением работы всех подсистем.
 *
 * @subsection sub_arch_composition_root Корень композиции
 * Класс централизует внедрение зависимостей (Dependency
 * Injection). Все
 * инфраструктурные адаптеры (логирование, метрики, сигналы,
 * PID-файл) и доменные компоненты (Master, FilterListManager)
 * создаются и связываются в единой точке входа метода @c Run.
 *
 * @subsection sub_arch_lifecycle Управление жизненным циклом
 * Метод @c Run реализует строгую последовательность инициализации:
 * 1. Блокировка сигналов POSIX на уровне потока.
 * 2. Парсинг аргументов командной строки.
 * 3. Запись PID-файла (гарантия единственности экземпляра).
 * 4. Сборка конфигурации (Configuration Pipeline).
 * 5. Инициализация логгера и реестра метрик.
 * 6. Запуск @c SignalRouter и оркестратора @c Master.
 * 7. Вход в блокирующий @c MainLoop.
 * 8. Детерминированный @c HandleShutdown при выходе.
 *
 * @subsection sub_arch_concurrency Потокобезопасность
 * Управление состоянием основного цикла опирается на
 * атомарные примитивы и примитивы синхронизации:
 * - Флаги @c running_ и @c shutdown_requested_ используют
 *   @c std::atomic<bool> с порядком памяти
 *   @c memory_order_acquire / @c memory_order_release для
 *   lock-free проверок состояния из обработчиков сигналов.
 * - @c MainLoop использует @c std::mutex и
 *   @c std::condition_variable для блокировки основного
 *   потока с возможностью периодического выполнения
 *   @c healthCheck() и мгновенного пробуждения по сигналу.
 * - Перезагрузка по @c SIGHUP инкапсулирована в
 *   @c ConfigReloadTransaction (RAII), что гарантирует
 *   атомарный откат к предыдущему состоянию при любой
 *   ошибке валидации или инициализации новых компонентов.
 *
 * @subsection sub_arch_metrics Интеграция с метриками
 * Метод @c GetMetricsPayload делегирует сериализацию
 * @c stc::metrics::ExportToPrometheus. Экспорт захватывает
 * @c std::shared_lock внутри реестра, что не блокирует
 * рабочие потоки, обновляющие метрики через lock-free
 * атомарные операции.
 *
 * @warning Текущая реализация использует жестко заданный
 *          путь к PID-файлу (@c /var/run/xmlfilter.pid).
 *          Это требует привилегий суперпользователя и
 *          препятствует запуску нескольких экземпляров
 *          сервиса на одном хосте или в контейнерах без
 *          root-прав. Данный аспект является известным
 *          техническим долгом.
 *
 * @dot
 * digraph ServiceControllerArchitecture {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     ServiceController [label="ServiceController\n(Composition Root)"];
 *     ArgumentParser [label="ArgumentParser"];
 *     ConfigService [label="ConfigurationService"];
 *     SignalRouter [label="SignalRouter"];
 *     Master [label="Master (Orchestrator)"];
 *     MetricsRegistry [label="MetricsRegistry"];
 *     PidFileManager [label="PidFileManager"];
 *
 *     ArgumentParser -> ServiceController [label="CLI Args"];
 *     ConfigService -> ServiceController [label="AppConfig"];
 *     ServiceController -> SignalRouter [label="Start/Stop"];
 *     ServiceController -> Master [label="Start/Reload/Stop"];
 *     ServiceController -> MetricsRegistry [label="Register/Export"];
 *     ServiceController -> PidFileManager [label="Write/Remove"];
 * }
 * @enddot
 *
 * @see stc::Master
 * @see stc::signals::SignalRouter
 * @see stc::metrics::MetricsRegistry
 * @see stc::ConfigReloadTransaction
 *
 * @since 4.0.0
 */


================================================
FILE: docs/classes/class_worker.dox
================================================
/**
 * @class stc::Worker
 *
 * @details
 * Класс инкапсулирует жизненный цикл мониторинга и обработки
 * файлов для одного конкретного источника данных
 * (@ref stc::SourceConfig). Является фундаментальной единицей
 * параллелизма в архитектуре сервиса.
 *
 * @subsection sub_worker_thread Модель потоков и событий
 *
 * Воркер использует гибридную модель выполнения. Фоновый поток
 * (@c worker_thread_) выполняет метод @c run(), который
 * отвечает исключительно за управление состоянием (пауза,
 * остановка) и периодический сбор статистики.
 *
 * Непосредственное обнаружение и обработка файлов
 * инициируются асинхронно через callback-механизм
 * полиморфного адаптера (@ref stc::IFileStorage). При
 * возникновении события адаптер вызывает @c processFile()
 * в контексте своего собственного потока или пула потоков.
 * Это разделение ответственности позволяет адаптироваться
 * к специфике хранилищ (например, @c inotify для локальных
 * файлов или @c polling для FTP).
 *
 * @subsection sub_worker_deadlock Предотвращение Deadlock
 *
 * Критическим архитектурным решением является строгий
 * порядок освобождения ресурсов при graceful shutdown.
 * В методе @c stop() мьютекс @c state_mutex_
 * принудительно освобождается (через выход из области
 * видимости @c std::lock_guard) до вызова
 * @c adapter_->stopMonitoring() и @c worker_thread_.join().
 *
 * Если бы мьютекс удерживался во время @c join(), возник
 * бы классический deadlock: фоновый поток @c run()
 * пытался бы захватить @c state_mutex_ для проверки
 * условия выхода из @c cv_.wait_for(), в то время как
 * основной поток ожидал бы завершения @c join().
 *
 * @subsection sub_worker_processing Обработка и метрики
 *
 * Метод @c processFile() реализует конвейер обработки:
 * вычисление SHA-256 хэша (OpenSSL), вызов
 * @ref stc::XMLProcessor и атомарное перемещение файла
 * в директорию @c processed или @c bad.
 *
 * Для обеспечения непрерывности телеметрии воркер
 * инкапсулирует расчет скользящего среднего времени
 * обработки (@c avg_duration_) и обновление как
 * глобальных (@ref stc::GlobalMetricsDescriptors),
 * так и пер-источниковых метрик. Флаг @c processing_
 * используется методом @c stopGracefully() для
 * ожидания завершения текущей транзакции перед
 * принудительной остановкой.
 *
 * @dot
 * digraph WorkerLifecycle {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     Worker [label="Worker\n(Background Thread)"];
 *     Adapter [label="IFileStorage\n(Event Source)"];
 *     Proc [label="XMLProcessor"];
 *     FS [label="File System"];
 *
 *     Adapter -> Worker [label="callback:\nprocessFile()"];
 *     Worker -> Proc [label="process()"];
 *     Worker -> FS [label="move / hash"];
 * }
 * @enddot
 *
 * @see stc::Master
 * @see stc::IFileStorage
 * @see stc::XMLProcessor
 *
 * @since 3.2.0
 */


================================================
FILE: docs/classes/class_workers_container.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_argument_parser_parse.dox
================================================
/**
 * @fn stc::CliArguments stc::ArgumentParser::Parse(
 *     int argc, char** argv)
 *
 * @details
 * Метод реализует итеративный обход массива аргументов
 * командной строки и накопление состояния в локальной
 * структуре @ref stc::CliArguments. Логика парсинга
 * намеренно лишена состояния (stateless), что гарантирует
 * безопасность повторных вызовов.
 *
 * Ключевой особенностью реализации является поддержка
 * двух синтаксисов для флагов, требующих значений
 * (@c --config-file, @c --environment): через знак
 * равенства (@c --key=value) и через пробел
 * (@c --key value). Для варианта с пробелом индекс
 * цикла @c i инкрементируется вручную, что требует
 * строгой проверки выхода за границы массива @c argv
 * для предотвращения обращений к невалидной памяти.
 *
 * Для сохранения читаемости основного цикла и соблюдения
 * принципа единственной ответственности, парсинг
 * составных аргументов переопределений (@c --override)
 * делегирован приватному методу
 * @ref stc::ArgumentParser::ParseOverride.
 *
 * Метод применяет строгую валидацию: при обнаружении
 * нераспознанного флага или отсутствии обязательного
 * значения генерируется исключение
 * @c std::invalid_argument. Это предотвращает
 * silencious failure (тихое игнорирование опечаток
 * в именах флагов) и гарантирует явность конфигурации.
 *
 * @pre Аргументы @c argc и @c argv корректно инициализированы
 *      операционной системой и переданы из функции @c main.
 * @post Возвращается полностью сформированный и семантически
 *       валидный DTO @ref stc::CliArguments.
 *
 * @warning Метод генерирует исключение
 *          @c std::invalid_argument при любом синтаксическом
 *          конфликте. Вызывающий код (корень композиции)
 *          обязан перехватить это исключение, вывести
 *          диагностическое сообщение и корректно завершить
 *          процесс с кодом @c EXIT_FAILURE.
 *
 * @see stc::CliArguments
 * @see stc::ArgumentParser::ParseOverride
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_argument_parser_parse_config_file.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_argument_parser_parse_environment.dox
================================================
/**
 * @fn void stc::ArgumentParser::ParseEnvironment(
 *     const std::string& arg, CliArguments& args,
 *     int& i, int argc, char** argv)
 *
 * @details
 * Метод реализует извлечение имени целевого окружения
 * (например, `production` или `development`) из
 * аргументов командной строки. Поддерживаются два
 * синтаксиса: раздельный (`--environment <name>`) и
 * комбинированный (`--environment=<name>`).
 *
 * Архитектурное решение передавать индекс `i` по
 * не-const ссылке идентично логике
 * @ref stc::ArgumentParser::ParseConfigFile. При
 * использовании раздельного синтаксиса метод
 * инкрементирует `i`, чтобы главный цикл
 * @ref stc::ArgumentParser::Parse автоматически
 * пропустил уже потребленный элемент значения.
 *
 * Критическим требованием безопасности является
 * проверка границы массива `argv` перед обращением
 * к следующему элементу (`i + 1 < argc`). Отсутствие
 * такой проверки привело бы к чтению за пределами
 * выделенной памяти (Out-Of-Bounds read) при
 * ошибочном вызове `xmlfilter --environment`.
 *
 * @pre Аргумент `arg` идентифицирован как флаг
 *      `--environment` или `--env`.
 * @pre Индекс `i` указывает на позицию флага в `argv`.
 * @post Для раздельного синтаксиса индекс `i` увеличен
 *       на единицу.
 * @post Поле `args.environment` содержит извлеченное
 *       имя окружения.
 *
 * @warning При использовании раздельного синтаксиса
 *          и отсутствии значения (когда `i` является
 *          последним индексом) метод генерирует
 *          исключение `std::invalid_argument`. Это
 *          предотвращает silencious failure и
 *          гарантирует явность выбора окружения.
 *
 * @see stc::ArgumentParser::Parse
 * @see stc::CliArguments::environment
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_argument_parser_parse_override.dox
================================================
/**
 * @fn void stc::ArgumentParser::ParseOverride(
 *     const std::string& arg, CliArguments& args)
 *
 * @details
 * Метод реализует синтаксический разбор аргумента
 * переопределения конфигурации и накопление результата
 * в карте `stc::CliArguments::overrides`.
 *
 * Архитектурное решение поддержки произвольных
 * переопределений через CLI позволяет модифицировать
 * любую ветвь JSON-конфигурации в runtime без
 * необходимости расширения списка явных флагов
 * парсера. Это реализует принцип конфигурирования
 * через окружение и обеспечивает гибкость развертывания.
 *
 * Ожидаемый синтаксис аргумента `arg`:
 * `--override key:value` или `--override=key:value`.
 * Метод выполняет поиск первого вхождения символа
 * `:` для разделения строки на ключ и значение.
 * Использование первого вхождения гарантирует
 * корректную обработку значений, содержащих
 * символы `:` (например, URL или абсолютные пути).
 *
 * @pre Аргумент `arg` уже идентифицирован как
 *      принадлежащий к флагу `--override`.
 * @post В карту `overrides` добавлена новая пара
 *       ключ-значение.
 *
 * @warning При обнаружении синтаксической ошибки
 *          (отсутствие разделителя `:`, пустой
 *          ключ или значение) метод генерирует
 *          исключение `std::invalid_argument`.
 *          Это предотвращает silencious failure и
 *          гарантирует явность передаваемых
 *          переопределений.
 *
 * @see stc::CliArguments::overrides
 * @see stc::ConfigurationService::ApplyCliOverrides
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_master_destructor.dox
================================================
/**
 * @fn stc::Master::~Master()
 *
 * @details
 * Деструктор реализует гарантии идиомы RAII для оркестратора
 * рабочих потоков. При уничтожении объекта класс гарантирует,
 * что все фоновые потоки (@ref stc::Worker) будут корректно
 * остановлены и присоединены, что предотвращает утечку
 * ресурсов и доступ к невалидной памяти.
 *
 * Реализация делегирует всю логику завершения методу
 * @ref stc::Master::stop. Поскольку метод @c stop() является
 * блокирующим (выполняет @c join() для каждого активного
 * потока), вызов деструктора может приостановить выполнение
 * текущего потока до полного завершения всех воркеров.
 *
 * Критическим требованием является строгая семантика
 * @c noexcept. Деструктор не генерирует исключений. Метод
 * @c stop() также маркирован как @c noexcept, что исключает
 * вызов @c std::terminate в процессе раскрутки стека
 * (stack unwinding) при обработке других исключений.
 *
 * В контексте корня композиции (@ref stc::ServiceController)
 * порядок уничтожения объектов гарантирует, что на момент
 * вызова данного деструктора умные указатели на
 * @ref stc::logger::ILogger и
 * @ref stc::metrics::IMetricsRegistry все еще валидны.
 * Это позволяет воркерам безопасно выполнить финальное
 * логирование и обновление метрик перед своим выходом.
 *
 * @pre Объект находится в валидном состоянии (успешно
 *      сконструирован).
 * @post Все фоновые потоки, принадлежащие данному
 *       оркестратору, завершены, а системные ресурсы
 *       освобождены.
 *
 * @warning Если какой-либо рабочий поток перешел в
 *          состояние deadlock и не реагирует на сигнал
 *          остановки, блокирующий вызов @c join() внутри
 *          @c stop() приведет к бесконечному зависанию
 *          деструктора и невозможности штатного завершения
 *          процесса.
 *
 * @see stc::Master::stop
 * @see stc::ServiceController::HandleShutdown
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_get_or_create_source_metrics.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_get_state.dox
================================================
/**
 * @fn stc::Master::State stc::Master::getState() const noexcept
 *
 * @details
 * Метод предоставляет потокобезопасный доступ к текущему
 * состоянию конечного автомата оркестратора. Возвращаемое
 * значение является снимком состояния на момент вызова.
 *
 * Архитектурным фундаментом метода является использование
 * атомарных примитивов. Под капотом вызывается
 * `std::atomic::load()` с порядком памяти
 * `std::memory_order_seq_cst` (по умолчанию). Это
 * гарантирует строгую видимость переходов состояния
 * (например, при вызове @ref stc::Master::reload) для
 * всех потоков, участвующих в обработке сигналов или
 * мониторинге здоровья.
 *
 * Благодаря отсутствию блокировок (lock-free), метод
 * обладает минимальными накладными расходами и может
 * безопасно вызываться из любых контекстов:
 * - Из основного цикла (@ref stc::ServiceController::MainLoop)
 *   для проверки условий выхода.
 * - Из фонового потока (@ref stc::signals::SignalRouter)
 *   для валидации возможности обработки `SIGHUP`.
 * - Из HTTP-обработчиков эндпоинтов состояния.
 *
 * @pre Объект находится в валидном состоянии.
 * @post Состояние внутреннего атомарного счетчика не
 *       модифицируется.
 *
 * @note Метод маркирован спецификатором `noexcept` и
 *       не генерирует исключений. Это позволяет
 *       безопасно использовать его в деструкторах
 *       или в обработчиках сигналов POSIX.
 *
 * @see stc::Master::State
 * @see stc::Master::reload
 * @see stc::Master::start
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_get_worker_count.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_health_check.dox
================================================
/**
 * @fn void stc::Master::healthCheck()
 *
 * @details
 * Метод реализует механизм периодической самодиагностики
 * и автоматического восстановления (self-healing) пула
 * рабочих потоков. Вызывается циклически из основного
 * потока @ref stc::ServiceController::MainLoop с
 * интервалом около 500 мс.
 *
 * Доступ к контейнеру воркеров осуществляется через
 * вызов `workers_.access()`, который инкапсулирует
 * внутреннюю синхронизацию. Это гарантирует
 * потокобезопасность при итерации по коллекции и
 * вызове методов отдельных воркеров, даже если в этот
 * момент происходит процедура перезагрузки
 * (@ref stc::Master::reload).
 *
 * Для каждого активного воркера проверяется его статус
 * посредством вызова `isAlive()`. Если воркер перешел
 * в невалидное состояние (например, из-за фатального
 * исключения внутри потока или зависания адаптера
 * хранилища), метод инициирует его принудительный
 * перезапуск через `restart()`.
 *
 * @pre Оркестратор находится в состоянии
 *      `State::RUNNING` или `State::RELOADING`.
 * @post Все неактивные воркеры получили команду на
 *       перезапуск. Метрика `active_workers` может
 *       временно измениться в процессе восстановления.
 *
 * @warning Метод не различает временные сетевые
 *          сбои и фатальные ошибки конфигурации.
 *          Бесконечный цикл перезапусков одного и
 *          того же воркера является индикатором
 *          системной проблемы, требующей вмешательства
 *          оператора (анализ логов уровня `Warning`).
 *
 * @see stc::Worker::isAlive
 * @see stc::Worker::restart
 * @see stc::ServiceController::MainLoop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_master.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_reload.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_restart_all_monitoring.dox
================================================
/**
 * @fn void stc::Master::restartAllMonitoring()
 *
 * @details
 * Метод инициирует «мягкий» перезапуск механизмов
 * мониторинга для всех активных рабочих потоков без
 * их полного уничтожения и пересоздания.
 *
 * Архитектурное решение использовать точечный сброс
 * вместо полной перезагрузки (@ref stc::Master::reload)
 * обусловлено необходимостью реакции на изменения
 * внешнего окружения, не требующие пересборки
 * конвейера обработки. Например, при успешной
 * перезагрузке словарей фильтрации через
 * @ref stc::FilterListManager::reload или при
 * восстановлении доступности сетевого хранилища.
 *
 * Метод итерирует по контейнеру воркеров, используя
 * потокобезопасный механизм доступа (аналогично
 * @ref stc::Master::healthCheck), и вызывает для
 * каждого экземпляра @ref stc::Worker метод сброса
 * состояния наблюдения.
 *
 * Команда передается воркерам асинхронно. Сам метод
 * не блокирует вызывающий поток на время фактического
 * переподключения к хранилищам или перечитывания
 * файловых дескрипторов внутри фоновых потоков.
 *
 * @pre Оркестратор находится в состоянии
 *      `State::RUNNING`.
 * @post Всем активным воркерам отправлена команда
 *       на перезапуск мониторинга.
 *
 * @note Метод является асинхронным по своей природе.
 *       Возврат управления из метода не гарантирует,
 *       что воркеры уже фактически переподключились
 *       к источникам данных.
 *
 * @warning Если какой-либо воркер находится в
 *          состоянии deadlock, он не сможет
 *          обработать команду сброса. В таких
 *          случаях требуется вмешательство
 *          @ref stc::Master::healthCheck для
 *          принудительного перезапуска потока.
 *
 * @see stc::Worker::restartMonitoring
 * @see stc::Master::healthCheck
 * @see stc::FilterListManager::reload
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_spawn_workers.dox
================================================
/**
 * @fn void stc::Master::spawnWorkers(
 *     const std::vector<SourceConfig>& sources,
 *     WorkersContainer& target)
 *
 * @details
 * Метод реализует итеративное создание и запуск рабочих
 * потоков на основе предоставленного вектора конфигураций
 * источников. Архитектурным фундаментом является принцип
 * отказоустойчивости (Fault Tolerance) на уровне
 * инициализации.
 *
 * Внутренний цикл обрабатывает каждый элемент
 * @ref stc::SourceConfig. Если источник отключен
 * (`cfg.enabled == false`), он пропускается. Для
 * активных источников метод запрашивает или создает
 * кэшированные дескрипторы метрик через
 * @ref stc::Master::getOrCreateSourceMetrics, после
 * чего инстанцирует @ref stc::Worker.
 *
 * Критическим механизмом является обработка исключений.
 * Если создание воркера или запуск его мониторинга
 * генерирует исключение (например, из-за недоступности
 * сетевого хранилища), оно перехватывается, логируется
 * через @ref stc::logger::ILogger, и цикл продолжается.
 * Это гарантирует, что сбой одного источника не
 * приведет к фатальному падению всего сервиса.
 *
 * Добавление созданного воркера в целевой контейнер
 * `target` выполняется через метод
 * `WorkersContainer::access`, который инкапсулирует
 * внутреннюю синхронизацию. Это обеспечивает
 * потокобезопасность модификации коллекции.
 *
 * @pre Вектор `sources` содержит валидные конфигурации.
 * @post Все успешно созданные воркеры запущены и
 *       добавлены в контейнер `target`.
 *
 * @warning Метод намеренно подавляет исключения
 *          (`std::exception`), возникающие при
 *          создании отдельных воркеров. Это означает,
 *          что метод никогда не прерывает выполнение
 *          вызывающего кода через проброс исключения,
 *          даже если ни один воркер не был создан.
 *          Вызывающая сторона должна полагаться на
 *          логи и метрики для диагностики проблем.
 *
 * @see stc::Master::getOrCreateSourceMetrics
 * @see stc::Worker
 * @see stc::WorkersContainer
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_start.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_stop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_terminate_workers.dox
================================================
/**
 * @fn void stc::Master::terminateWorkers(
 *     WorkersContainer& target)
 *
 * @details
 * Метод реализует процедуру корректного завершения
 * (graceful shutdown) всех рабочих потоков, находящихся
 * в предоставленном контейнере. Архитектурным
 * фундаментом является использование потокобезопасного
 * механизма доступа `WorkersContainer::access`.
 *
 * Внутри лямбда-функции, передаваемой в `access`,
 * выполняется итерация по всем элементам контейнера.
 * Для каждого валидного указателя на
 * @ref stc::Worker вызывается метод
 * `stopGracefully()`. Согласно контракту воркера,
 * данный вызов является блокирующим: он отправляет
 * сигнал остановки адаптеру хранилища и выполняет
 * синхронное присоединение потока (`join()`).
 *
 * Метод намеренно не выполняет очистку (`clear`)
 * контейнера `target`. Удаление элементов и
 * освобождение памяти делегируется деструктору
 * `WorkersContainer`. Это критически важно для
 * сценария транзакционной перезагрузки
 * (@ref stc::Master::reload), где старый контейнер
 * перемещается в локальную переменную `oldWorkers`
 * через `swap`. Блокирующее ожидание завершения
 * потоков должно происходить до момента разрушения
 * `oldWorkers` и освобождения ресурсов.
 *
 * @pre Контейнер `target` находится в валидном
 *      состоянии и содержит указатели на воркеры.
 * @post Все потоки, ассоциированные с воркерами в
 *       `target`, завершены и присоединены.
 *
 * @warning Метод является строго блокирующим.
 *          Длительность его выполнения равна
 *          суммарному времени завершения самых
 *          долгих сетевых или файловых операций
 *          внутри адаптеров воркеров. Вызов из
 *          потока обработчика сигналов POSIX
 *          недопустим и приведет к неопределенному
 *          поведению.
 *
 * @see stc::Worker::stopGracefully
 * @see stc::Master::reload
 * @see stc::Master::stop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_metrics_http_server_handle_client.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_metrics_http_server_stop.dox
================================================
/**
 * @fn void stc::MetricsHttpServer::Stop() noexcept
 *
 * @details
 * Метод реализует детерминированное завершение фонового потока
 * обработки сетевых соединений. Ключевой архитектурной проблемой
 * является разблокировка системного вызова @c poll() или
 * @c accept(), которые могут находиться в состоянии бесконечного
 * ожидания.
 *
 * Алгоритм остановки строго фиксирован:
 * 1. Вызов @c request_stop() у @c std::jthread.
 * 2. Системный вызов @c shutdown(fd, SHUT_RDWR).
 * 3. Системный вызов @c close(fd).
 * 4. Блокирующий @c join() фонового потока.
 *
 * @pre Метод может быть вызван из любого потока.
 * @post Файловый дескриптор сокета закрыт, фоновый поток
 *       гарантированно завершил выполнение.
 *
 * @warning Нарушение порядка вызова @c shutdown() и @c close()
 *          приведет к зависанию @c join() на неопределенный срок,
 *          так как фоновый поток останется заблокированным в
 *          системном вызове ядра.
 *
 * @see stc::MetricsHttpServer::WorkerLoop
 */


================================================
FILE: docs/functions/fn_metrics_http_server_worker_loop.dox
================================================
/**
 * @fn void stc::MetricsHttpServer::WorkerLoop(std::stop_token stoken)
 *
 * @details
 * Фоновый цикл ожидания и обработки входящих TCP-соединений.
 * Вместо классического блокирующего @c accept() используется
 * системный вызов @c poll() с жестко заданным таймаутом 500 мс.
 *
 * Обоснование использования таймаута:
 * Стандартный @c accept() не прерывается сигналом или закрытием
 * сокета из другого потока на всех версиях ядра Linux предсказуемо.
 * Таймаут в @c poll() гарантирует, что поток регулярно возвращает
 * управление в пользовательское пространство для проверки
 * @c std::stop_token, обеспечивая кооперативную остановку без
 * использования асинхронных сигналов внутри потока.
 *
 * @pre Сокет успешно инициализирован и переведен в состояние
 *      @c LISTEN.
 * @post Цикл завершен, все ресурсы освобождены.
 *
 * @note Значение таймаута 500 мс является компромиссом между
 *       скоростью реакции на сигнал остановки и потреблением
 *       CPU в режиме простоя (idle).
 *
 * @see stc::MetricsHttpServer::Stop
 */


================================================
FILE: docs/functions/fn_service_controller_handle_shutdown.dox
================================================
/**
 * @fn void stc::ServiceController::HandleShutdown()
 *
 * @details
 * Метод реализует детерминированную процедуру корректного
 * завершения работы (Graceful Shutdown) всех подсистем сервиса.
 * Порядок остановки компонентов является критическим и строго
 * фиксирован.
 *
 * На первом этапе останавливается оркестратор
 * @ref stc::Master. Вызов @c master_->stop() является
 * блокирующим: он инициирует остановку всех рабочих потоков
 * (@ref stc::Worker) и ожидает их завершения через
 * @c std::thread::join(). Это гарантирует, что все активные
 * операции ввода-вывода и парсинга XML будут корректно
 * завершены или отменены.
 *
 * На втором этапе останавливается
 * @ref stc::signals::SignalRouter. Вызов
 * @c signal_router_->Stop() завершает фоновый поток
 * мониторинга и восстанавливает исходную маску сигналов POSIX.
 * Данный порядок (сначала @c Master, затем @c SignalRouter)
 * является критическим требованием безопасности. Если маска
 * сигналов будет восстановлена до завершения рабочих потоков,
 * любой ожидающий или новый сигнал @c SIGTERM приведет к
 * немедленному завершению процесса по умолчанию, что вызовет
 * повреждение временных файлов в @c XMLProcessor.
 *
 * На третьем этапе удаляется PID-файл. Это действие
 * выполняется после остановки всех потоков, чтобы исключить
 * ситуацию, когда новый экземпляр сервиса запустится и
 * обнаружит отсутствующий PID-файл, в то время как старые
 * потоки еще освобождают ресурсы.
 *
 * Завершающим шагом является принудительный сброс буферов
 * логгера (@c Flush). Это гарантирует, что все сообщения о
 * завершении работы будут физически записаны на диск до выхода
 * из метода и последующего завершения процесса.
 *
 * @pre Метод вызывается из основного потока после выхода из
 *      @ref stc::ServiceController::MainLoop.
 * @post Все фоновые потоки завершены, файловые дескрипторы
 *       закрыты, PID-файл удален.
 *
 * @warning Нарушение порядка остановки (например, вызов
 *          @c SignalRouter::Stop() до @c Master::stop())
 *          приведет к состоянию гонки и потенциальной
 *          потере данных при получении сигнала прерывания.
 *
 * @see stc::Master::stop
 * @see stc::signals::SignalRouter::Stop
 * @see stc::ServiceController::MainLoop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_handle_sighup.dox
================================================
/**
 * @fn void stc::ServiceController::HandleSighup()
 *
 * @details
 * Метод реализует транзакционную перезагрузку конфигурации
 * сервиса по сигналу @c SIGHUP. Архитектурным фундаментом
 * является паттерн RAII, инкапсулированный в классе
 * @ref stc::ConfigReloadTransaction.
 *
 * Последовательность перезагрузки строго фиксирована:
 * 1. Создание транзакции. Конструктор
 *    @ref stc::ConfigReloadTransaction вызывает
 *    @c ConfigurationService::BackupState(), сохраняя
 *    текущую конфигурацию и CLI-аргументы.
 * 2. Вызов @c tx.reload(), который перечитывает JSON-файл,
 *    применяет переменные окружения и CLI-переопределения,
 *    выполняет валидацию и десериализацию.
 * 3. Перезагрузка справочников фильтрации через
 *    @c FilterListManager::reload() с обновлением метрики
 *    @c templates_count.
 * 4. Атомарная замена пула воркеров через
 *    @ref stc::Master::reload, который останавливает старые
 *    потоки и создаёт новые на основе обновлённой
 *    конфигурации.
 * 5. Фиксация транзакции: установка @c active_ = false,
 *    предотвращающая откат в деструкторе.
 *
 * @pre Сигнал @c SIGHUP заблокирован на уровне основного
 *      потока и диспетчеризируется асинхронно через
 *      @ref stc::signals::SignalRouter.
 * @pre Сервис находится в состоянии @c RUNNING.
 *
 * Механизм автоматического отката (Rollback) активируется
 * в двух сценариях:
 * - Явный перехват исключения в блоке @c catch: вызывается
 *   @c ConfigurationService::RestoreState(), после чего
 *   исключение логируется, но не пробрасывается дальше.
 * - Неявный откат в деструкторе @c ConfigReloadTransaction:
 *   если транзакция разрушена до фиксации (например, при
 *   необработанном исключении в @c Master::reload),
 *   деструктор автоматически вызывает @c RestoreState().
 *
 * @warning Метод вызывается из фонового потока
 *          @ref stc::signals::SignalRouter, а не из
 *          основного потока. Это допустимо, так как
 *          @c Master::reload использует
 *          @c WorkersContainer::swap с двойной блокировкой
 *          (@c std::lock), что исключает взаимные блокировки
 *          с основным циклом @c MainLoop. Однако длительная
 *          блокировка в @c Master::reload (остановка и
 *          запуск всех воркеров) задержит обработку
 *          последующих сигналов до завершения перезагрузки.
 *
 * @see stc::ConfigReloadTransaction
 * @see stc::Master::reload
 * @see stc::FilterListManager::reload
 * @see stc::ServiceController::Initialize
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_initialize.dox
================================================
/**
 * @fn void stc::ServiceController::Initialize(
 *     const ApplicationConfiguration& config)
 *
 * @details
 * Метод выполняет финальную фазу инициализации сервиса, связывая
 * инфраструктурный уровень обработки сигналов с доменным
 * оркестратором @ref stc::Master.
 *
 * На первом этапе инкапсулируется работа с POSIX-сигналами.
 * Создается экземпляр @ref stc::signals::SignalRouter, который
 * использует системные вызовы @c signalfd и @c epoll для
 * безопасной асинхронной диспетчеризации. Регистрируются
 * обработчики для сигналов завершения (@c SIGTERM, @c SIGINT)
 * и транзакционной перезагрузки (@c SIGHUP).
 *
 * На втором этапе формируется корневой оркестратор бизнес-логики
 * — @ref stc::Master. В его конструктор через механизм внедрения
 * зависимостей (DI) передаются все stateful-компоненты:
 * диспетчер логирования, реестр метрик, глобальные дескрипторы
 * метрик и менеджер списков фильтрации. Это гарантирует, что
 * @ref stc::Master не создает глобальных состояний и полностью
 * управляется из корня композиции.
 *
 * Завершающим шагом является вызов @c master_->start(config),
 * который инициирует создание пула рабочих потоков
 * (@ref stc::Worker) на основе строгого DTO конфигурации.
 *
 * @pre Конфигурация успешно собрана и провалидирована
 *      конвейером @ref stc::ConfigurationService.
 * @pre Сигналы @c SIGTERM, @c SIGINT и @c SIGHUP заблокированы
 *      на уровне потока в методе @c Run до вызова данного
 *      метода, чтобы предотвратить потерю сигналов.
 *
 * @warning Метод не является потокобезопасным и должен
 *          вызываться исключительно из основного потока
 *          на этапе старта приложения.
 *
 * @see stc::signals::SignalRouter
 * @see stc::Master
 * @see stc::ServiceController::Run
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_main_loop.dox
================================================
/**
 * @fn void stc::ServiceController::MainLoop()
 *
 * @details
 * Метод реализует блокирующий основной цикл работы сервиса,
 * удерживая процесс активным до получения сигнала завершения.
 *
 * Архитектура цикла базируется на примитивах синхронизации
 * @c std::mutex и @c std::condition_variable. Это позволяет
 * основному потоку находиться в состоянии ожидания, не
 * потребляя процессорное время (в отличие от busy-wait),
 * и мгновенно пробуждаться при получении сигналов @c SIGTERM
 * или @c SIGINT, которые вызывают @c cv_.notify_one() в
 * обработчиках @ref stc::signals::SignalRouter.
 *
 * Периодическая проверка здоровья рабочих потоков
 * (@c master_->healthCheck()) выполняется строго вне зоны
 * удержания мьютекса @c mtx_. Это критическое требование
 * для предотвращения взаимных блокировок, так как процедура
 * проверки может инициировать перезапуск воркеров и
 * генерировать блокирующий ввод-вывод при логировании.
 *
 * Таймаут ожидания @c wait_for жестко установлен в 500 мс.
 * Данный интервал обеспечивает реакцию на сигналы и падение
 * воркеров в пределах 500 мс, исключая при этом цикл
 * активного ожидания и избыточное потребление CPU.
 *
 * @pre Метод вызывается из основного потока после успешной
 *      инициализации всех подсистем в @c Initialize.
 * @post Флаг @c running_ переведен в состояние @c false.
 *
 * @warning Метод не является потокобезопасным для повторного
 *          вызова. Повторный вход в @c MainLoop до завершения
 *          предыдущего приведет к неопределенному поведению.
 *
 * @see stc::ServiceController::Initialize
 * @see stc::ServiceController::HandleShutdown
 * @see stc::Master::healthCheck
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_register_global_metrics.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_service_controller_run.dox
================================================
/**
 * @fn int stc::ServiceController::Run(int argc, char** argv)
 *
 * @details
 * Метод является точкой входа и оркестратором всего жизненного
 * цикла приложения. Он инкапсулирует последовательность
 * инициализации, блокировки сигналов, конвейер конфигурации
 * и цикл ожидания завершения.
 *
 * @pre Аргументы командной строки должны быть корректно
 *      сформированы и переданы из функции @c main.
 * @post Все системные ресурсы (файловые дескрипторы, потоки,
 *       PID-файл) гарантированно освобождены.
 *
 * Блокировка сигналов POSIX на уровне потока выполняется
 * до создания любых других ресурсов. Это критически важно,
 * так как предотвращает потерю сигналов @c SIGTERM или
 * @c SIGHUP в период между стартом процесса и инициализацией
 * @ref stc::signals::SignalRouter. Сигналы остаются
 * заблокированными до тех пор, пока @c SignalRouter не
 * создаст файловый дескриптор @c signalfd и не начнет
 * асинхронную диспетчеризацию в собственном потоке.
 *
 * Конвейер конфигурации (Configuration Pipeline) строго
 * линейен:
 * 1. Парсинг CLI и обработка переменных окружения.
 * 2. Валидация JSON-структуры.
 * 3. Десериализация в строгий DTO
 *    @ref stc::ApplicationConfiguration.
 * Любое исключение на этом этапе прерывает запуск до
 * записи PID-файла и инициализации сетевых или файловых
 * адаптеров, что обеспечивает атомарность старта.
 *
 * Обработка CLI-флага @c --reload реализована через чтение
 * PID-файла и отправку сигнала @c SIGHUP существующему
 * процессу. После успешной отправки сигнала метод
 * немедленно завершает работу с кодом @c EXIT_SUCCESS,
 * не инициализируя подсистемы логирования и метрик.
 *
 * @warning Метод перехватывает все исключения
 *          @c std::exception на верхнем уровне. Это
 *          гарантирует, что процесс не завершится
 *          аварийно (с дампом ядра), а корректно
 *          запишет фатальную ошибку в @c std::cerr
 *          или через инициализированный логгер, после
 *          чего вернет @c EXIT_FAILURE.
 *
 * @see stc::ServiceController::Initialize
 * @see stc::ServiceController::MainLoop
 * @see stc::ServiceController::HandleShutdown
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_worker_constructor.dox
================================================
/**
 * @fn stc::Worker::Worker(
 *     const SourceConfig& config,
 *     std::shared_ptr<stc::logger::ILogger> logger,
 *     std::shared_ptr<FilterListManager> filter_list_manager,
 *     GlobalMetricsDescriptors global_metrics,
 *     SourceMetricsDescriptors source_metrics)
 *
 * @details
 * Конструктор реализует механизм внедрения зависимостей (DI)
 * и инициализацию инфраструктуры для обработки конкретного
 * источника данных.
 *
 * На первом этапе инкрементируется статический счетчик
 * @c instanceCounter_ для генерации уникального тега
 * @c workerTag_. Этот тег жестко внедряется во все
 * последующие записи логов, что критически важно для
 * трассировки событий в условиях высокой конкуренции
 * множества воркеров.
 *
 * Ключевым шагом является инстанцирование полиморфного
 * адаптера файлового хранилища (@ref stc::IFileStorage).
 * В зависимости от протокола, указанного в
 * @ref stc::SourceConfig, создается конкретная
 * реализация. Адаптеру передаются callback-функции
 * для обработки событий и обновления метрик.
 *
 * Завершающим этапом является вызов @c validatePaths(),
 * который проверяет существование и доступность
 * директорий @c incoming, @c processed и @c bad,
 * создавая их при необходимости.
 *
 * @pre Дескрипторы метрик инициализированы и валидны.
 * @post Адаптер хранилища создан, уникальные теги
 *       сгенерированы, файловая структура проверена.
 *
 * @warning Конструктор генерирует исключение
 *          @c std::runtime_error, если протокол
 *          источника не поддерживается, или если
 *          операционная система отказала в создании
 *          необходимых директорий (например, из-за
 *          нехватки прав доступа).
 *
 * @see stc::IFileStorage
 * @see stc::SourceConfig
 * @see stc::Worker::validatePaths
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_destructor.dox
================================================
/**
 * @fn stc::Worker::~Worker()
 *
 * @details
 * Деструктор реализует гарантии идиомы RAII для рабочего
 * потока обработки файлов. При уничтожении объекта класс
 * гарантирует, что фоновый поток будет корректно
 * остановлен, а все системные ресурсы освобождены.
 *
 * Реализация делегирует всю логику завершения методу
 * @ref stc::Worker::stopGracefully, который сначала
 * ожидает завершения текущей транзакции обработки
 * файла (через spin-wait на атомарном флаге
 * `processing_`), а затем выполняет полную остановку
 * через @ref stc::Worker::stop.
 *
 * Критическим архитектурным решением является полное
 * подавление исключений внутри деструктора через
 * блок `catch (...)`. Генерация исключений в
 * деструкторе привела бы к вызову `std::terminate`
 * при раскрутке стека (stack unwinding), что
 * недопустимо для сервиса, обрабатывающего данные
 * в продакшене.
 *
 * Порядок освобождения ресурсов внутри `stop()`
 * строго фиксирован: мьютекс `state_mutex_`
 * принудительно освобождается до вызова
 * `adapter_->stopMonitoring()` и
 * `worker_thread_.join()`. Это предотвращает
 * классический deadlock, при котором фоновый
 * поток `run()` пытался бы захватить мьютекс
 * для проверки условия выхода из `cv_.wait_for()`,
 * в то время как основной поток ожидал бы
 * завершения `join()`.
 *
 * @pre Объект находится в валидном состоянии
 *      (успешно сконструирован).
 * @post Фоновый поток завершен, адаптер
 *       хранилища отключен, все файловые
 *       дескрипторы освобождены.
 *
 * @warning Если рабочий поток перешел в состояние
 *          deadlock и не реагирует на сигнал
 *          остановки, блокирующий вызов `join()`
 *          внутри `stop()` приведет к бесконечному
 *          зависанию деструктора. Подавление
 *          исключений не защищает от данной
 *          ситуации.
 *
 * @see stc::Worker::stopGracefully
 * @see stc::Worker::stop
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_config.dox
================================================
/**
 * @fn const stc::SourceConfig& stc::Worker::getConfig() const noexcept
 *
 * @details
 * Метод предоставляет доступ только для чтения к конфигурации
 * источника данных, ассоциированной с данным воркером.
 *
 * Архитектурное решение возвращать константную ссылку
 * (`const SourceConfig&`) вместо копии объекта обусловлено
 * необходимостью минимизации накладных расходов. Структура
 * @ref stc::SourceConfig может содержать объемные строковые
 * поля (пути, учетные данные) и векторы, копирование которых
 * при частых опросах состояния неоправданно.
 *
 * Метод маркирован спецификаторами `const` и `noexcept`.
 * Это гарантирует, что вызов не модифицирует состояние
 * объекта и не генерирует исключений, что позволяет
 * безопасно использовать его в диагностических процедурах
 * или обработчиках сигналов POSIX.
 *
 * @pre Объект успешно сконструирован.
 * @post Внутреннее состояние воркера не модифицируется.
 *
 * @warning Возвращаемая ссылка привязана к времени жизни
 *          объекта @ref stc::Worker. Использование ссылки
 *          после уничтожения воркера приведет к
 *          неопределенному поведению (dangling reference).
 *          В рамках текущей архитектуры структура
 *          @ref stc::SourceConfig является строго
 *          неизменяемой (`immutable`) после передачи в
 *          конструктор, что исключает гонки данных при
 *          чтении.
 *
 * @see stc::SourceConfig
 * @see stc::Master::healthCheck
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_file_hash.dox
================================================
/**
 * @fn std::string stc::Worker::getFileHash(
 *     const std::string& filePath) const
 *
 * @details
 * Метод вычисляет криптографический хэш SHA-256 для
 * указанного файла, используя низкоуровневый API
 * OpenSSL (`EVP`).
 *
 * Архитектурным решением является чтение файла
 * порциями по `8192` байта в бинарном режиме
 * (`std::ios::binary`). Это гарантирует, что метод
 * не потребляет объемную оперативную память при
 * вычислении хэша для крупных файлов, что критично
 * для соблюдения общих требований системы к
 * обработке больших объемов данных без срабатывания
 * OOM-killer.
 *
 * Для управления контекстом хэширования
 * (`EVP_MD_CTX`) применяется ручное выделение и
 * освобождение памяти. Критическим требованием
 * является строгий вызов `EVP_MD_CTX_free()` на
 * каждом пути обработки ошибок перед генерацией
 * исключения. Это предотвращает утечки ресурсов в
 * куче OpenSSL при сбоях ввода-вывода или
 * внутренних ошибках криптографической библиотеки.
 *
 * Результат форматируется в строку нижнего регистра
 * в шестнадцатеричном представлении с заполнением
 * нулями (`std::setfill('0')`, `std::setw(2)`).
 * Длина итоговой строки строго фиксирована и
 * составляет 64 символа.
 *
 * @pre Файл по пути `filePath` физически существует,
 *      доступен для чтения и не является каталогом.
 * @post Возвращается валидная 64-символьная hex-строка.
 *
 * @warning Метод генерирует исключение
 *          `std::runtime_error` при любой ошибке
 *          открытия файла, нехватке памяти для
 *          `EVP_MD_CTX` или сбое функций `EVP_Digest*`.
 *          Вызывающий код обязан перехватить
 *          исключение и обработать сбой (например,
 *          переместить файл в директорию `bad`).
 *
 * @see stc::Worker::processFile
 * @see stc::Worker::handleFileError
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_filtered_file_path.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_handle_file_error.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_is_alive.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_is_paused.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_move_to_processed.dox
================================================
/**
 * @fn void stc::Worker::moveToProcessed(
 *     const std::string& filePath,
 *     const std::string& processedPath)
 *
 * @details
 * Метод реализует физическое перемещение успешно
 * обработанного файла из директории источника в
 * целевую директорию `processed`.
 *
 * Критическим архитектурным решением является
 * явная обработка сценария跨设备 (cross-device)
 * перемещения. Стандартная функция
 * `std::filesystem::rename` генерирует ошибку
 * `EXDEV` (Cross-device link), если исходный и
 * целевой пути находятся на разных файловых
 * системах или точках монтирования.
 *
 * Для предотвращения сбоя метод проверяет
 * эквивалентность корневых путей через
 * `fs::equivalent(...root_path())`. Если пути
 * находятся на одном устройстве, выполняется
 * атомарная операция `fs::rename`. В противном
 * случае применяется двухэтапная операция:
 * `fs::copy_file` с флагом `overwrite_existing`
 * и последующий `fs::remove` исходного файла.
 *
 * Дополнительно метод гарантирует существование
 * родительской директории для целевого пути,
 * создавая её через `fs::create_directories` при
 * необходимости. Это исключает ошибки отсутствия
 * пути (ENOENT) при динамическом изменении
 * конфигурации или очистке временных хранилищ.
 *
 * @pre Файл по пути `filePath` существует и успешно
 *      обработан.
 * @post Файл физически перемещен в `processedPath`,
 *       исходный файл по пути `filePath` удален.
 *
 * @warning Метод перехватывает
 *          `std::filesystem::filesystem_error` и
 *          пробрасывает его как `std::runtime_error`.
 *          Это унифицирует обработку ошибок файловой
 *          системы в вызывающем методе
 *          @ref stc::Worker::processFile.
 *
 * @see stc::Worker::processFile
 * @see stc::Worker::handleFileError
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_pause.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_process_file.dox
================================================
/**
 * @fn void stc::Worker::processFile(const std::string& filePath)
 *
 * @details
 * Метод реализует полный конвейер обработки одного файла:
 * валидацию, вычисление хэша, фильтрацию и перемещение.
 *
 * Архитектурным решением является использование атомарного
 * флага `processing_` для синхронизации с методом
 * @ref stc::Worker::stopGracefully. Установка флага в
 * `true` в начале метода и сброс в `false` в конце
 * (включая блоки `catch`) гарантирует, что деструктор
 * или процедура остановки не прервут транзакцию на
 * этапе частичной записи или перемещения файла.
 *
 * Логика обработки ветвится в зависимости от конфигурации
 * `config_.filtering_enabled` и результата, возвращаемого
 * @ref stc::XMLProcessor:
 * - Если фильтрация отключена, файл перемещается в
 *   директорию `processed` без изменений.
 * - Если включена, но `XMLProcessor` возвращает режим
 *   `bypass`, исходный файл также перемещается целиком.
 * - При успешной фильтрации исходный файл удаляется,
 *   так как результат уже записан в `processed` и
 *   потенциально в `excluded`.
 *
 * На каждом этапе ветвления выполняется точечное
 * обновление дескрипторов метрик
 * (@ref stc::SourceMetricsDescriptors и
 * @ref stc::GlobalMetricsDescriptors). Это обеспечивает
 * непрерывность телеметрии и точное разделение ошибок
 * парсинга (`files_failed_parse`) и ошибок записи
 * (`files_failed_write`).
 *
 * @pre Файл по пути `filePath` физически существует и
 *      доступен для чтения. Адаптер хранилища инициировал
 *      вызов callback-функции.
 * @post Файл перемещен в директорию `processed` или
 *       `bad`. Все ассоциированные метрики обновлены.
 *       Флаг `processing_` сброшен в `false`.
 *
 * @warning Метод выполняет блокирующие операции ввода-вывода
 *          и CPU-интенсивные вычисления (SHA-256 через
 *          OpenSSL, DOM-парсинг XML). Время выполнения
 *          зависит от размера файла и может блокировать
 *          поток адаптера хранилища, если callback
 *          вызывается синхронно.
 *
 * @note Блок `catch (const std::exception&)` гарантирует,
 *       что при любой ошибке файл будет перемещен в
 *       директорию `bad` через `handleFileError()`, а
 *       флаг `processing_` будет сброшен. Это предотвращает
 *       бесконечное зависание `stopGracefully()`.
 *
 * @see stc::Worker::getFileHash
 * @see stc::Worker::handleFileError
 * @see stc::XMLProcessor::process
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_restart.dox
================================================
/**
 * @fn void stc::Worker::restart()
 *
 * @details
 * Метод выполняет полную перезагрузку воркера, последовательно
 * вызывая @ref stc::Worker::stop, выдерживая паузу и вызывая
 * @ref stc::Worker::start.
 *
 * Архитектурное решение включать принудительную паузу
 * (@c std::this_thread::sleep_for) длительностью 100 мс
 * между остановкой и запуском обусловлено необходимостью
 * предоставления операционной системе времени на полное
 * освобождение ресурсов. После вызова @c stop() файловые
 * дескрипторы, дескрипторы @c inotify или сетевые сокеты
 * могут находиться в состоянии закрытия ядром ОС.
 * Немедленный повторный вызов @c start() мог бы привести
 * к ошибкам @c EADDRINUSE или @c EBUSY при попытке
 * адаптера хранилища восстановить соединение.
 *
 * Поскольку метод @c stop() является блокирующим
 * (выполняет @c join() фонового потока), весь вызов
 * @c restart() также блокирует вызывающий поток до
 * момента полного восстановления мониторинга.
 *
 * @pre Воркер был успешно инициализирован.
 * @post Воркер снова находится в активном состоянии
 *       и выполняет мониторинг, либо перешел в
 *       состояние сбоя.
 *
 * @warning Метод не перехватывает исключения, генерируемые
 *          методом @c start(). Если повторное подключение
 *          к хранилищу невозможно (например, сетевой сбой),
 *          исключение будет проброшено вызывающему коду
 *          (оркестратору @ref stc::Master), а воркер
 *          останется в остановленном состоянии.
 *
 * @see stc::Worker::stop
 * @see stc::Worker::start
 * @see stc::Master::healthCheck
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_restart_monitoring.dox
================================================
/**
 * @fn void stc::Worker::restartMonitoring()
 *
 * @details
 * Метод выполняет «мягкий» перезапуск исключительно
 * подсистемы мониторинга файловых событий без
 * остановки фонового потока и переподключения к
 * хранилищу данных.
 *
 * Архитектурное решение разделять полный перезапуск
 * воркера (@ref stc::Worker::restart) и перезапуск
 * мониторинга обусловлено необходимостью быстрой
 * реакции на изменения внешнего окружения. Например,
 * при успешной перезагрузке словарей фильтрации
 * через @ref stc::FilterListManager::reload или при
 * восстановлении работы механизма `inotify` после
 * переполнения очереди ядра.
 *
 * Реализация делегирует вызовы полиморфному
 * адаптеру: последовательно выполняются
 * `adapter_->stopMonitoring()` и
 * `adapter_->startMonitoring()`. Фоновый поток
 * `run()` при этом не прерывается и продолжает
 * выполнять свой цикл, просто временно не получая
 * callback-уведомлений от адаптера.
 *
 * @pre Воркер успешно инициализирован, адаптер
 *      хранилища находится в валидном состоянии.
 * @post Механизм обнаружения событий адаптера
 *       повторно активирован и готов к приему
 *       уведомлений от файловой системы.
 *
 * @warning Метод не обрабатывает исключения,
 *          генерируемые адаптером при повторном
 *          запуске мониторинга (например, если
 *          целевая директория была физически
 *          удалена). В таких случаях исключение
 *          пробрасывается вызывающему коду.
 *
 * @see stc::Master::restartAllMonitoring
 * @see stc::IFileStorage::startMonitoring
 * @see stc::FilterListManager::reload
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_resume.dox
================================================
/**
 * @fn void stc::Worker::resume()
 *
 * @details
 * Метод возобновляет обработку файлов фоновым потоком,
 * переводя воркер из состояния паузы в активный режим.
 *
 * Архитектурным решением является обеспечение идемпотентности
 * вызова. Под защитой мьютекса `state_mutex_` проверяются
 * флаги `running_` и `paused_`. Если воркер не запущен или
 * уже находится в активном состоянии, метод немедленно
 * завершает работу, не генерируя избыточных логов или
 * уведомлений.
 *
 * Ключевым механизмом синхронизации является вызов
 * `cv_.notify_all()`. Фоновый поток, выполняющий цикл
 * @ref stc::Worker::run, при обнаружении флага `paused_`
 * блокируется на условной переменной `cv_.wait()`. Вызов
 * `notify_all()` гарантирует мгновенное пробуждение
 * потока, который продолжит выполнение итераций цикла
 * обработки событий.
 *
 * @pre Воркер успешно инициализирован.
 * @post Флаг `paused_` установлен в `false`. Фоновый
 *       поток разблокирован и готов к обработке
 *       входящих событий от адаптера хранилища.
 *
 * @note Метод не гарантирует, что адаптер хранилища
 *       уже накопил новые события за время паузы.
 *       Поведение зависит от конкретной реализации
 *       @ref stc::IFileStorage (например, буферизация
 *       событий ядром Linux при использовании `inotify`
 *       или инициация повторного polling при использовании
 *       FTP/SMB).
 *
 * @see stc::Worker::pause
 * @see stc::Worker::run
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_run.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_start.dox
================================================
/**
 * @fn void stc::Worker::start()
 *
 * @details
 * Метод инициализирует инфраструктуру файлового хранилища
 * и запускает фоновый поток управления состоянием.
 *
 * Для предотвращения создания множественных фоновых
 * потоков при конкурентных вызовах, вся процедура
 * запуска защищена мьютексом @c state_mutex_. Если
 * воркер уже находится в активном состоянии, метод
 * фиксирует предупреждение в логе и немедленно
 * завершает работу.
 *
 * Последовательность инициализации строго фиксирована:
 * 1. Вызов @c validatePaths() для создания недостающих
 *    директорий (@c processed, @c bad, @c excluded).
 * 2. Установка соединения через @c adapter_->connect()
 *    с обязательной проверкой статуса @c isConnected().
 * 3. Активация механизма обнаружения событий через
 *    @c adapter_->startMonitoring().
 * 4. Атомарная установка флагов @c running_ и @c paused_.
 * 5. Создание фонового потока @c worker_thread_,
 *    выполняющего метод @c run().
 *
 * @pre Адаптер хранилища (@c adapter_) успешно
 *      инстанцирован в конструкторе.
 * @post Флаг @c running_ установлен в @c true, фоновый
 *       поток запущен и выполняет цикл @c run().
 *
 * Метод реализует семантику Fail-Fast. Если на любом
 * этапе (валидация путей, подключение к хранилищу,
 * запуск мониторинга или создание потока) возникает
 * исключение, блок @c catch перехватывает его,
 * принудительно сбрасывает флаг @c running_ в @c false,
 * логирует фатальную ошибку и пробрасывает исключение
 * дальше. Это гарантирует, что объект не останется в
 * полуинициализированном состоянии.
 *
 * @warning Метод генерирует исключения
 *          @c std::runtime_error при сбоях файловой
 *          системы или сетевых протоколов. Вызывающий
 *          код (оркестратор @ref stc::Master) обязан
 *          перехватить исключение и обработать сбой
 *          инициализации конкретного источника.
 *
 * @see stc::Worker::run
 * @see stc::Worker::stop
 * @see stc::Worker::validatePaths
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_stop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_stop_gracefully.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_update_average_duration.dox
================================================
/**
 * @fn void stc::Worker::updateAverageDuration(double duration)
 *
 * @details
 * Метод реализует инкрементальное вычисление скользящего
 * среднего времени обработки файлов с использованием
 * онлайн-алгоритма (Welford's method для среднего).
 *
 * Архитектурное решение использовать формулу
 * `new_avg = old_avg + (duration - old_avg) / n`
 * позволяет вычислять среднее значение за константное
 * время O(1) и без выделения дополнительной памяти
 * для хранения истории всех замеров. Это критично
 * для долгоживущих сервисов, обрабатывающих миллионы
 * файлов, где хранение массива длительностей привело
 * бы к исчерпанию оперативной памяти.
 *
 * Для обновления счетчика `file_count_` и среднего
 * значения `avg_duration_` используются атомарные
 * операции с порядком памяти `std::memory_order_relaxed`.
 * Данный выбор минимизирует накладные расходы на
 * синхронизацию кэшей процессора (cache coherency
 * traffic), так как строгая атомарность всего
 * составного чтения-модификации-записи не требуется
 * для телеметрии.
 *
 * После вычисления нового среднего значения метод
 * синхронно обновляет соответствующие Gauge-метрики
 * в реестре Prometheus: как глобальные
 * (@ref stc::GlobalMetricsDescriptors), так и
 * специфичные для источника
 * (@ref stc::SourceMetricsDescriptors).
 *
 * @pre Значение `duration` неотрицательно и выражено
 *      в секундах.
 * @post Внутренние атомарные счетчики обновлены,
 *       Gauge-метрики в реестре синхронизированы
 *       с новым средним значением.
 *
 * @note Составная операция чтения-модификации-записи
 *       для `avg_duration_` не является строго
 *       атомарной. В текущей архитектуре метод
 *       вызывается последовательно для каждого
 *       обработанного файла в рамках одного воркера,
 *       что исключает гонку данных.
 *
 * @see stc::Worker::processFile
 * @see stc::SourceMetricsDescriptors
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_validate_paths.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_argument_parser.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_ifile_storage.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_logging_config.dox
================================================
/**
 * @page page_logging_config Модуль logging_config
 *
 * @section sec_lc_overview Обзор
 *
 * Модуль предоставляет строгие структуры данных (DTO) для
 * конфигурации подсистемы логирования:
 * @ref stc::RotationConfig и @ref stc::LoggerSinkConfig.
 * Они выступают в роли типобезопасного моста между
 * JSON-файлом конфигурации и фабрикой логгеров
 * (@ref stc::logger::LoggerFactory).
 *
 * @section sec_lc_rationale Архитектурные обоснования
 *
 * @subsection sub_lc_dto Типобезопасность и DI
 *
 * Использование DTO устраняет зависимость компонентов от
 * глобального синглтона (упраздненный
 * `stc::CompositeLogger`). Экземпляры конфигурации
 * создаются в корне композиции (`ServiceController`) и
 * внедряются в фабрику. Это гарантирует, что ошибки
 * парсинга JSON (например, некорректный уровень лога)
 * будут обнаружены на этапе инициализации, а не в
 * процессе работы сервиса.
 *
 * @subsection sub_lc_flat Упрощение десериализации
 *
 * Структура @ref stc::RotationConfig намеренно сделана
 * плоской. Она агрегирует параметры всех возможных
 * стратегий ротации (`Size`, `Time`, `Circular`).
 * Отказ от полиморфных типов (например,
 * `std::variant`) позволяет напрямую маппить поля JSON
 * в поля C++ DTO стандартными библиотеками, избегая
 * написания сложных кастомных десериализаторов.
 *
 * @subsection sub_lc_optional Композиция и валидация
 *
 * Поле `rotation` в @ref stc::LoggerSinkConfig
 * использует тип `std::optional`. Стратегии ротации
 * применимы исключительно к файловым приемникам
 * (`sync_file`, `async_file`) и не имеют смысла для
 * консольного вывода (`console`).
 *
 * Сами DTO не содержат логики валидации. Проверка
 * корректности комбинации полей делегируется методу
 * создания синка в @ref stc::logger::LoggerFactory.
 * Это соответствует принципу Fail-Fast: некорректная
 * конфигурация приводит к генерации исключения на
 * этапе старта сервиса.
 *
 * @section sec_lc_diagram Диаграмма потока данных
 *
 * @dot
 * digraph LoggingConfigFlow {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica",
 *           fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     JSON [label="JSON Config"];
 *     SC [label="ServiceController\n(Root)"];
 *     LSC [label="LoggerSinkConfig"];
 *     RC [label="RotationConfig"];
 *     Factory [label="LoggerFactory"];
 *     Sinks [label="Sinks\n(Console, File)"];
 *
 *     JSON -> SC [label="parse"];
 *     SC -> LSC [label="creates"];
 *     LSC -> RC [label="contains\n(optional)"];
 *     SC -> Factory [label="injects"];
 *     Factory -> Sinks [label="creates"];
 * }
 * @enddot
 *
 * @see @ref stc::RotationConfig
 * @see @ref stc::LoggerSinkConfig
 * @see @ref stc::logger::LoggerFactory
 */


================================================
FILE: docs/pages/page_master.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_metrics_http_server.dox
================================================
/**
 * @page page_metrics_http_server Модуль экспозиции метрик HTTP
 *
 * @section sec_mhs_overview Обзор
 *
 * Класс @ref stc::MetricsHttpServer реализует минималистичный
 * HTTP-сервер для отдачи текстового дампа метрик в формате
 * Prometheus Text Exposition по эндпоинту `/metrics`.
 * Модуль является инфраструктурным адаптером и интегрируется
 * в корень композиции @ref stc::ServiceController.
 *
 * @section sec_mhs_architecture Архитектурные обоснования
 *
 * @subsection sub_mhs_sockets Выбор сетевого стека
 *
 * Реализация базируется на нативных POSIX-сокетах (BSD sockets)
 * вместо использования внешних HTTP-фреймворков.
 *
 * Обоснование:
 * - Сервис обрабатывает единственный эндпоинт (`GET /metrics`).
 * - Внедрение HTTP-фреймворка усложняет граф зависимостей.
 * - Прямое управление файловыми дескрипторами обеспечивает
 *   предсказуемое поведение при graceful shutdown.
 *
 * @subsection sub_mhs_threading Модель ввода-вывода
 *
 * Фоновый поток использует системный вызов `poll()` с таймаутом
 * 500 мс для ожидания новых соединений.
 *
 * Обоснование:
 * - Prometheus использует pull-модель с интервалом опроса
 *   от 5 до 60 секунд. Нагрузка на сокет близка к нулю.
 * - Использование `epoll` избыточно для одного дескриптора.
 * - Таймаут в `poll()` необходим для периодической проверки
 *   `std::stop_token`, что гарантирует кооперативную остановку
 *   потока без зависания на системном вызове `accept()`.
 *
 * @subsection sub_mhs_http Протокол HTTP
 *
 * Сервер намеренно не поддерживает HTTP Keep-Alive. Каждый
 * ответ завершается заголовком `Connection: close`.
 *
 * Обоснование:
 * - Клиент устанавливает новое TCP-соединение для каждого
 *   scrape-запроса.
 * - Поддержка Keep-Alive потребовала бы реализации парсера
 *   HTTP-заголовков и механизма таймаутов простоя.
 *
 * @section sec_mhs_concurrency Потокобезопасность
 *
 * Вызов делегата получения payload из потока HTTP-сервера
 * потокобезопасен. Внутри @ref stc::metrics::MetricsRegistry
 * используется `std::shared_lock`, который не блокирует
 * рабочие потоки (@ref stc::Worker), так как они обновляют
 * метрики через lock-free атомарные примитивы.
 *
 * @warning Вызов делегата не должен содержать блокировок,
 *          зависящих от рабочих потоков, во избежание
 *          взаимных блокировок (deadlock).
 *
 * @section sec_mhs_lifecycle Управление жизненным циклом
 *
 * Остановка сервера (@ref stc::MetricsHttpServer::Stop)
 * гарантирует детерминированное завершение фонового потока.
 *
 * Алгоритм остановки:
 * 1. Вызов `request_stop()` у `std::jthread`.
 * 2. Системный вызов `shutdown(fd, SHUT_RDWR)`.
 * 3. Системный вызов `close(fd)`.
 * 4. Ожидание завершения потока (`join()`).
 *
 * Порядок 2 и 3 критичен: `shutdown()` прерывает блокирующий
 * `poll()` или `accept()`, возвращая управление в цикл
 * проверки `std::stop_token`.
 *
 * @section sec_mhs_diagram Диаграмма взаимодействия
 *
 * @dot
 * digraph MetricsHttpInteraction {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     { rank=same; Prometheus; MetricsHttpServer; }
 *
 *     Prometheus [label="Prometheus Server"];
 *     MetricsHttpServer [label="MetricsHttpServer"];
 *     ServiceController [label="ServiceController"];
 *     MetricsRegistry [label="MetricsRegistry"];
 *
 *     Prometheus -> MetricsHttpServer [label="GET /metrics"];
 *     MetricsHttpServer -> ServiceController
 *         [label="payload_provider()"];
 *     ServiceController -> MetricsRegistry
 *         [label="ExportToPrometheus()"];
 * }
 * @enddot
 *
 * @see @ref stc::MetricsHttpServer
 * @see @ref stc::ServiceController
 * @see @ref stc::metrics::MetricsRegistry
 */


================================================
FILE: docs/pages/page_service_controller.dox
================================================
/**
 * @page page_service_controller Модуль ServiceController
 *
 * @section sec_sc_overview Обзор
 *
 * Класс @ref stc::ServiceController выступает в роли корня
 * композиции (Composition Root) и оркестратора жизненного
 * цикла приложения XmlFilterService. Он инкапсулирует
 * создание, связывание зависимостей и управление всеми
 * инфраструктурными и доменными компонентами.
 *
 * Модуль является центральной точкой, через которую
 * проходят все внешние события (сигналы POSIX, аргументы
 * CLI) и внутренние состояния (конфигурация, метрики).
 *
 * @section sec_sc_rationale Архитектурные обоснования
 *
 * @subsection sub_sc_composition Корень композиции
 *
 * Использование паттерна Composition Root предотвращает
 * возникновение антипаттерна Service Locator. Все
 * зависимости (логирование, метрики, сигналы, PID-файл,
 * Master) создаются и внедряются в единой точке входа
 * (@ref stc::ServiceController::Run). Это гарантирует
 * явность связей и упрощает модульное тестирование
 * за счет возможности инъекции моков.
 *
 * @subsection sub_sc_signals Блокировка сигналов POSIX
 *
 * Перед созданием любых ресурсов выполняется блокировка
 * сигналов @c SIGTERM, @c SIGINT и @c SIGHUP на уровне
 * потока. Это критическое требование предотвращает потерю
 * сигналов в период между стартом процесса и созданием
 * файлового дескриптора @c signalfd внутри
 * @ref stc::signals::SignalRouter.
 *
 * @subsection sub_sc_reload Транзакционная перезагрузка
 *
 * Обработка @c SIGHUP реализована через паттерн RAII
 * (@ref stc::ConfigReloadTransaction). Если на любом
 * этапе перечитывания конфигурации или перезапуска
 * воркеров возникает исключение, деструктор транзакции
 * автоматически выполняет откат (Rollback) к предыдущему
 * валидному состоянию, защищая сервис от перехода в
 * неконсистентное состояние.
 *
 * @section sec_sc_lifecycle Жизненный цикл
 *
 * Метод @c Run реализует строгую линейную последовательность:
 * 1. Блокировка сигналов и парсинг CLI.
 * 2. Запись PID-файла (защита от повторного запуска).
 * 3. Сборка и валидация конфигурации (Configuration Pipeline).
 * 4. Инициализация логгера и реестра метрик.
 * 5. Запуск @c SignalRouter и оркестратора @c Master.
 * 6. Вход в блокирующий @c MainLoop.
 * 7. Детерминированный @c HandleShutdown при выходе.
 *
 * @section sec_sc_diagram Диаграмма взаимодействия
 *
 * @dot
 * digraph ServiceControllerModule {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.6,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     OS [label="ОС (POSIX Signals, CLI)"];
 *     SC [label="ServiceController\n(Composition Root)"];
 *     Config [label="ConfigurationService"];
 *     Router [label="SignalRouter"];
 *     Master [label="Master\n(Worker Pool)"];
 *     Metrics [label="MetricsRegistry"];
 *
 *     OS -> SC [label="argc/argv, SIGTERM/SIGHUP"];
 *     SC -> Config [label="BuildConfiguration()"];
 *     SC -> Router [label="Register/Start"];
 *     SC -> Master [label="start/reload/stop"];
 *     SC -> Metrics [label="Register/Export"];
 *     Router -> SC [label="Async Dispatch"];
 * }
 * @enddot
 *
 * @see @ref stc::ServiceController
 * @see @ref stc::Master
 * @see @ref stc::ConfigReloadTransaction
 */


================================================
FILE: docs/pages/page_smb_integration.dox
================================================
/**
@page page_smb_integration Интеграция SMB/CIFS ресурсов (Путь А)
@ingroup stc_adapters

Данный документ описывает архитектурный стандарт работы с сетевыми файловыми 
ресурсами (SMB/CIFS) в сервисе.

@section sec_architecture Архитектурное решение

Для работы с SMB-ресурсами **используется исключительно класс `stc::LocalStorageAdapter`**. 
Специализированный класс `SmbFileAdapter` и легаси-компонент `FileWatcher` полностью 
удалены из кодовой базы.

Это решение обусловлено следующими факторами:
1. @b Безопасность: Исключается использование `std::system("mount ...")`, которое 
   требует привилегий root, уязвимо к инъекциям аргументов и раскрывает пароли 
   в выводе `ps aux`.
2. @b Надежность: Делегирование монтирования операционной системе (через `systemd.mount` 
   или `/etc/fstab` с опцией `x-systemd.automount`) гарантирует корректное 
   восстановление соединения при сетевых сбоях без участия бизнес-логики сервиса.
3. @b Совместимость с `stc::fs`: Библиотека `stc::fs` оперирует путями в пространстве 
   имен ядра Linux. При использовании локальной точки монтирования метод `StatFs` 
   корректно возвращает `CIFS_MAGIC_NUMBER` (0xFF534D42), что заставляет фабрику 
   `DirectoryMonitor` автоматически выбирать стратегию `Polling`, единственно 
   работоспособную для сетевых шар.

@section sec_configuration Конфигурация

В файле `config.json` для SMB-источников необходимо указывать **локальный путь 
точки монтирования**, а не URL-схему `smb://`.

@code{.json}
{
  "environments": {
    "production": {
      "sources": [
        {
          "name": "smb_archive_processing",
          "type": "local",
          "path": "/mnt/smb_archive",
          "monitoring_strategy": "auto",
          "check_interval": 30,
          "enabled": true
        }
      ]
    }
  }
}
@endcode

@par Примечание:
Поле `monitoring_strategy` может быть явно установлено в `"polling"` для 
гарантированного использования опросного механизма, либо оставлено как `"auto"` 
(эвристика `statfs` автоматически определит сетевую природу ФС).

@section sec_os_setup Настройка ОС (systemd)

Рекомендуемый способ автоматического монтирования SMB-ресурса:

1. Создать файл `/etc/systemd/system/mnt-smb_archive.mount`:
@code{.ini}
[Unit]
Description=SMB Archive Mount
After=network-online.target
Wants=network-online.target

[Mount]
What=//server/share
Where=/mnt/smb_archive
Type=cifs
Options=credentials=/etc/smb-credentials.conf,vers=3.0,uid=1000,gid=1000,file_mode=0644,dir_mode=0755,x-systemd.automount,x-systemd.idle-timeout=60

[Install]
WantedBy=multi-user.target
@endcode

2. Активировать точку монтирования:
@code{.bash}
sudo systemctl daemon-reload
sudo systemctl enable --now mnt-smb_archive.mount
@endcode

После этой настройки сервис `xmlfilter` будет работать с `/mnt/smb_archive` 
как с обычной локальной директорией, получая все гарантии RAII и потокобезопасности 
от `stc::fs::DirectoryMonitor`.
*/


================================================
FILE: docs/pages/page_worker.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_worker_container.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_application_configuration.dox
================================================
/**
 * @struct stc::ApplicationConfiguration
 *
 * @details
 * Структура выступает в роли финального продукта
 * конвейера конфигурации (Configuration Pipeline).
 * Она агрегирует полностью собранные, провалидированные
 * и типобезопасные параметры запуска сервиса, заменяя
 * собой устаревший глобальный синглтон `ConfigManager`.
 *
 * @subsection sub_ac_di Роль в Dependency Injection
 *
 * Архитектурное решение инкапсулировать все параметры
 * в единый DTO устраняет необходимость пробрасывания
 * множественных аргументов через конструкторы.
 * Экземпляр структуры создается в корне композиции
 * (@ref stc::ServiceController) и передается в
 * @ref stc::Master. Это обеспечивает строгий контроль
 * жизненного цикла конфигурации и облегчает модульное
 * тестирование компонентов.
 *
 * @subsection sub_ac_reload Атомарная перезагрузка
 *
 * При получении сигнала `SIGHUP` система инициирует
 * транзакцию перезагрузки через класс
 * `ConfigReloadTransaction`. Новый экземпляр
 * `ApplicationConfiguration` формируется в памяти,
 * проходит строгую валидацию и только затем атомарно
 * подменяет активную конфигурацию. В случае ошибки
 * срабатывает механизм отката (Rollback), и сервис
 * продолжает работу со старыми параметрами.
 *
 * @subsection sub_ac_semantics Семантика полей
 *
 * Поля структуры используют строгие DTO
 * (@ref stc::SourceConfig,
 * @ref stc::LoggerSinkConfig), что исключает ошибки
 * парсинга на этапе выполнения. Поле `metrics_port`
 * управляет состоянием HTTP-сервера экспозиции метрик:
 * значение `0` явно декларирует отключение сетевого
 * эндпоинта, что критично для сред, где сбор телеметрии
 * не требуется.
 *
 * @see stc::ServiceController
 * @see stc::Master
 * @see stc::SourceConfig
 *
 * @since 1.0.0
 */


================================================
FILE: docs/structs/struct_cli_arguments.dox
================================================
/**
 * @struct stc::CliArguments
 *
 * @details
 * Структура является строгим DTO (Data Transfer Object),
 * инкапсулирующим результат синтаксического разбора
 * аргументов командной строки. Она выступает в роли
 * контракта передачи данных между модулем парсинга
 * (@ref stc::ArgumentParser) и конвейером конфигурации
 * (@ref stc::ConfigurationService).
 *
 * Архитектурное решение использовать структуру вместо
 * передачи сырого массива @c argv или глобальных
 * переменных обеспечивает типобезопасность и явность
 * зависимостей. Корень композиции (@ref stc::ServiceController)
 * получает полностью валидный и семантически разобранный
 * объект, что исключает необходимость повторного парсинга
 * строк в нижележащих слоях.
 *
 * Поле @c overrides представляет собой карту
 * произвольных переопределений параметров конфигурации.
 * Механизм позволяет модифицировать любую ветвь
 * JSON-конфигурации в runtime без необходимости
 * расширения списка явных CLI-флагов. Ключи карты
 * должны строго соответствовать путям в JSON-структуре,
 * а значения передаются как строки и преобразуются
 * на этапе применения патча (@c merge_patch).
 *
 * Значения по умолчанию для полей @c config_path и
 * @c environment жестко зафиксированы для обеспечения
 * работы сервиса в стандартном окружении без явного
 * указания флагов при запуске.
 *
 * @pre Структура не содержит методов и является
 *      исключительно агрегатором данных (POD-like).
 * @note Все поля являются публичными, что допустимо
 *       для DTO, не инкапсулирующих инварианты.
 *
 * @see stc::ArgumentParser::Parse
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 3.0.0
 */


================================================
FILE: docs/structs/struct_global_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_logger_sink_config.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_rotation_config.dox
================================================
/**
 * @struct stc::RotationConfig
 *
 * @details
 * Структура выступает в роли DTO (Data Transfer Object) для
 * передачи параметров ротации лог-файлов из JSON-конфигурации
 * в фабрику логгеров (@ref stc::logger::LoggerFactory).
 *
 * @subsection sub_rc_dto Упрощение десериализации
 *
 * Архитектурное решение агрегировать параметры всех возможных
 * стратегий ротации в одной плоской структуре обусловлено
 * необходимостью упрощения парсинга JSON. Использование
 * полиморфных типов (например, `std::variant` или наследование)
 * потребовало бы написания сложных кастомных десериализаторов.
 * Плоская структура позволяет напрямую маппить поля JSON в
 * поля C++ DTO с помощью стандартных библиотек.
 *
 * @subsection sub_rc_strategies Семантика стратегий
 *
 * Поле `type` определяет, какие именно поля структуры
 * являются валидными и будут использованы фабрикой:
 * - `"size"` и `"circular"`: опираются на `max_size_bytes`
 *   (порог срабатывания ротации) и `max_archives` (глубина
 *   хранения исторических файлов).
 * - `"time"`: опирается на `interval_sec` (периодичность)
 *   и `time_format` (шаблон имени архива, совместимый с
 *   POSIX-функцией `strftime`).
 *
 * @subsection sub_rc_validation Валидация в фабрике
 *
 * Сама структура не содержит логики валидации. Проверка
 * корректности комбинации полей (например, наличие
 * `max_size_bytes` при `type == "size"`) делегируется
 * методу создания синка в @ref stc::logger::LoggerFactory.
 * Это соответствует принципу Fail-Fast: некорректная
 * конфигурация приводит к генерации исключения на этапе
 * инициализации сервиса, а не в момент первой записи лога.
 *
 * @see stc::logger::LoggerFactory
 * @see stc::LoggerSinkConfig
 *
 * @since 1.0.0
 */


================================================
FILE: docs/structs/struct_source_config.dox
================================================
/**
 * @struct stc::SourceConfig
 *
 * @details
 * Структура выступает в роли строгого DTO (Data Transfer Object)
 * для передачи конфигурации источника данных из JSON-файла в
 * Domain-слой. Она полностью заменяет устаревший глобальный
 * синглтон `ConfigManager`, обеспечивая типобезопасность и
 * поддержку внедрения зависимостей (DI).
 *
 * @subsection sub_sc_di Роль в DI и атомарная перезагрузка
 *
 * Экземпляры `SourceConfig` агрегируются в
 * @ref stc::ApplicationConfiguration и создаются в корне
 * композиции (@ref stc::ServiceController). При получении
 * сигнала `SIGHUP` класс `ConfigReloadTransaction` формирует
 * новый набор DTO в памяти. Это позволяет атомарно
 * переконфигурировать оркестратор @ref stc::Master без
 * остановки сервиса и без гонок данных за глобальное
 * состояние.
 *
 * @subsection sub_sc_validation Семантика Fail-Fast
 *
 * Метод `validate()` вызывается сразу после десериализации
 * из JSON. Он гарантирует, что некорректная конфигурация
 * (например, неизвестный тип хранилища, отсутствие
 * обязательных параметров для FTP/SMB, невалидные
 * XPath-выражения или пустые пути) приведет к генерации
 * исключения на этапе инициализации или перезагрузки.
 * Это предотвращает падение рабочих потоков в процессе
 * выполнения.
 *
 * @subsection sub_sc_xml_filter Конфигурация XML-фильтра
 *
 * Вложенные структуры (`XmlFilterConfig`, `XmlFilterCriterion`)
 * описывают декларативные правила извлечения и сравнения
 * данных. Поддерживаются сложные сценарии:
 * - Использование XPath для навигации по DOM.
 * - Сопоставление атрибутов XML со столбцами CSV-файла.
 * - Логические операторы: `AND`, `OR`, `MAJORITY`.
 * - Взвешенная логика `WEIGHTED` с порогом `threshold`.
 * - Автоматическая регистрация пространств имён XML.
 *
 * @subsection sub_sc_protocol Протокольная абстракция
 *
 * Поле `params` использует `std::unordered_map` для хранения
 * специфичных для протокола параметров (например, `username`,
 * `password`, `domain`). Это позволяет порту
 * @ref stc::IFileStorage и фабрике @ref stc::AdapterFactory
 * оставаться независимыми от конкретных реализаций
 * (`LocalStorageAdapter`, `FtpFileAdapter`), избегая
 * раздувания DTO лишними полями.
 *
 * @see stc::ApplicationConfiguration
 * @see stc::Worker
 * @see stc::XMLProcessor
 * @see stc::AdapterFactory
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_record_count_config.dox
================================================
/**
 * @struct stc::SourceConfig::RecordCountConfig
 *
 * @details
 * Вложенная структура описывает параметры механизма
 * верификации целостности XML-документа через сравнение
 * заявленного количества записей с фактически обработанным.
 *
 * @subsection sub_rcc_purpose Назначение и контекст
 *
 * Многие XML-форматы (например, выгрузки из ERP-систем)
 * содержат в корневом элементе или в служебном блоке
 * атрибут или тег, указывающий общее число записей в
 * документе. Структура `RecordCountConfig` позволяет
 * декларативно описать путь к этому счётчику, чтобы
 * @ref stc::XMLProcessor мог сравнить заявленное значение
 * с фактическим количеством обработанных узлов.
 *
 * Расхождение между заявленным и фактическим количеством
 * сигнализирует о неполной выгрузке, повреждении файла
 * при передаче по сети или преждевременном завершении
 * генерации документа на стороне источника.
 *
 * @subsection sub_rcc_path Семантика поля path
 *
 * Поле `path` задаёт относительный путь от корневого
 * элемента XML-документа к узлу-счётчику. Поддерживаются
 * следующие форматы:
 * - `"@recordCount"` — атрибут корневого элемента.
 * - `"portion"` — вложенный элемент первого уровня.
 * - `"stats/portion"` — вложенный элемент с
 *   промежуточным уровнем иерархии.
 *
 * Пустое значение поля `path` при `enabled == true`
 * является невалидной конфигурацией и должно быть
 * отклонено на этапе валидации
 * (@ref stc::SourceConfig::validate).
 *
 * @subsection sub_rcc_activation Активация через JSON
 *
 * В процессе десериализации
 * (@ref stc::SourceConfig::fromJson) флаг `enabled`
 * устанавливается в `true` автоматически при наличии
 * непустого поля `path` в секции
 * `xml_filter.record_count`. Явное указание флага в
 * JSON-конфигурации не требуется, что упрощает
 * конфигурирование и снижает вероятность ошибки.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::XMLProcessor
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_xml_filter_criterion.dox
================================================
/**
 * @struct stc::SourceConfig::XmlFilterCriterion
 *
 * @details
 * Вложенная структура описывает единичное правило извлечения
 * данных из XML-узла и его последующего сравнения со
 * значением из CSV-файла.
 *
 * @subsection sub_xfc_semantics Семантика полей
 *
 * Поле `path` задаёт XPath-выражение относительно текущего
 * объекта фильтрации. Оно может указывать на вложенный
 * элемент (например, `"docNumber"`) или на атрибут
 * (например, `"@id"`).
 *
 * Поле `attribute` уточняет источник данных внутри узла.
 * Если оно задано, извлекается значение указанного
 * атрибута. Если поле пустое, используется текстовое
 * содержимое самого узла.
 *
 * Поле `csv_column` связывает извлечённое XML-значение
 * с конкретным заголовком столбца в CSV-файле списков
 * фильтрации.
 *
 * @subsection sub_xfc_logic Логика оценки и веса
 *
 * Поле `required` позволяет программно исключать
 * конкретный критерий из оценки без его физического
 * удаления из JSON-конфигурации.
 *
 * Поле `weight` определяет значимость критерия и
 * используется исключительно при работе родительской
 * конфигурации (@ref stc::SourceConfig::XmlFilterConfig)
 * в режиме `WEIGHTED`. Для остальных логических
 * операторов (`AND`, `OR`, `MAJORITY`) вес игнорируется.
 *
 * @subsection sub_xfc_validation Валидация (Fail-Fast)
 *
 * На этапе вызова @ref stc::SourceConfig::validate
 * проверяются следующие инварианты:
 * - Поля `path` и `csv_column` не могут быть пустыми.
 * - Если выбран оператор `WEIGHTED`, значение `weight`
 *   для каждого критерия должно быть строго больше нуля.
 * - Суммарный вес всех критериев также должен быть
 *   строго больше нуля.
 *
 * Нарушение этих инвариантов приводит к генерации
 * исключения `std::invalid_argument` и прерыванию
 * процесса загрузки конфигурации.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::SourceConfig::validate
 * @see stc::XMLProcessor
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_xml_namespace.dox
================================================
/**
 * @struct stc::SourceConfig::XmlNamespace
 *
 * @details
 * Вложенная структура описывает декларативное соответствие
 * между URI пространства имён XML и коротким префиксом,
 * используемым в XPath-выражениях.
 *
 * @subsection sub_xn_purpose Назначение и контекст
 *
 * Многие корпоративные XML-документы используют пространства
 * имён для избежания конфликтов тегов. Стандартные XPath-запросы
 * не могут напрямую адресовать элементы с пространством имён
 * без предварительной регистрации префиксов. Данная структура
 * позволяет конфигурировать эти привязки через JSON-файл,
 * не модифицируя исходный код.
 *
 * @subsection sub_xn_xpath Роль в XPath-запросах
 *
 * Экземпляры структуры агрегируются в векторе
 * `std::vector<XmlNamespace>` внутри
 * @ref stc::SourceConfig::XmlFilterConfig. При инициализации
 * XML-парсера эти пары регистрируются в пространстве имён
 * процессора. Это позволяет критериям фильтрации
 * (@ref stc::SourceConfig::XmlFilterCriterion) использовать
 * заданные префиксы в поле `path` для точного поиска узлов.
 *
 * @subsection sub_xn_validation Валидация при десериализации
 *
 * В процессе парсинга JSON
 * (@ref stc::SourceConfig::fromJson) структура добавляется
 * в итоговый вектор только при условии, что оба поля
 * (`prefix` и `uri`) являются непустыми строками.
 * Этот механизм защищает процессор от регистрации
 * невалидных или частичных привязок, которые могли бы
 * привести к синтаксическим ошибкам при компиляции
 * XPath-выражений.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::SourceConfig::XmlFilterCriterion
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: src/filterservice.cpp
================================================
/**
 * @file filterservice.cpp
 * @brief Точка входа в приложение XmlFilterService.
 * @version 2.0.0
 * @date 2026-07-17
 */
#include <libxml/parser.h>
#include <libxml/xmlmemory.h>

#include "application/service_controller.hpp"

/**
 * @brief Точка входа в приложение.
 *
 * @param[in] argc Количество аргументов командной строки.
 * @param[in] argv Массив строк аргументов командной строки.
 * @return int Код завершения процесса (EXIT_SUCCESS или EXIT_FAILURE).
 * @since 1.0
 */
int main(int argc, char **argv) {
  xmlInitParser();
  LIBXML_TEST_VERSION

  stc::ServiceController controller;
  int result = controller.Run(argc, argv);

  xmlCleanupParser();

  return result;
}


================================================
FILE: src/Repository Analysis.md
================================================
# Repository Analysis

## Summary

Directory: mnt/d/Projects/GitHub/FilterService_v.2/service
Files analyzed: 125

Estimated tokens: 107.1k

## Directory Structure

Directory structure:
└── service/
    ├── CMakeLists.txt
    ├── comparison_list.csv
    ├── config.json
    ├── Doxyfile
    ├── stage5.md
    ├── xmlfilter
    ├── xmlfilter.service.txt
    ├── xmlservice
    ├── docs/
    │   ├── classes/
    │   │   ├── class_argument_parser.dox
    │   │   ├── class_ifile_storage.dox
    │   │   ├── class_master.dox
    │   │   ├── class_metrics_http_server.dox
    │   │   ├── class_service_controller.dox
    │   │   ├── class_worker.dox
    │   │   └── class_workers_container.dox
    │   ├── functions/
    │   │   ├── fn_argument_parser_parse.dox
    │   │   ├── fn_argument_parser_parse_config_file.dox
    │   │   ├── fn_argument_parser_parse_environment.dox
    │   │   ├── fn_argument_parser_parse_override.dox
    │   │   ├── fn_master_destructor.dox
    │   │   ├── fn_master_get_or_create_source_metrics.dox
    │   │   ├── fn_master_get_state.dox
    │   │   ├── fn_master_get_worker_count.dox
    │   │   ├── fn_master_health_check.dox
    │   │   ├── fn_master_master.dox
    │   │   ├── fn_master_reload.dox
    │   │   ├── fn_master_restart_all_monitoring.dox
    │   │   ├── fn_master_spawn_workers.dox
    │   │   ├── fn_master_start.dox
    │   │   ├── fn_master_stop.dox
    │   │   ├── fn_master_terminate_workers.dox
    │   │   ├── fn_metrics_http_server_handle_client.dox
    │   │   ├── fn_metrics_http_server_stop.dox
    │   │   ├── fn_metrics_http_server_worker_loop.dox
    │   │   ├── fn_service_controller_handle_shutdown.dox
    │   │   ├── fn_service_controller_handle_sighup.dox
    │   │   ├── fn_service_controller_initialize.dox
    │   │   ├── fn_service_controller_main_loop.dox
    │   │   ├── fn_service_controller_register_global_metrics.dox
    │   │   ├── fn_service_controller_run.dox
    │   │   ├── fn_worker_constructor.dox
    │   │   ├── fn_worker_destructor.dox
    │   │   ├── fn_worker_get_config.dox
    │   │   ├── fn_worker_get_file_hash.dox
    │   │   ├── fn_worker_get_filtered_file_path.dox
    │   │   ├── fn_worker_handle_file_error.dox
    │   │   ├── fn_worker_is_alive.dox
    │   │   ├── fn_worker_is_paused.dox
    │   │   ├── fn_worker_move_to_processed.dox
    │   │   ├── fn_worker_pause.dox
    │   │   ├── fn_worker_process_file.dox
    │   │   ├── fn_worker_restart.dox
    │   │   ├── fn_worker_restart_monitoring.dox
    │   │   ├── fn_worker_resume.dox
    │   │   ├── fn_worker_run.dox
    │   │   ├── fn_worker_start.dox
    │   │   ├── fn_worker_stop.dox
    │   │   ├── fn_worker_stop_gracefully.dox
    │   │   ├── fn_worker_update_average_duration.dox
    │   │   └── fn_worker_validate_paths.dox
    │   ├── pages/
    │   │   ├── page_argument_parser.dox
    │   │   ├── page_ifile_storage.dox
    │   │   ├── page_logging_config.dox
    │   │   ├── page_master.dox
    │   │   ├── page_metrics_descriptors.dox
    │   │   ├── page_metrics_http_server.dox
    │   │   ├── page_service_controller.dox
    │   │   ├── page_smb_integration.dox
    │   │   ├── page_worker.dox
    │   │   └── page_worker_container.dox
    │   └── structs/
    │       ├── struct_application_configuration.dox
    │       ├── struct_cli_arguments.dox
    │       ├── struct_global_metrics_descriptors.dox
    │       ├── struct_logger_sink_config.dox
    │       ├── struct_rotation_config.dox
    │       ├── struct_source_config.dox
    │       ├── struct_source_config_record_count_config.dox
    │       ├── struct_source_config_xml_filter_criterion.dox
    │       ├── struct_source_config_xml_namespace.dox
    │       └── struct_source_metrics_descriptors.dox
    ├── src/
    │   ├── filterservice.cpp
    │   ├── application/
    │   │   ├── argumentparser.cpp
    │   │   ├── argumentparser.hpp
    │   │   ├── master.cpp
    │   │   ├── master.hpp
    │   │   ├── service_controller.cpp
    │   │   ├── service_controller.hpp
    │   │   ├── worker.cpp
    │   │   ├── worker.hpp
    │   │   ├── workercontainer.hpp
    │   │   ├── XMLProcessor.cpp
    │   │   └── XMLProcessor.hpp
    │   ├── domain/
    │   │   ├── application_configuration.hpp
    │   │   ├── FilterListManager.cpp
    │   │   ├── FilterListManager.hpp
    │   │   ├── logging_config.hpp
    │   │   ├── sourceconfig.cpp
    │   │   ├── sourceconfig.hpp
    │   │   ├── DTO/
    │   │   │   └── metrics_descriptors.hpp
    │   │   └── ports/
    │   │       └── Ifilestorage.hpp
    │   └── infrastructure/
    │       ├── configuration/
    │       │   ├── config_reload_transaction.cpp
    │       │   ├── config_reload_transaction.hpp
    │       │   ├── configloader.cpp
    │       │   ├── configloader.hpp
    │       │   ├── configuration_service.cpp
    │       │   ├── configuration_service.hpp
    │       │   ├── configvalidator.cpp
    │       │   ├── configvalidator.hpp
    │       │   ├── enviromentprocessor.cpp
    │       │   └── enviromentprocessor.hpp
    │       ├── logging/
    │       │   ├── logger_factory.cpp
    │       │   └── logger_factory.hpp
    │       ├── metrics/
    │       │   ├── metrics_http_server.cpp
    │       │   └── metrics_http_server.hpp
    │       ├── storage/
    │       │   ├── AdapterFactory.cpp
    │       │   ├── AdapterFactory.hpp
    │       │   ├── FtpFileAdapter.cpp
    │       │   ├── FtpFileAdapter.hpp
    │       │   ├── LocalStorageAdapter.cpp
    │       │   └── LocalStorageAdapter.hpp
    │       └── system/
    │           ├── pid_file_manager.cpp
    │           ├── pid_file_manager.hpp
    │           └── signal_mask_guard.hpp
    └── tests/
        ├── config.json
        └── conftest.cpp


## Files Content

================================================
FILE: CMakeLists.txt
================================================
[Binary file]


================================================
FILE: comparison_list.csv
================================================
lname,fname,patronymic,bdate,ndoc
ПУЕРОВ,СЕРГЕЙ,ГРИГОРЬЕВИЧ,1957-06-09,3703795485
ULYANOV,ARTEM,VLADIMIROVICH,1979-11-15,7802571832
ГЛУЩЕНКО,МИХАИЛ,СЕРГЕЕВИЧ,1998-08-13,6018374094
СЕМЕНОВ,АЛИ,ХАДЖИ МУРАТОВИЧ,1972-10-19,9111628299
СЛАСТИН,СТЕПАН,АЛЕКСАНДРОВИЧ,2000-06-07,649495745
HAM,SUYEON,,1979-09-11,M63752528
LIN,SIZI,,1993-08-08,G61336580
PROKHORENKO,ANTON,ANTON,1965-11-02,753229183
СУХАРЕВ,РУСЛАН,ВАЛЕРИЕВИЧ,1979-12-10,2503602890
УТКИНА,ТАТЬЯНА,ЮРЬЕВНА,1979-03-13,5600188984
ALIEVA,FARIDA,,1994-02-08,730575948



================================================
FILE: config.json
================================================
{
  "defaults": {
    "logging": {
      "level": "info",
      "max_file_size": 10485760
    },
    "sources": {
      "file_mask": "*.xml",
      "processed_dir": "/backup/processed",
      "bad_dir": "/data/bad",
      "excluded_dir": "/data/excluded",
      "filtered_template": "{filename}_filtered.{ext}",
      "excluded_template": "{filename}_excluded.{ext}"
    }
  },
  "environments": {
    "production": {
      "logging": [
        {
          "type": "async_file",
          "level": "debug",
          "file": "./prod_app.log",
          "rotated": true,
          "max_file_size": 10485760
        },
        {
          "type": "console",
          "level": "info"
        }
      ],
      "sources": [
        {
          "name": "local_bypass",
          "type": "local",
          "path": "/opt/test/data/bypass",
          "file_mask": "*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}.{ext}",
          "filtering_enabled": false,
          "check_interval": 10,
          "enabled": true
        },
        {
          "name": "local_ship_processing",
          "type": "local",
          "path": "/opt/test/data/ship",
          "file_mask": "PD_SHIP*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "namespaces": [
              {
                "prefix": "ns2",
                "uri": "http://www.egis-otb.ru/data/pdp/"
              },
              {
                "prefix": "ns4",
                "uri": "http://www.egis-otb.ru/export/"
              }
            ],
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_auto_processing",
          "type": "local",
          "path": "/opt/test/data/auto",
          "file_mask": "PD_AUTO*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_rail_processing",
          "type": "local",
          "path": "/opt/test/data/rail",
          "file_mask": "PD_RAIL*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.6,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//entry/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//entry/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        },
        {
          "name": "local_avia_processing",
          "type": "local",
          "path": "/opt/test/data/avia",
          "file_mask": "PD_AVIA*.xml",
          "processed_dir": "/opt/test/data/processed",
          "excluded_dir": "/opt/test/data/excluded",
          "bad_dir": "/opt/test/data/bad",
          "filtered_template": "{filename}_filtered.{ext}",
          "excluded_template": "{filename}_excluded.{ext}",
          "filtering_enabled": true,
          "check_interval": 10,
          "enabled": true,
          "xml_filter": {
            "record_count": {
              "xpath": "//Export",
              "attribute": "recordCount"
            },
            "auto_register_namespaces": true,
            "logic_operator": "WEIGHTED",
            "threshold": 0.7,
            "comparison_list": "./comparison_list.csv",
            "criteria": [
              {
                "xpath": "//pdp/docNumber",
                "attribute": "value",
                "csv_column": "ndoc",
                "required": true,
                "weight": 0.6
              },
              {
                "xpath": "//pdp/surname",
                "attribute": "value",
                "csv_column": "lname",
                "required": true,
                "weight": 0.2
              }
            ]
          }
        }
      ],
      "comparison_list": "./comparison_list.csv"
    }
  }
}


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

PROJECT_NAME           = "Brickgames Tetris"

# The PROJECT_NUMBER tag can be used to enter a project or revision number. This
# could be handy for archiving the generated documentation or if some version
# control system is used.

PROJECT_NUMBER         =  C7_1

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

PYTHON_DOCSTRING       = YES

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

INTERNAL_DOCS          = NO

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

EXCLUDE_PATTERNS       =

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

USE_MDFILE_AS_MAINPAGE =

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

USE_MATHJAX            = NO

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

MATHJAX_EXTENSIONS     =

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

GENERATE_LATEX         = YES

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
FILE: stage5.md
================================================
[Binary file]


================================================
FILE: xmlfilter
================================================
[Binary file]


================================================
FILE: xmlfilter.service.txt
================================================
[Binary file]


================================================
FILE: xmlservice
================================================
[Binary file]


================================================
FILE: docs/classes/class_argument_parser.dox
================================================
/**
 * @class stc::ArgumentParser
 *
 * @details
 * Класс инкапсулирует логику разбора аргументов командной строки
 * и трансляции их в строгий типобезопасный DTO
 * @ref stc::CliArguments. Является первой точкой входа в
 * конвейере инициализации @ref stc::ServiceController.
 *
 * Архитектурное решение возврата структуры DTO вместо прямой
 * модификации полей контроллера реализует принцип единственной
 * ответственности (SRP). Парсер не знает о существовании
 * файловой системы, сетевых портов или подсистемы логирования;
 * его единственная задача — синтаксическая валидация входного
 * потока символов и семантическое сопоставление ключей со
 * значениями.
 *
 * Механизм переопределений конфигурации (--override) использует
 * карту @c std::unordered_map для накопления произвольного
 * количества пар ключ-значение. Это позволяет гибко модифицировать
 * любую ветвь JSON-конфигурации без необходимости создания
 * специализированных CLI-флагов для каждого параметра.
 * Синтаксис @c key:value жестко фиксируется для исключения
 * неоднозначности при парсинге.
 *
 * Поддержка двух форматов передачи значений для флагов
 * @c --config-file и @c --environment (через знак равенства
 * или пробел) реализована посредством явной проверки префиксов
 * и управления индексом @c i в цикле обхода массива @c argv.
 *
 * @pre Метод @c Parse вызывается исключительно из основного
 *      потока на этапе старта приложения до инициализации
 *      любых фоновых подсистем и записи PID-файла.
 *
 * @note Класс не имеет изменяемого состояния (stateless).
 *       Метод @c Parse использует только локальные переменные
 *       стека, что делает его потокобезопасным для вызова из
 *       любых контекстов, хотя фактически он используется
 *       исключительно в основном потоке при старте.
 *
 * @code
 * stc::ArgumentParser parser;
 * try {
 *     stc::CliArguments args = parser.Parse(argc, argv);
 *     if (args.help_requested) { /* ... */ }
 * } catch (const std::invalid_argument& e) {
 *     std::cerr << e.what() << '\n';
 *     return EXIT_FAILURE;
 * }
 * @endcode
 *
 * @see stc::CliArguments
 * @see stc::ServiceController::Run
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 3.0.0
 */


================================================
FILE: docs/classes/class_ifile_storage.dox
================================================
[Binary file]


================================================
FILE: docs/classes/class_master.dox
================================================
[Binary file]


================================================
FILE: docs/classes/class_metrics_http_server.dox
================================================
/**
 * @class stc::MetricsHttpServer
 *
 * @details
 * Класс является инфраструктурным адаптером и не имеет жесткой
 * привязки к @ref stc::metrics::MetricsRegistry. Для получения
 * текстового дампа используется делегат
 * @c std::function<std::string()>. Это реализует принцип
 * Dependency Inversion Principle (DIP), обеспечивая слабую
 * связанность и возможность изолированного тестирования.
 *
 * Сетевой ввод-вывод инкапсулирован в фоновом потоке
 * (@c std::jthread). Поток использует системный вызов
 * @c poll() с таймаутом 500 мс для ожидания соединений.
 * Использование @c poll() вместо @c epoll обосновано тем,
 * что сервер обслуживает единственный эндпоинт, опрашиваемый
 * с низким интервалом. Таймаут необходим для периодической
 * проверки @c std::stop_token, что гарантирует кооперативную
 * остановку потока без зависания на блокирующем @c accept().
 *
 * Класс строго следует идиоме RAII. Деструктор гарантирует
 * корректное завершение фонового потока и освобождение
 * файлового дескриптора. Метод @c Stop() выполняет строгую
 * последовательность для разблокировки потока:
 * 1. Вызов @c request_stop() у @c std::jthread.
 * 2. Системный вызов @c shutdown(fd, SHUT_RDWR).
 * 3. Системный вызов @c close(fd).
 * Вызов @c shutdown() критичен: он принудительно прерывает
 * блокирующий @c poll(), возвращая управление в цикл проверки
 * токена остановки.
 *
 * Обработка HTTP-запросов намеренно минималистична. Сервер
 * читает до 1024 байт и проверяет только первую строку на
 * наличие паттерна @c GET /metrics. Поддержка HTTP Keep-Alive
 * отсутствует; каждый ответ завершается заголовком
 * @c Connection: close.
 *
 * Аллокации памяти на «горячем пути» минимизированы. Буфер
 * HTTP-ответа предварительно резервируется через
 * @c std::string::reserve() на основе размера payload, что
 * исключает реаллокации при конкатенации строк.
 *
 * Вызов делегата получения payload из потока HTTP-сервера
 * потокобезопасен. Внутренний реестр метрик использует
 * @c std::shared_lock при экспорте, что не блокирует рабочие
 * потоки, обновляющие метрики через lock-free атомики.
 *
 * @see stc::ServiceController
 * @see stc::metrics::MetricsRegistry
 *
 * @since 4.1.0
 */


================================================
FILE: docs/classes/class_service_controller.dox
================================================
/**
 * @class stc::ServiceController
 *
 * @details
 * Класс является корнем композиции (Composition Root) и
 * оркестратором жизненного цикла приложения XmlFilterService.
 * Он инкапсулирует инициализацию, связывание зависимостей и
 * управление завершением работы всех подсистем.
 *
 * @subsection sub_arch_composition_root Корень композиции
 * Класс централизует внедрение зависимостей (Dependency
 * Injection). Все
 * инфраструктурные адаптеры (логирование, метрики, сигналы,
 * PID-файл) и доменные компоненты (Master, FilterListManager)
 * создаются и связываются в единой точке входа метода @c Run.
 *
 * @subsection sub_arch_lifecycle Управление жизненным циклом
 * Метод @c Run реализует строгую последовательность инициализации:
 * 1. Блокировка сигналов POSIX на уровне потока.
 * 2. Парсинг аргументов командной строки.
 * 3. Запись PID-файла (гарантия единственности экземпляра).
 * 4. Сборка конфигурации (Configuration Pipeline).
 * 5. Инициализация логгера и реестра метрик.
 * 6. Запуск @c SignalRouter и оркестратора @c Master.
 * 7. Вход в блокирующий @c MainLoop.
 * 8. Детерминированный @c HandleShutdown при выходе.
 *
 * @subsection sub_arch_concurrency Потокобезопасность
 * Управление состоянием основного цикла опирается на
 * атомарные примитивы и примитивы синхронизации:
 * - Флаги @c running_ и @c shutdown_requested_ используют
 *   @c std::atomic<bool> с порядком памяти
 *   @c memory_order_acquire / @c memory_order_release для
 *   lock-free проверок состояния из обработчиков сигналов.
 * - @c MainLoop использует @c std::mutex и
 *   @c std::condition_variable для блокировки основного
 *   потока с возможностью периодического выполнения
 *   @c healthCheck() и мгновенного пробуждения по сигналу.
 * - Перезагрузка по @c SIGHUP инкапсулирована в
 *   @c ConfigReloadTransaction (RAII), что гарантирует
 *   атомарный откат к предыдущему состоянию при любой
 *   ошибке валидации или инициализации новых компонентов.
 *
 * @subsection sub_arch_metrics Интеграция с метриками
 * Метод @c GetMetricsPayload делегирует сериализацию
 * @c stc::metrics::ExportToPrometheus. Экспорт захватывает
 * @c std::shared_lock внутри реестра, что не блокирует
 * рабочие потоки, обновляющие метрики через lock-free
 * атомарные операции.
 *
 * @warning Текущая реализация использует жестко заданный
 *          путь к PID-файлу (@c /var/run/xmlfilter.pid).
 *          Это требует привилегий суперпользователя и
 *          препятствует запуску нескольких экземпляров
 *          сервиса на одном хосте или в контейнерах без
 *          root-прав. Данный аспект является известным
 *          техническим долгом.
 *
 * @dot
 * digraph ServiceControllerArchitecture {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     ServiceController [label="ServiceController\n(Composition Root)"];
 *     ArgumentParser [label="ArgumentParser"];
 *     ConfigService [label="ConfigurationService"];
 *     SignalRouter [label="SignalRouter"];
 *     Master [label="Master (Orchestrator)"];
 *     MetricsRegistry [label="MetricsRegistry"];
 *     PidFileManager [label="PidFileManager"];
 *
 *     ArgumentParser -> ServiceController [label="CLI Args"];
 *     ConfigService -> ServiceController [label="AppConfig"];
 *     ServiceController -> SignalRouter [label="Start/Stop"];
 *     ServiceController -> Master [label="Start/Reload/Stop"];
 *     ServiceController -> MetricsRegistry [label="Register/Export"];
 *     ServiceController -> PidFileManager [label="Write/Remove"];
 * }
 * @enddot
 *
 * @see stc::Master
 * @see stc::signals::SignalRouter
 * @see stc::metrics::MetricsRegistry
 * @see stc::ConfigReloadTransaction
 *
 * @since 4.0.0
 */


================================================
FILE: docs/classes/class_worker.dox
================================================
/**
 * @class stc::Worker
 *
 * @details
 * Класс инкапсулирует жизненный цикл мониторинга и обработки
 * файлов для одного конкретного источника данных
 * (@ref stc::SourceConfig). Является фундаментальной единицей
 * параллелизма в архитектуре сервиса.
 *
 * @subsection sub_worker_thread Модель потоков и событий
 *
 * Воркер использует гибридную модель выполнения. Фоновый поток
 * (@c worker_thread_) выполняет метод @c run(), который
 * отвечает исключительно за управление состоянием (пауза,
 * остановка) и периодический сбор статистики.
 *
 * Непосредственное обнаружение и обработка файлов
 * инициируются асинхронно через callback-механизм
 * полиморфного адаптера (@ref stc::IFileStorage). При
 * возникновении события адаптер вызывает @c processFile()
 * в контексте своего собственного потока или пула потоков.
 * Это разделение ответственности позволяет адаптироваться
 * к специфике хранилищ (например, @c inotify для локальных
 * файлов или @c polling для FTP).
 *
 * @subsection sub_worker_deadlock Предотвращение Deadlock
 *
 * Критическим архитектурным решением является строгий
 * порядок освобождения ресурсов при graceful shutdown.
 * В методе @c stop() мьютекс @c state_mutex_
 * принудительно освобождается (через выход из области
 * видимости @c std::lock_guard) до вызова
 * @c adapter_->stopMonitoring() и @c worker_thread_.join().
 *
 * Если бы мьютекс удерживался во время @c join(), возник
 * бы классический deadlock: фоновый поток @c run()
 * пытался бы захватить @c state_mutex_ для проверки
 * условия выхода из @c cv_.wait_for(), в то время как
 * основной поток ожидал бы завершения @c join().
 *
 * @subsection sub_worker_processing Обработка и метрики
 *
 * Метод @c processFile() реализует конвейер обработки:
 * вычисление SHA-256 хэша (OpenSSL), вызов
 * @ref stc::XMLProcessor и атомарное перемещение файла
 * в директорию @c processed или @c bad.
 *
 * Для обеспечения непрерывности телеметрии воркер
 * инкапсулирует расчет скользящего среднего времени
 * обработки (@c avg_duration_) и обновление как
 * глобальных (@ref stc::GlobalMetricsDescriptors),
 * так и пер-источниковых метрик. Флаг @c processing_
 * используется методом @c stopGracefully() для
 * ожидания завершения текущей транзакции перед
 * принудительной остановкой.
 *
 * @dot
 * digraph WorkerLifecycle {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     Worker [label="Worker\n(Background Thread)"];
 *     Adapter [label="IFileStorage\n(Event Source)"];
 *     Proc [label="XMLProcessor"];
 *     FS [label="File System"];
 *
 *     Adapter -> Worker [label="callback:\nprocessFile()"];
 *     Worker -> Proc [label="process()"];
 *     Worker -> FS [label="move / hash"];
 * }
 * @enddot
 *
 * @see stc::Master
 * @see stc::IFileStorage
 * @see stc::XMLProcessor
 *
 * @since 3.2.0
 */


================================================
FILE: docs/classes/class_workers_container.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_argument_parser_parse.dox
================================================
/**
 * @fn stc::CliArguments stc::ArgumentParser::Parse(
 *     int argc, char** argv)
 *
 * @details
 * Метод реализует итеративный обход массива аргументов
 * командной строки и накопление состояния в локальной
 * структуре @ref stc::CliArguments. Логика парсинга
 * намеренно лишена состояния (stateless), что гарантирует
 * безопасность повторных вызовов.
 *
 * Ключевой особенностью реализации является поддержка
 * двух синтаксисов для флагов, требующих значений
 * (@c --config-file, @c --environment): через знак
 * равенства (@c --key=value) и через пробел
 * (@c --key value). Для варианта с пробелом индекс
 * цикла @c i инкрементируется вручную, что требует
 * строгой проверки выхода за границы массива @c argv
 * для предотвращения обращений к невалидной памяти.
 *
 * Для сохранения читаемости основного цикла и соблюдения
 * принципа единственной ответственности, парсинг
 * составных аргументов переопределений (@c --override)
 * делегирован приватному методу
 * @ref stc::ArgumentParser::ParseOverride.
 *
 * Метод применяет строгую валидацию: при обнаружении
 * нераспознанного флага или отсутствии обязательного
 * значения генерируется исключение
 * @c std::invalid_argument. Это предотвращает
 * silencious failure (тихое игнорирование опечаток
 * в именах флагов) и гарантирует явность конфигурации.
 *
 * @pre Аргументы @c argc и @c argv корректно инициализированы
 *      операционной системой и переданы из функции @c main.
 * @post Возвращается полностью сформированный и семантически
 *       валидный DTO @ref stc::CliArguments.
 *
 * @warning Метод генерирует исключение
 *          @c std::invalid_argument при любом синтаксическом
 *          конфликте. Вызывающий код (корень композиции)
 *          обязан перехватить это исключение, вывести
 *          диагностическое сообщение и корректно завершить
 *          процесс с кодом @c EXIT_FAILURE.
 *
 * @see stc::CliArguments
 * @see stc::ArgumentParser::ParseOverride
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_argument_parser_parse_config_file.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_argument_parser_parse_environment.dox
================================================
/**
 * @fn void stc::ArgumentParser::ParseEnvironment(
 *     const std::string& arg, CliArguments& args,
 *     int& i, int argc, char** argv)
 *
 * @details
 * Метод реализует извлечение имени целевого окружения
 * (например, `production` или `development`) из
 * аргументов командной строки. Поддерживаются два
 * синтаксиса: раздельный (`--environment <name>`) и
 * комбинированный (`--environment=<name>`).
 *
 * Архитектурное решение передавать индекс `i` по
 * не-const ссылке идентично логике
 * @ref stc::ArgumentParser::ParseConfigFile. При
 * использовании раздельного синтаксиса метод
 * инкрементирует `i`, чтобы главный цикл
 * @ref stc::ArgumentParser::Parse автоматически
 * пропустил уже потребленный элемент значения.
 *
 * Критическим требованием безопасности является
 * проверка границы массива `argv` перед обращением
 * к следующему элементу (`i + 1 < argc`). Отсутствие
 * такой проверки привело бы к чтению за пределами
 * выделенной памяти (Out-Of-Bounds read) при
 * ошибочном вызове `xmlfilter --environment`.
 *
 * @pre Аргумент `arg` идентифицирован как флаг
 *      `--environment` или `--env`.
 * @pre Индекс `i` указывает на позицию флага в `argv`.
 * @post Для раздельного синтаксиса индекс `i` увеличен
 *       на единицу.
 * @post Поле `args.environment` содержит извлеченное
 *       имя окружения.
 *
 * @warning При использовании раздельного синтаксиса
 *          и отсутствии значения (когда `i` является
 *          последним индексом) метод генерирует
 *          исключение `std::invalid_argument`. Это
 *          предотвращает silencious failure и
 *          гарантирует явность выбора окружения.
 *
 * @see stc::ArgumentParser::Parse
 * @see stc::CliArguments::environment
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_argument_parser_parse_override.dox
================================================
/**
 * @fn void stc::ArgumentParser::ParseOverride(
 *     const std::string& arg, CliArguments& args)
 *
 * @details
 * Метод реализует синтаксический разбор аргумента
 * переопределения конфигурации и накопление результата
 * в карте `stc::CliArguments::overrides`.
 *
 * Архитектурное решение поддержки произвольных
 * переопределений через CLI позволяет модифицировать
 * любую ветвь JSON-конфигурации в runtime без
 * необходимости расширения списка явных флагов
 * парсера. Это реализует принцип конфигурирования
 * через окружение и обеспечивает гибкость развертывания.
 *
 * Ожидаемый синтаксис аргумента `arg`:
 * `--override key:value` или `--override=key:value`.
 * Метод выполняет поиск первого вхождения символа
 * `:` для разделения строки на ключ и значение.
 * Использование первого вхождения гарантирует
 * корректную обработку значений, содержащих
 * символы `:` (например, URL или абсолютные пути).
 *
 * @pre Аргумент `arg` уже идентифицирован как
 *      принадлежащий к флагу `--override`.
 * @post В карту `overrides` добавлена новая пара
 *       ключ-значение.
 *
 * @warning При обнаружении синтаксической ошибки
 *          (отсутствие разделителя `:`, пустой
 *          ключ или значение) метод генерирует
 *          исключение `std::invalid_argument`.
 *          Это предотвращает silencious failure и
 *          гарантирует явность передаваемых
 *          переопределений.
 *
 * @see stc::CliArguments::overrides
 * @see stc::ConfigurationService::ApplyCliOverrides
 *
 * @since 3.0.0
 */


================================================
FILE: docs/functions/fn_master_destructor.dox
================================================
/**
 * @fn stc::Master::~Master()
 *
 * @details
 * Деструктор реализует гарантии идиомы RAII для оркестратора
 * рабочих потоков. При уничтожении объекта класс гарантирует,
 * что все фоновые потоки (@ref stc::Worker) будут корректно
 * остановлены и присоединены, что предотвращает утечку
 * ресурсов и доступ к невалидной памяти.
 *
 * Реализация делегирует всю логику завершения методу
 * @ref stc::Master::stop. Поскольку метод @c stop() является
 * блокирующим (выполняет @c join() для каждого активного
 * потока), вызов деструктора может приостановить выполнение
 * текущего потока до полного завершения всех воркеров.
 *
 * Критическим требованием является строгая семантика
 * @c noexcept. Деструктор не генерирует исключений. Метод
 * @c stop() также маркирован как @c noexcept, что исключает
 * вызов @c std::terminate в процессе раскрутки стека
 * (stack unwinding) при обработке других исключений.
 *
 * В контексте корня композиции (@ref stc::ServiceController)
 * порядок уничтожения объектов гарантирует, что на момент
 * вызова данного деструктора умные указатели на
 * @ref stc::logger::ILogger и
 * @ref stc::metrics::IMetricsRegistry все еще валидны.
 * Это позволяет воркерам безопасно выполнить финальное
 * логирование и обновление метрик перед своим выходом.
 *
 * @pre Объект находится в валидном состоянии (успешно
 *      сконструирован).
 * @post Все фоновые потоки, принадлежащие данному
 *       оркестратору, завершены, а системные ресурсы
 *       освобождены.
 *
 * @warning Если какой-либо рабочий поток перешел в
 *          состояние deadlock и не реагирует на сигнал
 *          остановки, блокирующий вызов @c join() внутри
 *          @c stop() приведет к бесконечному зависанию
 *          деструктора и невозможности штатного завершения
 *          процесса.
 *
 * @see stc::Master::stop
 * @see stc::ServiceController::HandleShutdown
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_get_or_create_source_metrics.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_get_state.dox
================================================
/**
 * @fn stc::Master::State stc::Master::getState() const noexcept
 *
 * @details
 * Метод предоставляет потокобезопасный доступ к текущему
 * состоянию конечного автомата оркестратора. Возвращаемое
 * значение является снимком состояния на момент вызова.
 *
 * Архитектурным фундаментом метода является использование
 * атомарных примитивов. Под капотом вызывается
 * `std::atomic::load()` с порядком памяти
 * `std::memory_order_seq_cst` (по умолчанию). Это
 * гарантирует строгую видимость переходов состояния
 * (например, при вызове @ref stc::Master::reload) для
 * всех потоков, участвующих в обработке сигналов или
 * мониторинге здоровья.
 *
 * Благодаря отсутствию блокировок (lock-free), метод
 * обладает минимальными накладными расходами и может
 * безопасно вызываться из любых контекстов:
 * - Из основного цикла (@ref stc::ServiceController::MainLoop)
 *   для проверки условий выхода.
 * - Из фонового потока (@ref stc::signals::SignalRouter)
 *   для валидации возможности обработки `SIGHUP`.
 * - Из HTTP-обработчиков эндпоинтов состояния.
 *
 * @pre Объект находится в валидном состоянии.
 * @post Состояние внутреннего атомарного счетчика не
 *       модифицируется.
 *
 * @note Метод маркирован спецификатором `noexcept` и
 *       не генерирует исключений. Это позволяет
 *       безопасно использовать его в деструкторах
 *       или в обработчиках сигналов POSIX.
 *
 * @see stc::Master::State
 * @see stc::Master::reload
 * @see stc::Master::start
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_get_worker_count.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_health_check.dox
================================================
/**
 * @fn void stc::Master::healthCheck()
 *
 * @details
 * Метод реализует механизм периодической самодиагностики
 * и автоматического восстановления (self-healing) пула
 * рабочих потоков. Вызывается циклически из основного
 * потока @ref stc::ServiceController::MainLoop с
 * интервалом около 500 мс.
 *
 * Доступ к контейнеру воркеров осуществляется через
 * вызов `workers_.access()`, который инкапсулирует
 * внутреннюю синхронизацию. Это гарантирует
 * потокобезопасность при итерации по коллекции и
 * вызове методов отдельных воркеров, даже если в этот
 * момент происходит процедура перезагрузки
 * (@ref stc::Master::reload).
 *
 * Для каждого активного воркера проверяется его статус
 * посредством вызова `isAlive()`. Если воркер перешел
 * в невалидное состояние (например, из-за фатального
 * исключения внутри потока или зависания адаптера
 * хранилища), метод инициирует его принудительный
 * перезапуск через `restart()`.
 *
 * @pre Оркестратор находится в состоянии
 *      `State::RUNNING` или `State::RELOADING`.
 * @post Все неактивные воркеры получили команду на
 *       перезапуск. Метрика `active_workers` может
 *       временно измениться в процессе восстановления.
 *
 * @warning Метод не различает временные сетевые
 *          сбои и фатальные ошибки конфигурации.
 *          Бесконечный цикл перезапусков одного и
 *          того же воркера является индикатором
 *          системной проблемы, требующей вмешательства
 *          оператора (анализ логов уровня `Warning`).
 *
 * @see stc::Worker::isAlive
 * @see stc::Worker::restart
 * @see stc::ServiceController::MainLoop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_master.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_reload.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_restart_all_monitoring.dox
================================================
/**
 * @fn void stc::Master::restartAllMonitoring()
 *
 * @details
 * Метод инициирует «мягкий» перезапуск механизмов
 * мониторинга для всех активных рабочих потоков без
 * их полного уничтожения и пересоздания.
 *
 * Архитектурное решение использовать точечный сброс
 * вместо полной перезагрузки (@ref stc::Master::reload)
 * обусловлено необходимостью реакции на изменения
 * внешнего окружения, не требующие пересборки
 * конвейера обработки. Например, при успешной
 * перезагрузке словарей фильтрации через
 * @ref stc::FilterListManager::reload или при
 * восстановлении доступности сетевого хранилища.
 *
 * Метод итерирует по контейнеру воркеров, используя
 * потокобезопасный механизм доступа (аналогично
 * @ref stc::Master::healthCheck), и вызывает для
 * каждого экземпляра @ref stc::Worker метод сброса
 * состояния наблюдения.
 *
 * Команда передается воркерам асинхронно. Сам метод
 * не блокирует вызывающий поток на время фактического
 * переподключения к хранилищам или перечитывания
 * файловых дескрипторов внутри фоновых потоков.
 *
 * @pre Оркестратор находится в состоянии
 *      `State::RUNNING`.
 * @post Всем активным воркерам отправлена команда
 *       на перезапуск мониторинга.
 *
 * @note Метод является асинхронным по своей природе.
 *       Возврат управления из метода не гарантирует,
 *       что воркеры уже фактически переподключились
 *       к источникам данных.
 *
 * @warning Если какой-либо воркер находится в
 *          состоянии deadlock, он не сможет
 *          обработать команду сброса. В таких
 *          случаях требуется вмешательство
 *          @ref stc::Master::healthCheck для
 *          принудительного перезапуска потока.
 *
 * @see stc::Worker::restartMonitoring
 * @see stc::Master::healthCheck
 * @see stc::FilterListManager::reload
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_spawn_workers.dox
================================================
/**
 * @fn void stc::Master::spawnWorkers(
 *     const std::vector<SourceConfig>& sources,
 *     WorkersContainer& target)
 *
 * @details
 * Метод реализует итеративное создание и запуск рабочих
 * потоков на основе предоставленного вектора конфигураций
 * источников. Архитектурным фундаментом является принцип
 * отказоустойчивости (Fault Tolerance) на уровне
 * инициализации.
 *
 * Внутренний цикл обрабатывает каждый элемент
 * @ref stc::SourceConfig. Если источник отключен
 * (`cfg.enabled == false`), он пропускается. Для
 * активных источников метод запрашивает или создает
 * кэшированные дескрипторы метрик через
 * @ref stc::Master::getOrCreateSourceMetrics, после
 * чего инстанцирует @ref stc::Worker.
 *
 * Критическим механизмом является обработка исключений.
 * Если создание воркера или запуск его мониторинга
 * генерирует исключение (например, из-за недоступности
 * сетевого хранилища), оно перехватывается, логируется
 * через @ref stc::logger::ILogger, и цикл продолжается.
 * Это гарантирует, что сбой одного источника не
 * приведет к фатальному падению всего сервиса.
 *
 * Добавление созданного воркера в целевой контейнер
 * `target` выполняется через метод
 * `WorkersContainer::access`, который инкапсулирует
 * внутреннюю синхронизацию. Это обеспечивает
 * потокобезопасность модификации коллекции.
 *
 * @pre Вектор `sources` содержит валидные конфигурации.
 * @post Все успешно созданные воркеры запущены и
 *       добавлены в контейнер `target`.
 *
 * @warning Метод намеренно подавляет исключения
 *          (`std::exception`), возникающие при
 *          создании отдельных воркеров. Это означает,
 *          что метод никогда не прерывает выполнение
 *          вызывающего кода через проброс исключения,
 *          даже если ни один воркер не был создан.
 *          Вызывающая сторона должна полагаться на
 *          логи и метрики для диагностики проблем.
 *
 * @see stc::Master::getOrCreateSourceMetrics
 * @see stc::Worker
 * @see stc::WorkersContainer
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_master_start.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_stop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_master_terminate_workers.dox
================================================
/**
 * @fn void stc::Master::terminateWorkers(
 *     WorkersContainer& target)
 *
 * @details
 * Метод реализует процедуру корректного завершения
 * (graceful shutdown) всех рабочих потоков, находящихся
 * в предоставленном контейнере. Архитектурным
 * фундаментом является использование потокобезопасного
 * механизма доступа `WorkersContainer::access`.
 *
 * Внутри лямбда-функции, передаваемой в `access`,
 * выполняется итерация по всем элементам контейнера.
 * Для каждого валидного указателя на
 * @ref stc::Worker вызывается метод
 * `stopGracefully()`. Согласно контракту воркера,
 * данный вызов является блокирующим: он отправляет
 * сигнал остановки адаптеру хранилища и выполняет
 * синхронное присоединение потока (`join()`).
 *
 * Метод намеренно не выполняет очистку (`clear`)
 * контейнера `target`. Удаление элементов и
 * освобождение памяти делегируется деструктору
 * `WorkersContainer`. Это критически важно для
 * сценария транзакционной перезагрузки
 * (@ref stc::Master::reload), где старый контейнер
 * перемещается в локальную переменную `oldWorkers`
 * через `swap`. Блокирующее ожидание завершения
 * потоков должно происходить до момента разрушения
 * `oldWorkers` и освобождения ресурсов.
 *
 * @pre Контейнер `target` находится в валидном
 *      состоянии и содержит указатели на воркеры.
 * @post Все потоки, ассоциированные с воркерами в
 *       `target`, завершены и присоединены.
 *
 * @warning Метод является строго блокирующим.
 *          Длительность его выполнения равна
 *          суммарному времени завершения самых
 *          долгих сетевых или файловых операций
 *          внутри адаптеров воркеров. Вызов из
 *          потока обработчика сигналов POSIX
 *          недопустим и приведет к неопределенному
 *          поведению.
 *
 * @see stc::Worker::stopGracefully
 * @see stc::Master::reload
 * @see stc::Master::stop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_metrics_http_server_handle_client.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_metrics_http_server_stop.dox
================================================
/**
 * @fn void stc::MetricsHttpServer::Stop() noexcept
 *
 * @details
 * Метод реализует детерминированное завершение фонового потока
 * обработки сетевых соединений. Ключевой архитектурной проблемой
 * является разблокировка системного вызова @c poll() или
 * @c accept(), которые могут находиться в состоянии бесконечного
 * ожидания.
 *
 * Алгоритм остановки строго фиксирован:
 * 1. Вызов @c request_stop() у @c std::jthread.
 * 2. Системный вызов @c shutdown(fd, SHUT_RDWR).
 * 3. Системный вызов @c close(fd).
 * 4. Блокирующий @c join() фонового потока.
 *
 * @pre Метод может быть вызван из любого потока.
 * @post Файловый дескриптор сокета закрыт, фоновый поток
 *       гарантированно завершил выполнение.
 *
 * @warning Нарушение порядка вызова @c shutdown() и @c close()
 *          приведет к зависанию @c join() на неопределенный срок,
 *          так как фоновый поток останется заблокированным в
 *          системном вызове ядра.
 *
 * @see stc::MetricsHttpServer::WorkerLoop
 */


================================================
FILE: docs/functions/fn_metrics_http_server_worker_loop.dox
================================================
/**
 * @fn void stc::MetricsHttpServer::WorkerLoop(std::stop_token stoken)
 *
 * @details
 * Фоновый цикл ожидания и обработки входящих TCP-соединений.
 * Вместо классического блокирующего @c accept() используется
 * системный вызов @c poll() с жестко заданным таймаутом 500 мс.
 *
 * Обоснование использования таймаута:
 * Стандартный @c accept() не прерывается сигналом или закрытием
 * сокета из другого потока на всех версиях ядра Linux предсказуемо.
 * Таймаут в @c poll() гарантирует, что поток регулярно возвращает
 * управление в пользовательское пространство для проверки
 * @c std::stop_token, обеспечивая кооперативную остановку без
 * использования асинхронных сигналов внутри потока.
 *
 * @pre Сокет успешно инициализирован и переведен в состояние
 *      @c LISTEN.
 * @post Цикл завершен, все ресурсы освобождены.
 *
 * @note Значение таймаута 500 мс является компромиссом между
 *       скоростью реакции на сигнал остановки и потреблением
 *       CPU в режиме простоя (idle).
 *
 * @see stc::MetricsHttpServer::Stop
 */


================================================
FILE: docs/functions/fn_service_controller_handle_shutdown.dox
================================================
/**
 * @fn void stc::ServiceController::HandleShutdown()
 *
 * @details
 * Метод реализует детерминированную процедуру корректного
 * завершения работы (Graceful Shutdown) всех подсистем сервиса.
 * Порядок остановки компонентов является критическим и строго
 * фиксирован.
 *
 * На первом этапе останавливается оркестратор
 * @ref stc::Master. Вызов @c master_->stop() является
 * блокирующим: он инициирует остановку всех рабочих потоков
 * (@ref stc::Worker) и ожидает их завершения через
 * @c std::thread::join(). Это гарантирует, что все активные
 * операции ввода-вывода и парсинга XML будут корректно
 * завершены или отменены.
 *
 * На втором этапе останавливается
 * @ref stc::signals::SignalRouter. Вызов
 * @c signal_router_->Stop() завершает фоновый поток
 * мониторинга и восстанавливает исходную маску сигналов POSIX.
 * Данный порядок (сначала @c Master, затем @c SignalRouter)
 * является критическим требованием безопасности. Если маска
 * сигналов будет восстановлена до завершения рабочих потоков,
 * любой ожидающий или новый сигнал @c SIGTERM приведет к
 * немедленному завершению процесса по умолчанию, что вызовет
 * повреждение временных файлов в @c XMLProcessor.
 *
 * На третьем этапе удаляется PID-файл. Это действие
 * выполняется после остановки всех потоков, чтобы исключить
 * ситуацию, когда новый экземпляр сервиса запустится и
 * обнаружит отсутствующий PID-файл, в то время как старые
 * потоки еще освобождают ресурсы.
 *
 * Завершающим шагом является принудительный сброс буферов
 * логгера (@c Flush). Это гарантирует, что все сообщения о
 * завершении работы будут физически записаны на диск до выхода
 * из метода и последующего завершения процесса.
 *
 * @pre Метод вызывается из основного потока после выхода из
 *      @ref stc::ServiceController::MainLoop.
 * @post Все фоновые потоки завершены, файловые дескрипторы
 *       закрыты, PID-файл удален.
 *
 * @warning Нарушение порядка остановки (например, вызов
 *          @c SignalRouter::Stop() до @c Master::stop())
 *          приведет к состоянию гонки и потенциальной
 *          потере данных при получении сигнала прерывания.
 *
 * @see stc::Master::stop
 * @see stc::signals::SignalRouter::Stop
 * @see stc::ServiceController::MainLoop
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_handle_sighup.dox
================================================
/**
 * @fn void stc::ServiceController::HandleSighup()
 *
 * @details
 * Метод реализует транзакционную перезагрузку конфигурации
 * сервиса по сигналу @c SIGHUP. Архитектурным фундаментом
 * является паттерн RAII, инкапсулированный в классе
 * @ref stc::ConfigReloadTransaction.
 *
 * Последовательность перезагрузки строго фиксирована:
 * 1. Создание транзакции. Конструктор
 *    @ref stc::ConfigReloadTransaction вызывает
 *    @c ConfigurationService::BackupState(), сохраняя
 *    текущую конфигурацию и CLI-аргументы.
 * 2. Вызов @c tx.reload(), который перечитывает JSON-файл,
 *    применяет переменные окружения и CLI-переопределения,
 *    выполняет валидацию и десериализацию.
 * 3. Перезагрузка справочников фильтрации через
 *    @c FilterListManager::reload() с обновлением метрики
 *    @c templates_count.
 * 4. Атомарная замена пула воркеров через
 *    @ref stc::Master::reload, который останавливает старые
 *    потоки и создаёт новые на основе обновлённой
 *    конфигурации.
 * 5. Фиксация транзакции: установка @c active_ = false,
 *    предотвращающая откат в деструкторе.
 *
 * @pre Сигнал @c SIGHUP заблокирован на уровне основного
 *      потока и диспетчеризируется асинхронно через
 *      @ref stc::signals::SignalRouter.
 * @pre Сервис находится в состоянии @c RUNNING.
 *
 * Механизм автоматического отката (Rollback) активируется
 * в двух сценариях:
 * - Явный перехват исключения в блоке @c catch: вызывается
 *   @c ConfigurationService::RestoreState(), после чего
 *   исключение логируется, но не пробрасывается дальше.
 * - Неявный откат в деструкторе @c ConfigReloadTransaction:
 *   если транзакция разрушена до фиксации (например, при
 *   необработанном исключении в @c Master::reload),
 *   деструктор автоматически вызывает @c RestoreState().
 *
 * @warning Метод вызывается из фонового потока
 *          @ref stc::signals::SignalRouter, а не из
 *          основного потока. Это допустимо, так как
 *          @c Master::reload использует
 *          @c WorkersContainer::swap с двойной блокировкой
 *          (@c std::lock), что исключает взаимные блокировки
 *          с основным циклом @c MainLoop. Однако длительная
 *          блокировка в @c Master::reload (остановка и
 *          запуск всех воркеров) задержит обработку
 *          последующих сигналов до завершения перезагрузки.
 *
 * @see stc::ConfigReloadTransaction
 * @see stc::Master::reload
 * @see stc::FilterListManager::reload
 * @see stc::ServiceController::Initialize
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_initialize.dox
================================================
/**
 * @fn void stc::ServiceController::Initialize(
 *     const ApplicationConfiguration& config)
 *
 * @details
 * Метод выполняет финальную фазу инициализации сервиса, связывая
 * инфраструктурный уровень обработки сигналов с доменным
 * оркестратором @ref stc::Master.
 *
 * На первом этапе инкапсулируется работа с POSIX-сигналами.
 * Создается экземпляр @ref stc::signals::SignalRouter, который
 * использует системные вызовы @c signalfd и @c epoll для
 * безопасной асинхронной диспетчеризации. Регистрируются
 * обработчики для сигналов завершения (@c SIGTERM, @c SIGINT)
 * и транзакционной перезагрузки (@c SIGHUP).
 *
 * На втором этапе формируется корневой оркестратор бизнес-логики
 * — @ref stc::Master. В его конструктор через механизм внедрения
 * зависимостей (DI) передаются все stateful-компоненты:
 * диспетчер логирования, реестр метрик, глобальные дескрипторы
 * метрик и менеджер списков фильтрации. Это гарантирует, что
 * @ref stc::Master не создает глобальных состояний и полностью
 * управляется из корня композиции.
 *
 * Завершающим шагом является вызов @c master_->start(config),
 * который инициирует создание пула рабочих потоков
 * (@ref stc::Worker) на основе строгого DTO конфигурации.
 *
 * @pre Конфигурация успешно собрана и провалидирована
 *      конвейером @ref stc::ConfigurationService.
 * @pre Сигналы @c SIGTERM, @c SIGINT и @c SIGHUP заблокированы
 *      на уровне потока в методе @c Run до вызова данного
 *      метода, чтобы предотвратить потерю сигналов.
 *
 * @warning Метод не является потокобезопасным и должен
 *          вызываться исключительно из основного потока
 *          на этапе старта приложения.
 *
 * @see stc::signals::SignalRouter
 * @see stc::Master
 * @see stc::ServiceController::Run
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_main_loop.dox
================================================
/**
 * @fn void stc::ServiceController::MainLoop()
 *
 * @details
 * Метод реализует блокирующий основной цикл работы сервиса,
 * удерживая процесс активным до получения сигнала завершения.
 *
 * Архитектура цикла базируется на примитивах синхронизации
 * @c std::mutex и @c std::condition_variable. Это позволяет
 * основному потоку находиться в состоянии ожидания, не
 * потребляя процессорное время (в отличие от busy-wait),
 * и мгновенно пробуждаться при получении сигналов @c SIGTERM
 * или @c SIGINT, которые вызывают @c cv_.notify_one() в
 * обработчиках @ref stc::signals::SignalRouter.
 *
 * Периодическая проверка здоровья рабочих потоков
 * (@c master_->healthCheck()) выполняется строго вне зоны
 * удержания мьютекса @c mtx_. Это критическое требование
 * для предотвращения взаимных блокировок, так как процедура
 * проверки может инициировать перезапуск воркеров и
 * генерировать блокирующий ввод-вывод при логировании.
 *
 * Таймаут ожидания @c wait_for жестко установлен в 500 мс.
 * Данный интервал обеспечивает реакцию на сигналы и падение
 * воркеров в пределах 500 мс, исключая при этом цикл
 * активного ожидания и избыточное потребление CPU.
 *
 * @pre Метод вызывается из основного потока после успешной
 *      инициализации всех подсистем в @c Initialize.
 * @post Флаг @c running_ переведен в состояние @c false.
 *
 * @warning Метод не является потокобезопасным для повторного
 *          вызова. Повторный вход в @c MainLoop до завершения
 *          предыдущего приведет к неопределенному поведению.
 *
 * @see stc::ServiceController::Initialize
 * @see stc::ServiceController::HandleShutdown
 * @see stc::Master::healthCheck
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_service_controller_register_global_metrics.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_service_controller_run.dox
================================================
/**
 * @fn int stc::ServiceController::Run(int argc, char** argv)
 *
 * @details
 * Метод является точкой входа и оркестратором всего жизненного
 * цикла приложения. Он инкапсулирует последовательность
 * инициализации, блокировки сигналов, конвейер конфигурации
 * и цикл ожидания завершения.
 *
 * @pre Аргументы командной строки должны быть корректно
 *      сформированы и переданы из функции @c main.
 * @post Все системные ресурсы (файловые дескрипторы, потоки,
 *       PID-файл) гарантированно освобождены.
 *
 * Блокировка сигналов POSIX на уровне потока выполняется
 * до создания любых других ресурсов. Это критически важно,
 * так как предотвращает потерю сигналов @c SIGTERM или
 * @c SIGHUP в период между стартом процесса и инициализацией
 * @ref stc::signals::SignalRouter. Сигналы остаются
 * заблокированными до тех пор, пока @c SignalRouter не
 * создаст файловый дескриптор @c signalfd и не начнет
 * асинхронную диспетчеризацию в собственном потоке.
 *
 * Конвейер конфигурации (Configuration Pipeline) строго
 * линейен:
 * 1. Парсинг CLI и обработка переменных окружения.
 * 2. Валидация JSON-структуры.
 * 3. Десериализация в строгий DTO
 *    @ref stc::ApplicationConfiguration.
 * Любое исключение на этом этапе прерывает запуск до
 * записи PID-файла и инициализации сетевых или файловых
 * адаптеров, что обеспечивает атомарность старта.
 *
 * Обработка CLI-флага @c --reload реализована через чтение
 * PID-файла и отправку сигнала @c SIGHUP существующему
 * процессу. После успешной отправки сигнала метод
 * немедленно завершает работу с кодом @c EXIT_SUCCESS,
 * не инициализируя подсистемы логирования и метрик.
 *
 * @warning Метод перехватывает все исключения
 *          @c std::exception на верхнем уровне. Это
 *          гарантирует, что процесс не завершится
 *          аварийно (с дампом ядра), а корректно
 *          запишет фатальную ошибку в @c std::cerr
 *          или через инициализированный логгер, после
 *          чего вернет @c EXIT_FAILURE.
 *
 * @see stc::ServiceController::Initialize
 * @see stc::ServiceController::MainLoop
 * @see stc::ServiceController::HandleShutdown
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 4.0.0
 */


================================================
FILE: docs/functions/fn_worker_constructor.dox
================================================
/**
 * @fn stc::Worker::Worker(
 *     const SourceConfig& config,
 *     std::shared_ptr<stc::logger::ILogger> logger,
 *     std::shared_ptr<FilterListManager> filter_list_manager,
 *     GlobalMetricsDescriptors global_metrics,
 *     SourceMetricsDescriptors source_metrics)
 *
 * @details
 * Конструктор реализует механизм внедрения зависимостей (DI)
 * и инициализацию инфраструктуры для обработки конкретного
 * источника данных.
 *
 * На первом этапе инкрементируется статический счетчик
 * @c instanceCounter_ для генерации уникального тега
 * @c workerTag_. Этот тег жестко внедряется во все
 * последующие записи логов, что критически важно для
 * трассировки событий в условиях высокой конкуренции
 * множества воркеров.
 *
 * Ключевым шагом является инстанцирование полиморфного
 * адаптера файлового хранилища (@ref stc::IFileStorage).
 * В зависимости от протокола, указанного в
 * @ref stc::SourceConfig, создается конкретная
 * реализация. Адаптеру передаются callback-функции
 * для обработки событий и обновления метрик.
 *
 * Завершающим этапом является вызов @c validatePaths(),
 * который проверяет существование и доступность
 * директорий @c incoming, @c processed и @c bad,
 * создавая их при необходимости.
 *
 * @pre Дескрипторы метрик инициализированы и валидны.
 * @post Адаптер хранилища создан, уникальные теги
 *       сгенерированы, файловая структура проверена.
 *
 * @warning Конструктор генерирует исключение
 *          @c std::runtime_error, если протокол
 *          источника не поддерживается, или если
 *          операционная система отказала в создании
 *          необходимых директорий (например, из-за
 *          нехватки прав доступа).
 *
 * @see stc::IFileStorage
 * @see stc::SourceConfig
 * @see stc::Worker::validatePaths
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_destructor.dox
================================================
/**
 * @fn stc::Worker::~Worker()
 *
 * @details
 * Деструктор реализует гарантии идиомы RAII для рабочего
 * потока обработки файлов. При уничтожении объекта класс
 * гарантирует, что фоновый поток будет корректно
 * остановлен, а все системные ресурсы освобождены.
 *
 * Реализация делегирует всю логику завершения методу
 * @ref stc::Worker::stopGracefully, который сначала
 * ожидает завершения текущей транзакции обработки
 * файла (через spin-wait на атомарном флаге
 * `processing_`), а затем выполняет полную остановку
 * через @ref stc::Worker::stop.
 *
 * Критическим архитектурным решением является полное
 * подавление исключений внутри деструктора через
 * блок `catch (...)`. Генерация исключений в
 * деструкторе привела бы к вызову `std::terminate`
 * при раскрутке стека (stack unwinding), что
 * недопустимо для сервиса, обрабатывающего данные
 * в продакшене.
 *
 * Порядок освобождения ресурсов внутри `stop()`
 * строго фиксирован: мьютекс `state_mutex_`
 * принудительно освобождается до вызова
 * `adapter_->stopMonitoring()` и
 * `worker_thread_.join()`. Это предотвращает
 * классический deadlock, при котором фоновый
 * поток `run()` пытался бы захватить мьютекс
 * для проверки условия выхода из `cv_.wait_for()`,
 * в то время как основной поток ожидал бы
 * завершения `join()`.
 *
 * @pre Объект находится в валидном состоянии
 *      (успешно сконструирован).
 * @post Фоновый поток завершен, адаптер
 *       хранилища отключен, все файловые
 *       дескрипторы освобождены.
 *
 * @warning Если рабочий поток перешел в состояние
 *          deadlock и не реагирует на сигнал
 *          остановки, блокирующий вызов `join()`
 *          внутри `stop()` приведет к бесконечному
 *          зависанию деструктора. Подавление
 *          исключений не защищает от данной
 *          ситуации.
 *
 * @see stc::Worker::stopGracefully
 * @see stc::Worker::stop
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_config.dox
================================================
/**
 * @fn const stc::SourceConfig& stc::Worker::getConfig() const noexcept
 *
 * @details
 * Метод предоставляет доступ только для чтения к конфигурации
 * источника данных, ассоциированной с данным воркером.
 *
 * Архитектурное решение возвращать константную ссылку
 * (`const SourceConfig&`) вместо копии объекта обусловлено
 * необходимостью минимизации накладных расходов. Структура
 * @ref stc::SourceConfig может содержать объемные строковые
 * поля (пути, учетные данные) и векторы, копирование которых
 * при частых опросах состояния неоправданно.
 *
 * Метод маркирован спецификаторами `const` и `noexcept`.
 * Это гарантирует, что вызов не модифицирует состояние
 * объекта и не генерирует исключений, что позволяет
 * безопасно использовать его в диагностических процедурах
 * или обработчиках сигналов POSIX.
 *
 * @pre Объект успешно сконструирован.
 * @post Внутреннее состояние воркера не модифицируется.
 *
 * @warning Возвращаемая ссылка привязана к времени жизни
 *          объекта @ref stc::Worker. Использование ссылки
 *          после уничтожения воркера приведет к
 *          неопределенному поведению (dangling reference).
 *          В рамках текущей архитектуры структура
 *          @ref stc::SourceConfig является строго
 *          неизменяемой (`immutable`) после передачи в
 *          конструктор, что исключает гонки данных при
 *          чтении.
 *
 * @see stc::SourceConfig
 * @see stc::Master::healthCheck
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_file_hash.dox
================================================
/**
 * @fn std::string stc::Worker::getFileHash(
 *     const std::string& filePath) const
 *
 * @details
 * Метод вычисляет криптографический хэш SHA-256 для
 * указанного файла, используя низкоуровневый API
 * OpenSSL (`EVP`).
 *
 * Архитектурным решением является чтение файла
 * порциями по `8192` байта в бинарном режиме
 * (`std::ios::binary`). Это гарантирует, что метод
 * не потребляет объемную оперативную память при
 * вычислении хэша для крупных файлов, что критично
 * для соблюдения общих требований системы к
 * обработке больших объемов данных без срабатывания
 * OOM-killer.
 *
 * Для управления контекстом хэширования
 * (`EVP_MD_CTX`) применяется ручное выделение и
 * освобождение памяти. Критическим требованием
 * является строгий вызов `EVP_MD_CTX_free()` на
 * каждом пути обработки ошибок перед генерацией
 * исключения. Это предотвращает утечки ресурсов в
 * куче OpenSSL при сбоях ввода-вывода или
 * внутренних ошибках криптографической библиотеки.
 *
 * Результат форматируется в строку нижнего регистра
 * в шестнадцатеричном представлении с заполнением
 * нулями (`std::setfill('0')`, `std::setw(2)`).
 * Длина итоговой строки строго фиксирована и
 * составляет 64 символа.
 *
 * @pre Файл по пути `filePath` физически существует,
 *      доступен для чтения и не является каталогом.
 * @post Возвращается валидная 64-символьная hex-строка.
 *
 * @warning Метод генерирует исключение
 *          `std::runtime_error` при любой ошибке
 *          открытия файла, нехватке памяти для
 *          `EVP_MD_CTX` или сбое функций `EVP_Digest*`.
 *          Вызывающий код обязан перехватить
 *          исключение и обработать сбой (например,
 *          переместить файл в директорию `bad`).
 *
 * @see stc::Worker::processFile
 * @see stc::Worker::handleFileError
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_get_filtered_file_path.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_handle_file_error.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_is_alive.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_is_paused.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_move_to_processed.dox
================================================
/**
 * @fn void stc::Worker::moveToProcessed(
 *     const std::string& filePath,
 *     const std::string& processedPath)
 *
 * @details
 * Метод реализует физическое перемещение успешно
 * обработанного файла из директории источника в
 * целевую директорию `processed`.
 *
 * Критическим архитектурным решением является
 * явная обработка сценария跨设备 (cross-device)
 * перемещения. Стандартная функция
 * `std::filesystem::rename` генерирует ошибку
 * `EXDEV` (Cross-device link), если исходный и
 * целевой пути находятся на разных файловых
 * системах или точках монтирования.
 *
 * Для предотвращения сбоя метод проверяет
 * эквивалентность корневых путей через
 * `fs::equivalent(...root_path())`. Если пути
 * находятся на одном устройстве, выполняется
 * атомарная операция `fs::rename`. В противном
 * случае применяется двухэтапная операция:
 * `fs::copy_file` с флагом `overwrite_existing`
 * и последующий `fs::remove` исходного файла.
 *
 * Дополнительно метод гарантирует существование
 * родительской директории для целевого пути,
 * создавая её через `fs::create_directories` при
 * необходимости. Это исключает ошибки отсутствия
 * пути (ENOENT) при динамическом изменении
 * конфигурации или очистке временных хранилищ.
 *
 * @pre Файл по пути `filePath` существует и успешно
 *      обработан.
 * @post Файл физически перемещен в `processedPath`,
 *       исходный файл по пути `filePath` удален.
 *
 * @warning Метод перехватывает
 *          `std::filesystem::filesystem_error` и
 *          пробрасывает его как `std::runtime_error`.
 *          Это унифицирует обработку ошибок файловой
 *          системы в вызывающем методе
 *          @ref stc::Worker::processFile.
 *
 * @see stc::Worker::processFile
 * @see stc::Worker::handleFileError
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_pause.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_process_file.dox
================================================
/**
 * @fn void stc::Worker::processFile(const std::string& filePath)
 *
 * @details
 * Метод реализует полный конвейер обработки одного файла:
 * валидацию, вычисление хэша, фильтрацию и перемещение.
 *
 * Архитектурным решением является использование атомарного
 * флага `processing_` для синхронизации с методом
 * @ref stc::Worker::stopGracefully. Установка флага в
 * `true` в начале метода и сброс в `false` в конце
 * (включая блоки `catch`) гарантирует, что деструктор
 * или процедура остановки не прервут транзакцию на
 * этапе частичной записи или перемещения файла.
 *
 * Логика обработки ветвится в зависимости от конфигурации
 * `config_.filtering_enabled` и результата, возвращаемого
 * @ref stc::XMLProcessor:
 * - Если фильтрация отключена, файл перемещается в
 *   директорию `processed` без изменений.
 * - Если включена, но `XMLProcessor` возвращает режим
 *   `bypass`, исходный файл также перемещается целиком.
 * - При успешной фильтрации исходный файл удаляется,
 *   так как результат уже записан в `processed` и
 *   потенциально в `excluded`.
 *
 * На каждом этапе ветвления выполняется точечное
 * обновление дескрипторов метрик
 * (@ref stc::SourceMetricsDescriptors и
 * @ref stc::GlobalMetricsDescriptors). Это обеспечивает
 * непрерывность телеметрии и точное разделение ошибок
 * парсинга (`files_failed_parse`) и ошибок записи
 * (`files_failed_write`).
 *
 * @pre Файл по пути `filePath` физически существует и
 *      доступен для чтения. Адаптер хранилища инициировал
 *      вызов callback-функции.
 * @post Файл перемещен в директорию `processed` или
 *       `bad`. Все ассоциированные метрики обновлены.
 *       Флаг `processing_` сброшен в `false`.
 *
 * @warning Метод выполняет блокирующие операции ввода-вывода
 *          и CPU-интенсивные вычисления (SHA-256 через
 *          OpenSSL, DOM-парсинг XML). Время выполнения
 *          зависит от размера файла и может блокировать
 *          поток адаптера хранилища, если callback
 *          вызывается синхронно.
 *
 * @note Блок `catch (const std::exception&)` гарантирует,
 *       что при любой ошибке файл будет перемещен в
 *       директорию `bad` через `handleFileError()`, а
 *       флаг `processing_` будет сброшен. Это предотвращает
 *       бесконечное зависание `stopGracefully()`.
 *
 * @see stc::Worker::getFileHash
 * @see stc::Worker::handleFileError
 * @see stc::XMLProcessor::process
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_restart.dox
================================================
/**
 * @fn void stc::Worker::restart()
 *
 * @details
 * Метод выполняет полную перезагрузку воркера, последовательно
 * вызывая @ref stc::Worker::stop, выдерживая паузу и вызывая
 * @ref stc::Worker::start.
 *
 * Архитектурное решение включать принудительную паузу
 * (@c std::this_thread::sleep_for) длительностью 100 мс
 * между остановкой и запуском обусловлено необходимостью
 * предоставления операционной системе времени на полное
 * освобождение ресурсов. После вызова @c stop() файловые
 * дескрипторы, дескрипторы @c inotify или сетевые сокеты
 * могут находиться в состоянии закрытия ядром ОС.
 * Немедленный повторный вызов @c start() мог бы привести
 * к ошибкам @c EADDRINUSE или @c EBUSY при попытке
 * адаптера хранилища восстановить соединение.
 *
 * Поскольку метод @c stop() является блокирующим
 * (выполняет @c join() фонового потока), весь вызов
 * @c restart() также блокирует вызывающий поток до
 * момента полного восстановления мониторинга.
 *
 * @pre Воркер был успешно инициализирован.
 * @post Воркер снова находится в активном состоянии
 *       и выполняет мониторинг, либо перешел в
 *       состояние сбоя.
 *
 * @warning Метод не перехватывает исключения, генерируемые
 *          методом @c start(). Если повторное подключение
 *          к хранилищу невозможно (например, сетевой сбой),
 *          исключение будет проброшено вызывающему коду
 *          (оркестратору @ref stc::Master), а воркер
 *          останется в остановленном состоянии.
 *
 * @see stc::Worker::stop
 * @see stc::Worker::start
 * @see stc::Master::healthCheck
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_restart_monitoring.dox
================================================
/**
 * @fn void stc::Worker::restartMonitoring()
 *
 * @details
 * Метод выполняет «мягкий» перезапуск исключительно
 * подсистемы мониторинга файловых событий без
 * остановки фонового потока и переподключения к
 * хранилищу данных.
 *
 * Архитектурное решение разделять полный перезапуск
 * воркера (@ref stc::Worker::restart) и перезапуск
 * мониторинга обусловлено необходимостью быстрой
 * реакции на изменения внешнего окружения. Например,
 * при успешной перезагрузке словарей фильтрации
 * через @ref stc::FilterListManager::reload или при
 * восстановлении работы механизма `inotify` после
 * переполнения очереди ядра.
 *
 * Реализация делегирует вызовы полиморфному
 * адаптеру: последовательно выполняются
 * `adapter_->stopMonitoring()` и
 * `adapter_->startMonitoring()`. Фоновый поток
 * `run()` при этом не прерывается и продолжает
 * выполнять свой цикл, просто временно не получая
 * callback-уведомлений от адаптера.
 *
 * @pre Воркер успешно инициализирован, адаптер
 *      хранилища находится в валидном состоянии.
 * @post Механизм обнаружения событий адаптера
 *       повторно активирован и готов к приему
 *       уведомлений от файловой системы.
 *
 * @warning Метод не обрабатывает исключения,
 *          генерируемые адаптером при повторном
 *          запуске мониторинга (например, если
 *          целевая директория была физически
 *          удалена). В таких случаях исключение
 *          пробрасывается вызывающему коду.
 *
 * @see stc::Master::restartAllMonitoring
 * @see stc::IFileStorage::startMonitoring
 * @see stc::FilterListManager::reload
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_resume.dox
================================================
/**
 * @fn void stc::Worker::resume()
 *
 * @details
 * Метод возобновляет обработку файлов фоновым потоком,
 * переводя воркер из состояния паузы в активный режим.
 *
 * Архитектурным решением является обеспечение идемпотентности
 * вызова. Под защитой мьютекса `state_mutex_` проверяются
 * флаги `running_` и `paused_`. Если воркер не запущен или
 * уже находится в активном состоянии, метод немедленно
 * завершает работу, не генерируя избыточных логов или
 * уведомлений.
 *
 * Ключевым механизмом синхронизации является вызов
 * `cv_.notify_all()`. Фоновый поток, выполняющий цикл
 * @ref stc::Worker::run, при обнаружении флага `paused_`
 * блокируется на условной переменной `cv_.wait()`. Вызов
 * `notify_all()` гарантирует мгновенное пробуждение
 * потока, который продолжит выполнение итераций цикла
 * обработки событий.
 *
 * @pre Воркер успешно инициализирован.
 * @post Флаг `paused_` установлен в `false`. Фоновый
 *       поток разблокирован и готов к обработке
 *       входящих событий от адаптера хранилища.
 *
 * @note Метод не гарантирует, что адаптер хранилища
 *       уже накопил новые события за время паузы.
 *       Поведение зависит от конкретной реализации
 *       @ref stc::IFileStorage (например, буферизация
 *       событий ядром Linux при использовании `inotify`
 *       или инициация повторного polling при использовании
 *       FTP/SMB).
 *
 * @see stc::Worker::pause
 * @see stc::Worker::run
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_run.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_start.dox
================================================
/**
 * @fn void stc::Worker::start()
 *
 * @details
 * Метод инициализирует инфраструктуру файлового хранилища
 * и запускает фоновый поток управления состоянием.
 *
 * Для предотвращения создания множественных фоновых
 * потоков при конкурентных вызовах, вся процедура
 * запуска защищена мьютексом @c state_mutex_. Если
 * воркер уже находится в активном состоянии, метод
 * фиксирует предупреждение в логе и немедленно
 * завершает работу.
 *
 * Последовательность инициализации строго фиксирована:
 * 1. Вызов @c validatePaths() для создания недостающих
 *    директорий (@c processed, @c bad, @c excluded).
 * 2. Установка соединения через @c adapter_->connect()
 *    с обязательной проверкой статуса @c isConnected().
 * 3. Активация механизма обнаружения событий через
 *    @c adapter_->startMonitoring().
 * 4. Атомарная установка флагов @c running_ и @c paused_.
 * 5. Создание фонового потока @c worker_thread_,
 *    выполняющего метод @c run().
 *
 * @pre Адаптер хранилища (@c adapter_) успешно
 *      инстанцирован в конструкторе.
 * @post Флаг @c running_ установлен в @c true, фоновый
 *       поток запущен и выполняет цикл @c run().
 *
 * Метод реализует семантику Fail-Fast. Если на любом
 * этапе (валидация путей, подключение к хранилищу,
 * запуск мониторинга или создание потока) возникает
 * исключение, блок @c catch перехватывает его,
 * принудительно сбрасывает флаг @c running_ в @c false,
 * логирует фатальную ошибку и пробрасывает исключение
 * дальше. Это гарантирует, что объект не останется в
 * полуинициализированном состоянии.
 *
 * @warning Метод генерирует исключения
 *          @c std::runtime_error при сбоях файловой
 *          системы или сетевых протоколов. Вызывающий
 *          код (оркестратор @ref stc::Master) обязан
 *          перехватить исключение и обработать сбой
 *          инициализации конкретного источника.
 *
 * @see stc::Worker::run
 * @see stc::Worker::stop
 * @see stc::Worker::validatePaths
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_stop.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_stop_gracefully.dox
================================================
[Binary file]


================================================
FILE: docs/functions/fn_worker_update_average_duration.dox
================================================
/**
 * @fn void stc::Worker::updateAverageDuration(double duration)
 *
 * @details
 * Метод реализует инкрементальное вычисление скользящего
 * среднего времени обработки файлов с использованием
 * онлайн-алгоритма (Welford's method для среднего).
 *
 * Архитектурное решение использовать формулу
 * `new_avg = old_avg + (duration - old_avg) / n`
 * позволяет вычислять среднее значение за константное
 * время O(1) и без выделения дополнительной памяти
 * для хранения истории всех замеров. Это критично
 * для долгоживущих сервисов, обрабатывающих миллионы
 * файлов, где хранение массива длительностей привело
 * бы к исчерпанию оперативной памяти.
 *
 * Для обновления счетчика `file_count_` и среднего
 * значения `avg_duration_` используются атомарные
 * операции с порядком памяти `std::memory_order_relaxed`.
 * Данный выбор минимизирует накладные расходы на
 * синхронизацию кэшей процессора (cache coherency
 * traffic), так как строгая атомарность всего
 * составного чтения-модификации-записи не требуется
 * для телеметрии.
 *
 * После вычисления нового среднего значения метод
 * синхронно обновляет соответствующие Gauge-метрики
 * в реестре Prometheus: как глобальные
 * (@ref stc::GlobalMetricsDescriptors), так и
 * специфичные для источника
 * (@ref stc::SourceMetricsDescriptors).
 *
 * @pre Значение `duration` неотрицательно и выражено
 *      в секундах.
 * @post Внутренние атомарные счетчики обновлены,
 *       Gauge-метрики в реестре синхронизированы
 *       с новым средним значением.
 *
 * @note Составная операция чтения-модификации-записи
 *       для `avg_duration_` не является строго
 *       атомарной. В текущей архитектуре метод
 *       вызывается последовательно для каждого
 *       обработанного файла в рамках одного воркера,
 *       что исключает гонку данных.
 *
 * @see stc::Worker::processFile
 * @see stc::SourceMetricsDescriptors
 *
 * @since 3.2.0
 */


================================================
FILE: docs/functions/fn_worker_validate_paths.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_argument_parser.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_ifile_storage.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_logging_config.dox
================================================
/**
 * @page page_logging_config Модуль logging_config
 *
 * @section sec_lc_overview Обзор
 *
 * Модуль предоставляет строгие структуры данных (DTO) для
 * конфигурации подсистемы логирования:
 * @ref stc::RotationConfig и @ref stc::LoggerSinkConfig.
 * Они выступают в роли типобезопасного моста между
 * JSON-файлом конфигурации и фабрикой логгеров
 * (@ref stc::logger::LoggerFactory).
 *
 * @section sec_lc_rationale Архитектурные обоснования
 *
 * @subsection sub_lc_dto Типобезопасность и DI
 *
 * Использование DTO устраняет зависимость компонентов от
 * глобального синглтона (упраздненный
 * `stc::CompositeLogger`). Экземпляры конфигурации
 * создаются в корне композиции (`ServiceController`) и
 * внедряются в фабрику. Это гарантирует, что ошибки
 * парсинга JSON (например, некорректный уровень лога)
 * будут обнаружены на этапе инициализации, а не в
 * процессе работы сервиса.
 *
 * @subsection sub_lc_flat Упрощение десериализации
 *
 * Структура @ref stc::RotationConfig намеренно сделана
 * плоской. Она агрегирует параметры всех возможных
 * стратегий ротации (`Size`, `Time`, `Circular`).
 * Отказ от полиморфных типов (например,
 * `std::variant`) позволяет напрямую маппить поля JSON
 * в поля C++ DTO стандартными библиотеками, избегая
 * написания сложных кастомных десериализаторов.
 *
 * @subsection sub_lc_optional Композиция и валидация
 *
 * Поле `rotation` в @ref stc::LoggerSinkConfig
 * использует тип `std::optional`. Стратегии ротации
 * применимы исключительно к файловым приемникам
 * (`sync_file`, `async_file`) и не имеют смысла для
 * консольного вывода (`console`).
 *
 * Сами DTO не содержат логики валидации. Проверка
 * корректности комбинации полей делегируется методу
 * создания синка в @ref stc::logger::LoggerFactory.
 * Это соответствует принципу Fail-Fast: некорректная
 * конфигурация приводит к генерации исключения на
 * этапе старта сервиса.
 *
 * @section sec_lc_diagram Диаграмма потока данных
 *
 * @dot
 * digraph LoggingConfigFlow {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica",
 *           fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     JSON [label="JSON Config"];
 *     SC [label="ServiceController\n(Root)"];
 *     LSC [label="LoggerSinkConfig"];
 *     RC [label="RotationConfig"];
 *     Factory [label="LoggerFactory"];
 *     Sinks [label="Sinks\n(Console, File)"];
 *
 *     JSON -> SC [label="parse"];
 *     SC -> LSC [label="creates"];
 *     LSC -> RC [label="contains\n(optional)"];
 *     SC -> Factory [label="injects"];
 *     Factory -> Sinks [label="creates"];
 * }
 * @enddot
 *
 * @see @ref stc::RotationConfig
 * @see @ref stc::LoggerSinkConfig
 * @see @ref stc::logger::LoggerFactory
 */


================================================
FILE: docs/pages/page_master.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_metrics_http_server.dox
================================================
/**
 * @page page_metrics_http_server Модуль экспозиции метрик HTTP
 *
 * @section sec_mhs_overview Обзор
 *
 * Класс @ref stc::MetricsHttpServer реализует минималистичный
 * HTTP-сервер для отдачи текстового дампа метрик в формате
 * Prometheus Text Exposition по эндпоинту `/metrics`.
 * Модуль является инфраструктурным адаптером и интегрируется
 * в корень композиции @ref stc::ServiceController.
 *
 * @section sec_mhs_architecture Архитектурные обоснования
 *
 * @subsection sub_mhs_sockets Выбор сетевого стека
 *
 * Реализация базируется на нативных POSIX-сокетах (BSD sockets)
 * вместо использования внешних HTTP-фреймворков.
 *
 * Обоснование:
 * - Сервис обрабатывает единственный эндпоинт (`GET /metrics`).
 * - Внедрение HTTP-фреймворка усложняет граф зависимостей.
 * - Прямое управление файловыми дескрипторами обеспечивает
 *   предсказуемое поведение при graceful shutdown.
 *
 * @subsection sub_mhs_threading Модель ввода-вывода
 *
 * Фоновый поток использует системный вызов `poll()` с таймаутом
 * 500 мс для ожидания новых соединений.
 *
 * Обоснование:
 * - Prometheus использует pull-модель с интервалом опроса
 *   от 5 до 60 секунд. Нагрузка на сокет близка к нулю.
 * - Использование `epoll` избыточно для одного дескриптора.
 * - Таймаут в `poll()` необходим для периодической проверки
 *   `std::stop_token`, что гарантирует кооперативную остановку
 *   потока без зависания на системном вызове `accept()`.
 *
 * @subsection sub_mhs_http Протокол HTTP
 *
 * Сервер намеренно не поддерживает HTTP Keep-Alive. Каждый
 * ответ завершается заголовком `Connection: close`.
 *
 * Обоснование:
 * - Клиент устанавливает новое TCP-соединение для каждого
 *   scrape-запроса.
 * - Поддержка Keep-Alive потребовала бы реализации парсера
 *   HTTP-заголовков и механизма таймаутов простоя.
 *
 * @section sec_mhs_concurrency Потокобезопасность
 *
 * Вызов делегата получения payload из потока HTTP-сервера
 * потокобезопасен. Внутри @ref stc::metrics::MetricsRegistry
 * используется `std::shared_lock`, который не блокирует
 * рабочие потоки (@ref stc::Worker), так как они обновляют
 * метрики через lock-free атомарные примитивы.
 *
 * @warning Вызов делегата не должен содержать блокировок,
 *          зависящих от рабочих потоков, во избежание
 *          взаимных блокировок (deadlock).
 *
 * @section sec_mhs_lifecycle Управление жизненным циклом
 *
 * Остановка сервера (@ref stc::MetricsHttpServer::Stop)
 * гарантирует детерминированное завершение фонового потока.
 *
 * Алгоритм остановки:
 * 1. Вызов `request_stop()` у `std::jthread`.
 * 2. Системный вызов `shutdown(fd, SHUT_RDWR)`.
 * 3. Системный вызов `close(fd)`.
 * 4. Ожидание завершения потока (`join()`).
 *
 * Порядок 2 и 3 критичен: `shutdown()` прерывает блокирующий
 * `poll()` или `accept()`, возвращая управление в цикл
 * проверки `std::stop_token`.
 *
 * @section sec_mhs_diagram Диаграмма взаимодействия
 *
 * @dot
 * digraph MetricsHttpInteraction {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.5,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     { rank=same; Prometheus; MetricsHttpServer; }
 *
 *     Prometheus [label="Prometheus Server"];
 *     MetricsHttpServer [label="MetricsHttpServer"];
 *     ServiceController [label="ServiceController"];
 *     MetricsRegistry [label="MetricsRegistry"];
 *
 *     Prometheus -> MetricsHttpServer [label="GET /metrics"];
 *     MetricsHttpServer -> ServiceController
 *         [label="payload_provider()"];
 *     ServiceController -> MetricsRegistry
 *         [label="ExportToPrometheus()"];
 * }
 * @enddot
 *
 * @see @ref stc::MetricsHttpServer
 * @see @ref stc::ServiceController
 * @see @ref stc::metrics::MetricsRegistry
 */


================================================
FILE: docs/pages/page_service_controller.dox
================================================
/**
 * @page page_service_controller Модуль ServiceController
 *
 * @section sec_sc_overview Обзор
 *
 * Класс @ref stc::ServiceController выступает в роли корня
 * композиции (Composition Root) и оркестратора жизненного
 * цикла приложения XmlFilterService. Он инкапсулирует
 * создание, связывание зависимостей и управление всеми
 * инфраструктурными и доменными компонентами.
 *
 * Модуль является центральной точкой, через которую
 * проходят все внешние события (сигналы POSIX, аргументы
 * CLI) и внутренние состояния (конфигурация, метрики).
 *
 * @section sec_sc_rationale Архитектурные обоснования
 *
 * @subsection sub_sc_composition Корень композиции
 *
 * Использование паттерна Composition Root предотвращает
 * возникновение антипаттерна Service Locator. Все
 * зависимости (логирование, метрики, сигналы, PID-файл,
 * Master) создаются и внедряются в единой точке входа
 * (@ref stc::ServiceController::Run). Это гарантирует
 * явность связей и упрощает модульное тестирование
 * за счет возможности инъекции моков.
 *
 * @subsection sub_sc_signals Блокировка сигналов POSIX
 *
 * Перед созданием любых ресурсов выполняется блокировка
 * сигналов @c SIGTERM, @c SIGINT и @c SIGHUP на уровне
 * потока. Это критическое требование предотвращает потерю
 * сигналов в период между стартом процесса и созданием
 * файлового дескриптора @c signalfd внутри
 * @ref stc::signals::SignalRouter.
 *
 * @subsection sub_sc_reload Транзакционная перезагрузка
 *
 * Обработка @c SIGHUP реализована через паттерн RAII
 * (@ref stc::ConfigReloadTransaction). Если на любом
 * этапе перечитывания конфигурации или перезапуска
 * воркеров возникает исключение, деструктор транзакции
 * автоматически выполняет откат (Rollback) к предыдущему
 * валидному состоянию, защищая сервис от перехода в
 * неконсистентное состояние.
 *
 * @section sec_sc_lifecycle Жизненный цикл
 *
 * Метод @c Run реализует строгую линейную последовательность:
 * 1. Блокировка сигналов и парсинг CLI.
 * 2. Запись PID-файла (защита от повторного запуска).
 * 3. Сборка и валидация конфигурации (Configuration Pipeline).
 * 4. Инициализация логгера и реестра метрик.
 * 5. Запуск @c SignalRouter и оркестратора @c Master.
 * 6. Вход в блокирующий @c MainLoop.
 * 7. Детерминированный @c HandleShutdown при выходе.
 *
 * @section sec_sc_diagram Диаграмма взаимодействия
 *
 * @dot
 * digraph ServiceControllerModule {
 *     graph [rankdir=TB, splines=ortho, nodesep=0.6,
 *            ranksep=0.8, fontname="Helvetica"];
 *     node [shape=record, fontname="Helvetica", fontsize=10];
 *     edge [fontname="Helvetica", fontsize=9];
 *
 *     OS [label="ОС (POSIX Signals, CLI)"];
 *     SC [label="ServiceController\n(Composition Root)"];
 *     Config [label="ConfigurationService"];
 *     Router [label="SignalRouter"];
 *     Master [label="Master\n(Worker Pool)"];
 *     Metrics [label="MetricsRegistry"];
 *
 *     OS -> SC [label="argc/argv, SIGTERM/SIGHUP"];
 *     SC -> Config [label="BuildConfiguration()"];
 *     SC -> Router [label="Register/Start"];
 *     SC -> Master [label="start/reload/stop"];
 *     SC -> Metrics [label="Register/Export"];
 *     Router -> SC [label="Async Dispatch"];
 * }
 * @enddot
 *
 * @see @ref stc::ServiceController
 * @see @ref stc::Master
 * @see @ref stc::ConfigReloadTransaction
 */


================================================
FILE: docs/pages/page_smb_integration.dox
================================================
/**
@page page_smb_integration Интеграция SMB/CIFS ресурсов (Путь А)
@ingroup stc_adapters

Данный документ описывает архитектурный стандарт работы с сетевыми файловыми 
ресурсами (SMB/CIFS) в сервисе.

@section sec_architecture Архитектурное решение

Для работы с SMB-ресурсами **используется исключительно класс `stc::LocalStorageAdapter`**. 
Специализированный класс `SmbFileAdapter` и легаси-компонент `FileWatcher` полностью 
удалены из кодовой базы.

Это решение обусловлено следующими факторами:
1. @b Безопасность: Исключается использование `std::system("mount ...")`, которое 
   требует привилегий root, уязвимо к инъекциям аргументов и раскрывает пароли 
   в выводе `ps aux`.
2. @b Надежность: Делегирование монтирования операционной системе (через `systemd.mount` 
   или `/etc/fstab` с опцией `x-systemd.automount`) гарантирует корректное 
   восстановление соединения при сетевых сбоях без участия бизнес-логики сервиса.
3. @b Совместимость с `stc::fs`: Библиотека `stc::fs` оперирует путями в пространстве 
   имен ядра Linux. При использовании локальной точки монтирования метод `StatFs` 
   корректно возвращает `CIFS_MAGIC_NUMBER` (0xFF534D42), что заставляет фабрику 
   `DirectoryMonitor` автоматически выбирать стратегию `Polling`, единственно 
   работоспособную для сетевых шар.

@section sec_configuration Конфигурация

В файле `config.json` для SMB-источников необходимо указывать **локальный путь 
точки монтирования**, а не URL-схему `smb://`.

@code{.json}
{
  "environments": {
    "production": {
      "sources": [
        {
          "name": "smb_archive_processing",
          "type": "local",
          "path": "/mnt/smb_archive",
          "monitoring_strategy": "auto",
          "check_interval": 30,
          "enabled": true
        }
      ]
    }
  }
}
@endcode

@par Примечание:
Поле `monitoring_strategy` может быть явно установлено в `"polling"` для 
гарантированного использования опросного механизма, либо оставлено как `"auto"` 
(эвристика `statfs` автоматически определит сетевую природу ФС).

@section sec_os_setup Настройка ОС (systemd)

Рекомендуемый способ автоматического монтирования SMB-ресурса:

1. Создать файл `/etc/systemd/system/mnt-smb_archive.mount`:
@code{.ini}
[Unit]
Description=SMB Archive Mount
After=network-online.target
Wants=network-online.target

[Mount]
What=//server/share
Where=/mnt/smb_archive
Type=cifs
Options=credentials=/etc/smb-credentials.conf,vers=3.0,uid=1000,gid=1000,file_mode=0644,dir_mode=0755,x-systemd.automount,x-systemd.idle-timeout=60

[Install]
WantedBy=multi-user.target
@endcode

2. Активировать точку монтирования:
@code{.bash}
sudo systemctl daemon-reload
sudo systemctl enable --now mnt-smb_archive.mount
@endcode

После этой настройки сервис `xmlfilter` будет работать с `/mnt/smb_archive` 
как с обычной локальной директорией, получая все гарантии RAII и потокобезопасности 
от `stc::fs::DirectoryMonitor`.
*/


================================================
FILE: docs/pages/page_worker.dox
================================================
[Binary file]


================================================
FILE: docs/pages/page_worker_container.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_application_configuration.dox
================================================
/**
 * @struct stc::ApplicationConfiguration
 *
 * @details
 * Структура выступает в роли финального продукта
 * конвейера конфигурации (Configuration Pipeline).
 * Она агрегирует полностью собранные, провалидированные
 * и типобезопасные параметры запуска сервиса, заменяя
 * собой устаревший глобальный синглтон `ConfigManager`.
 *
 * @subsection sub_ac_di Роль в Dependency Injection
 *
 * Архитектурное решение инкапсулировать все параметры
 * в единый DTO устраняет необходимость пробрасывания
 * множественных аргументов через конструкторы.
 * Экземпляр структуры создается в корне композиции
 * (@ref stc::ServiceController) и передается в
 * @ref stc::Master. Это обеспечивает строгий контроль
 * жизненного цикла конфигурации и облегчает модульное
 * тестирование компонентов.
 *
 * @subsection sub_ac_reload Атомарная перезагрузка
 *
 * При получении сигнала `SIGHUP` система инициирует
 * транзакцию перезагрузки через класс
 * `ConfigReloadTransaction`. Новый экземпляр
 * `ApplicationConfiguration` формируется в памяти,
 * проходит строгую валидацию и только затем атомарно
 * подменяет активную конфигурацию. В случае ошибки
 * срабатывает механизм отката (Rollback), и сервис
 * продолжает работу со старыми параметрами.
 *
 * @subsection sub_ac_semantics Семантика полей
 *
 * Поля структуры используют строгие DTO
 * (@ref stc::SourceConfig,
 * @ref stc::LoggerSinkConfig), что исключает ошибки
 * парсинга на этапе выполнения. Поле `metrics_port`
 * управляет состоянием HTTP-сервера экспозиции метрик:
 * значение `0` явно декларирует отключение сетевого
 * эндпоинта, что критично для сред, где сбор телеметрии
 * не требуется.
 *
 * @see stc::ServiceController
 * @see stc::Master
 * @see stc::SourceConfig
 *
 * @since 1.0.0
 */


================================================
FILE: docs/structs/struct_cli_arguments.dox
================================================
/**
 * @struct stc::CliArguments
 *
 * @details
 * Структура является строгим DTO (Data Transfer Object),
 * инкапсулирующим результат синтаксического разбора
 * аргументов командной строки. Она выступает в роли
 * контракта передачи данных между модулем парсинга
 * (@ref stc::ArgumentParser) и конвейером конфигурации
 * (@ref stc::ConfigurationService).
 *
 * Архитектурное решение использовать структуру вместо
 * передачи сырого массива @c argv или глобальных
 * переменных обеспечивает типобезопасность и явность
 * зависимостей. Корень композиции (@ref stc::ServiceController)
 * получает полностью валидный и семантически разобранный
 * объект, что исключает необходимость повторного парсинга
 * строк в нижележащих слоях.
 *
 * Поле @c overrides представляет собой карту
 * произвольных переопределений параметров конфигурации.
 * Механизм позволяет модифицировать любую ветвь
 * JSON-конфигурации в runtime без необходимости
 * расширения списка явных CLI-флагов. Ключи карты
 * должны строго соответствовать путям в JSON-структуре,
 * а значения передаются как строки и преобразуются
 * на этапе применения патча (@c merge_patch).
 *
 * Значения по умолчанию для полей @c config_path и
 * @c environment жестко зафиксированы для обеспечения
 * работы сервиса в стандартном окружении без явного
 * указания флагов при запуске.
 *
 * @pre Структура не содержит методов и является
 *      исключительно агрегатором данных (POD-like).
 * @note Все поля являются публичными, что допустимо
 *       для DTO, не инкапсулирующих инварианты.
 *
 * @see stc::ArgumentParser::Parse
 * @see stc::ConfigurationService::BuildConfiguration
 *
 * @since 3.0.0
 */


================================================
FILE: docs/structs/struct_global_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_logger_sink_config.dox
================================================
[Binary file]


================================================
FILE: docs/structs/struct_rotation_config.dox
================================================
/**
 * @struct stc::RotationConfig
 *
 * @details
 * Структура выступает в роли DTO (Data Transfer Object) для
 * передачи параметров ротации лог-файлов из JSON-конфигурации
 * в фабрику логгеров (@ref stc::logger::LoggerFactory).
 *
 * @subsection sub_rc_dto Упрощение десериализации
 *
 * Архитектурное решение агрегировать параметры всех возможных
 * стратегий ротации в одной плоской структуре обусловлено
 * необходимостью упрощения парсинга JSON. Использование
 * полиморфных типов (например, `std::variant` или наследование)
 * потребовало бы написания сложных кастомных десериализаторов.
 * Плоская структура позволяет напрямую маппить поля JSON в
 * поля C++ DTO с помощью стандартных библиотек.
 *
 * @subsection sub_rc_strategies Семантика стратегий
 *
 * Поле `type` определяет, какие именно поля структуры
 * являются валидными и будут использованы фабрикой:
 * - `"size"` и `"circular"`: опираются на `max_size_bytes`
 *   (порог срабатывания ротации) и `max_archives` (глубина
 *   хранения исторических файлов).
 * - `"time"`: опирается на `interval_sec` (периодичность)
 *   и `time_format` (шаблон имени архива, совместимый с
 *   POSIX-функцией `strftime`).
 *
 * @subsection sub_rc_validation Валидация в фабрике
 *
 * Сама структура не содержит логики валидации. Проверка
 * корректности комбинации полей (например, наличие
 * `max_size_bytes` при `type == "size"`) делегируется
 * методу создания синка в @ref stc::logger::LoggerFactory.
 * Это соответствует принципу Fail-Fast: некорректная
 * конфигурация приводит к генерации исключения на этапе
 * инициализации сервиса, а не в момент первой записи лога.
 *
 * @see stc::logger::LoggerFactory
 * @see stc::LoggerSinkConfig
 *
 * @since 1.0.0
 */


================================================
FILE: docs/structs/struct_source_config.dox
================================================
/**
 * @struct stc::SourceConfig
 *
 * @details
 * Структура выступает в роли строгого DTO (Data Transfer Object)
 * для передачи конфигурации источника данных из JSON-файла в
 * Domain-слой. Она полностью заменяет устаревший глобальный
 * синглтон `ConfigManager`, обеспечивая типобезопасность и
 * поддержку внедрения зависимостей (DI).
 *
 * @subsection sub_sc_di Роль в DI и атомарная перезагрузка
 *
 * Экземпляры `SourceConfig` агрегируются в
 * @ref stc::ApplicationConfiguration и создаются в корне
 * композиции (@ref stc::ServiceController). При получении
 * сигнала `SIGHUP` класс `ConfigReloadTransaction` формирует
 * новый набор DTO в памяти. Это позволяет атомарно
 * переконфигурировать оркестратор @ref stc::Master без
 * остановки сервиса и без гонок данных за глобальное
 * состояние.
 *
 * @subsection sub_sc_validation Семантика Fail-Fast
 *
 * Метод `validate()` вызывается сразу после десериализации
 * из JSON. Он гарантирует, что некорректная конфигурация
 * (например, неизвестный тип хранилища, отсутствие
 * обязательных параметров для FTP/SMB, невалидные
 * XPath-выражения или пустые пути) приведет к генерации
 * исключения на этапе инициализации или перезагрузки.
 * Это предотвращает падение рабочих потоков в процессе
 * выполнения.
 *
 * @subsection sub_sc_xml_filter Конфигурация XML-фильтра
 *
 * Вложенные структуры (`XmlFilterConfig`, `XmlFilterCriterion`)
 * описывают декларативные правила извлечения и сравнения
 * данных. Поддерживаются сложные сценарии:
 * - Использование XPath для навигации по DOM.
 * - Сопоставление атрибутов XML со столбцами CSV-файла.
 * - Логические операторы: `AND`, `OR`, `MAJORITY`.
 * - Взвешенная логика `WEIGHTED` с порогом `threshold`.
 * - Автоматическая регистрация пространств имён XML.
 *
 * @subsection sub_sc_protocol Протокольная абстракция
 *
 * Поле `params` использует `std::unordered_map` для хранения
 * специфичных для протокола параметров (например, `username`,
 * `password`, `domain`). Это позволяет порту
 * @ref stc::IFileStorage и фабрике @ref stc::AdapterFactory
 * оставаться независимыми от конкретных реализаций
 * (`LocalStorageAdapter`, `FtpFileAdapter`), избегая
 * раздувания DTO лишними полями.
 *
 * @see stc::ApplicationConfiguration
 * @see stc::Worker
 * @see stc::XMLProcessor
 * @see stc::AdapterFactory
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_record_count_config.dox
================================================
/**
 * @struct stc::SourceConfig::RecordCountConfig
 *
 * @details
 * Вложенная структура описывает параметры механизма
 * верификации целостности XML-документа через сравнение
 * заявленного количества записей с фактически обработанным.
 *
 * @subsection sub_rcc_purpose Назначение и контекст
 *
 * Многие XML-форматы (например, выгрузки из ERP-систем)
 * содержат в корневом элементе или в служебном блоке
 * атрибут или тег, указывающий общее число записей в
 * документе. Структура `RecordCountConfig` позволяет
 * декларативно описать путь к этому счётчику, чтобы
 * @ref stc::XMLProcessor мог сравнить заявленное значение
 * с фактическим количеством обработанных узлов.
 *
 * Расхождение между заявленным и фактическим количеством
 * сигнализирует о неполной выгрузке, повреждении файла
 * при передаче по сети или преждевременном завершении
 * генерации документа на стороне источника.
 *
 * @subsection sub_rcc_path Семантика поля path
 *
 * Поле `path` задаёт относительный путь от корневого
 * элемента XML-документа к узлу-счётчику. Поддерживаются
 * следующие форматы:
 * - `"@recordCount"` — атрибут корневого элемента.
 * - `"portion"` — вложенный элемент первого уровня.
 * - `"stats/portion"` — вложенный элемент с
 *   промежуточным уровнем иерархии.
 *
 * Пустое значение поля `path` при `enabled == true`
 * является невалидной конфигурацией и должно быть
 * отклонено на этапе валидации
 * (@ref stc::SourceConfig::validate).
 *
 * @subsection sub_rcc_activation Активация через JSON
 *
 * В процессе десериализации
 * (@ref stc::SourceConfig::fromJson) флаг `enabled`
 * устанавливается в `true` автоматически при наличии
 * непустого поля `path` в секции
 * `xml_filter.record_count`. Явное указание флага в
 * JSON-конфигурации не требуется, что упрощает
 * конфигурирование и снижает вероятность ошибки.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::XMLProcessor
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_xml_filter_criterion.dox
================================================
/**
 * @struct stc::SourceConfig::XmlFilterCriterion
 *
 * @details
 * Вложенная структура описывает единичное правило извлечения
 * данных из XML-узла и его последующего сравнения со
 * значением из CSV-файла.
 *
 * @subsection sub_xfc_semantics Семантика полей
 *
 * Поле `path` задаёт XPath-выражение относительно текущего
 * объекта фильтрации. Оно может указывать на вложенный
 * элемент (например, `"docNumber"`) или на атрибут
 * (например, `"@id"`).
 *
 * Поле `attribute` уточняет источник данных внутри узла.
 * Если оно задано, извлекается значение указанного
 * атрибута. Если поле пустое, используется текстовое
 * содержимое самого узла.
 *
 * Поле `csv_column` связывает извлечённое XML-значение
 * с конкретным заголовком столбца в CSV-файле списков
 * фильтрации.
 *
 * @subsection sub_xfc_logic Логика оценки и веса
 *
 * Поле `required` позволяет программно исключать
 * конкретный критерий из оценки без его физического
 * удаления из JSON-конфигурации.
 *
 * Поле `weight` определяет значимость критерия и
 * используется исключительно при работе родительской
 * конфигурации (@ref stc::SourceConfig::XmlFilterConfig)
 * в режиме `WEIGHTED`. Для остальных логических
 * операторов (`AND`, `OR`, `MAJORITY`) вес игнорируется.
 *
 * @subsection sub_xfc_validation Валидация (Fail-Fast)
 *
 * На этапе вызова @ref stc::SourceConfig::validate
 * проверяются следующие инварианты:
 * - Поля `path` и `csv_column` не могут быть пустыми.
 * - Если выбран оператор `WEIGHTED`, значение `weight`
 *   для каждого критерия должно быть строго больше нуля.
 * - Суммарный вес всех критериев также должен быть
 *   строго больше нуля.
 *
 * Нарушение этих инвариантов приводит к генерации
 * исключения `std::invalid_argument` и прерыванию
 * процесса загрузки конфигурации.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::SourceConfig::validate
 * @see stc::XMLProcessor
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_config_xml_namespace.dox
================================================
/**
 * @struct stc::SourceConfig::XmlNamespace
 *
 * @details
 * Вложенная структура описывает декларативное соответствие
 * между URI пространства имён XML и коротким префиксом,
 * используемым в XPath-выражениях.
 *
 * @subsection sub_xn_purpose Назначение и контекст
 *
 * Многие корпоративные XML-документы используют пространства
 * имён для избежания конфликтов тегов. Стандартные XPath-запросы
 * не могут напрямую адресовать элементы с пространством имён
 * без предварительной регистрации префиксов. Данная структура
 * позволяет конфигурировать эти привязки через JSON-файл,
 * не модифицируя исходный код.
 *
 * @subsection sub_xn_xpath Роль в XPath-запросах
 *
 * Экземпляры структуры агрегируются в векторе
 * `std::vector<XmlNamespace>` внутри
 * @ref stc::SourceConfig::XmlFilterConfig. При инициализации
 * XML-парсера эти пары регистрируются в пространстве имён
 * процессора. Это позволяет критериям фильтрации
 * (@ref stc::SourceConfig::XmlFilterCriterion) использовать
 * заданные префиксы в поле `path` для точного поиска узлов.
 *
 * @subsection sub_xn_validation Валидация при десериализации
 *
 * В процессе парсинга JSON
 * (@ref stc::SourceConfig::fromJson) структура добавляется
 * в итоговый вектор только при условии, что оба поля
 * (`prefix` и `uri`) являются непустыми строками.
 * Этот механизм защищает процессор от регистрации
 * невалидных или частичных привязок, которые могли бы
 * привести к синтаксическим ошибкам при компиляции
 * XPath-выражений.
 *
 * @see stc::SourceConfig::XmlFilterConfig
 * @see stc::SourceConfig::XmlFilterCriterion
 *
 * @since 2.1.0
 */


================================================
FILE: docs/structs/struct_source_metrics_descriptors.dox
================================================
[Binary file]


================================================
FILE: src/filterservice.cpp
================================================
/**
 * @file filterservice.cpp
 * @brief Точка входа в приложение XmlFilterService.
 * @version 2.0.0
 * @date 2026-07-17
 */
#include <libxml/parser.h>
#include <libxml/xmlmemory.h>

#include "application/service_controller.hpp"

/**
 * @brief Точка входа в приложение.
 *
 * @param[in] argc Количество аргументов командной строки.
 * @param[in] argv Массив строк аргументов командной строки.
 * @return int Код завершения процесса (EXIT_SUCCESS или EXIT_FAILURE).
 * @since 1.0
 */
int main(int argc, char **argv) {
  xmlInitParser();
  LIBXML_TEST_VERSION

  stc::ServiceController controller;
  int result = controller.Run(argc, argv);

  xmlCleanupParser();

  return result;
}


================================================
FILE: src/application/argumentparser.cpp
================================================
/**
 * @file argumentparser.cpp
 * @brief Реализация методов парсера аргументов командной строки.
 * @version 3.0.0
 * @date 2026-07-28
 */
#include "argumentparser.hpp"

#include <stdexcept>
#include <string>

namespace stc {

CliArguments ArgumentParser::Parse(int argc, char **argv) {
  CliArguments args;
  for (int i = 1; i < argc; ++i) {
    std::string arg = argv[i];
    if (arg == "--help" || arg == "-h") {
      args.help_requested = true;
    } else if (arg == "--version" || arg == "-v") {
      args.version_requested = true;
    } else if (arg == "--reload" || arg == "-r") {
      args.reload_requested = true;
    } else if (arg.starts_with("--override")) {
      ParseOverride(arg, args);
    } else if (arg.starts_with("--config-file")) {
      ParseConfigFile(arg, args, i, argc, argv);
    } else if (arg.starts_with("--environment")) {
      ParseEnvironment(arg, args, i, argc, argv);
    } else {
      throw std::invalid_argument("ArgumentParser: Unknown argument: " + arg);
    }
  }
  return args;
}

void ArgumentParser::ParseOverride(const std::string &arg, CliArguments &args) {
  size_t eq_pos = arg.find('=');
  if (eq_pos == std::string::npos) {
    throw std::invalid_argument(
        "Invalid override format. Use --override=key:value");
  }
  std::string override_str = arg.substr(eq_pos + 1);
  size_t colon_pos = override_str.find(':');
  if (colon_pos == std::string::npos) {
    throw std::invalid_argument("Invalid override format. Use key:value");
  }
  std::string key = override_str.substr(0, colon_pos);
  std::string value = override_str.substr(colon_pos + 1);
  args.overrides[key] = value;
}

void ArgumentParser::ParseConfigFile(const std::string &arg, CliArguments &args,
                                     int &i, int argc, char **argv) {
  if (arg.starts_with("--config-file=")) {
    args.config_path = arg.substr(14);
  } else if (i + 1 < argc) {
    args.config_path = argv[++i];
  } else {
    throw std::invalid_argument("--config-file requires a value");
  }
}

void ArgumentParser::ParseEnvironment(const std::string &arg,
                                      CliArguments &args, int &i, int argc,
                                      char **argv) {
  if (arg.starts_with("--environment=")) {
    args.environment = arg.substr(14);
  } else if (i + 1 < argc) {
    args.environment = argv[++i];
  } else {
    throw std::invalid_argument("--environment requires a value");
  }
}

}  // namespace stc


================================================
FILE: src/application/argumentparser.hpp
================================================
[Binary file]


================================================
FILE: src/application/master.cpp
================================================
/**
 * @file master.cpp
 * @brief Реализация оркестратора рабочих потоков.
 * @version 4.0.0
 * @date 2026-07-24
 */
#include "master.hpp"

#include <algorithm>
#include <stdexcept>

namespace stc {

Master::Master(std::shared_ptr<stc::logger::ILogger> logger,
               std::shared_ptr<stc::metrics::IMetricsRegistry> registry,
               GlobalMetricsDescriptors global_metrics,
               std::shared_ptr<FilterListManager> filter_list_manager)
    : logger_(std::move(logger)),
      metrics_registry_(std::move(registry)),
      global_metrics_(std::move(global_metrics)),
      filter_list_manager_(std::move(filter_list_manager)) {
  if (!metrics_registry_)
    throw std::invalid_argument("Master: MetricsRegistry cannot be null");
  if (!filter_list_manager_)
    throw std::invalid_argument("Master: FilterListManager cannot be null");
}

Master::~Master() { stop(); }

bool Master::start(const ApplicationConfiguration& config) {
  State expected = State::STOPPED;
  if (!state_.compare_exchange_strong(expected, State::STARTING)) {
    if (logger_) logger_->Warning("Master already running");
    return false;
  }
  try {
    spawnWorkers(config.sources, workers_);
    state_.store(State::RUNNING);
    if (logger_)
      logger_->Info("Master started with " + std::to_string(getWorkerCount()) +
                    " workers");
    return true;
  } catch (const std::exception& e) {
    state_.store(State::FATAL);
    if (logger_) logger_->Critical("Start failed: " + std::string(e.what()));
    return false;
  }
}

void Master::stop() noexcept {
  State current = state_.exchange(State::STOPPED);
  if (current != State::STOPPED) {
    terminateWorkers(workers_);
    if (global_metrics_.active_workers)
      global_metrics_.active_workers->Set(0.0);
    if (logger_) logger_->Info("Master stopped");
  }
}

void Master::reload(const ApplicationConfiguration& new_config) {
  State expected = State::RUNNING;
  if (!state_.compare_exchange_strong(expected, State::RELOADING)) {
    if (logger_) logger_->Warning("Reload: Invalid state");
    return;
  }
  if (logger_) logger_->Info("Master: reload procedure started.");
  // 1. СНАЧАЛА останавливаем старые воркеры и ждем их завершения
  WorkersContainer oldWorkers;
  workers_.swap(
      oldWorkers);  // Перемещаем старые в oldWorkers, workers_ теперь пуст
  terminateWorkers(
      oldWorkers);  // Блокирующе ждем завершения всех старых потоков
  // 2. ТОЛЬКО ПОСЛЕ полной остановки старых, создаем и запускаем новые
  WorkersContainer newWorkers;
  spawnWorkers(new_config.sources, newWorkers);
  // 3. Помещаем новые воркеры в основной контейнер
  workers_.swap(newWorkers);

  if (global_metrics_.active_workers) {
    global_metrics_.active_workers->Set(static_cast<double>(workers_.size()));
  }
  state_.store(State::RUNNING);
  if (logger_) logger_->Info("Master: Reload completed successfully");
}

void Master::spawnWorkers(const std::vector<SourceConfig>& sources,
                          WorkersContainer& target) {
  for (const auto& cfg : sources) {
    if (!cfg.enabled) continue;
    try {
      auto source_metrics = getOrCreateSourceMetrics(cfg.name);
      auto worker = std::make_unique<Worker>(cfg, logger_, filter_list_manager_,
                                             global_metrics_, source_metrics);
      worker->start();
      target.access([&](auto& w) { w.push_back(std::move(worker)); });
    } catch (const std::exception& e) {
      if (logger_)
        logger_->Error("Worker creation failed for source " + cfg.name + ": " +
                       std::string(e.what()));
    }
  }
}

void Master::terminateWorkers(WorkersContainer& target) {
  target.access([](auto& workers) {
    for (auto& w : workers) {
      if (w) w->stopGracefully();
    }
  });
}

void Master::healthCheck() {
  workers_.access([&](auto& workers) {
    for (auto& w : workers) {
      if (w && !w->isAlive()) {
        if (logger_)
          logger_->Warning("Master: Worker isn't alive, attempt to restart...");
        w->restart();
      }
    }
  });
}

void Master::restartAllMonitoring() {
  workers_.access([](auto& workers) {
    for (auto& worker : workers) {
      if (worker) worker->restartMonitoring();
    }
  });
  if (logger_) logger_->Info("All workers monitoring restarted");
}

size_t Master::getWorkerCount() const { return workers_.size(); }

Master::State Master::getState() const noexcept { return state_.load(); }

SourceMetricsDescriptors Master::getOrCreateSourceMetrics(
    const std::string& source_name) {
  auto it = source_metrics_cache_.find(source_name);
  if (it != source_metrics_cache_.end()) return it->second;

  SourceMetricsDescriptors sm;
  std::string prefix = "source_" + source_name + "_";
  sm.files_processed = metrics_registry_->RegisterCounter(
      prefix + "files_processed_total", "Files processed");
  sm.files_failed = metrics_registry_->RegisterCounter(
      prefix + "files_failed_total", "Failed files");
  sm.files_failed_parse = metrics_registry_->RegisterCounter(
      prefix + "files_failed_parse_total", "Parse errors");
  sm.files_failed_write = metrics_registry_->RegisterCounter(
      prefix + "files_failed_write_total", "Write errors");
  sm.records_processed = metrics_registry_->RegisterCounter(
      prefix + "records_processed_total", "Records processed");
  sm.records_matched = metrics_registry_->RegisterCounter(
      prefix + "records_matched_total", "Records matched");
  sm.bytes_processed = metrics_registry_->RegisterCounter(
      prefix + "bytes_processed_total", "Bytes processed");
  sm.templates_count = metrics_registry_->RegisterGauge(
      prefix + "comparison_templates_count", "Templates count");
  sm.worker_state =
      metrics_registry_->RegisterGauge(prefix + "worker_state", "Worker state");
  sm.last_file_processed_timestamp = metrics_registry_->RegisterGauge(
      prefix + "last_file_processed_timestamp_seconds",
      "Last processed timestamp");
  sm.duration_avg = metrics_registry_->RegisterGauge(
      prefix + "processing_duration_avg_seconds", "Avg duration");
  sm.duration_hist = metrics_registry_->RegisterHistogram(
      prefix + "processing_duration_seconds", "Processing duration",
      {0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 30.0, 60.0, 120.0, 300.0});

  source_metrics_cache_.emplace(source_name, sm);
  return sm;
}

}  // namespace stc


================================================
FILE: src/application/master.hpp
================================================
/**
 * @file master.hpp
 * @brief Оркестратор рабочих потоков и менеджер жизненного цикла источников.
 * @version 4.0.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <memory>
#include <mutex>
#include <unordered_map>
#include <vector>

#include "../domain/DTO/metrics_descriptors.hpp"
#include "../domain/FilterListManager.hpp"
#include "../domain/application_configuration.hpp"
#include "stc/logger/ilogger.hpp"
#include "stc/metrics/imetrics_registry.hpp"
#include "workercontainer.hpp"

namespace stc {

/**
 * @class Master
 * @brief Управляет созданием, перезагрузкой и мониторингом пула воркеров.
 */
class Master {
 public:
  /**
   * @brief Состояние жизненного цикла оркестратора.
   */
  enum class State { 
    STOPPED,    //< Оркестратор остановлен.
    STARTING,   //< Идет процесс запуска воркеров.
    RUNNING,    //< Оркестратор работает в штатном режиме.
    RELOADING,  //< Идет процесс транзакционной перезагрузки.
    FATAL       //< Состояние фатальной ошибки.
  };

  /**
   * @brief Конструктор мастера с инъекцией бизнес-зависимостей.
   *
   * @param[in] logger Диспетчер логирования.
   * @param[in] registry Реестр метрик.
   * @param[in] global_metrics Дескрипторы общих метрик сервиса.
   * @param[in] filter_list_manager Менеджер списков фильтрации.
   * @throw std::invalid_argument Если registry или filter_list_manager
   *        равны nullptr.
   */
  Master(std::shared_ptr<stc::logger::ILogger> logger,
         std::shared_ptr<stc::metrics::IMetricsRegistry> registry,
         GlobalMetricsDescriptors global_metrics,
         std::shared_ptr<FilterListManager> filter_list_manager);
  
  /// @brief Деструктор. Останавливает все воркеры.
  ~Master();

  /**
   * @brief Запускает воркеры на основе собранной конфигурации.
   *
   * @param[in] config Строгий DTO конфигурации.
   * @return bool Флаг успешности инициации запуска.
   * @retval true Запуск прошел успешно, состояние переведено в RUNNING.
   * @retval false Оркестратор уже запущен или произошла ошибка создания.
   */
  bool start(const ApplicationConfiguration& config);

  /// @brief Останавливает все воркеры и освобождает ресурсы.
  void stop() noexcept;

  /**
   * @brief Атомарно перезагружает воркеры с новой конфигурацией.
   *
   * @param[in] new_config Новый строгий DTO конфигурации.
   */
  void reload(const ApplicationConfiguration& new_config);

  /// @brief Проверяет здоровье воркеров и перезапускает упавшие.
  void healthCheck();

  /**
   * @brief Возвращает текущее состояние мастера.
   * @return State Текущее состояние оркестратора.
   */
  State getState() const noexcept;

  /** 
   * @brief Возвращает количество активных воркеров.
   * @return size_t Количество воркеров в контейнере.
   */
  size_t getWorkerCount() const;

  /// @brief Перезапускает мониторинг у всех активных воркеров.
  void restartAllMonitoring();

 private:
  /**
   * @brief Создает и запускает воркеры для указанных источников.
   *
   * @param[in] sources Вектор конфигураций источников.
   * @param[out] target Контейнер для сохранения новых воркеров.
   * @private
   */
  void spawnWorkers(const std::vector<SourceConfig>& sources,
                    WorkersContainer& target);

  /**
   * @brief Останавливает воркеры в указанном контейнере.
   *
   * @param[in] target Контейнер с воркерами для остановки.
   * @private
   */
  void terminateWorkers(WorkersContainer& target);

  /**
   * @brief Получает или создает дескрипторы метрик для источника.
   *
   * @param[in] source_name Имя источника.
   * @return SourceMetricsDescriptors Дескрипторы метрик источника.
   * @private
   */
  SourceMetricsDescriptors getOrCreateSourceMetrics(
      const std::string& source_name);

  /// @brief Контейнер активных воркеров.
  WorkersContainer workers_;
  /// @brief Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @brief Реестр метрик.
  std::shared_ptr<stc::metrics::IMetricsRegistry> metrics_registry_;
  /// @brief Дескрипторы общих метрик сервиса.
  GlobalMetricsDescriptors global_metrics_;
  /// @brief Менеджер списков фильтрации.
  std::shared_ptr<FilterListManager> filter_list_manager_;
  /// @brief Кэш дескрипторов детализированных метрик.
  std::unordered_map<std::string, SourceMetricsDescriptors>
      source_metrics_cache_;
  /// @brief Текущее состояние мастера.
  std::atomic<State> state_{State::STOPPED};
};

}  // namespace stc


================================================
FILE: src/application/service_controller.cpp
================================================
/**
 * @file service_controller.cpp
 * @brief Реализация методов ServiceController.
 * @version 4.1.0
 * @date 2026-07-24
 */
#include "service_controller.hpp"

#include <pthread.h>
#include <signal.h>

#include <iostream>

#include "../infrastructure/logging/logger_factory.hpp"
#include "stc/metrics/metrics_registry.hpp"
#include "stc/metrics/prometheus_exporter.hpp"

using namespace std::chrono_literals;

namespace stc {

/** 
 * @brief Путь к PID-файлу по умолчанию.
 * @todo Сделать путь к PID-файлу настраиваемым через конфигурацию
 *        или использовать /tmp/ для локального тестирования.
 */
constexpr const char* kPidFile = "/var/run/xmlfilter.pid";

int ServiceController::Run(int argc, char** argv) {
  try {
    sigset_t mask;
    sigemptyset(&mask);
    sigaddset(&mask, SIGINT);
    sigaddset(&mask, SIGTERM);
    sigaddset(&mask, SIGHUP);
    if (pthread_sigmask(SIG_BLOCK, &mask, nullptr) != 0) {
      std::cerr << "Failed to block signals\n";
      return EXIT_FAILURE;
    }
    CliArguments cli_args = ArgumentParser().Parse(argc, argv);
    pid_file_mgr_ = std::make_unique<PidFileManager>(kPidFile);

    if (cli_args.help_requested) {
      PrintHelp();
      return EXIT_SUCCESS;
    }
    if (cli_args.version_requested) {
      PrintVersion();
      return EXIT_SUCCESS;
    }
    if (cli_args.reload_requested) {
      if (auto pid_opt = pid_file_mgr_->read()) {
        kill(*pid_opt, SIGHUP);
        std::cout << "Reload signal sent (PID " << *pid_opt << ")\n";
        return EXIT_SUCCESS;
      }
      std::cerr << "Service is not running\n";
      return EXIT_FAILURE;
    }

    pid_file_mgr_->write();

    // 1. Сборка конфигурации (Configuration Pipeline)
    config_service_ = std::make_unique<ConfigurationService>();
    ApplicationConfiguration app_config =
        config_service_->BuildConfiguration(cli_args);

    // 2. Инициализация логгера из строгого DTO
    logger_ = LoggerFactory::Create(app_config.loggers);
    logger_->Info("Configuration loaded successfully.");

    // 3. Инициализация метрик
    metrics_registry_ = std::make_shared<stc::metrics::MetricsRegistry>();
    RegisterGlobalMetrics();

    // 4. Инициализация FilterListManager
    filter_list_manager_ = std::make_shared<FilterListManager>(logger_);
    filter_list_manager_->initialize(app_config.global_comparison_list);
    if (global_metrics_.templates_count) {
      global_metrics_.templates_count->Set(
          static_cast<double>(filter_list_manager_->getTotalRecordsCount()));
    }

    // 5. Запуск оркестрации
    Initialize(app_config);

    MainLoop();
    HandleShutdown();

    return EXIT_SUCCESS;
  } catch (const std::exception& e) {
    if (logger_) {
      logger_->Critical(std::string("Fatal error: ") + e.what());
      logger_->Flush();
    } else {
      std::cerr << "Fatal error: " << e.what() << std::endl;
    }
    return EXIT_FAILURE;
  }
}

void ServiceController::RegisterGlobalMetrics() {
  global_metrics_.files_processed = metrics_registry_->RegisterCounter(
      "xml_files_processed_total", "Total processed");
  global_metrics_.files_failed = metrics_registry_->RegisterCounter(
      "xml_files_failed_total", "Total failed");
  global_metrics_.records_processed = metrics_registry_->RegisterCounter(
      "xml_records_processed_total", "Total records");
  global_metrics_.records_matched = metrics_registry_->RegisterCounter(
      "xml_records_matched_total", "Matched records");
  global_metrics_.bytes_processed = metrics_registry_->RegisterCounter(
      "xml_bytes_processed_total", "Total bytes");
  global_metrics_.templates_count = metrics_registry_->RegisterGauge(
      "xml_comparison_templates_count", "Templates count");
  global_metrics_.active_workers = metrics_registry_->RegisterGauge(
      "active_workers_count", "Active workers");
  global_metrics_.duration_avg = metrics_registry_->RegisterGauge(
      "xml_processing_duration_avg_seconds", "Avg duration");
  global_metrics_.duration_hist = metrics_registry_->RegisterHistogram(
      "xml_processing_duration_seconds", "Duration",
      {0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 30.0, 60.0, 120.0, 300.0});
}

void ServiceController::Initialize(const ApplicationConfiguration& config) {
  signal_router_ = std::make_unique<stc::signals::SignalRouter>();

  signal_router_->RegisterHandler(SIGTERM, [this](int) {
    shutdown_requested_.store(true, std::memory_order_release);
    cv_.notify_one();
  });
  signal_router_->RegisterHandler(SIGINT, [this](int) {
    shutdown_requested_.store(true, std::memory_order_release);
    cv_.notify_one();
  });
  signal_router_->RegisterHandler(SIGHUP, [this](int) { HandleSighup(); });

  signal_router_->Start();
  logger_->Info("SignalRouter started successfully.");

  if (config.metrics_port > 0) {
        metrics_server_ = std::make_unique<MetricsHttpServer>(
            config.metrics_port, 
            [this]() { return GetMetricsPayload(); }
        );
        metrics_server_->Start();
        if (logger_) logger_->Info("Metrics HTTP server started on port " + std::to_string(config.metrics_port));
  }

  master_ = std::make_unique<Master>(logger_, metrics_registry_,
                                     global_metrics_, filter_list_manager_);
  master_->start(config);
}

void ServiceController::HandleSighup() {
  try {
    ConfigReloadTransaction tx(*config_service_, logger_);
    ApplicationConfiguration new_config = tx.reload();

    filter_list_manager_->reload();
    if (global_metrics_.templates_count) {
      global_metrics_.templates_count->Set(
          static_cast<double>(filter_list_manager_->getTotalRecordsCount()));
    }

    master_->reload(new_config);
    if (logger_) logger_->Info("SIGHUP: configuration reloaded successfully.");
  } catch (const std::exception& e) {
    if (logger_)
      logger_->Critical("SIGHUP: reload failed: " + std::string(e.what()));
  }
}

void ServiceController::MainLoop() {
  std::unique_lock<std::mutex> lock(mtx_);
  running_ = true;
  while (!shutdown_requested_.load(std::memory_order_acquire)) {
    lock.unlock();
    if (master_) master_->healthCheck();
    lock.lock();
    cv_.wait_for(lock, 500ms, [this] {
      return shutdown_requested_.load(std::memory_order_acquire);
    });
  }
  running_ = false;
}

void ServiceController::HandleShutdown() {
  if (logger_) logger_->Info("HandleShutdown: initiating graceful shutdown...");

  if (metrics_server_) {
        if (logger_) logger_->Info("HandleShutdown: stopping metrics HTTP server...");
        metrics_server_->Stop();
        metrics_server_.reset();
  }

  if (master_) {
    if (logger_)
      logger_->Info("HandleShutdown: stopping master and workers...");
    master_->stop();
    if (logger_) logger_->Info("HandleShutdown: master stopped.");
  }

  if (signal_router_) {
    if (logger_) logger_->Info("HandleShutdown: stopping signal router...");
    signal_router_->Stop();
    if (logger_) logger_->Info("HandleShutdown: signal router stopped.");
  }

  if (pid_file_mgr_) pid_file_mgr_->remove();
  
  if (logger_) {
    logger_->Info("Service shutdown complete.");
    logger_->Flush();
  }
}

std::string ServiceController::GetMetricsPayload() const {
  if (!metrics_registry_) return "";
  return stc::metrics::ExportToPrometheus(*metrics_registry_, "xmlfilter");
}

void ServiceController::PrintHelp() {
  std::cout << "Usage: xmlfilter [options]\n";
}
void ServiceController::PrintVersion() { std::cout << "XML Filter v4.0.0\n"; }

}  // namespace stc


================================================
FILE: src/application/service_controller.hpp
================================================
[Binary file]


================================================
FILE: src/application/worker.cpp
================================================
/**
 * @file worker.cpp
 * @brief Реализация рабочего потока обработки файлов.
 * @version 3.2.0
 * @date 2026-07-24
 */
#include "worker.hpp"

#include <openssl/evp.h>
#include <signal.h>

#include <fstream>
#include <iomanip>
#include <sstream>

#include "../infrastructure/storage/AdapterFactory.hpp"
#include "../infrastructure/system/signal_mask_guard.hpp"
#include "XMLProcessor.hpp"

namespace stc {

std::atomic<int> Worker::instanceCounter_{0};

Worker::Worker(const SourceConfig &config,
               std::shared_ptr<stc::logger::ILogger> logger,
               std::shared_ptr<FilterListManager> filter_list_manager,
               GlobalMetricsDescriptors global_metrics,
               SourceMetricsDescriptors source_metrics)
    : config_(config),
      logger_(std::move(logger)),
      filter_list_manager_(std::move(filter_list_manager)),
      global_metrics_(std::move(global_metrics)),
      source_metrics_(std::move(source_metrics)) {
  int id = instanceCounter_.fetch_add(1, std::memory_order_relaxed);
  workerTag_ = config_.name + "#" + std::to_string(id);
  try {
    AdapterFactory factory;
    adapter_ = factory.createAdapter(config_, logger_);

    if (!adapter_) {
      throw std::runtime_error("Failed to create adapter for type: " +
                               config_.type);
    }

    adapter_->setCallback([this](const std::string &filePath) {
      if (running_ && !paused_) {
        processFile(filePath);
      }
    });

    if (logger_)
      logger_->Info("Worker created for source: " + config_.name +
                    " (type: " + config_.type + "), " + workerTag_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to create worker: " + std::string(e.what()) +
                     ", " + workerTag_);
    throw;
  }
}

Worker::~Worker() {
  try {
    if (logger_) logger_->Debug("Worker destructor called for " + workerTag_);
    stopGracefully();
    if (logger_) logger_->Debug("Worker destroyed, " + workerTag_);
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

void Worker::start() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (running_) {
    if (logger_) logger_->Warning("Worker already running, " + workerTag_);
    return;
  }
  try {
    validatePaths();
    adapter_->connect();
    if (!adapter_->isConnected()) {
      throw std::runtime_error("Failed to connect to storage");
    }
    adapter_->startMonitoring();
    running_ = true;
    paused_ = false;
    start_time_ = std::chrono::steady_clock::now();
    worker_thread_ = std::thread(&Worker::run, this);
    if (logger_)
      logger_->Info("Worker started monitoring: " + config_.path + ", " +
                    workerTag_);
  } catch (const std::exception &e) {
    running_ = false;
    if (logger_)
      logger_->Error("Failed to start worker: " + std::string(e.what()) + ", " +
                     workerTag_);
    throw;
  }
}

void Worker::stop() {
  {
    std::lock_guard<std::mutex> lock(state_mutex_);
    if (!running_) return;
    running_ = false;
    paused_ = false;
  } 

  cv_.notify_all();

  if (adapter_) {
    adapter_->stopMonitoring();
    adapter_->disconnect();
  }
  if (worker_thread_.joinable()) {
    worker_thread_.join();
  }
  if (logger_) logger_->Info("Worker stopped, " + workerTag_);
}

void Worker::pause() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!running_ || paused_) return;
  paused_ = true;
  if (logger_) logger_->Info("Worker paused, " + workerTag_);
}

void Worker::resume() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!running_ || !paused_) return;
  paused_ = false;
  cv_.notify_all();
  if (logger_) logger_->Info("Worker resumed, " + workerTag_);
}

void Worker::restart() {
  if (logger_) logger_->Info("Restarting worker, " + workerTag_);
  stop();
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
  start();
}

void Worker::stopGracefully() {
  if (logger_) logger_->Debug("Worker::stopGracefully() ENTER " + workerTag_);
  if (!running_) return;
  while (processing_) {
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
  }
  stop();
  if (logger_) logger_->Debug("Worker::stopGracefully() EXIT " + workerTag_);
}

bool Worker::isAlive() const noexcept {
  return running_.load(std::memory_order_relaxed);
}
bool Worker::isPaused() const noexcept {
  return paused_.load(std::memory_order_relaxed);
}
const SourceConfig &Worker::getConfig() const noexcept { return config_; }

void Worker::run() {
  try {
    while (running_) {
      std::unique_lock<std::mutex> lock(state_mutex_);
      if (paused_) {
        cv_.wait(lock, [this] { return !paused_ || !running_; });
        continue;
      }

      cv_.wait_for(lock, std::chrono::seconds(config_.check_interval), [this] {
        return !running_.load(std::memory_order_acquire);
      });

      if (!running_) {
        break;
      }
      lock.unlock();
      if (std::chrono::steady_clock::now() - start_time_ >
          std::chrono::minutes(1)) {
        if (logger_)
          logger_->Debug("Worker stats - Avg duration: " +
                         std::to_string(avg_duration_.load()) + "s, " +
                         workerTag_);
      }
    }
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Worker crashed: " + std::string(e.what()) + ", " +
                     workerTag_);
    running_ = false;
  }
}

void Worker::processFile(const std::string &filePath) {
    if (!running_ || paused_) return;

    processing_ = true;
    if (source_metrics_.worker_state) source_metrics_.worker_state->Set(1.0);

    auto start_time = std::chrono::steady_clock::now();

    try {
        if (logger_)
            logger_->Debug("Processing file: " + filePath + ", " + workerTag_);

        if (!fs::exists(filePath)) {
            throw std::runtime_error("File not found: " + filePath);
        }

        std::string fileHash = getFileHash(filePath);
        fs::path inputFile(filePath);
        std::string filename = inputFile.filename().string();

        ProcessingResult result;

        if (config_.filtering_enabled) {
            XMLProcessor processor(config_, logger_, filter_list_manager_);
            result = processor.process(filePath);

            if (!result.success) {
                if (source_metrics_.files_failed)
                    source_metrics_.files_failed->Increment(1.0);
                if (global_metrics_.files_failed)
                    global_metrics_.files_failed->Increment(1.0);

                if (result.error_type == ProcessingResult::ErrorType::WRITE) {
                    if (source_metrics_.files_failed_write)
                        source_metrics_.files_failed_write->Increment(1.0);
                } else {
                    if (source_metrics_.files_failed_parse)
                        source_metrics_.files_failed_parse->Increment(1.0);
                }

                handleFileError(filePath, "XML processing failed");
                processing_ = false;
                if (source_metrics_.worker_state)
                    source_metrics_.worker_state->Set(0.0);
                return;
            }

            if (result.bypass) {
                // Режим bypass: перемещаем исходный файл в processed без изменений
                std::string dst = (fs::path(config_.processed_dir) / filename).string();
                moveToProcessed(filePath, dst);

                // Метрики для режима bypass
                if (source_metrics_.files_processed)
                    source_metrics_.files_processed->Increment(1.0);
                if (global_metrics_.files_processed)
                    global_metrics_.files_processed->Increment(1.0);
                if (source_metrics_.bytes_processed)
                    source_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
                if (global_metrics_.bytes_processed)
                    global_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
            } else {
                // Режим фильтрации: результат уже записан в processed и, возможно, в excluded.
                // Исходный файл удаляется, чтобы не перезаписывать результат.
                std::error_code ec;
                fs::remove(filePath, ec);
                if (ec && logger_) {
                    logger_->Warning("Failed to remove source file after filtering: " +
                                     filePath + ", error: " + ec.message() + ", " + workerTag_);
                }

                // Метрики для режима фильтрации
                if (source_metrics_.files_processed)
                    source_metrics_.files_processed->Increment(1.0);
                if (global_metrics_.files_processed)
                    global_metrics_.files_processed->Increment(1.0);

                if (source_metrics_.records_processed)
                    source_metrics_.records_processed->Increment(
                        static_cast<double>(result.records_processed));
                if (global_metrics_.records_processed)
                    global_metrics_.records_processed->Increment(
                        static_cast<double>(result.records_processed));

                if (source_metrics_.records_matched)
                    source_metrics_.records_matched->Increment(
                        static_cast<double>(result.records_matched));
                if (global_metrics_.records_matched)
                    global_metrics_.records_matched->Increment(
                        static_cast<double>(result.records_matched));

                if (source_metrics_.bytes_processed)
                    source_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
                if (global_metrics_.bytes_processed)
                    global_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
            }
        } else {
            // Режим без фильтрации: исходный файл перемещается в processed
            std::string dst = (fs::path(config_.processed_dir) / filename).string();
            moveToProcessed(filePath, dst);

            if (source_metrics_.files_processed)
                source_metrics_.files_processed->Increment(1.0);
            if (global_metrics_.files_processed)
                global_metrics_.files_processed->Increment(1.0);

            result.success = true;
            try {
                result.bytes_processed = fs::file_size(filePath);
            } catch (...) {
                result.bytes_processed = 0;
            }

            if (source_metrics_.bytes_processed)
                source_metrics_.bytes_processed->Increment(
                    static_cast<double>(result.bytes_processed));
            if (global_metrics_.bytes_processed)
                global_metrics_.bytes_processed->Increment(
                    static_cast<double>(result.bytes_processed));
        }

        auto end_time = std::chrono::steady_clock::now();
        double duration = std::chrono::duration<double>(end_time - start_time).count();

        if (source_metrics_.duration_hist)
            source_metrics_.duration_hist->Observe(duration);
        if (global_metrics_.duration_hist)
            global_metrics_.duration_hist->Observe(duration);

        updateAverageDuration(duration);

        auto now = std::chrono::system_clock::now();
        double unix_timestamp = static_cast<double>(
            std::chrono::duration_cast<std::chrono::seconds>(now.time_since_epoch()).count());

        if (source_metrics_.last_file_processed_timestamp) {
            source_metrics_.last_file_processed_timestamp->Set(unix_timestamp);
        }

        if (logger_)
            logger_->Info("Successfully processed file: " + filePath +
                          " (hash: " + fileHash.substr(0, 8) + "...) in " +
                          std::to_string(duration) + "s, " + workerTag_);

    } catch (const std::exception &e) {
        if (source_metrics_.files_failed)
            source_metrics_.files_failed->Increment(1.0);
        if (global_metrics_.files_failed)
            global_metrics_.files_failed->Increment(1.0);
        if (source_metrics_.files_failed_parse)
            source_metrics_.files_failed_parse->Increment(1.0);

        handleFileError(filePath, e.what());

        auto end_time = std::chrono::steady_clock::now();
        double duration = std::chrono::duration<double>(end_time - start_time).count();

        if (source_metrics_.duration_hist)
            source_metrics_.duration_hist->Observe(duration);
        if (global_metrics_.duration_hist)
            global_metrics_.duration_hist->Observe(duration);

        updateAverageDuration(duration);
    }

    processing_ = false;
    if (source_metrics_.worker_state) source_metrics_.worker_state->Set(0.0);
}

void Worker::validatePaths() const {
  std::vector<std::string> paths = {config_.processed_dir, config_.bad_dir,
                                    config_.excluded_dir};
  for (const auto &path : paths) {
    if (!path.empty() && !fs::exists(path)) {
      try {
        fs::create_directories(path);
        if (logger_)
          logger_->Info("Created directory: " + path + ", " + workerTag_);
      } catch (const fs::filesystem_error &e) {
        throw std::runtime_error("Cannot create directory " + path + ": " +
                                 e.what());
      }
    }
  }
}

std::string Worker::getFileHash(const std::string &filePath) const {
  std::ifstream file(filePath, std::ios::binary);
  if (!file)
    throw std::runtime_error("Cannot open file for hashing: " + filePath);

  EVP_MD_CTX *mdctx = EVP_MD_CTX_new();
  if (!mdctx) throw std::runtime_error("Failed to create EVP context");

  const EVP_MD *md = EVP_sha256();
  const size_t hash_size = EVP_MD_size(md);

  if (EVP_DigestInit_ex(mdctx, md, nullptr) != 1) {
    EVP_MD_CTX_free(mdctx);
    throw std::runtime_error("Failed to initialize SHA256 digest");
  }

  char buffer[8192];
  while (file.read(buffer, sizeof(buffer)) || file.gcount() > 0) {
    if (EVP_DigestUpdate(mdctx, buffer, file.gcount()) != 1) {
      EVP_MD_CTX_free(mdctx);
      throw std::runtime_error("Failed to update SHA256 digest");
    }
  }

  unsigned char hash[EVP_MAX_MD_SIZE];
  unsigned int len = 0;
  if (EVP_DigestFinal_ex(mdctx, hash, &len) != 1) {
    EVP_MD_CTX_free(mdctx);
    throw std::runtime_error("Failed to finalize SHA256 digest");
  }
  EVP_MD_CTX_free(mdctx);

  if (len != hash_size)
    throw std::runtime_error("Invalid SHA256 digest length");

  std::stringstream ss;
  ss << std::hex << std::setfill('0');
  for (unsigned int i = 0; i < len; i++) {
    ss << std::setw(2) << static_cast<unsigned>(hash[i]);
  }
  return ss.str();
}

std::string Worker::getFilteredFilePath(const std::string &originalPath) const {
  fs::path inputFile(originalPath);
  std::string filename = inputFile.filename().string();
  std::string filteredName = config_.getFilteredFileName(filename);
  return (fs::path(config_.processed_dir) / filteredName).string();
}

void Worker::moveToProcessed(const std::string &filePath,
                             const std::string &processedPath) {
  try {
    fs::path dir = fs::path(processedPath).parent_path();
    if (!fs::exists(dir)) {
      fs::create_directories(dir);
      if (logger_) logger_->Info("Created directory: " + dir.string());
    }
    if (fs::equivalent(fs::path(filePath).root_path(), dir.root_path())) {
      fs::rename(filePath, processedPath);
    } else {
      fs::copy_file(filePath, processedPath,
                    fs::copy_options::overwrite_existing);
      fs::remove(filePath);
    }
    if (logger_)
      logger_->Debug("Moved file from " + filePath + " to " + processedPath +
                     ", " + workerTag_);
  } catch (const fs::filesystem_error &e) {
    throw std::runtime_error("Failed to move file to processed directory: " +
                             std::string(e.what()));
  }
}

void Worker::handleFileError(const std::string &filePath,
                             const std::string &error) {
  try {
    if (!config_.bad_dir.empty()) {
      fs::path inputFile(filePath);
      std::string filename = inputFile.filename().string();
      std::string badPath = (fs::path(config_.bad_dir) / filename).string();
      if (!fs::exists(config_.bad_dir)) fs::create_directories(config_.bad_dir);

      if (fs::equivalent(fs::path(filePath).root_path(),
                         fs::path(config_.bad_dir).root_path())) {
        fs::rename(filePath, badPath);
      } else {
        fs::copy_file(filePath, badPath, fs::copy_options::overwrite_existing);
        fs::remove(filePath);
      }
      if (logger_)
        logger_->Warning("Moved failed file to bad directory: " + badPath +
                         ", " + workerTag_);
    }
    if (logger_)
      logger_->Error("Failed to process file " + filePath + ": " + error +
                     ", " + workerTag_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to handle file error: " + std::string(e.what()) +
                     ", " + workerTag_);
  }
}

void Worker::restartMonitoring() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!adapter_) {
    if (logger_)
      logger_->Warning("Worker " + config_.name +
                       " has no adapter to restart, " + workerTag_);
    return;
  }
  try {
    if (running_) {
      adapter_->stopMonitoring();
      if (logger_)
        logger_->Debug("Worker " + config_.name + " monitoring stopped, " +
                       workerTag_);
      adapter_->startMonitoring();
      if (logger_)
        logger_->Info("Worker " + config_.name + " monitoring restarted, " +
                      workerTag_);
    } else {
      if (logger_)
        logger_->Warning("Worker " + config_.name +
                         " is not running, cannot restart monitoring, " +
                         workerTag_);
    }
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to restart monitoring for worker " + config_.name +
                     ": " + std::string(e.what()) + ", " + workerTag_);
    throw;
  }
}

void Worker::updateAverageDuration(double duration) {
  uint64_t n = file_count_.fetch_add(1, std::memory_order_relaxed) + 1;
  double old_avg = avg_duration_.load(std::memory_order_relaxed);
  double new_avg = old_avg + (duration - old_avg) / static_cast<double>(n);
  avg_duration_.store(new_avg, std::memory_order_relaxed);
  if (global_metrics_.duration_avg) global_metrics_.duration_avg->Set(new_avg);
  if (source_metrics_.duration_avg) source_metrics_.duration_avg->Set(new_avg);
}

}  // namespace stc


================================================
FILE: src/application/worker.hpp
================================================
/**
 * @file worker.hpp
 * @brief Рабочий поток обработки файлов из одного источника.
 * @version 3.2.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <chrono>
#include <condition_variable>
#include <filesystem>
#include <memory>
#include <mutex>
#include <string>
#include <thread>

#include "../domain/DTO/metrics_descriptors.hpp"
#include "../domain/FilterListManager.hpp"
#include "../domain/ports/Ifilestorage.hpp"
#include "../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace fs = std::filesystem;

namespace stc {

/**
 * @class Worker
 * @brief Инкапсулирует цикл мониторинга и обработки файлов.
 */
class Worker {
 public:
  /**
   * @brief Конструктор Worker с инъекцией зависимостей.
   *
   * @param[in] config Параметры источника данных.
   * @param[in] logger Диспетчер логирования.
   * @param[in] filter_list_manager Менеджер списков фильтрации.
   * @param[in] global_metrics Дескрипторы общих метрик.
   * @param[in] source_metrics Дескрипторы метрик источника.
   * @throw std::runtime_error При ошибке создания адаптера.
   */
  Worker(const SourceConfig &config,
         std::shared_ptr<stc::logger::ILogger> logger,
         std::shared_ptr<FilterListManager> filter_list_manager,
         GlobalMetricsDescriptors global_metrics,
         SourceMetricsDescriptors source_metrics);

  /// @brief Деструктор. Останавливает поток и освобождает ресурсы.
  ~Worker();

  /// @brief Запускает поток и мониторинг файлового хранилища.
  void start();

  /// @brief Останавливает поток и мониторинг.
  void stop();

  /// @brief Приостанавливает обработку новых файлов.
  void pause();

  /// @brief Возобновляет обработку файлов.
  void resume();

  /// @brief Полностью перезапускает воркер.
  void restart();

  /// @brief Останавливает воркер, ожидая завершения текущей обработки файла.
  void stopGracefully();

  /**
   * @brief Проверяет, активен ли поток воркера.
   * @return bool True, если поток активен.
   */
  bool isAlive() const noexcept;

  /**
   * @brief Проверяет, находится ли воркер на паузе.
   * @return bool True, если воркер на паузе.
   */
  bool isPaused() const noexcept;

  /**
   * @brief Возвращает конфигурацию источника.
   * @return const SourceConfig& Константная ссылка на конфиг.
   */
  const SourceConfig &getConfig() const noexcept;

  /// @brief Перезапускает только подсистему мониторинга адаптера.
  void restartMonitoring();

 private:
  /// @brief Основной цикл потока воркера.
  void run();

  /**
   * @brief Обрабатывает обнаруженный файл.
   *
   * @param[in] filePath Абсолютный путь к файлу.
   * @private
   */
  void processFile(const std::string &filePath);

  /// @brief Проверяет и создает необходимые директории.
  void validatePaths() const;

  /**
   * @brief Вычисляет SHA-256 хэш файла.
   *
   * @param[in] filePath Путь к файлу.
   * @return std::string Hex-представление хэша.
   * @private
   */
  std::string getFileHash(const std::string &filePath) const;

  /**
   * @brief Формирует путь для перемещения файла.
   *
   * @param[in] originalPath Исходный путь.
   * @return std::string Целевой путь.
   * @private
   */
  std::string getFilteredFilePath(const std::string &originalPath) const;

  /**
   * @brief Перемещает файл в директорию обработанных.
   *
   * @param[in] filePath Исходный путь.
   * @param[in] processedPath Целевой путь.
   * @private
   */
  void moveToProcessed(const std::string &filePath,
                       const std::string &processedPath);

  /**
   * @brief Перемещает файл в директорию ошибок.
   *
   * @param[in] filePath Исходный путь.
   * @param[in] error Текст ошибки.
   * @private
   */
  void handleFileError(const std::string &filePath, const std::string &error);

  /**
   * @brief Обновляет скользящее среднее время обработки.
   *
   * @param[in] duration Длительность в секундах.
   * @private
   */
  void updateAverageDuration(double duration);

  /// @brief Конфигурация источника.
  SourceConfig config_;
  /// @brief Уникальный тег воркера для логирования.
  std::string workerTag_;
  /// @brief Глобальный счетчик экземпляров воркеров.
  static std::atomic<int> instanceCounter_;
  /// @brief Полиморфный адаптер файлового хранилища.
  std::unique_ptr<IFileStorage> adapter_;
  /// @brief Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @brief Менеджер списков фильтрации.
  std::shared_ptr<FilterListManager> filter_list_manager_;
  /// @brief Дескрипторы общих метрик сервиса.
  GlobalMetricsDescriptors global_metrics_;
  /// @brief Дескрипторы детализированных метрик источника.
  SourceMetricsDescriptors source_metrics_;
  /// @brief Флаг активности потока.
  std::atomic<bool> running_{false};
  /// @brief Флаг паузы.
  std::atomic<bool> paused_{false};
  /// @brief Флаг текущей обработки файла.
  std::atomic<bool> processing_{false};
  /// @brief Поток выполнения.
  std::thread worker_thread_;
  /// @brief Мьютекс для синхронизации состояния.
  mutable std::mutex state_mutex_;
  /// @brief Условная переменная для паузы/остановки.
  std::condition_variable cv_;
  /// @brief Время старта воркера.
  std::chrono::steady_clock::time_point start_time_;
  /// @brief Счётчик обработанных файлов.
  std::atomic<uint64_t> file_count_{0};
  /// @brief Текущее скользящее среднее время обработки.
  std::atomic<double> avg_duration_{0.0};
};

}  // namespace stc


================================================
FILE: src/application/workercontainer.hpp
================================================
/**
 * @file workercontainer.hpp
 * @brief Потокобезопасный контейнер для управления пулом воркеров.
 * @version 2.0.0
 * @date 2026-07-17
 */
#pragma once

#include <memory>
#include <mutex>
#include <vector>

#include "worker.hpp"

namespace stc {

/**
 * @class WorkersContainer
 * @brief Обеспечивает потокобезопасный доступ к вектору рабочих потоков.
 */
class WorkersContainer {
 public:
  /**
   * @brief Выполняет произвольную операцию с внутренним вектором.
   *
   * @param[in] func Функтор, принимающий ссылку на вектор воркеров.
   */
  template <typename Func>
  void access(Func &&func) {
    std::lock_guard<std::mutex> lock(mutex_);
    func(workers_);
  }

  /**
   * @brief Возвращает текущий размер контейнера воркеров.
   *
   * @return size_t Число элементов в контейнере.
   */
  size_t size() const {
    std::lock_guard<std::mutex> lock(mutex_);
    return workers_.size();
  }

  /**
   * @brief Атомарно заменяет содержимое двух контейнеров.
   *
   * @param[in,out] other Контейнер, с которым будет выполнен обмен.
   */
  void swap(WorkersContainer &other) {
    std::unique_lock<std::mutex> lock1(mutex_, std::defer_lock);
    std::unique_lock<std::mutex> lock2(other.mutex_, std::defer_lock);
    std::lock(lock1, lock2);
    std::swap(workers_, other.workers_);
  }

 private:
  /// @brief Мьютекс для защиты доступа к внутреннему вектору.
  mutable std::mutex mutex_;

  /// @brief Вектор умных указателей на объекты Worker.
  std::vector<std::unique_ptr<Worker>> workers_;
};

}  // namespace stc


================================================
FILE: src/application/XMLProcessor.cpp
================================================
/**
@file XMLProcessor.cpp
@brief Реализация потокового процессора для обработки, фильтрации и сохранения
результатов XML-файлов с поддержкой иерархических групп.
@version 5.0.0
@date 2026-09-27
*/
#include "XMLProcessor.hpp"
#include <algorithm>
#include <cctype>
#include <cstdio>
#include <filesystem>
#include <stdexcept>

namespace fs = std::filesystem;

namespace stc {

XMLProcessor::XMLProcessor(const SourceConfig& config,
                           std::shared_ptr<stc::logger::ILogger> logger,
                           std::shared_ptr<FilterListManager> filter_list_manager)
    : config_(config),
      logger_(std::move(logger)),
      filter_list_manager_(std::move(filter_list_manager)) {
    if (!filter_list_manager_) {
        throw std::invalid_argument("FilterListManager cannot be null");
    }
}

ProcessingResult XMLProcessor::process(const std::string& xmlPath) {
    ProcessingResult result;

    try {
        result.bytes_processed = fs::file_size(xmlPath);
    } catch (const fs::filesystem_error& e) {
        if (logger_) {
            logger_->Warning("Failed to get file size: " + std::string(e.what()));
        }
        result.bytes_processed = 0;
    }

    try {
        streamingProcess(xmlPath, result);
        result.success = true;

        if (logger_) {
            logger_->Info("XML streaming processing completed: " + xmlPath);
        }
    } catch (const std::exception& e) {
        if (logger_) {
            logger_->Error("XMLProcessor error: " + std::string(e.what()));
        }
        result.success = false;

        if (result.error_type == ProcessingResult::ErrorType::NONE) {
            result.error_type = ProcessingResult::ErrorType::PARSE;
        }
    }

    return result;
}

bool XMLProcessor::isBypassMode() const {
    for (const auto& criterion : config_.xml_filter.criteria) {
        if (criterion.required) {
            return false;
        }
    }
    return true;
}

bool XMLProcessor::extractRootInfo(xmlTextReaderPtr reader,
                                   RootInfo& root_info) {
    int ret = xmlTextReaderRead(reader);
    while (ret == 1) {
        int type = xmlTextReaderNodeType(reader);
        if (type == XML_READER_TYPE_ELEMENT) {
            const xmlChar* name = xmlTextReaderConstName(reader);
            if (name) {
                root_info.name = reinterpret_cast<const char*>(name);
            }

            const xmlChar* nsUri = xmlTextReaderConstNamespaceUri(reader);
            if (nsUri) {
                root_info.namespace_uri = reinterpret_cast<const char*>(nsUri);
            }

            const xmlChar* nsPrefix = xmlTextReaderConstPrefix(reader);
            if (nsPrefix) {
                root_info.namespace_prefix = reinterpret_cast<const char*>(nsPrefix);
            }

            if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
                do {
                    const xmlChar* attrName = xmlTextReaderConstName(reader);
                    const xmlChar* attrValue = xmlTextReaderConstValue(reader);

                    if (attrName && attrValue) {
                        std::string aname = reinterpret_cast<const char*>(attrName);
                        std::string avalue = reinterpret_cast<const char*>(attrValue);

                        if (aname == "xmlns") {
                            root_info.namespace_declarations.push_back({"", avalue});
                        } else if (aname.starts_with("xmlns:")) {
                            std::string prefix = aname.substr(6);
                            root_info.namespace_declarations.push_back({prefix, avalue});
                        } else {
                            root_info.attributes.push_back({aname, avalue});
                        }
                    }
                } while (xmlTextReaderMoveToNextAttribute(reader) == 1);

                xmlTextReaderMoveToElement(reader);
            }

            return true;
        }
        ret = xmlTextReaderRead(reader);
    }

    return false;
}

bool XMLProcessor::isObject(xmlTextReaderPtr reader) const {
    int type = xmlTextReaderNodeType(reader);
    if (type != XML_READER_TYPE_ELEMENT) {
        return false;
    }

    const xmlChar* localName = xmlTextReaderConstLocalName(reader);
    if (!localName) {
        return false;
    }

    std::string local = reinterpret_cast<const char*>(localName);

    if (local != config_.xml_filter.object_name) {
        return false;
    }

    if (config_.xml_filter.object_namespace_uri.empty()) {
        return true;
    }

    const xmlChar* nsUri = xmlTextReaderConstNamespaceUri(reader);
    if (!nsUri) {
        return false;
    }

    std::string uri = reinterpret_cast<const char*>(nsUri);
    return uri == config_.xml_filter.object_namespace_uri;
}

std::string XMLProcessor::normalizeValue(const std::string& value) {
    return FilterListManager::normalizeValue(value);
}

std::string XMLProcessor::getTempFilePath(const std::string& filename,
                                          const std::string& prefix) const {
    std::string tempDir = config_.temp_dir;
    if (tempDir.empty()) {
        tempDir = "/var/xmlfilter/temp";
    }

    std::error_code ec;
    fs::create_directories(tempDir, ec);

    std::string tempPath = (fs::path(tempDir) / (prefix + "_" + filename)).string();
    return tempPath;
}

void XMLProcessor::cleanupTempFiles(const std::vector<std::string>& paths) const {
    for (const auto& path : paths) {
        std::error_code ec;
        fs::remove(path, ec);
    }
}

void XMLProcessor::extractObjectPropertiesFromNode(xmlNodePtr node,
                                                   ObjectInfo& obj_info) const {
    if (!node) {
        return;
    }

    // Извлекаем атрибуты объекта (с префиксом "@")
    for (xmlAttrPtr attr = node->properties; attr; attr = attr->next) {
        if (attr->children && attr->children->content) {
            std::string aname = reinterpret_cast<const char*>(attr->name);
            std::string avalue =
                reinterpret_cast<const char*>(attr->children->content);
            obj_info.properties.push_back({"@" + aname, avalue});
        }
    }

    // Обходим дочерние элементы объекта
    for (xmlNodePtr child = node->children; child; child = child->next) {
        if (child->type == XML_ELEMENT_NODE) {
            std::string childName = reinterpret_cast<const char*>(child->name);

            // Извлекаем атрибуты дочернего элемента
            for (xmlAttrPtr attr = child->properties; attr; attr = attr->next) {
                if (attr->children && attr->children->content) {
                    std::string aname =
                        reinterpret_cast<const char*>(attr->name);
                    std::string avalue =
                        reinterpret_cast<const char*>(attr->children->content);
                    obj_info.properties.push_back(
                        {childName + "/@" + aname, avalue});
                }
            }

            // Проверяем наличие CDATA внутри дочернего элемента
            bool hasCdata = false;
            for (xmlNodePtr subchild = child->children; subchild;
                 subchild = subchild->next) {
                if (subchild->type == XML_CDATA_SECTION_NODE) {
                    hasCdata = true;
                    obj_info.has_cdata = true;
                    break;
                }
            }

            // Извлекаем текстовое содержимое дочернего элемента
            if (!hasCdata) {
                for (xmlNodePtr subchild = child->children; subchild;
                     subchild = subchild->next) {
                    if (subchild->type == XML_TEXT_NODE && subchild->content) {
                        std::string value =
                            reinterpret_cast<const char*>(subchild->content);
                        obj_info.properties.push_back({childName, value});
                    }
                }
            }
        }
    }
}

void XMLProcessor::extractGroupProperties(xmlTextReaderPtr reader,
                                          GroupBuffer& group) const {
    // Извлекаем атрибуты группы
    if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
        do {
            const xmlChar* attrName = xmlTextReaderConstName(reader);
            const xmlChar* attrValue = xmlTextReaderConstValue(reader);
            if (attrName && attrValue) {
                std::string aname = reinterpret_cast<const char*>(attrName);
                std::string avalue = reinterpret_cast<const char*>(attrValue);
                group.properties.push_back({"@" + aname, avalue});
            }
        } while (xmlTextReaderMoveToNextAttribute(reader) == 1);
        xmlTextReaderMoveToElement(reader);
    }
}

bool XMLProcessor::evaluateObject(const ObjectInfo& obj_info,
                                  const GroupStack& groupStack) const {
    std::vector<bool> activeResults;
    bool hasActiveCriterion = false;

    for (const auto& criterion : config_.xml_filter.criteria) {
        if (!criterion.required) {
            continue;
        }

        hasActiveCriterion = true;

        std::string value = extractPropertyValue(obj_info, groupStack, criterion);

        bool matched = false;
        try {
            matched = filter_list_manager_->contains(criterion.csv_column, value);
        } catch (const std::invalid_argument&) {
            matched = false;
        }

        activeResults.push_back(matched);
    }

    if (!hasActiveCriterion) {
        return false;
    }

    return applyLogic(activeResults);
}

std::string XMLProcessor::extractPropertyValue(
    const ObjectInfo& obj_info,
    const GroupStack& groupStack,
    const SourceConfig::XmlFilterCriterion& criterion) const {
    std::string path = criterion.path;

    // Проверяем, является ли путь свойством группы
    if (path.starts_with("ancestor::")) {
        path = path.substr(10);  // Удаляем префикс "ancestor::"
    }

    size_t slashPos = path.find('/');
    if (slashPos != std::string::npos) {
        std::string firstPart = path.substr(0, slashPos);
        std::string propertyPath = path.substr(slashPos + 1);

        // Проверяем, является ли первая часть именем группы в стеке
        for (auto it = groupStack.rbegin(); it != groupStack.rend(); ++it) {
            if (it->name == firstPart) {
                // Это свойство группы: ищем в свойствах группы
                for (const auto& prop : it->properties) {
                    if (prop.name == propertyPath) {
                        return normalizeValue(prop.value);
                    }
                }
                return "";
            }
        }

        // ИСПРАВЛЕНИЕ: если первая часть не является именем группы,
        // это свойство объекта (например, "docNumber/@value")
        for (const auto& prop : obj_info.properties) {
            if (prop.name == path) {
                return normalizeValue(prop.value);
            }
        }
        return "";
    }

    // Свойство объекта без слэша (атрибут объекта или текстовое свойство)
    if (path.starts_with("@")) {
        for (const auto& prop : obj_info.properties) {
            if (prop.name == path) {
                return normalizeValue(prop.value);
            }
        }
        return "";
    }

    // Обычное текстовое свойство объекта
    for (const auto& prop : obj_info.properties) {
        if (prop.name == path) {
            if (obj_info.has_cdata) {
                return "";
            }
            return normalizeValue(prop.value);
        }
    }

    return "";
}

bool XMLProcessor::applyLogic(const std::vector<bool>& results) const {
    if (results.empty()) {
        return false;
    }

    const std::string& op = config_.xml_filter.logic_operator;

    if (op == "AND") {
        return std::all_of(results.begin(), results.end(),
                           [](bool v) { return v; });
    }

    if (op == "OR") {
        return std::any_of(results.begin(), results.end(),
                           [](bool v) { return v; });
    }

    if (op == "MAJORITY") {
        size_t count = std::count(results.begin(), results.end(), true);
        return count > results.size() / 2;
    }

    if (op == "WEIGHTED") {
        double score = 0.0;
        double total = 0.0;
        size_t activeIndex = 0;

        for (const auto& criterion : config_.xml_filter.criteria) {
            if (!criterion.required) continue;

            if (activeIndex < results.size()) {
                total += criterion.weight;
                if (results[activeIndex]) {
                    score += criterion.weight;
                }
                activeIndex++;
            }
        }

        if (total <= 0.0) return false;
        return (score / total) >= config_.xml_filter.threshold;
    }

    return false;
}

std::string XMLProcessor::buildOpeningTag(xmlTextReaderPtr reader) const {
    std::string tag;
    tag.reserve(256);

    const xmlChar* full_name = xmlTextReaderConstName(reader);
    if (!full_name) return "";

    tag += '<';
    tag += reinterpret_cast<const char*>(full_name);

    if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
        do {
            const xmlChar* attr_name = xmlTextReaderConstName(reader);
            const xmlChar* attr_value = xmlTextReaderConstValue(reader);
            if (attr_name && attr_value) {
                tag += ' ';
                tag += reinterpret_cast<const char*>(attr_name);
                tag += "=\"";
                tag += reinterpret_cast<const char*>(attr_value);
                tag += '"';
            }
        } while (xmlTextReaderMoveToNextAttribute(reader) == 1);

        xmlTextReaderMoveToElement(reader);
    }

    tag += '>';
    return tag;
}

void XMLProcessor::writeRootElementWithPlaceholder(FILE* file,
                                                   const RootInfo& root_info,
                                                   size_t& placeholderPosition) const {
    if (!file) return;

    placeholderPosition = 0;

    if (!root_info.xml_declaration.empty()) {
        fprintf(file, "%s\n", root_info.xml_declaration.c_str());
    } else {
        fprintf(file, "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
    }

    std::string rootTag = "<" + root_info.name;

    for (const auto& ns : root_info.namespace_declarations) {
        if (ns.first.empty()) {
            rootTag += " xmlns=\"" + ns.second + "\"";
        } else {
            rootTag += " xmlns:" + ns.first + "=\"" + ns.second + "\"";
        }
    }

    // Определяем имя атрибута счётчика
    std::string counterAttr;
    if (config_.xml_filter.record_count_config.enabled) {
        const std::string& counterPath =
            config_.xml_filter.record_count_config.path;
        if (counterPath.starts_with("@")) {
            counterAttr = counterPath.substr(1);
        }
    }

    bool countWritten = false;
    for (const auto& attr : root_info.attributes) {
        if (!counterAttr.empty() && attr.first == counterAttr) {
            // Записываем заполнитель вместо счётчика
            placeholderPosition = static_cast<size_t>(ftell(file)) +
                                  rootTag.size() + 1 + counterAttr.size() + 2;
            rootTag += " " + counterAttr + "=\"0000000000\"";
            countWritten = true;
        } else {
            rootTag += " " + attr.first + "=\"" + attr.second + "\"";
        }
    }

    if (!countWritten && !counterAttr.empty()) {
        placeholderPosition = static_cast<size_t>(ftell(file)) +
                              rootTag.size() + 1 + counterAttr.size() + 2;
        rootTag += " " + counterAttr + "=\"0000000000\"";
    }

    rootTag += ">\n";
    fwrite(rootTag.c_str(), 1, rootTag.size(), file);
}

void XMLProcessor::writeRootEndTag(FILE* file, const RootInfo& root_info) const {
    if (!file) return;
    fprintf(file, "</%s>\n", root_info.name.c_str());
}

void XMLProcessor::flushGroupsBeforeObject(FILE* file, GroupStack& stack,
                                           bool forExcluded) {
    if (!file) return;

    for (auto& group : stack) {
        bool alreadyWritten = forExcluded ? group.writtenToExcluded
                                          : group.writtenToProcessed;

        if (!alreadyWritten) {
            // Записываем открывающий тег группы
            fwrite(group.openingTag.c_str(), 1, group.openingTag.size(), file);
            fwrite("\n", 1, 1, file);

            // Записываем свойства группы
            for (const auto& prop : group.propertiesXml) {
                fwrite(prop.c_str(), 1, prop.size(), file);
                fwrite("\n", 1, 1, file);
            }

            // Помечаем группу как записанную
            if (forExcluded) {
                group.writtenToExcluded = true;
            } else {
                group.writtenToProcessed = true;
            }
        }
    }
}

void XMLProcessor::flushGroupClosing(FILE* file, GroupBuffer& group) const {
    if (!file) return;

    std::string closingTag = "</" + group.name + ">";
    fwrite(closingTag.c_str(), 1, closingTag.size(), file);
    fwrite("\n", 1, 1, file);
}

void XMLProcessor::updateRecordCountInFile(const std::string& filePath,
                                           int count,
                                           size_t placeholderPosition) const {
    if (placeholderPosition == 0) return;

    FILE* file = fopen(filePath.c_str(), "r+b");
    if (!file) return;

    char buffer[16];
    snprintf(buffer, sizeof(buffer), "%010d", count);

    if (fseek(file, static_cast<long>(placeholderPosition), SEEK_SET) == 0) {
        fwrite(buffer, 1, 10, file);
    }

    fclose(file);
}

void XMLProcessor::streamingProcess(const std::string& xmlPath,
                                    ProcessingResult& result) {
    if (logger_) {
        logger_->Debug("XMLProcessor::streamingProcess: starting single pass for " +
                       xmlPath);
    }

    xmlTextReaderPtr reader = xmlReaderForFile(xmlPath.c_str(), nullptr,
                                               XML_PARSE_NOBLANKS |
                                               XML_PARSE_NONET |
                                               XML_PARSE_HUGE);
    if (!reader) {
        result.error_type = ProcessingResult::ErrorType::PARSE;
        throw std::runtime_error("Failed to open XML file: " + xmlPath);
    }

    if (isBypassMode()) {
        if (logger_) {
            logger_->Debug("XMLProcessor::streamingProcess: bypass mode detected");
        }
        result.bypass = true;
        result.success = true;
        xmlFreeTextReader(reader);
        return;
    }

    RootInfo root_info;
    if (!extractRootInfo(reader, root_info)) {
        xmlFreeTextReader(reader);
        result.error_type = ProcessingResult::ErrorType::PARSE;
        throw std::runtime_error("Failed to extract root info from XML file");
    }

    std::string filename = fs::path(xmlPath).filename().string();
    std::string processedTmpPath = getTempFilePath(filename, "proc");
    std::string excludedTmpPath = getTempFilePath(filename, "excl");

    FILE* processedFile = fopen(processedTmpPath.c_str(), "wb");
    FILE* excludedFile = nullptr;

    if (!config_.excluded_dir.empty()) {
        excludedFile = fopen(excludedTmpPath.c_str(), "wb");
    }

    if (!processedFile) {
        if (excludedFile) fclose(excludedFile);
        xmlFreeTextReader(reader);
        result.error_type = ProcessingResult::ErrorType::WRITE;
        throw std::runtime_error("Failed to open temporary processed file");
    }

    // Записываем корневые элементы с заполнителями для счётчиков
    size_t processedCountPos = 0;
    size_t excludedCountPos = 0;

    writeRootElementWithPlaceholder(processedFile, root_info, processedCountPos);
    if (excludedFile) {
        writeRootElementWithPlaceholder(excludedFile, root_info, excludedCountPos);
    }

    // Инициализируем стек групп
    GroupStack groupStack;

    int totalRecords = 0;
    int matchedRecords = 0;

    try {
        int ret = xmlTextReaderRead(reader);
        while (ret == 1) {
            int type = xmlTextReaderNodeType(reader);

            if (type == XML_READER_TYPE_ELEMENT) {
                bool isEmpty = (xmlTextReaderIsEmptyElement(reader) == 1);

                if (isObject(reader)) {
    totalRecords++;

    if (totalRecords % 1000 == 0) {
        if (logger_) {
            logger_->Debug("Processing progress: " +
                           std::to_string(totalRecords) +
                           " objects processed, groups in stack=" +
                           std::to_string(groupStack.size()));
        }
    }

    bool matched = false;
    xmlChar* outerXml = nullptr;

    if (!isEmpty) {
        outerXml = xmlTextReaderReadOuterXml(reader);
        if (outerXml) {
            // ДИАГНОСТИКА: логируем первые 200 символов объекта
            if (totalRecords <= 3) {
                if (logger_) {
                    std::string preview(reinterpret_cast<const char*>(outerXml));
                    if (preview.size() > 200) preview = preview.substr(0, 200);
                    logger_->Debug("Object " + std::to_string(totalRecords) +
                                   " outerXml preview: " + preview);
                }
            }

            xmlDocPtr objDoc = xmlReadDoc(outerXml, nullptr, nullptr,
                                          XML_PARSE_NOBLANKS |
                                          XML_PARSE_NONET |
                                          XML_PARSE_HUGE);
            if (objDoc) {
                xmlNodePtr objRoot = xmlDocGetRootElement(objDoc);
                if (objRoot) {
                    ObjectInfo obj_info;
                    extractObjectPropertiesFromNode(objRoot, obj_info);

                    // ДИАГНОСТИКА: логируем количество извлечённых свойств
                    if (totalRecords <= 3) {
                        if (logger_) {
                            logger_->Debug("Object " + std::to_string(totalRecords) +
                                           " properties count=" +
                                           std::to_string(obj_info.properties.size()));
                            for (const auto& prop : obj_info.properties) {
                                logger_->Debug("  Property: " + prop.name +
                                               " = " + prop.value);
                            }
                        }
                    }

                    matched = evaluateObject(obj_info, groupStack);

                    // ДИАГНОСТИКА: логируем результат оценки
                    if (totalRecords <= 3) {
                        if (logger_) {
                            logger_->Debug("Object " + std::to_string(totalRecords) +
                                           " matched=" + std::to_string(matched));
                        }
                    }
                } else {
                    if (logger_) {
                        logger_->Warning("Object " + std::to_string(totalRecords) +
                                         " objRoot is nullptr");
                    }
                }
                xmlFreeDoc(objDoc);
            } else {
                if (logger_) {
                    logger_->Warning("Object " + std::to_string(totalRecords) +
                                     " objDoc is nullptr (parse failed)");
                }
            }
        }
    }

    if (matched) {
        matchedRecords++;
        if (excludedFile) {
            flushGroupsBeforeObject(excludedFile, groupStack, true);
            if (outerXml) {
                fwrite(outerXml, 1, xmlStrlen(outerXml), excludedFile);
                fwrite("\n", 1, 1, excludedFile);
            }
        }
    } else {
        flushGroupsBeforeObject(processedFile, groupStack, false);
        if (outerXml) {
            fwrite(outerXml, 1, xmlStrlen(outerXml), processedFile);
            fwrite("\n", 1, 1, processedFile);
        }
    }

    if (outerXml) {
        xmlFree(outerXml);
    }

    ret = xmlTextReaderNext(reader);
    continue;
} else if (isEmpty) {
    xmlChar* outerXml = xmlTextReaderReadOuterXml(reader);
    if (outerXml && !groupStack.empty()) {
        std::string propXml(reinterpret_cast<const char*>(outerXml));

        GroupBuffer& currentGroup = groupStack.back();

        // Если группа записана в processed, записываем свойство в processed
        if (currentGroup.writtenToProcessed) {
            fwrite(propXml.c_str(), 1, propXml.size(), processedFile);
            fwrite("\n", 1, 1, processedFile);
        } else {
            // Группа ещё не записана, добавляем свойство в буфер
            currentGroup.propertiesXml.push_back(propXml);
        }

        // Если группа записана в excluded, записываем свойство в excluded
        if (currentGroup.writtenToExcluded && excludedFile) {
            fwrite(propXml.c_str(), 1, propXml.size(), excludedFile);
            fwrite("\n", 1, 1, excludedFile);
        }

        xmlFree(outerXml);
    } else if (outerXml) {
        xmlFree(outerXml);
    }

    ret = xmlTextReaderNext(reader);
    continue;
} else {
                    // ===== НЕПУСТОЙ ЭЛЕМЕНТ (группа) =====
                    GroupBuffer group;
                    const xmlChar* name = xmlTextReaderConstName(reader);
                    if (name) {
                        group.name = reinterpret_cast<const char*>(name);
                    }
                    group.openingTag = buildOpeningTag(reader);
                    group.writtenToProcessed = false;
                    group.writtenToExcluded = false;

                    extractGroupProperties(reader, group);

                    groupStack.push_back(std::move(group));

                    ret = xmlTextReaderRead(reader);
                    continue;
                }
            } else if (type == XML_READER_TYPE_END_ELEMENT) {
                // ===== ВЫХОД ИЗ ГРУППЫ =====
                if (!groupStack.empty()) {
                    GroupBuffer group = std::move(groupStack.back());
                    groupStack.pop_back();

                    if (group.writtenToProcessed) {
                        flushGroupClosing(processedFile, group);
                    }
                    if (group.writtenToExcluded && excludedFile) {
                        flushGroupClosing(excludedFile, group);
                    }
                }
            }

            ret = xmlTextReaderRead(reader);
        }

        xmlFreeTextReader(reader);

    } catch (const std::exception&) {
        fclose(processedFile);
        if (excludedFile) fclose(excludedFile);
        xmlFreeTextReader(reader);
        throw;
    }

    // Записываем закрывающие теги корневых элементов
    writeRootEndTag(processedFile, root_info);
    if (excludedFile) {
        writeRootEndTag(excludedFile, root_info);
    }

    fclose(processedFile);
    if (excludedFile) fclose(excludedFile);

    int processedCount = totalRecords - matchedRecords;
    int excludedCount = matchedRecords;

    // Обновляем счётчики во временных файлах
    if (processedCountPos > 0) {
        updateRecordCountInFile(processedTmpPath, processedCount,
                                processedCountPos);
    }
    if (excludedFile && excludedCountPos > 0) {
        updateRecordCountInFile(excludedTmpPath, excludedCount,
                                excludedCountPos);
    }

    // Перемещаем временные файлы в целевые директории
    std::string processedDstPath = (fs::path(config_.processed_dir) /
                                    config_.getFilteredFileName(filename)).string();
    std::error_code ec;
    fs::create_directories(config_.processed_dir, ec);
    fs::rename(processedTmpPath, processedDstPath, ec);
    if (ec) {
        result.error_type = ProcessingResult::ErrorType::WRITE;
        throw std::runtime_error("Failed to move processed file: " + ec.message());
    }

    if (excludedFile && excludedCount > 0 && !config_.excluded_dir.empty()) {
        std::string excludedDstPath = (fs::path(config_.excluded_dir) /
                                       config_.getExcludedFileName(filename)).string();
        fs::create_directories(config_.excluded_dir, ec);
        fs::rename(excludedTmpPath, excludedDstPath, ec);
        if (ec) {
            result.error_type = ProcessingResult::ErrorType::WRITE;
            throw std::runtime_error("Failed to move excluded file: " +
                                     ec.message());
        }
    } else if (excludedFile) {
        fs::remove(excludedTmpPath, ec);
    }

    result.success = true;
    result.records_processed = static_cast<size_t>(totalRecords);
    result.records_matched = static_cast<size_t>(matchedRecords);
    result.records_kept = static_cast<size_t>(processedCount);

    if (logger_) {
        logger_->Debug("XMLProcessor::streamingProcess: completed, total=" +
                       std::to_string(totalRecords) + ", matched=" +
                       std::to_string(matchedRecords) + ", kept=" +
                       std::to_string(processedCount));
    }
}

}  // namespace stc


================================================
FILE: src/application/XMLProcessor.hpp
================================================
/**
@file XMLProcessor.hpp
@brief Потоковый процессор для обработки, фильтрации и сохранения результатов
XML-файлов с поддержкой иерархических групп.
@version 5.0.0
@date 2026-09-27
*/
#pragma once
#include <libxml/parser.h>
#include <libxml/tree.h>
#include <libxml/xmlreader.h>
#include <libxml/xmlstring.h>
#include <cstdio>
#include <memory>
#include <string>
#include <vector>
#include "../domain/FilterListManager.hpp"
#include "../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@struct ProcessingResult
@brief Результат обработки XML-файла, содержащий статистику для метрик.
*/
struct ProcessingResult {
    bool success{false};
    bool bypass{false};
    size_t records_processed{0};
    size_t records_matched{0};
    size_t records_kept{0};
    size_t bytes_processed{0};
    enum class ErrorType { NONE, PARSE, WRITE, STRUCTURE };
    ErrorType error_type{ErrorType::NONE};
};

/**
@class XMLProcessor
@brief Выполняет многокритериальную потоковую фильтрацию XML-документов
с поддержкой иерархических групп и ленивой записью.
*/
class XMLProcessor {
public:
    /**
    @brief Конструктор процессора.
    @param[in] config Конфигурация источника данных.
    @param[in] logger Диспетчер логирования.
    @param[in] filter_list_manager Менеджер списков фильтрации.
    @throw std::invalid_argument Если filter_list_manager равен nullptr.
    */
    explicit XMLProcessor(const SourceConfig& config,
                          std::shared_ptr<stc::logger::ILogger> logger,
                          std::shared_ptr<FilterListManager> filter_list_manager);

    /**
    @brief Обрабатывает XML-файл по указанному пути.
    @param[in] xmlPath Путь к входному файлу.
    @return ProcessingResult Структура с результатом и статистикой обработки.
    @throw std::runtime_error При критических ошибках парсинга или записи.
    */
    ProcessingResult process(const std::string& xmlPath);

private:
    /// @private Конфигурация источника данных.
    const SourceConfig& config_;

    /// @private Диспетчер логирования.
    std::shared_ptr<stc::logger::ILogger> logger_;

    /// @private Менеджер списков фильтрации.
    std::shared_ptr<FilterListManager> filter_list_manager_;

    /**
    @struct RootInfo
    @brief Информация о корневом элементе документа.
    */
    struct RootInfo {
        std::string name;
        std::string namespace_uri;
        std::string namespace_prefix;
        std::vector<std::pair<std::string, std::string>> attributes;
        std::vector<std::pair<std::string, std::string>> namespace_declarations;
        std::string xml_declaration;
    };

    /**
    @struct Property
    @brief Свойство объекта или группы.
    */
    struct Property {
        std::string name;
        std::string value;
    };

    /**
    @struct ObjectInfo
    @brief Информация об объекте для оценки критериев.
    */
    struct ObjectInfo {
        std::vector<Property> properties;
        bool has_cdata{false};
    };

    /**
    @struct GroupBuffer
    @brief Буфер для группы в стеке однопроходной обработки.
    */
    struct GroupBuffer {
        /// @private Имя элемента группы.
        std::string name;

        /// @private Открывающий тег группы с атрибутами.
        std::string openingTag;

        /// @private Свойства группы в формате внешнего XML для записи в файлы.
        std::vector<std::string> propertiesXml;

        /// @private Свойства группы для оценки критериев объектов.
        std::vector<Property> properties;

        /// @private Флаг записи открывающего тега в processed.
        bool writtenToProcessed{false};

        /// @private Флаг записи открывающего тега в excluded.
        bool writtenToExcluded{false};
    };

    /// @private Стек групп для однопроходной обработки.
    using GroupStack = std::vector<GroupBuffer>;

    /// @private Выполняет однопроходную потоковую обработку файла.
    void streamingProcess(const std::string& xmlPath, ProcessingResult& result);

    /// @private Проверяет режим bypass.
    bool isBypassMode() const;

    /// @private Извлекает информацию о корневом элементе.
    bool extractRootInfo(xmlTextReaderPtr reader, RootInfo& root_info);

    /// @private Распознаёт объект по имени и пространству имён.
    bool isObject(xmlTextReaderPtr reader) const;

    /// @private Извлекает свойства объекта из узла.
    void extractObjectPropertiesFromNode(xmlNodePtr node,
                                         ObjectInfo& obj_info) const;

    /// @private Оценивает объект по критериям, включая свойства групп из стека.
    bool evaluateObject(const ObjectInfo& obj_info,
                        const GroupStack& groupStack) const;

    /// @private Извлекает значение свойства по пути из объекта и групп.
    std::string extractPropertyValue(
        const ObjectInfo& obj_info,
        const GroupStack& groupStack,
        const SourceConfig::XmlFilterCriterion& criterion) const;

    /// @private Нормализует значение свойства.
    static std::string normalizeValue(const std::string& value);

    /// @private Применяет логический оператор к результатам критериев.
    bool applyLogic(const std::vector<bool>& results) const;

    /// @private Записывает корневой элемент с заполнителем счётчика.
    void writeRootElementWithPlaceholder(FILE* file, const RootInfo& root_info,
                                         size_t& placeholderPosition) const;

    /// @private Записывает закрывающий тег корневого элемента.
    void writeRootEndTag(FILE* file, const RootInfo& root_info) const;

    /// @private Формирует открывающий тег элемента из текущей позиции читателя.
    std::string buildOpeningTag(xmlTextReaderPtr reader) const;

    /// @private Извлекает свойства группы из узла для оценки критериев.
    void extractGroupProperties(xmlTextReaderPtr reader,
                                GroupBuffer& group) const;

    /// @private Записывает открывающие теги групп и их свойства в файл.
    void flushGroupsBeforeObject(FILE* file, GroupStack& stack,
                                 bool forExcluded);

    /// @private Записывает свойства группы и закрывающий тег в файл.
    void flushGroupClosing(FILE* file, GroupBuffer& group) const;

    /// @private Обновляет счётчик в файле по позиции заполнителя.
    void updateRecordCountInFile(const std::string& filePath, int count,
                                 size_t placeholderPosition) const;

    /// @private Формирует путь к временному файлу.
    std::string getTempFilePath(const std::string& filename,
                                const std::string& prefix) const;

    /// @private Удаляет временные файлы.
    void cleanupTempFiles(const std::vector<std::string>& paths) const;
};

}  // namespace stc


================================================
FILE: src/domain/application_configuration.hpp
================================================
[Binary file]


================================================
FILE: src/domain/FilterListManager.cpp
================================================
/**
@file FilterListManager.cpp
@brief Реализация менеджера централизованного управления списками фильтрации.
@version 3.0.0
@date 2026-09-06
*/
#include "FilterListManager.hpp"
#include <algorithm>
#include <cctype>
#include <filesystem>
#include <mutex>

namespace fs = std::filesystem;

namespace stc {

FilterListManager::FilterListManager(
    std::shared_ptr<stc::logger::ILogger> logger)
    : logger_(std::move(logger)) {}

void FilterListManager::initialize(const std::string& csvPath) {
    std::unique_lock<std::shared_mutex> lock(mutex_);

    if (csvPath.empty()) {
        throw std::invalid_argument("CSV path cannot be empty");
    }

    if (!fs::exists(csvPath)) {
        throw std::runtime_error("CSV file does not exist: " + csvPath);
    }

    csvPath_ = fs::absolute(csvPath).string();

    try {
        loadCsvData();
        validateData();
        initialized_.store(true);

        if (logger_) {
            logger_->Info("FilterListManager initialized with " +
                          std::to_string(columnData_.size()) +
                          " columns from: " + csvPath_);
        }
    } catch (const std::exception& e) {
        initialized_.store(false);
        if (logger_) {
            logger_->Error("FilterListManager initialization failed: " +
                           std::string(e.what()));
        }
        throw std::runtime_error("Failed to initialize FilterListManager: " +
                                 std::string(e.what()));
    }
}

void FilterListManager::reload() {
    if (!initialized_.load()) {
        throw std::runtime_error("FilterListManager not initialized");
    }

    std::unique_lock<std::shared_mutex> lock(mutex_);

    try {
        columnData_.clear();
        headers_.clear();
        loadCsvData();
        validateData();

        if (logger_) {
            logger_->Info("FilterListManager reloaded successfully from: " +
                          csvPath_);
        }
    } catch (const std::exception& e) {
        if (logger_) {
            logger_->Error("FilterListManager reload failed: " +
                           std::string(e.what()));
        }
        throw std::runtime_error("Failed to reload FilterListManager: " +
                                 std::string(e.what()));
    }
}

bool FilterListManager::contains(const std::string& column,
                                 const std::string& value) const {
    if (!initialized_.load()) {
        throw std::runtime_error("FilterListManager not initialized");
    }

    std::shared_lock<std::shared_mutex> lock(mutex_);

    auto columnIt = columnData_.find(column);
    if (columnIt == columnData_.end()) {
        throw std::invalid_argument("Column not found: " + column);
    }

    const std::string normalizedValue = normalizeValue(value);
    return columnIt->second.find(normalizedValue) != columnIt->second.end();
}

bool FilterListManager::isInitialized() const noexcept {
    return initialized_.load();
}

std::string FilterListManager::getCurrentCsvPath() const {
    std::shared_lock<std::shared_mutex> lock(mutex_);
    return csvPath_;
}

size_t FilterListManager::getTotalRecordsCount() const noexcept {
    return total_records_count_.load(std::memory_order_relaxed);
}

std::string FilterListManager::normalizeValue(const std::string& value) {
    std::string result;
    result.reserve(value.size());

    bool inWhitespace = false;
    bool hasContent = false;

    for (size_t i = 0; i < value.size();) {
        const unsigned char c = static_cast<unsigned char>(value[i]);

        if (c == ' ' || c == '\t' || c == '\n' || c == '\r') {
            if (hasContent) {
                inWhitespace = true;
            }
            i++;
        } else if (i + 1 < value.size() && c == 0xC2 &&
                   static_cast<unsigned char>(value[i + 1]) == 0xA0) {
            // Неразрывный пробел U+00A0
            if (hasContent) {
                inWhitespace = true;
            }
            i += 2;
        } else {
            if (inWhitespace) {
                result += ' ';
                inWhitespace = false;
            }
            hasContent = true;

            if (c < 0x80) {
                result += static_cast<char>(std::tolower(c));
                i++;
            } else if (i + 1 < value.size() && c == 0xD0) {
                const unsigned char second =
                    static_cast<unsigned char>(value[i + 1]);

                if (second >= 0x90 && second <= 0xAF) {
                    result += static_cast<char>(0xD0);
                    result += static_cast<char>(second + 0x20);
                } else if (second == 0x81) {
                    result += static_cast<char>(0xD1);
                    result += static_cast<char>(0x91);
                } else {
                    result += static_cast<char>(value[i]);
                    result += static_cast<char>(value[i + 1]);
                }
                i += 2;
            } else if (i + 1 < value.size() && c == 0xD1) {
                result += static_cast<char>(value[i]);
                result += static_cast<char>(value[i + 1]);
                i += 2;
            } else {
                result += static_cast<char>(value[i]);
                i++;
            }
        }
    }

    return result;
}

void FilterListManager::loadCsvData() {
    std::ifstream file(csvPath_);
    if (!file.is_open()) {
        if (logger_) logger_->Error("Cannot open CSV: " + csvPath_);
        throw std::runtime_error("Cannot open CSV file: " + csvPath_);
    }

    std::string line;
    bool isFirstLine = true;
    size_t lineNumber = 0;
    size_t dataLinesCount = 0;

    while (std::getline(file, line)) {
        lineNumber++;

        if (line.empty() || line[0] == '#') {
            continue;
        }

        auto values = parseCsvLine(line);

        if (values.empty()) {
            continue;
        }

        if (isFirstLine) {
            headers_ = values;
            for (const auto& header : headers_) {
                const std::string normalizedHeader = normalizeValue(header);
                columnData_[normalizedHeader] =
                    std::unordered_set<std::string>();
            }
            isFirstLine = false;
        } else {
            if (values.size() != headers_.size()) {
                if (logger_) {
                    logger_->Warning("CSV line " + std::to_string(lineNumber) +
                                     " has incorrect number of columns");
                }
                continue;
            }

            for (size_t i = 0; i < headers_.size(); ++i) {
                const std::string normalizedHeader =
                    normalizeValue(headers_[i]);
                const std::string cleanValue = normalizeValue(values[i]);
                // Пустые значения сохраняются как пустая строка
                columnData_[normalizedHeader].insert(cleanValue);
            }
            dataLinesCount++;
        }
    }

    file.close();

    if (headers_.empty()) {
        throw std::runtime_error("No valid headers found in CSV file");
    }

    total_records_count_.store(dataLinesCount, std::memory_order_relaxed);

    if (logger_) {
        logger_->Info("CSV data loaded: " + std::to_string(lineNumber) +
                      " lines processed, " + std::to_string(dataLinesCount) +
                      " data records");
    }
}

std::vector<std::string> FilterListManager::parseCsvLine(
    const std::string& line) const {
    std::vector<std::string> result;
    std::string current;
    bool inQuotes = false;
    bool escapeNext = false;

    for (size_t i = 0; i < line.length(); ++i) {
        char c = line[i];

        if (escapeNext) {
            current += c;
            escapeNext = false;
            continue;
        }

        if (c == '\\') {
            escapeNext = true;
            continue;
        }

        if (c == '"') {
            if (inQuotes && i + 1 < line.length() && line[i + 1] == '"') {
                current += '"';
                ++i;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (c == ',' && !inQuotes) {
            result.push_back(current);
            current.clear();
        } else {
            current += c;
        }
    }

    result.push_back(current);
    return result;
}

void FilterListManager::validateData() const {
    if (headers_.empty()) {
        throw std::runtime_error("No columns defined in CSV");
    }

    if (columnData_.empty()) {
        throw std::runtime_error("No data loaded from CSV");
    }

    for (const auto& header : headers_) {
        const std::string normalizedHeader = normalizeValue(header);
        if (columnData_.find(normalizedHeader) == columnData_.end()) {
            throw std::runtime_error("Missing data for column: " + header);
        }
    }
}

}  // namespace stc


================================================
FILE: src/domain/FilterListManager.hpp
================================================
/**
@file FilterListManager.hpp
@brief Менеджер централизованного управления списками фильтрации XML.
@version 3.0.0
@date 2026-08-04
*/
#pragma once
#include <atomic>
#include <fstream>
#include <memory>
#include <shared_mutex>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
#include "stc/logger/ilogger.hpp"

namespace stc {
/**
@class FilterListManager
@brief Обеспечивает потокобезопасную загрузку, хранение и проверку данных из
CSV-файлов.
*/
class FilterListManager {
public:
    /**
    @brief Конструктор менеджера списков фильтрации.
    @param[in] logger Диспетчер логирования.
    */
    explicit FilterListManager(std::shared_ptr<stc::logger::ILogger> logger);

    /**
    @brief Инициализирует менеджер с указанием CSV-файла.
    @param[in] csvPath Путь к CSV-файлу со списками фильтрации.
    @throw std::runtime_error При ошибках загрузки CSV-файла.
    */
    void initialize(const std::string& csvPath);

    /**
    @brief Перезагружает данные из CSV-файла.
    @throw std::runtime_error При ошибках перезагрузки.
    */
    void reload();

    /**
    @brief Проверяет наличие значения в указанном столбце.
    @param[in] column Имя столбца CSV для поиска.
    @param[in] value Искомое значение.
    @return true Если значение найдено.
    @throw std::invalid_argument При отсутствии указанного столбца.
    */
    bool contains(const std::string& column, const std::string& value) const;

    /**
    @brief Проверяет инициализацию менеджера.
    @return true Если менеджер инициализирован.
    */
    bool isInitialized() const noexcept;

    /**
    @brief Получает путь к текущему CSV-файлу.
    @return Путь к файлу или пустая строка, если не инициализирован.
    */
    std::string getCurrentCsvPath() const;

    /**
    @brief Возвращает общее количество загруженных записей (строк данных) из
    CSV.
    @return size_t Количество записей или 0, если менеджер не инициализирован.
    */
    size_t getTotalRecordsCount() const noexcept;

    /**
    @brief Нормализует значение для сравнения.
    @param[in] value Исходное значение.
    @return std::string Нормализованное значение.
    */
    static std::string normalizeValue(const std::string& value);

private:
    /// @private Загружает данные из CSV-файла.
    void loadCsvData();

    /// @private Парсит строку CSV с учетом экранирования.
    std::vector<std::string> parseCsvLine(const std::string& line) const;

    /// @private Валидирует структуру загруженных данных.
    void validateData() const;

    /// @private Общее количество загруженных строк данных из CSV (без учета
    /// заголовка).
    std::atomic<size_t> total_records_count_{0};

    /// @private Диспетчер логирования, полученный через DI.
    std::shared_ptr<stc::logger::ILogger> logger_;

    /// @private Карта столбцов CSV: имя столбца -> множество значений.
    std::unordered_map<std::string, std::unordered_set<std::string>>
        columnData_;

    /// @private Путь к текущему CSV-файлу.
    std::string csvPath_;

    /// @private Мьютекс для потокобезопасности (поддерживает shared_lock).
    mutable std::shared_mutex mutex_;

    /// @private Флаг инициализации.
    std::atomic<bool> initialized_{false};

    /// @private Заголовки столбцов CSV.
    std::vector<std::string> headers_;
};
}  // namespace stc


================================================
FILE: src/domain/logging_config.hpp
================================================
/**
 * @file logging_config.hpp
 * @brief Строгие структуры данных (DTO) для конфигурации
 *        подсистемы логирования.
 * @version 1.0.0
 * @date 2026-07-20
 */
#pragma once

#include <chrono>
#include <cstdint>
#include <optional>
#include <string>

namespace stc {

/**
 * @struct RotationConfig
 * @brief Параметры стратегии ротации лог-файлов.
 */
struct RotationConfig {
  /// @brief Тип ротации: "size", "time" или "circular".
  std::string type;
  /// @brief Максимальный размер файла в байтах (для "size" и "circular").
  std::uint64_t max_size_bytes{0};
  /// @brief Максимальное число хранимых архивов (для "size" и "circular").
  std::size_t max_archives{0};
  /// @brief Интервал ротации в секундах (для "time").
  std::chrono::seconds interval_sec{0};
  /// @brief Формат времени имени архива, совместимый со strftime (для "time").
  std::string time_format;
};

/**
 * @struct LoggerSinkConfig
 * @brief Параметры конфигурации одного приемника (Sink) логирования.
 */
struct LoggerSinkConfig {
  /// @brief Тип приемника: "console", "sync_file" или "async_file".
  std::string type;
  /** 
   * @brief Уровень логирования. Допустимые значения: "trace",
   *         "debug", "info", "warning", "error", "critical".
   */
  std::string level;
  /// @brief Тип форматтера: "text", "json" или "xml".
  std::string formatter;
  /// @brief Путь к лог-файлу (обязателен для "sync_file" и "async_file").
  std::string file_path;
  /// @brief Опциональные параметры ротации.
  std::optional<RotationConfig> rotation;
};

}  // namespace stc


================================================
FILE: src/domain/sourceconfig.cpp
================================================
/**
@file sourceconfig.cpp
@brief Реализация десериализации, сериализации и валидации SourceConfig.
@version 2.1.0
@date 2026-07-24
*/
#include "sourceconfig.hpp"

#include <algorithm>
#include <filesystem>
#include <stdexcept>

namespace fs = std::filesystem;

namespace stc {

SourceConfig SourceConfig::fromJson(const nlohmann::json& src) {
    SourceConfig config;

    // --- Обязательные поля ---
    if (!src.contains("name") || !src["name"].is_string()) {
        throw std::runtime_error("Source config missing required 'name' field");
    }
    config.name = src["name"].get<std::string>();

    if (!src.contains("type") || !src["type"].is_string()) {
        throw std::runtime_error("Source config missing required 'type' field");
    }
    config.type = src["type"].get<std::string>();

    if (!src.contains("path") || !src["path"].is_string()) {
        throw std::runtime_error("Source config missing required 'path' field");
    }
    config.path = src["path"].get<std::string>();

    if (!src.contains("file_mask") || !src["file_mask"].is_string()) {
        throw std::runtime_error("Source config missing required 'file_mask' field");
    }
    config.file_mask = src["file_mask"].get<std::string>();

    if (!src.contains("processed_dir") || !src["processed_dir"].is_string()) {
        throw std::runtime_error("Source config missing required 'processed_dir' field");
    }
    config.processed_dir = src["processed_dir"].get<std::string>();

    // --- Опциональные поля ---
    config.bad_dir = src.value("bad_dir", "");
    config.excluded_dir = src.value("excluded_dir", "");
    config.temp_dir = src.value("temp_dir", "");
    config.filtered_template = src.value("filtered_template", "{filename}_filtered.{ext}");
    config.excluded_template = src.value("excluded_template", "{filename}_excluded.{ext}");
    config.comparison_list = src.value("comparison_list", "./comparison_list.csv");
    config.filtering_enabled = src.value("filtering_enabled", true);
    config.enabled = src.value("enabled", true);
    config.monitoring_strategy = src.value("monitoring_strategy", "auto");

    if (src.contains("check_interval")) {
        if (src["check_interval"].is_number_integer()) {
            config.check_interval = std::chrono::seconds(src["check_interval"].get<int>());
        } else {
            config.check_interval = std::chrono::seconds(5);
        }
    }

    // --- Параметры подключения ---
    if (src.contains("params") && src["params"].is_object()) {
        for (auto it = src["params"].begin(); it != src["params"].end(); ++it) {
            if (it.value().is_string()) {
                config.params[it.key()] = it.value().get<std::string>();
            } else if (it.value().is_number()) {
                config.params[it.key()] = std::to_string(it.value().get<double>());
            }
        }
    }

    // --- Секция xml_filter ---
    if (src.contains("xml_filter") && src["xml_filter"].is_object()) {
        const auto& xf = src["xml_filter"];

        config.xml_filter.object_name = xf.value("object_name", "");
        config.xml_filter.object_namespace_uri = xf.value("object_namespace_uri", "");
        config.xml_filter.logic_operator = xf.value("logic_operator", "AND");
        config.xml_filter.threshold = xf.value("threshold", 0.5);

        if (xf.contains("comparison_list")) {
            config.xml_filter.comparison_list = xf["comparison_list"].get<std::string>();
        } else {
            config.xml_filter.comparison_list = config.comparison_list;
        }

        if (xf.contains("namespaces") && xf["namespaces"].is_array()) {
            for (const auto& ns : xf["namespaces"]) {
                XmlNamespace xmlNs;
                xmlNs.prefix = ns.value("prefix", "");
                xmlNs.uri = ns.value("uri", "");
                if (!xmlNs.prefix.empty() && !xmlNs.uri.empty()) {
                    config.xml_filter.namespaces.push_back(xmlNs);
                }
            }
        }

        if (xf.contains("criteria") && xf["criteria"].is_array()) {
            for (const auto& crit : xf["criteria"]) {
                XmlFilterCriterion criterion;
                criterion.path = crit.value("path", "");
                criterion.attribute = crit.value("attribute", "");
                criterion.csv_column = crit.value("csv_column", "");
                criterion.required = crit.value("required", true);
                criterion.weight = crit.value("weight", 1.0);
                config.xml_filter.criteria.push_back(criterion);
            }
        }

        if (xf.contains("record_count") && xf["record_count"].is_object()) {
            const auto& rcObj = xf["record_count"];
            if (rcObj.contains("path") && rcObj["path"].is_string()) {
                config.xml_filter.record_count_config.path = rcObj["path"].get<std::string>();
                config.xml_filter.record_count_config.enabled = true;
            }
        }
    }

    config.validate();
    return config;
}

nlohmann::json SourceConfig::toJson() const {
    nlohmann::json j;
    j["name"] = name;
    j["type"] = type;
    j["path"] = path;
    j["file_mask"] = file_mask;
    j["processed_dir"] = processed_dir;

    if (!bad_dir.empty()) j["bad_dir"] = bad_dir;
    if (!excluded_dir.empty()) j["excluded_dir"] = excluded_dir;
    if (!temp_dir.empty()) j["temp_dir"] = temp_dir;

    j["filtered_template"] = filtered_template;
    j["excluded_template"] = excluded_template;
    j["comparison_list"] = comparison_list;
    j["filtering_enabled"] = filtering_enabled;
    j["check_interval"] = check_interval.count();
    j["enabled"] = enabled;
    j["monitoring_strategy"] = monitoring_strategy;

    if (!params.empty()) {
        j["params"] = params;
    }

    if (!xml_filter.criteria.empty()) {
        nlohmann::json xf;
        xf["object_name"] = xml_filter.object_name;
        if (!xml_filter.object_namespace_uri.empty()) {
            xf["object_namespace_uri"] = xml_filter.object_namespace_uri;
        }
        xf["logic_operator"] = xml_filter.logic_operator;
        xf["threshold"] = xml_filter.threshold;

        if (!xml_filter.comparison_list.empty() &&
            xml_filter.comparison_list != comparison_list) {
            xf["comparison_list"] = xml_filter.comparison_list;
        }

        if (!xml_filter.namespaces.empty()) {
            nlohmann::json namespaces = nlohmann::json::array();
            for (const auto& ns : xml_filter.namespaces) {
                nlohmann::json nsObj;
                nsObj["prefix"] = ns.prefix;
                nsObj["uri"] = ns.uri;
                namespaces.push_back(nsObj);
            }
            xf["namespaces"] = namespaces;
        }

        nlohmann::json criteria = nlohmann::json::array();
        for (const auto& crit : xml_filter.criteria) {
            nlohmann::json c;
            c["path"] = crit.path;
            if (!crit.attribute.empty()) c["attribute"] = crit.attribute;
            c["csv_column"] = crit.csv_column;
            c["required"] = crit.required;
            c["weight"] = crit.weight;
            criteria.push_back(c);
        }
        xf["criteria"] = criteria;

        if (xml_filter.record_count_config.enabled) {
            nlohmann::json rc;
            rc["path"] = xml_filter.record_count_config.path;
            xf["record_count"] = rc;
        }

        j["xml_filter"] = xf;
    }

    return j;
}

void SourceConfig::validate() const {
    if (name.empty()) throw std::invalid_argument("Source name cannot be empty");
    if (type.empty()) throw std::invalid_argument("Source type cannot be empty");
    if (path.empty()) throw std::invalid_argument("Source path cannot be empty");
    if (file_mask.empty()) throw std::invalid_argument("File mask cannot be empty");
    if (processed_dir.empty()) throw std::invalid_argument("Processed directory cannot be empty");

    const std::vector<std::string> supported_types = {"local", "smb", "ftp"};
    if (std::find(supported_types.begin(), supported_types.end(), type) == supported_types.end()) {
        throw std::invalid_argument("Unsupported source type: " + type);
    }

    if (type == "smb" && !hasRequiredParams({"username"})) {
        throw std::invalid_argument("SMB source requires 'username' parameter");
    }

    if (type == "ftp" && !hasRequiredParams({"username", "password"})) {
        throw std::invalid_argument("FTP source requires 'username' and 'password' parameters");
    }

    if (check_interval.count() <= 0) {
        throw std::invalid_argument("Check interval must be positive");
    }

    const std::vector<std::string> valid_strategies = {"auto", "inotify", "polling"};
    if (std::find(valid_strategies.begin(), valid_strategies.end(), monitoring_strategy) == valid_strategies.end()) {
        throw std::invalid_argument("Invalid monitoring strategy: " + monitoring_strategy);
    }

    if (filtering_enabled) {
        if (xml_filter.object_name.empty()) {
            throw std::invalid_argument("XML filter requires 'object_name'");
        }

        if (xml_filter.criteria.empty()) {
            throw std::invalid_argument("XML filter requires at least one criterion");
        }

        for (const auto& crit : xml_filter.criteria) {
            if (crit.path.empty()) {
                throw std::invalid_argument("Criterion path cannot be empty");
            }
            if (crit.csv_column.empty()) {
                throw std::invalid_argument("Criterion csv_column cannot be empty");
            }
        }

        const std::vector<std::string> valid_operators = {"AND", "OR", "MAJORITY", "WEIGHTED"};
        if (std::find(valid_operators.begin(), valid_operators.end(), xml_filter.logic_operator) == valid_operators.end()) {
            throw std::invalid_argument("Invalid logic operator: " + xml_filter.logic_operator);
        }

        if (xml_filter.logic_operator == "WEIGHTED") {
            double total_weight = 0.0;
            for (const auto& crit : xml_filter.criteria) {
                if (crit.weight <= 0) {
                    throw std::invalid_argument("Criterion weight must be positive");
                }
                total_weight += crit.weight;
            }
            if (total_weight <= 0) {
                throw std::invalid_argument("Total criteria weight must be positive");
            }
        }

        if (xml_filter.threshold < 0.0 || xml_filter.threshold > 1.0) {
            throw std::invalid_argument("Threshold must be in range [0.0, 1.0]");
        }
    }
}

std::string SourceConfig::getFilteredFileName(
    const std::string& original_filename) const {
  return applyTemplate(original_filename, filtered_template);
}

std::string SourceConfig::getExcludedFileName(
    const std::string& original_filename) const {
  return applyTemplate(original_filename, excluded_template);
}

bool SourceConfig::hasRequiredParams(
    const std::vector<std::string>& required_params) const {
  for (const auto& param : required_params) {
    auto it = params.find(param);
    if (it == params.end() || it->second.empty()) return false;
  }
  return true;
}

std::string SourceConfig::applyTemplate(const std::string& filename,
                                        const std::string& template_str) const {
  fs::path file_path(filename);
  std::string stem = file_path.stem().string();
  std::string ext = file_path.extension().string();

  if (!ext.empty() && ext[0] == '.') ext = ext.substr(1);

  std::string result = template_str;
  size_t pos = 0;
  while ((pos = result.find("{filename}", pos)) != std::string::npos) {
    result.replace(pos, 10, stem);
    pos += stem.length();
  }

  pos = 0;
  while ((pos = result.find("{ext}", pos)) != std::string::npos) {
    result.replace(pos, 5, ext);
    pos += ext.length();
  }

  return result;
}

}  // namespace stc


================================================
FILE: src/domain/sourceconfig.hpp
================================================
[Binary file]


================================================
FILE: src/domain/DTO/metrics_descriptors.hpp
================================================
/**
 * @file metrics_descriptors.hpp
 * @brief Структуры данных (DTO) для группировки дескрипторов метрик.
 * @version 1.0.0
 * @date 2026-07-21
 */
#pragma once

#include <memory>

#include "stc/metrics/imetric.hpp"

namespace stc {

/**
 * @struct stc::GlobalMetricsDescriptors
 * @brief Агрегирует дескрипторы общих (агрегированных) метрик сервиса.
 */
struct GlobalMetricsDescriptors {
  /// @brief Общее количество успешно обработанных файлов.
  std::shared_ptr<stc::metrics::ICounter> files_processed;
  /// @brief Общее количество файлов, обработанных с ошибкой.
  std::shared_ptr<stc::metrics::ICounter> files_failed;
  /// @brief Общее количество обработанных записей (строк).
  std::shared_ptr<stc::metrics::ICounter> records_processed;
  /// @brief Общее количество записей, совпавших с фильтрами.
  std::shared_ptr<stc::metrics::ICounter> records_matched;
  /// @brief Общий объем обработанных данных в байтах.
  std::shared_ptr<stc::metrics::ICounter> bytes_processed;
  /// @brief Текущее количество загруженных шаблонов фильтрации.
  std::shared_ptr<stc::metrics::IGauge> templates_count;
  /// @brief Текущее количество активных рабочих потоков.
  std::shared_ptr<stc::metrics::IGauge> active_workers;
  /// @brief Гистограмма времени обработки одного файла.
  std::shared_ptr<stc::metrics::IHistogram> duration_hist;
  /// @brief Скользящее среднее время обработки файла.
  std::shared_ptr<stc::metrics::IGauge> duration_avg;
};

/**
 * @struct stc::SourceMetricsDescriptors
 * @brief Агрегирует дескрипторы детализированных (пер-источниковых) метрик.
 */
struct SourceMetricsDescriptors {
  /// @brief Количество файлов, обработанных для данного источника.
  std::shared_ptr<stc::metrics::ICounter> files_processed;
  /// @brief Количество файлов с ошибками для данного источника.
  std::shared_ptr<stc::metrics::ICounter> files_failed;
  /// @brief Количество файлов с ошибками парсинга (источник).
  std::shared_ptr<stc::metrics::ICounter> files_failed_parse;
  /// @brief Количество файлов с ошибками записи (источник).
  std::shared_ptr<stc::metrics::ICounter> files_failed_write;
  /// @brief Количество обработанных записей (источник).
  std::shared_ptr<stc::metrics::ICounter> records_processed;
  /// @brief Количество записей, совпавших с фильтрами (источник).
  std::shared_ptr<stc::metrics::ICounter> records_matched;
  /// @brief Объем обработанных данных в байтах (источник).
  std::shared_ptr<stc::metrics::ICounter> bytes_processed;
  /// @brief Текущее количество шаблонов для данного источника.
  std::shared_ptr<stc::metrics::IGauge> templates_count;
  /// @brief Текущее состояние рабочего потока (0 или 1).
  std::shared_ptr<stc::metrics::IGauge> worker_state;
  /// @brief Unix-время последней обработки файла (источник).
  std::shared_ptr<stc::metrics::IGauge> last_file_processed_timestamp;
  /// @brief Гистограмма времени обработки файла (источник).
  std::shared_ptr<stc::metrics::IHistogram> duration_hist;
  /// @brief Скользящее среднее время обработки (источник).
  std::shared_ptr<stc::metrics::IGauge> duration_avg;
};

}  // namespace stc


================================================
FILE: src/domain/ports/Ifilestorage.hpp
================================================
[Binary file]


================================================
FILE: src/infrastructure/configuration/config_reload_transaction.cpp
================================================
/**
@file config_reload_transaction.cpp
@brief Реализация транзакционной перезагрузки конфигурации.
@version 3.0.0
@date 2026-07-24
*/
#include "config_reload_transaction.hpp"

#include <stdexcept>

namespace stc {

ConfigReloadTransaction::ConfigReloadTransaction(
    ConfigurationService& service, std::shared_ptr<stc::logger::ILogger> logger)
    : service_(service), logger_(std::move(logger)) {}

ConfigReloadTransaction::~ConfigReloadTransaction() {
  if (active_) {
    try {
      service_.RestoreState();
      if (logger_)
        logger_->Warning(
            "ConfigReloadTransaction: auto-rolled back on destruction");
    } catch (...) {
    }
  }
}

ApplicationConfiguration ConfigReloadTransaction::reload() {
  service_.BackupState();
  active_ = true;

  try {
    ApplicationConfiguration new_config = service_.ReloadConfiguration();
    active_ = false;  // Фиксация транзакции
    if (logger_) logger_->Info("ConfigReloadTransaction: reload successful");
    return new_config;
  } catch (const std::exception& e) {
    service_.RestoreState();
    active_ = false;
    if (logger_)
      logger_->Error("ConfigReloadTransaction: reload failed, rolled back: " +
                     std::string(e.what()));
    throw;
  }
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/config_reload_transaction.hpp
================================================
/**
@file config_reload_transaction.hpp
@brief Транзакционная перезагрузка конфигурации с механизмом отката.
@version 3.0.0
@date 2026-07-24
*/
#pragma once

#include <memory>

#include "../../domain/application_configuration.hpp"
#include "configuration_service.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@class ConfigReloadTransaction
@brief Обеспечивает атомарную перезагрузку конфигурации через
ConfigurationService.
*/
class ConfigReloadTransaction {
 public:
  /**
  @brief Конструктор транзакции.
  @param[in] service Сервис управления конфигурацией.
  @param[in] logger Диспетчер логирования.
  */
  explicit ConfigReloadTransaction(
      ConfigurationService& service,
      std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Деструктор. Автоматически откатывает состояние, если транзакция не
  /// завершена.
  ~ConfigReloadTransaction();

  ConfigReloadTransaction(const ConfigReloadTransaction&) = delete;
  ConfigReloadTransaction& operator=(const ConfigReloadTransaction&) = delete;

  /**
  @brief Выполняет полную перезагрузку конфигурации.
  @return ApplicationConfiguration Новая конфигурация.
  @throw std::runtime_error При ошибке чтения или валидации.
  */
  ApplicationConfiguration reload();

 private:
  /// @private Сервис управления конфигурацией.
  ConfigurationService& service_;
  /// @private Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @private Флаг активности транзакции.
  bool active_{false};
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configloader.cpp
================================================
[Binary file]


================================================
FILE: src/infrastructure/configuration/configloader.hpp
================================================
/**
 * @file configloader.hpp
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 * @brief Загрузчик конфигураций из JSON-файлов
 *
 * @details
 * Модуль предоставляет функциональность для загрузки и перезагрузки
 * конфигураций из JSON-файлов. Реализует паттерн "File Reader" с поддержкой
 * кэширования последнего загруженного файла для операций перезагрузки.
 * Обеспечивает надежное чтение конфигурационных файлов с детальной обработкой
 * ошибок.
 *
 * Ключевые особенности реализации:
 * - Поддержка полного парсинга JSON с валидацией синтаксиса
 * - Кэширование пути к последнему загруженному файлу
 * - Детальная обработка ошибок ввода-вывода и парсинга
 * - Интеграция с библиотекой nlohmann/json для оптимальной производительности
 *
 * Используемые паттерны:
 * - File Reader Pattern для чтения конфигурационных файлов
 * - Error Handling Pattern для обработки исключительных ситуаций
 * - State Pattern для отслеживания последнего загруженного файла
 *
 * @version 1.0
 * @since 1.0
 * @see ConfigManager, ConfigCache
 */

#pragma once
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <string>

/**
 * @defgroup Configuration Компоненты управления конфигурацией
 */

/**
 * @defgroup Constructors Конструкторы (методы создания структур данных)
 */

/**
 * @defgroup Destructors Деструкторы (методы уничтожения структур данных)
 */

/**
 * @defgroup MainAPI Основные методы
 */

/**
 * @defgroup Getters Методы получения данных (getters)
 */

/**
 * @defgroup ValidationMethods Методы валидации данных
 */

/**
 * @defgroup InternalMethods Внутренние (приватные) методы классов
 */

/**
 * @class ConfigLoader
 * @brief Загрузчик конфигураций из JSON-файлов
 * @ingroup Configuration
 *
 * @details
 * Класс предоставляет функциональность для загрузки конфигураций из JSON-файлов
 * с поддержкой операций перезагрузки. Обеспечивает надежное чтение файлов
 * с детальной обработкой ошибок парсинга и ввода-вывода. Используется как
 * базовый компонент системы управления конфигурациями.
 *
 * Основные возможности:
 * - Загрузка конфигурации из указанного JSON-файла
 * - Перезагрузка ранее загруженной конфигурации
 * - Валидация синтаксиса JSON с подробными сообщениями об ошибках
 * - Отслеживание пути к последнему загруженному файлу
 *
 * @note Класс не является потокобезопасным. Для многопоточного использования
 *       требуется внешняя синхронизация
 * @warning Требует наличия библиотеки nlohmann/json для корректной работы
 *
 * @see ConfigManager
 * @since 1.0
 */
class ConfigLoader {
 public:
  /**
     * @brief Конструктор по умолчанию
     * @ingroup Constructors
     *
     * @details
     * Инициализирует экземпляр ConfigLoader с пустым состоянием.
     * После создания объекта необходимо вызвать loadFromFile() для
     * загрузки первой конфигурации.
     *
     * @note Не выполняет никаких операций ввода-вывода
     * @warning Вызов reload() до loadFromFile() приведет к исключению
     *
     * @code
     ConfigLoader loader;
     // Объект готов к использованию
     @endcode
     */
  ConfigLoader() = default;

  /**
   * @brief Деструктор
   * @ingroup Destructors
   *
   * @details
   * Освобождает ресурсы, используемые объектом ConfigLoader.
   * Автоматически закрывает открытые файловые дескрипторы, если таковые
   * имеются.
   *
   * @note Не генерирует исключений
   */
  ~ConfigLoader() = default;

  /**
     * @brief Загружает конфигурацию из указанного JSON-файла
     * @ingroup MainAPI
     *
     * @details
     * Основной метод класса для загрузки конфигурации из JSON-файла.
     * Выполняет полный цикл: открытие файла, чтение содержимого, парсинг JSON
     * и валидацию синтаксиса. Сохраняет путь к файлу для последующих операций
     * перезагрузки. Поддерживает как относительные, так и абсолютные пути.
     *
     * Процесс загрузки включает:
     * 1. Валидацию входного параметра filename
     * 2. Открытие файла для чтения
     * 3. Парсинг JSON-содержимого
     * 4. Сохранение пути файла для reload()
     *
     * @param[in] filename Путь к JSON-файлу конфигурации (относительный или
     абсолютный)
     * @return nlohmann::json Объект с распарсенной конфигурацией
     *
     * @throw std::invalid_argument Если filename пустой или содержит
     недопустимые символы
     * @throw std::runtime_error При ошибках открытия файла или недостатке прав
     доступа
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     *
     * @note Метод сохраняет путь к файлу для последующих вызовов reload()
     * @warning Файл должен быть доступен для чтения и содержать валидный JSON
     *
     * @code
     ConfigLoader loader;
     try {
         auto config = loader.loadFromFile("config.json");
         // Использование загруженной конфигурации
         std::string dbHost = config["database"]["host"];
     } catch (const std::exception& e) {
         // Обработка ошибок загрузки
         std::cerr << "Config load error: " << e.what() << std::endl;
     }
     @endcode
     *
     * @see reload(), readFileContents()
     */
  nlohmann::json loadFromFile(const std::string &filename);

  /**
     * @brief Перезагружает конфигурацию из указанного файла
     * @ingroup MainAPI
     *
     * @details
     * Метод выполняет перезагрузку конфигурации из указанного файла.
     * Используется для обновления конфигурации во время работы приложения
     * без перезапуска. Выполняет те же операции валидации и парсинга,
     * что и loadFromFile(), но работает с переданным путем к файлу.
     *
     * Метод полезен в следующих сценариях:
     * - Обновление конфигурации по сигналу SIGHUP
     * - Переключение между различными конфигурационными файлами
     * - Откат к предыдущей версии конфигурации
     *
     * @param[in] currentFile Путь к файлу конфигурации для перезагрузки
     * @return nlohmann::json Обновленный объект конфигурации
     *
     * @throw std::runtime_error Если указанный файл недоступен или поврежден
     * @throw std::invalid_argument Если currentFile пустой
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     *
     * @note Метод не изменяет внутреннее состояние объекта (lastLoadedFile)
     * @warning Убедитесь в существовании и доступности файла перед вызовом
     *
     * @code
     ConfigLoader loader;
     loader.loadFromFile("config.json");

     // Перезагрузка при получении сигнала
     try {
         auto updatedConfig = loader.reload("config.json");
         // Применение обновленной конфигурации
     } catch (const std::exception& e) {
         // Обработка ошибок перезагрузки
     }
     @endcode
     *
     * @see loadFromFile(), readFileContents()
     */
  nlohmann::json reload(const std::string &currentFile);

  /**
     * @brief Возвращает путь к последнему загруженному файлу
     * @ingroup Getters
     *
     * @details
     * Метод предоставляет доступ к пути последнего успешно загруженного
     * конфигурационного файла. Используется для отладки, логирования
     * и информационных целей.
     *
     * @return std::string Путь к последнему загруженному файлу или пустая
     строка
     *
     * @note Возвращает пустую строку, если loadFromFile() не был вызван
     * @warning Путь может стать недействительным при перемещении файлов
     *
     * @code
     ConfigLoader loader;
     loader.loadFromFile("config.json");
     std::cout << "Loaded from: " << loader.getLastLoadedFile() << std::endl;
     @endcode
     */
  std::string getLastLoadedFile() const;

  /**
   * @brief Проверяет, был ли загружен какой-либо файл
   * @ingroup ValidationMethods
   *
   * @details
   * Вспомогательный метод для проверки состояния объекта ConfigLoader.
   * Возвращает true, если был успешно загружен хотя бы один конфигурационный
   * файл с помощью loadFromFile().
   *
   * @return bool true, если файл был загружен; false в противном случае
   *
   * @note Метод не проверяет текущую доступность файла
   * @warning Не гарантирует актуальность загруженной конфигурации
   *
   * @code
   // Пример использования
   ConfigLoader loader;
   if (!loader.hasLoadedFile()) {
       auto config = loader.loadFromFile("default.json");
   }
   @endcode
   */
  bool hasLoadedFile() const;

 private:
  /**
     * @brief Внутренний метод чтения и парсинга содержимого файла
     * @ingroup InternalMethods
     *
     * @details
     * Низкоуровневый метод для чтения содержимого JSON-файла и его парсинга.
     * Выполняет операции открытия файла, чтения данных в память и парсинга
     * с помощью библиотеки nlohmann/json. Используется внутренними методами
     * loadFromFile() и reload() для унификации процесса чтения.
     *
     * Алгоритм работы:
     * 1. Открытие файла в режиме чтения
     * 2. Проверка успешности открытия
     * 3. Передача потока парсеру JSON
     * 4. Обработка ошибок парсинга
     *
     * @param[in] filename Путь к файлу для чтения
     * @return nlohmann::json Распарсенный JSON объект
     *
     * @throw std::runtime_error При ошибках открытия файла или ввода-вывода
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     * @throw std::bad_alloc При нехватке памяти для загрузки файла
     *
     * @note Использует стандартный парсер nlohmann/json без дополнительных
     опций
     * @warning Не обрабатывает кодировки, отличные от UTF-8
     * @warning Загружает весь файл в память, что может быть неэффективно для
     больших файлов
     *
     * @code
     // Внутреннее использование (пример для понимания логики):
     try {
         auto config = readFileContents("config.json");
         // config содержит распарсенный JSON
     } catch (const nlohmann::json::parse_error& e) {
         // Обработка ошибок JSON
     }
     @endcode
     */
  nlohmann::json readFileContents(const std::string &filename) const;

  /**
   * @brief Путь к последнему успешно загруженному файлу
   * @details Сохраняет полный путь к файлу, загруженному последним вызовом
   * loadFromFile(). Используется для операций перезагрузки и информационных
   * запросов. Пустая строка означает, что ни один файл не был загружен.
   */
  std::string _lastLoadedFile;
};


================================================
FILE: src/infrastructure/configuration/configuration_service.cpp
================================================
/**
@file configuration_service.cpp
@brief Реализация сервиса управления конфигурацией.
@version 1.0.0
@date 2026-07-24
*/
#include "configuration_service.hpp"

#include <nlohmann/json.hpp>
#include <stdexcept>

#include "../../domain/logging_config.hpp"
#include "../../domain/sourceconfig.hpp"

namespace stc {

ConfigurationService::ConfigurationService() = default;

ApplicationConfiguration ConfigurationService::BuildConfiguration(
    const CliArguments& cli_args) {
  // 1. Загрузка и обработка ENV (работаем с локальной копией для безопасности)
  nlohmann::json new_config = loader_.loadFromFile(cli_args.config_path);
  env_processor_.process(new_config);

  // 2. Применение CLI-переопределений
  if (!cli_args.overrides.empty()) {
    ApplyCliOverrides(new_config, cli_args.overrides);
  }

  // 3. Валидация структуры
  if (!validator_.validateRoot(new_config)) {
    throw std::runtime_error("ConfigurationService: Root validation failed");
  }

  // 4. Десериализация в строгий DTO
  ApplicationConfiguration app_config =
      Deserialize(new_config, cli_args.environment);

  // 5. Фиксация состояния (только после успешного прохождения всех этапов)
  base_config_ = std::move(new_config);
  current_cli_args_ = cli_args;
  is_initialized_ = true;

  return app_config;
}

ApplicationConfiguration ConfigurationService::ReloadConfiguration() {
  if (!is_initialized_) {
    throw std::runtime_error(
        "ConfigurationService: Cannot reload, service not initialized");
  }
  return BuildConfiguration(current_cli_args_);
}

void ConfigurationService::BackupState() {
  backup_config_ = base_config_;
  backup_cli_args_ = current_cli_args_;
}

void ConfigurationService::RestoreState() {
  if (!backup_config_.is_null()) {
    base_config_ = std::move(backup_config_);
    current_cli_args_ = backup_cli_args_;
    backup_config_.clear();
  }
}

void ConfigurationService::ApplyCliOverrides(
    nlohmann::json& config,
    const std::unordered_map<std::string, std::string>& overrides) {
  nlohmann::json override_json;
  for (const auto& [key, value] : overrides) {
    override_json[key] = value;
  }
  config.merge_patch(override_json);
}

ApplicationConfiguration ConfigurationService::Deserialize(
    const nlohmann::json& config, const std::string& env_name) {
  if (!config.contains("environments") ||
      !config["environments"].contains(env_name)) {
    throw std::runtime_error("Environment '" + env_name + "' not found");
  }

  const auto& env_config = config["environments"][env_name];
  ApplicationConfiguration app_config;
  app_config.environment_name = env_name;

  // Десериализация источников (Sources)
  if (!env_config.contains("sources") || !env_config["sources"].is_array()) {
    throw std::runtime_error("Sources array not found for environment: " +
                             env_name);
  }

  nlohmann::json default_sources =
      config.value("defaults", nlohmann::json::object())
          .value("sources", nlohmann::json::object());

  for (const auto& src_json : env_config["sources"]) {
    nlohmann::json merged_src = default_sources;
    merged_src.merge_patch(src_json);
    app_config.sources.push_back(SourceConfig::fromJson(merged_src));
  }

  // Десериализация логгеров (Loggers)
  if (env_config.contains("logging") && env_config["logging"].is_array()) {
    for (const auto& entry : env_config["logging"]) {
      LoggerSinkConfig cfg;
      cfg.type = entry.value("type", "console");
      cfg.level = entry.value("level", "info");
      cfg.formatter = entry.value("formatter", "text");
      cfg.file_path = entry.value("file", "");

      if (entry.contains("rotation") && entry["rotation"].is_object()) {
        const auto& rot = entry["rotation"];
        RotationConfig rc;
        rc.type = rot.value("type", "size");
        double max_size_mb = rot.value("max_size_mb", 10.0);
        rc.max_size_bytes =
            static_cast<std::uint64_t>(max_size_mb * 1024 * 1024);
        rc.max_archives = rot.value("max_archives", 5);
        rc.interval_sec =
            std::chrono::seconds(rot.value("interval_sec", 86400));
        rc.time_format = rot.value("time_format", "%Y%m%d_%H%M%S");
        cfg.rotation = rc;
      }
      app_config.loggers.push_back(std::move(cfg));
    }
  }

  // Глобальный CSV
  app_config.global_comparison_list =
      env_config.value("comparison_list", "./comparison_list.csv");

  app_config.metrics_port = env_config.value("metrics_port", 0);

  return app_config;
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configuration_service.hpp
================================================
/**
 * @file configuration_service.hpp
 * @brief Сервис управления конфигурацией, реализующий конвейер сборки
 * (Configuration Pipeline).
 * @version 1.0.0
 * @date 2026-07-24
 */
#pragma once

#include <memory>
#include <string>
#include <unordered_map>

#include "../../application/argumentparser.hpp"
#include "../../domain/application_configuration.hpp"
#include "configloader.hpp"
#include "configvalidator.hpp"
#include "enviromentprocessor.hpp"

namespace stc {

/**
 * @class ConfigurationService
 * @brief Инкапсулирует загрузку, валидацию и мердж конфигурации из различных
 * источников.
 */
class ConfigurationService {
 public:
  /// @brief Конструктор сервиса конфигурации.
  ConfigurationService();

  /**
   * @brief Выполняет полный конвейер сборки конфигурации.
   * @param[in] cli_args Аргументы командной строки.
   * @return ApplicationConfiguration Строгий DTO с итоговой конфигурацией.
   * @throw std::runtime_error При ошибках чтения файла, валидации или парсинга.
   */
  ApplicationConfiguration BuildConfiguration(const CliArguments& cli_args);

  /**
   * @brief Перезагружает конфигурацию, используя ранее сохраненные
   * CLI-аргументы.
   * @return ApplicationConfiguration Обновленный строгий DTO.
   * @throw std::runtime_error Если сервис не был инициализирован или произошла
   * ошибка чтения.
   */
  ApplicationConfiguration ReloadConfiguration();

  /**
   * @brief Создает резервную копию текущего состояния сервиса для
   * транзакционной перезагрузки.
   */
  void BackupState();

  /**
   * @brief Восстанавливает состояние сервиса из резервной копии при откате
   * транзакции.
   */
  void RestoreState();

 private:
  /**
   * @private
   * @brief Применяет CLI-переопределения к сырому JSON.
   * @param[in,out] config JSON-объект для модификации.
   * @param[in] overrides Карта переопределений.
   */
  void ApplyCliOverrides(
      nlohmann::json& config,
      const std::unordered_map<std::string, std::string>& overrides);

  /**
   * @private
   * @brief Десериализует сырой JSON в строгий DTO ApplicationConfiguration.
   * @param[in] config Валидный JSON-объект окружения.
   * @param[in] env_name Имя целевого окружения.
   * @return ApplicationConfiguration Заполненный DTO.
   * @throw std::runtime_error При отсутствии обязательных полей.
   */
  ApplicationConfiguration Deserialize(const nlohmann::json& config,
                                       const std::string& env_name);

  /** @private
   * @brief Загрузчик JSON-файлов.*/
  ConfigLoader loader_;
  /** @private
   * @brief Валидатор структуры JSON.*/
  ConfigValidator validator_;
  /** @private
   * @brief Процессор переменных окружения.*/
  EnvironmentProcessor env_processor_;
  /** @private
   * @brief Сырая базовая конфигурация (для поддержки Reload).*/
  nlohmann::json base_config_;
  /** @private
   * @brief Резервная копия сырой конфигурации (для транзакций).*/
  nlohmann::json backup_config_;
  /** @private
   * @brief Сохраненные аргументы CLI (для поддержки Reload). */
  CliArguments current_cli_args_;
  /** @private
   * @brief Резервная копия аргументов CLI.*/
  CliArguments backup_cli_args_;
  /** @private
   * @brief Флаг первичной инициализации.*/
  bool is_initialized_{false};
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configvalidator.cpp
================================================
/**
@file configvalidator.cpp
@brief Реализация валидатора структуры JSON-конфигурации.
@version 2.1.0
@date 2026-07-24
*/
#include "configvalidator.hpp"

#include <algorithm>
#include <stdexcept>
#include <string>
#include <vector>

namespace stc {

bool ConfigValidator::validateRoot(const nlohmann::json &config) const {
  const std::vector<std::string> required_sections = {"defaults",
                                                      "environments"};
  for (const auto &section : required_sections) {
    if (!config.contains(section) || !config[section].is_object()) {
      throw std::runtime_error("ConfigValidator: Missing required section: " +
                               section);
    }
  }
  if (config["defaults"].empty()) {
    throw std::runtime_error(
        "ConfigValidator: Defaults section cannot be empty");
  }
  
  if (config.contains("metrics_port")) {
    if (!config["metrics_port"].is_number_integer()) {
        throw std::runtime_error("ConfigValidator: 'metrics_port' must be an integer");
    }
    int port = config["metrics_port"].get<int>();
    if (port < 0 || port > 65535) {
        throw std::runtime_error("ConfigValidator: 'metrics_port' out of range [0, 65535]");
    }
}
  return true;
}

bool ConfigValidator::validateSources(const nlohmann::json &sources) const {
  if (!sources.is_array()) {
    throw std::runtime_error("ConfigValidator: Sources must be an array");
  }
  // обязательные параметры
  const std::vector<std::string> required_fields = {
      "name", "type", "path", "file_mask", "processed_dir"};
  // Допустимые стратегии мониторинга файловой системы
  const std::vector<std::string> valid_strategies = {"auto", "inotify",
                                                     "polling"};

  for (const auto &source : sources) {
    if (!source.is_object()) {
      throw std::runtime_error(
          "ConfigValidator: Source entry must be an object");
    }

    for (const auto &field : required_fields) {
      if (!source.contains(field) || !source[field].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: Missing or invalid required field in source: " +
            field);
      }
    }

    const std::string source_name = source["name"].get<std::string>();
    const std::string type = source["type"].get<std::string>();

    if (type == "ftp" || type == "sftp") {
      validateFtpFields(source);
    }

    // --- НОВОЕ: Валидация стратегии мониторинга ФС ---
    if (source.contains("monitoring_strategy")) {
      if (!source["monitoring_strategy"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: 'monitoring_strategy' must be a string in "
            "source: " +
            source_name);
      }
      const std::string strategy =
          source["monitoring_strategy"].get<std::string>();
      if (std::find(valid_strategies.begin(), valid_strategies.end(),
                    strategy) == valid_strategies.end()) {
        throw std::runtime_error(
            "ConfigValidator: Invalid 'monitoring_strategy' value '" +
            strategy + "' in source: " + source_name);
      }
    }
  }
  return true;
}

void ConfigValidator::validateFtpFields(const nlohmann::json &source) const {
  const std::vector<std::string> required_ftp_fields = {"username", "password"};
  for (const auto &field : required_ftp_fields) {
    if (!source.contains(field) || !source[field].is_string()) {
      throw std::runtime_error(
          "ConfigValidator: FTP source missing required field: " + field);
    }
  }
  if (source.contains("port") && !source["port"].is_number()) {
    throw std::runtime_error(
        "ConfigValidator: Invalid port type in FTP source");
  }
}

bool ConfigValidator::validateLogging(const nlohmann::json &logging) const {
  if (!logging.is_array()) {
    throw std::runtime_error(
        "ConfigValidator: Logging config must be an array");
  }

  const std::vector<std::string> valid_types = {"console", "sync_file",
                                                "async_file"};
  const std::vector<std::string> valid_levels = {
      "trace", "debug", "info", "warning", "error", "critical"};
  const std::vector<std::string> valid_formatters = {"text", "json", "xml"};
  const std::vector<std::string> valid_rotation_types = {"size", "time",
                                                         "circular"};

  for (const auto &logger : logging) {
    if (!logger.is_object()) {
      throw std::runtime_error(
          "ConfigValidator: Logger entry must be an object");
    }

    // 1. Валидация типа приемника (Sink)
    if (!logger.contains("type") || !logger["type"].is_string()) {
      throw std::runtime_error(
          "ConfigValidator: Logger missing 'type' field or it is not a string");
    }
    const std::string type = logger["type"].get<std::string>();
    if (std::find(valid_types.begin(), valid_types.end(), type) ==
        valid_types.end()) {
      throw std::runtime_error("ConfigValidator: Invalid logger type: " + type);
    }

    // 2. Валидация уровня логирования (опционально)
    if (logger.contains("level")) {
      if (!logger["level"].is_string()) {
        throw std::runtime_error("ConfigValidator: 'level' must be a string");
      }
      const std::string level = logger["level"].get<std::string>();
      if (std::find(valid_levels.begin(), valid_levels.end(), level) ==
          valid_levels.end()) {
        throw std::runtime_error("ConfigValidator: Invalid log level: " +
                                 level);
      }
    }

    // 3. Валидация форматтера (опционально)
    if (logger.contains("formatter")) {
      if (!logger["formatter"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: 'formatter' must be a string");
      }
      const std::string formatter = logger["formatter"].get<std::string>();
      if (std::find(valid_formatters.begin(), valid_formatters.end(),
                    formatter) == valid_formatters.end()) {
        throw std::runtime_error("ConfigValidator: Invalid formatter type: " +
                                 formatter);
      }
    }

    // 4. Валидация пути к файлу (обязательно для файловых синков)
    if (type == "sync_file" || type == "async_file") {
      if (!logger.contains("file") || !logger["file"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: File logger missing 'file' path or it is not a "
            "string");
      }
    }

    // 5. Валидация политики ротации (опционально)
    if (logger.contains("rotation")) {
      const auto &rot = logger["rotation"];
      if (!rot.is_object()) {
        throw std::runtime_error(
            "ConfigValidator: 'rotation' must be an object");
      }
      if (!rot.contains("type") || !rot["type"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: Rotation missing 'type' field");
      }
      const std::string rot_type = rot["type"].get<std::string>();
      if (std::find(valid_rotation_types.begin(), valid_rotation_types.end(),
                    rot_type) == valid_rotation_types.end()) {
        throw std::runtime_error("ConfigValidator: Invalid rotation type: " +
                                 rot_type);
      }
      if (rot_type == "size" || rot_type == "circular") {
        if (!rot.contains("max_size_mb") || !rot["max_size_mb"].is_number() ||
            rot["max_size_mb"].get<double>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'max_size_mb' must be a positive number for " +
              rot_type + " rotation");
        }
        if (!rot.contains("max_archives") ||
            !rot["max_archives"].is_number_integer() ||
            rot["max_archives"].get<int>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'max_archives' must be a positive integer "
              "for " +
              rot_type + " rotation");
        }
      } else if (rot_type == "time") {
        if (!rot.contains("interval_sec") || !rot["interval_sec"].is_number() ||
            rot["interval_sec"].get<int>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'interval_sec' must be a positive number for "
              "time rotation");
        }
        if (!rot.contains("time_format") || !rot["time_format"].is_string() ||
            rot["time_format"].get<std::string>().empty()) {
          throw std::runtime_error(
              "ConfigValidator: 'time_format' must be a non-empty string for "
              "time rotation");
        }
      }
    }
  }
  return true;
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configvalidator.hpp
================================================
/**
@file configvalidator.hpp
@brief Валидация структуры JSON-конфигурации.
@version 2.0.0
@date 2026-07-20
*/
#pragma once

#include <nlohmann/json.hpp>

namespace stc {

/**
@class ConfigValidator
@brief Предоставляет методы валидации JSON-конфига сервиса.
*/
class ConfigValidator {
 public:
  /**
  @brief Проверяет наличие обязательных корневых секций.
  @param[in] config JSON-объект конфигурации.
  @return true Если обе секции присутствуют и корректны.
  @throw std::runtime_error При отсутствии или некорректном типе секции.
  */
  bool validateRoot(const nlohmann::json &config) const;

  /**
  @brief Проверяет массив источников файлов.
  @param[in] sources JSON-массив объектов-источников.
  @return true Если все элементы массива валидны.
  @throw std::runtime_error При некорректном формате или отсутствии полей.
  */
  bool validateSources(const nlohmann::json &sources) const;

  /**
  @brief Проверяет секцию логирования конфигурации.
  @param[in] logging JSON-массив конфигураций логгеров.
  @return true Если все записи корректны.
  @throw std::runtime_error При нарушении структуры или типов.
  */
  bool validateLogging(const nlohmann::json &logging) const;

 private:
  /**
  @private
  @brief Проверяет обязательные поля FTP/SFTP-источника.
  @param[in] source JSON-объект одного источника.
  @throw std::runtime_error При отсутствии или неверном типе полей.
  */
  void validateFtpFields(const nlohmann::json &source) const;
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/enviromentprocessor.cpp
================================================
/**
 * @file environmentprocessor.cpp
 *
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 *
 * @brief Реализация методов EnvironmentProcessor
 */
#include "enviromentprocessor.hpp"

#include <algorithm>
#include <cstdlib>

using namespace std;

void EnvironmentProcessor::process(nlohmann::json &config) const {
  walkJson(config, [this](string &value) { resolveVariable(value); });
}

void EnvironmentProcessor::walkJson(nlohmann::json &node,
                                    function<void(string &)> func) const {
  if (node.is_object()) {
    for (auto &item : node.items()) {
      auto &value = item.value();
      walkJson(value, func);
    }
  } else if (node.is_array()) {
    for (auto &element : node) {
      walkJson(element, func);
    }
  } else if (node.is_string()) {
    string str = node.get<string>();
    func(str);
    node = str;
  }
}

void EnvironmentProcessor::resolveVariable(std::string &value) const {
  size_t start_pos = 0;
  const string prefix = "$ENV{";

  while ((start_pos = value.find(prefix, start_pos)) != string::npos) {
    size_t end_pos = value.find('}', start_pos + prefix.length());
    if (end_pos == string::npos) break;

    string var_name = value.substr(start_pos + prefix.length(),
                                   end_pos - start_pos - prefix.length());

    if (const char *env_val = getenv(var_name.c_str())) {
      value.replace(start_pos, end_pos - start_pos + 1, env_val);
      start_pos += strlen(env_val);
    } else {
      start_pos = end_pos + 1;
    }
  }
}


================================================
FILE: src/infrastructure/configuration/enviromentprocessor.hpp
================================================
/**
 * @file environmentprocessor.hpp
 * @brief Подстановка значений переменных окружения в JSON-конфигурацию
 *
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 *
 * @details
 * Модуль реализует рекурсивную подстановку шаблонов `$ENV{VAR}` в любом
 * строковом узле JSON-объекта конфигурации. Поддерживает вложенные объекты
 * и массивы, создавая механизмы обхода на всех уровнях. Использует
 * стандартную функцию `getenv()` для получения значений переменных
 * окружения.
 *
 * @note Не потокобезопасенне, не обеспечивает внутреннюю синхронизацию и
 * должен вызываться в однопоточном режиме или защищаться внешними мьютексами.
 * @warning Шаблоны вида `$ENV{VAR}` остаются неизменными, если переменная
 *          не установлена в окружении
 *
 * @version 1.0
 * @since 1.0
 */

#pragma once

#include <nlohmann/json.hpp>
#include <string>

/**
 * @defgroup Configuration Компоненты управления конфигурацией
 */

/**
 * @defgroup InternalMethods Внутренние (приватные) методы классов
 */

/**
 * @class EnvironmentProcessor
 * @brief Обработка шаблонов переменных окружения в конфиге
 *
 * @details
 * Обходит JSON-дерево, заменяя все вхождения `$ENV{VAR}` в строках на
 * значения переменных окружения. Поддержка объектов, массивов и строковых
 * узлов обеспечивает универсальность даже для сложных конфигураций.
 *
 * @ingroup Configuration
 */
class EnvironmentProcessor {
 public:
  /**
     * @brief Выполняет подстановку переменных среды в JSON
     *
     * @param[in,out] config JSON-объект для обработки; строковые узлы
     *                       изменяются на значения переменных среды
     *
     * @throw std::bad_alloc Если не хватает памяти для обхода JSON [1]
     *
     * @note Вызов разбивает JSON на узлы и передаёт каждую строку в
     *       `resolveVariable()`
     * @warning Не бросает исключений при отсутствии переменной окружения
     *
     * @code
     nlohmann::json cfg = R"({
       "path": "$ENV{HOME}/app",
       "nested": { "user": "$ENV{USER}" }
     })"_json;
     EnvironmentProcessor ep;
     ep.process(cfg);
     // После выполнения cfg["path"] == "/home/alice/app"
     @endcode
     */
  void process(nlohmann::json &config) const;

  /**
     * @brief Заменяет все шаблоны `$ENV{VAR}` в строке
     *
     * @param[in,out] value Исходная строка; в ней все вхождения
     *                      `$ENV{VAR}` заменяются на getenv("VAR")
     *
     * @details
     * Выполняет поиск префикса `$ENV{`, извлекает имя переменной до `}`,
     * получает её значение через `getenv()` и заменяет в строке.
     *
     * @warning Не поддерживает вложенные или пересекающиеся шаблоны
     *
     * @code
     std::string s = "Service: $ENV{SERVICE_NAME}";
     EnvironmentProcessor ep;
     ep.resolveVariable(s);
     // При SERVICE_NAME=filter => s == "Service: filter"
     @endcode
     */
  void resolveVariable(std::string &value) const;

 private:
  /**
     * @brief Рекурсивный обход JSON-узлов с применением функции к строкам
     * @ingroup InternalMethods
     *
     * @param[in,out] node JSON-узел (объект, массив или строка)
     * @param[in] func Функция-обработчик, применяемая к каждому строковому узлу
     *
     * @details
     * - Если `node` объект — обходит все поля
     * - Если `node` массив — обходит каждый элемент
     * - Если `node` строка — применяет `func` к значению
     *
     * @warning Игнорирует числовые, логические и null-узлы
     *
     * @code
     nlohmann::json j = R"({
       "arr": ["$ENV{A}", {"k":"$ENV{B}"}]
     })"_json;
     EnvironmentProcessor ep;
     ep.walkJson(j, [](std::string &s){ s += "_OK"; });
     @endcode
     */
  void walkJson(nlohmann::json &node,
                std::function<void(std::string &)> func) const;
};


================================================
FILE: src/infrastructure/logging/logger_factory.cpp
================================================
/**
@file logger_factory.cpp
@brief Реализация фабрики диспетчера логирования.
@version 1.0.0
@date 2026-07-17
*/
#include "logger_factory.hpp"

#include <stdexcept>
#include <string>

#include "stc/logger/filters/level_filter.hpp"
#include "stc/logger/formatters/json_formatter.hpp"
#include "stc/logger/formatters/text_formatter.hpp"
#include "stc/logger/formatters/xml_formatter.hpp"
#include "stc/logger/logger.hpp"
#include "stc/logger/sinks/console/console_sink.hpp"
#include "stc/logger/sinks/file/async_file_sink.hpp"
#include "stc/logger/sinks/file/circular_rotation_policy.hpp"
#include "stc/logger/sinks/file/file_sink.hpp"
#include "stc/logger/sinks/file/size_rotation_policy.hpp"
#include "stc/logger/sinks/file/time_rotation_policy.hpp"

namespace stc {

stc::logger::LogLevel LoggerFactory::ParseLogLevel(
    const std::string& level_str) {
  if (level_str == "trace") return stc::logger::LogLevel::kTrace;
  if (level_str == "debug") return stc::logger::LogLevel::kDebug;
  if (level_str == "info") return stc::logger::LogLevel::kInfo;
  if (level_str == "warning") return stc::logger::LogLevel::kWarning;
  if (level_str == "error") return stc::logger::LogLevel::kError;
  if (level_str == "critical") return stc::logger::LogLevel::kCritical;

  // Defensive programming: fallback на Info вместо генерации исключения,
  // так как валидация уже должна была быть пройдена в ConfigValidator.
  return stc::logger::LogLevel::kInfo;
}

std::shared_ptr<stc::logger::ILogFormatter> LoggerFactory::CreateFormatter(
    const std::string& type) {
  if (type == "json") return std::make_shared<stc::logger::JsonFormatter>();
  if (type == "xml") return std::make_shared<stc::logger::XmlFormatter>();
  return std::make_shared<stc::logger::TextFormatter>();
}

std::shared_ptr<stc::logger::IRotationPolicy>
LoggerFactory::CreateRotationPolicy(
    const std::optional<RotationConfig>& config) {
  if (!config.has_value()) {
    return nullptr;
  }

  const auto& rc = config.value();
  if (rc.type == "size") {
    return std::make_shared<stc::logger::SizeRotationPolicy>(rc.max_size_bytes,
                                                             rc.max_archives);
  }
  if (rc.type == "time") {
    return std::make_shared<stc::logger::TimeRotationPolicy>(rc.interval_sec,
                                                             rc.time_format);
  }
  if (rc.type == "circular") {
    return std::make_shared<stc::logger::CircularRotationPolicy>(
        rc.max_size_bytes, rc.max_archives);
  }

  return nullptr;
}

std::shared_ptr<stc::logger::ILogSink> LoggerFactory::CreateSink(
    const LoggerSinkConfig& config) {
  auto formatter = CreateFormatter(config.formatter);
  auto filter =
      std::make_shared<stc::logger::LevelFilter>(ParseLogLevel(config.level));
  auto rotation = CreateRotationPolicy(config.rotation);

  if (config.type == "console") {
    return std::make_shared<stc::logger::ConsoleSink>(std::move(formatter),
                                                      std::move(filter));
  }

  if (config.type == "sync_file") {
    return std::make_shared<stc::logger::FileSink>(
        config.file_path, std::move(formatter), std::move(filter),
        std::move(rotation));
  }

  if (config.type == "async_file") {
    return std::make_shared<stc::logger::AsyncFileSink>(
        config.file_path, std::move(formatter), std::move(filter),
        std::move(rotation));
  }

  throw std::invalid_argument("LoggerFactory: Unsupported sink type: " +
                              config.type);
}

std::shared_ptr<stc::logger::ILogger> LoggerFactory::Create(
    const std::vector<LoggerSinkConfig>& sinks_configs) {
  auto logger = std::make_shared<stc::logger::Logger>("XmlFilterService");

  if (sinks_configs.empty()) {
    // Fallback: если конфигурация не содержит синков, гарантируем
    // наличие хотя бы консольного вывода для предотвращения "немого" режима.
    auto fallback_formatter = std::make_shared<stc::logger::TextFormatter>();
    auto fallback_filter = std::make_shared<stc::logger::LevelFilter>(
        stc::logger::LogLevel::kInfo);
    logger->AddSink(std::make_shared<stc::logger::ConsoleSink>(
        std::move(fallback_formatter), std::move(fallback_filter)));
    return logger;
  }

  for (const auto& sink_config : sinks_configs) {
    auto sink = CreateSink(sink_config);
    logger->AddSink(std::move(sink));
  }

  return logger;
}

}  // namespace stc


================================================
FILE: src/infrastructure/logging/logger_factory.hpp
================================================
/**
@file logger_factory.hpp
@brief Фабрика для создания и конфигурирования диспетчера логирования.
@version 1.0.0
@date 2026-07-17
*/
#pragma once

#include <memory>
#include <vector>

#include "../../domain/logging_config.hpp"
#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/ilog_sink.hpp"
#include "stc/logger/ilogger.hpp"
#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace stc {

/**
@class LoggerFactory
@brief Предоставляет статические методы для сборки экземпляра
stc::logger::ILogger.
*/
class LoggerFactory {
 public:
  /**
  @brief Создает и конфигурирует диспетчер логирования на основе DTO.
  @param[in] sinks_configs Вектор строгих структур конфигурации приемников.
  @return std::shared_ptr<stc::logger::ILogger> Указатель на настроенный логгер.
  @throw std::invalid_argument При наличии неподдерживаемых типов в DTO.
  */
  static std::shared_ptr<stc::logger::ILogger> Create(
      const std::vector<LoggerSinkConfig>& sinks_configs);

 private:
  /**
  @private
  @brief Преобразует строковое представление уровня в строгий enum.
  @param[in] level_str Строка уровня (trace, debug, info, warning, error,
  critical).
  @return stc::logger::LogLevel Соответствующее значение перечисления.
  */
  static stc::logger::LogLevel ParseLogLevel(const std::string& level_str);

  /**
  @private
  @brief Создает экземпляр форматтера по его строковому идентификатору.
  @param[in] type Тип форматтера (text, json, xml).
  @return std::shared_ptr<stc::logger::ILogFormatter> Указатель на форматтер.
  */
  static std::shared_ptr<stc::logger::ILogFormatter> CreateFormatter(
      const std::string& type);

  /**
  @private
  @brief Создает стратегию ротации на основе опциональных параметров DTO.
  @param[in] config Опциональная структура параметров ротации.
  @return std::shared_ptr<stc::logger::IRotationPolicy> Указатель на политику
  или nullptr.
  */
  static std::shared_ptr<stc::logger::IRotationPolicy> CreateRotationPolicy(
      const std::optional<RotationConfig>& config);

  /**
  @private
  @brief Агрегирует компоненты (Formatter, Filter, Policy) в готовый Sink.
  @param[in] config Конфигурация конкретного приемника.
  @return std::shared_ptr<stc::logger::ILogSink> Указатель на созданный Sink.
  @throw std::invalid_argument Если тип приемника не поддерживается.
  */
  static std::shared_ptr<stc::logger::ILogSink> CreateSink(
      const LoggerSinkConfig& config);
};

}  // namespace stc


================================================
FILE: src/infrastructure/metrics/metrics_http_server.cpp
================================================
/**
 * @file metrics_http_server.cpp
 * @brief Реализация минималистичного HTTP-сервера для экспозиции.
 * @since 4.1.0
 * @date 28.09.2026
 */
#include "metrics_http_server.hpp"

#include <arpa/inet.h>
#include <poll.h>
#include <sys/socket.h>
#include <unistd.h>

#include <cstring>
#include <stdexcept>
#include <string_view>

namespace stc {

MetricsHttpServer::MetricsHttpServer(uint16_t port, 
                                     std::function<std::string()> payload_provider)
    : port_(port), payload_provider_(std::move(payload_provider)) {
    if (port_ == 0) {
        throw std::invalid_argument("MetricsHttpServer: port cannot be 0");
    }
    if (!payload_provider_) {
        throw std::invalid_argument("MetricsHttpServer: payload_provider cannot be null");
    }
}

MetricsHttpServer::~MetricsHttpServer() {
    Stop();
}

void MetricsHttpServer::Start() {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    if (fd < 0) {
        throw std::runtime_error("MetricsHttpServer: socket creation failed");
    }

    int opt = 1;
    setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));

    struct sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY;
    address.sin_port = htons(port_);

    if (bind(fd, (struct sockaddr*)&address, sizeof(address)) < 0) {
        close(fd);
        throw std::runtime_error("MetricsHttpServer: bind failed on port " + std::to_string(port_));
    }

    if (listen(fd, 10) < 0) {
        close(fd);
        throw std::runtime_error("MetricsHttpServer: listen failed");
    }

    server_fd_.store(fd, std::memory_order_release);

    worker_thread_ = std::jthread([this](std::stop_token stoken) {
        WorkerLoop(stoken);
    });
}

void MetricsHttpServer::Stop() noexcept {
    worker_thread_.request_stop();
    
    int fd = server_fd_.exchange(-1, std::memory_order_acq_rel);
    if (fd >= 0) {
        shutdown(fd, SHUT_RDWR);
        close(fd);
    }

    if (worker_thread_.joinable()) {
        worker_thread_.join();
    }
}

void MetricsHttpServer::WorkerLoop(std::stop_token stoken) {
    struct pollfd pfd{};
    pfd.fd = server_fd_.load(std::memory_order_acquire);
    pfd.events = POLLIN;

    while (!stoken.stop_requested()) {
        // Таймаут 500 мс для периодической проверки stoken
        int poll_result = poll(&pfd, 1, 500);

        if (poll_result < 0) {
            if (errno == EINTR) continue;
            break; // Сокет закрыт или произошла ошибка
        }

        if (poll_result > 0 && (pfd.revents & POLLIN)) {
            struct sockaddr_in client_addr{};
            socklen_t client_len = sizeof(client_addr);
            int client_fd = accept(pfd.fd, (struct sockaddr*)&client_addr, &client_len);
            
            if (client_fd >= 0) {
                HandleClient(client_fd);
            }
        }
    }
}

void MetricsHttpServer::HandleClient(int client_fd) {
    // Установка таймаута на чтение, чтобы избежать зависания на медленных клиентах
    struct timeval tv{1, 0};
    setsockopt(client_fd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof(tv));

    char buffer[1024];
    ssize_t bytes_read = read(client_fd, buffer, sizeof(buffer) - 1);
    
    std::string response;

    if (bytes_read > 0) {
        buffer[bytes_read] = '\0';
        std::string_view request(buffer, bytes_read);

        // Минималистичный парсинг: проверяем только первую строку
        if (request.starts_with("GET /metrics") && 
            (request.size() < 13 || request[12] == ' ' || request[12] == '?')) {
            try {
                std::string payload = payload_provider_();
                response = BuildHttpResponse(200, "OK", payload);
            } catch (...) {
                response = BuildHttpResponse(500, "Internal Server Error", "Metrics generation failed");
            }
        } else {
            response = BuildHttpResponse(404, "Not Found", "Use GET /metrics");
        }
    } else {
        response = BuildHttpResponse(400, "Bad Request", "Empty request");
    }

    send(client_fd, response.c_str(), response.size(), MSG_NOSIGNAL);
    close(client_fd);
}

std::string MetricsHttpServer::BuildHttpResponse(int status_code, 
                                                 const std::string& status_text, 
                                                 const std::string& body) {
    std::string response;
    response.reserve(128 + body.size());
    
    response.append("HTTP/1.1 ");
    response.append(std::to_string(status_code));
    response.append(" ");
    response.append(status_text);
    response.append("\r\n");
    
    response.append("Content-Type: text/plain; version=0.0.4; charset=utf-8\r\n");
    response.append("Content-Length: ");
    response.append(std::to_string(body.size()));
    response.append("\r\n");
    response.append("Connection: close\r\n");
    response.append("\r\n");
    
    response.append(body);
    return response;
}

} // namespace stc


================================================
FILE: src/infrastructure/metrics/metrics_http_server.hpp
================================================
/**
 * @file metrics_http_server.hpp
 * @brief Минималистичный HTTP-сервер для экспозиции метрик.
 * @since 4.1.0
 * @date 28.09.2026
 */
#pragma once

#include <atomic>
#include <cstdint>
#include <functional>
#include <string>
#include <thread>

namespace stc {

/**
 * @class MetricsHttpServer
 * @brief Инкапсулирует сетевой ввод-вывод для отдачи текстового
 *        дампа метрик в формате Prometheus Text Exposition.
 * @since 4.1.0
 */
class MetricsHttpServer {
public:
    /**
     * @brief Конструирует экземпляр HTTP-сервера.
     * @param[in] port TCP-порт для прослушивания.
     * @param[in] payload_provider Делегат для получения текста.
     * @throws std::invalid_argument Если port равен 0 или
     *         payload_provider пуст.
     * @since 4.1.0
     */
    MetricsHttpServer(uint16_t port, std::function<std::string()> payload_provider);

    /// @brief Деструктор. Останавливает поток и закрывает сокет.
    ~MetricsHttpServer();

    MetricsHttpServer(const MetricsHttpServer&) = delete;
    MetricsHttpServer& operator=(const MetricsHttpServer&) = delete;

    /**
     * @brief Инициализирует сокет и запускает фоновый поток.
     * @throws std::runtime_error При ошибках создания сокета,
     *         bind или listen.
     * @since 4.1.0
     */
    void Start();

    /// @brief Останавливает фоновый поток и освобождает ресурсы.
    void Stop() noexcept;

private:
    /**
     * @brief Основной цикл обработки входящих соединений.
     * @param[in] stoken Токен кооперативной остановки потока.
     * @private
     * @since 4.1.0
     */
    void WorkerLoop(std::stop_token stoken);

    /**
     * @brief Обрабатывает один HTTP-запрос от клиента.
     * @param[in] client_fd Файловый дескриптор соединения.
     * @private
     * @since 4.1.0
     */
    void HandleClient(int client_fd);

    /**
     * @brief Формирует валидный HTTP-ответ.
     * @param[in] status_code Код состояния HTTP.
     * @param[in] status_text Текстовое представление статуса.
     * @param[in] body Тело ответа.
     * @return std::string Сформированная строка HTTP-ответа.
     * @private
     * @since 4.1.0
     */
    static std::string BuildHttpResponse(int status_code, 
                                         const std::string& status_text, 
                                         const std::string& body);

    /// @brief TCP-порт для прослушивания.
    uint16_t port_;
    
    /// @brief Делегат для получения payload.
    std::function<std::string()> payload_provider_;
    
    /// @brief Файловый дескриптор слушающего сокета.
    std::atomic<int> server_fd_{-1};
    
    /// @brief Фоновый поток обработки соединений.
    std::jthread worker_thread_;
};

} // namespace stc


================================================
FILE: src/infrastructure/storage/AdapterFactory.cpp
================================================
/**
@file adapterfactory.cpp
@brief Реализация фабрики адаптеров файловых хранилищ.
@version 2.2.0
@date 2026-07-24
*/
#include "AdapterFactory.hpp"

#include <algorithm>
#include <stdexcept>

#include "FtpFileAdapter.hpp"
#include "LocalStorageAdapter.hpp"

namespace stc {

AdapterFactory::AdapterFactory() { registerBuiltinAdapters(); }

std::unique_ptr<IFileStorage> AdapterFactory::createAdapter(
    const SourceConfig& config,
    std::shared_ptr<stc::logger::ILogger> logger) const {
  std::lock_guard<std::mutex> lock(mutex_);

  if (config.type.empty()) {
    throw std::invalid_argument("Storage type cannot be empty");
  }

  auto it = creators_.find(config.type);
  if (it == creators_.end()) {
    throw std::invalid_argument("Unsupported storage type: " + config.type);
  }

  try {
    auto adapter = it->second(config, logger);
    if (logger) {
      logger->Info("Created adapter for type: " + config.type +
                   ", path: " + config.path);
    }
    return adapter;
  } catch (const std::exception& e) {
    if (logger) {
      logger->Error("Failed to create adapter for type " + config.type + ": " +
                    e.what());
    }
    throw std::runtime_error("Adapter creation failed: " +
                             std::string(e.what()));
  }
}

void AdapterFactory::registerAdapter(const std::string& type,
                                     CreatorFunction creator) {
  std::lock_guard<std::mutex> lock(mutex_);
  if (type.empty()) {
    throw std::invalid_argument("Adapter type cannot be empty");
  }
  if (!creator) {
    throw std::invalid_argument("Creator function cannot be null");
  }
  creators_[type] = std::move(creator);
}

bool AdapterFactory::isSupported(const std::string& type) const noexcept {
  std::lock_guard<std::mutex> lock(mutex_);
  return creators_.find(type) != creators_.end();
}

std::vector<std::string> AdapterFactory::getSupportedTypes() const {
  std::lock_guard<std::mutex> lock(mutex_);
  std::vector<std::string> types;
  types.reserve(creators_.size());
  for (const auto& [type, _] : creators_) {
    types.push_back(type);
  }
  std::sort(types.begin(), types.end());
  return types;
}

void AdapterFactory::registerBuiltinAdapters() {
  registerAdapter("local", [](const SourceConfig& config,
                              std::shared_ptr<stc::logger::ILogger> logger) {
    return std::make_unique<LocalStorageAdapter>(config, std::move(logger));
  });

  registerAdapter("ftp", [](const SourceConfig& config,
                            std::shared_ptr<stc::logger::ILogger> logger) {
    if (!config.hasRequiredParams({"username", "password"})) {
      throw std::invalid_argument(
          "FTP source requires 'username' and 'password' parameters");
    }
    return std::make_unique<FtpFileAdapter>(config, std::move(logger));
  });
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/AdapterFactory.hpp
================================================
/**
@file adapterfactory.hpp
@brief Фабрика для создания адаптеров файловых хранилищ.
@version 2.2.0
@date 2026-07-24
*/
#pragma once

#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <unordered_map>
#include <vector>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@class AdapterFactory
@brief Фабрика для создания адаптеров файловых хранилищ.
*/
class AdapterFactory {
 public:
  /// @brief Тип функции-производителя адаптеров.
  using CreatorFunction = std::function<std::unique_ptr<IFileStorage>(
      const SourceConfig&, std::shared_ptr<stc::logger::ILogger>)>;

  /// @brief Конструктор фабрики. Регистрирует встроенные адаптеры.
  AdapterFactory();

  /**
   * @brief Создаёт адаптер указанного типа на основе конфигурации.
   * @param[in] config Настройки источника данных.
   * @param[in] logger Диспетчер логирования.
   * @return std::unique_ptr<IFileStorage> Умный указатель на созданный адаптер.
   * @throw std::invalid_argument Если тип хранилища не поддерживается или
   * конфигурация невалидна.
   */
  std::unique_ptr<IFileStorage> createAdapter(
      const SourceConfig& config,
      std::shared_ptr<stc::logger::ILogger> logger) const;

  /**
   * @brief Регистрирует новый тип адаптера в фабрике.
   * @param[in] type Строковый идентификатор типа хранилища.
   * @param[in] creator Функция-производитель адаптера.
   * @throw std::invalid_argument Если тип пуст или функция-производитель равна
   * nullptr.
   */
  void registerAdapter(const std::string& type, CreatorFunction creator);

  /**
   * @brief Проверяет поддержку типа хранилища.
   * @param[in] type Строковый идентификатор типа хранилища.
   * @return true Если тип поддерживается, иначе false.
   */
  bool isSupported(const std::string& type) const noexcept;

  /**
   * @brief Возвращает список всех поддерживаемых типов адаптеров.
   * @return std::vector<std::string> Вектор поддерживаемых типов.
   */
  std::vector<std::string> getSupportedTypes() const;

 private:
  /** @private
   * @brief Регистрирует встроенные адаптеры: local, ftp. */
  void registerBuiltinAdapters();

  /** @private
   * @brief Реестр функций-производителей адаптеров. */
  std::unordered_map<std::string, CreatorFunction> creators_;

  /** @private
   * @brief Мьютекс для синхронизации доступа к реестру. */
  mutable std::mutex mutex_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/storage/FtpFileAdapter.cpp
================================================
/**
@file FtpFileAdapter.cpp
@brief Реализация адаптера FTP файловой системы.
@version 2.0.0
@date 2026-07-17
*/
#include "FtpFileAdapter.hpp"

#include <sys/stat.h>

#include <algorithm>
#include <fstream>
#include <regex>
#include <sstream>

namespace stc {

FtpFileAdapter::FtpFileAdapter(const SourceConfig &config,
                               std::shared_ptr<stc::logger::ILogger> logger)
    : config_(config), port_(21), pollingInterval_(config.check_interval) {
  logger_ = std::move(logger);  // Инициализация члена базового класса

  validatePath(config_.path);
  validateFtpConfig();

  std::regex ftpRegex(R"(ftp://([^:/]+)(?::(\d+))?(/.*)?$)");
  std::smatch matches;
  if (std::regex_match(config_.path, matches, ftpRegex)) {
    server_ = matches[1].str();
    if (matches[2].matched) {
      port_ = std::stoi(matches[2].str());
    }
    ftpUrl_ = "ftp://" + server_ + ":" + std::to_string(port_) + "/";
  } else {
    throw std::invalid_argument("Invalid FTP URL format: " + config_.path);
  }

  auto it = config_.params.find("username");
  if (it != config_.params.end()) username_ = it->second;
  it = config_.params.find("password");
  if (it != config_.params.end()) password_ = it->second;

  if (logger_) logger_->Info("FtpFileAdapter created for: " + ftpUrl_);
}

FtpFileAdapter::~FtpFileAdapter() {
  try {
    stopMonitoring();
    disconnect();
    if (logger_) logger_->Debug("FtpFileAdapter destroyed");
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

std::vector<std::string> FtpFileAdapter::listFiles(const std::string &path) {
  std::vector<std::string> files;
  if (!connected_) {
    if (logger_) logger_->Warning("FTP adapter not connected");
    return files;
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(path);
    CurlResponse response;
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    curl_easy_setopt(curl, CURLOPT_DIRLISTONLY, 1L);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 30L);
    CURLcode res = curl_easy_perform(curl);
    if (res != CURLE_OK) {
      curl_easy_cleanup(curl);
      throw std::runtime_error("FTP LIST failed: " +
                               std::string(curl_easy_strerror(res)));
    }
    files = parseFileList(response.data);
    files.erase(std::remove_if(files.begin(), files.end(),
                               [this](const std::string &filename) {
                                 return !matchesFileMask(
                                     fs::path(filename).filename().string());
                               }),
                files.end());
    if (logger_)
      logger_->Debug("Found " + std::to_string(files.size()) +
                     " files on FTP server");
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
  return files;
}

void FtpFileAdapter::downloadFile(const std::string &remotePath,
                                  const std::string &localPath) {
  validatePath(remotePath);
  validatePath(localPath);
  if (!connected_) {
    throw std::runtime_error("FTP adapter not connected");
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(remotePath);
    fs::path localDir = fs::path(localPath).parent_path();
    if (!localDir.empty()) fs::create_directories(localDir);
    FILE *file = fopen(localPath.c_str(), "wb");
    if (!file) {
      curl_easy_cleanup(curl);
      throw std::ios_base::failure("Cannot create local file: " + localPath);
    }
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, file);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 300L);
    CURLcode res = curl_easy_perform(curl);
    fclose(file);
    if (res != CURLE_OK) {
      fs::remove(localPath);
      curl_easy_cleanup(curl);
      throw std::ios_base::failure("FTP download failed: " +
                                   std::string(curl_easy_strerror(res)));
    }
    if (logger_)
      logger_->Info("FTP file downloaded from " + url + " to " + localPath);
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
}

void FtpFileAdapter::upload(const std::string &localPath,
                            const std::string &remotePath) {
  validatePath(localPath);
  validatePath(remotePath);
  if (!connected_) {
    throw std::runtime_error("FTP adapter not connected");
  }
  if (!fs::exists(localPath)) {
    throw std::invalid_argument("Local file does not exist: " + localPath);
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(remotePath);
    FILE *file = fopen(localPath.c_str(), "rb");
    if (!file) {
      curl_easy_cleanup(curl);
      throw std::invalid_argument("Cannot open local file: " + localPath);
    }
    struct stat file_info;
    if (stat(localPath.c_str(), &file_info) != 0) {
      fclose(file);
      curl_easy_cleanup(curl);
      throw std::runtime_error("Cannot get file size: " + localPath);
    }
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_UPLOAD, 1L);
    curl_easy_setopt(curl, CURLOPT_READFUNCTION, readCallback);
    curl_easy_setopt(curl, CURLOPT_READDATA, file);
    curl_easy_setopt(curl, CURLOPT_INFILESIZE_LARGE,
                     (curl_off_t)file_info.st_size);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 600L);
    CURLcode res = curl_easy_perform(curl);
    fclose(file);
    if (res != CURLE_OK) {
      curl_easy_cleanup(curl);
      throw std::runtime_error("FTP upload failed: " +
                               std::string(curl_easy_strerror(res)));
    }
    if (logger_)
      logger_->Info("File uploaded from " + localPath + " to FTP: " + url);
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
}

void FtpFileAdapter::connect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (connected_) {
    if (logger_) logger_->Warning("FTP adapter already connected");
    return;
  }
  try {
    if (!checkServerAvailability()) {
      throw std::runtime_error("FTP server is not accessible: " + server_);
    }
    connected_ = true;
    if (logger_) logger_->Info("Connected to FTP server: " + ftpUrl_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("FTP connection failed: " + std::string(e.what()));
    throw std::runtime_error("Failed to connect to FTP: " +
                             std::string(e.what()));
  }
}

void FtpFileAdapter::disconnect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_) return;
  stopMonitoring();
  connected_ = false;
  if (logger_) logger_->Info("Disconnected from FTP server");
}

bool FtpFileAdapter::isConnected() const noexcept { return connected_.load(); }

void FtpFileAdapter::startMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_) {
    throw std::runtime_error("Cannot start FTP monitoring: not connected");
  }
  if (monitoring_) {
    if (logger_) logger_->Warning("FTP monitoring already started");
    return;
  }
  try {
    monitoring_ = true;
    monitoringThread_ = std::thread(&FtpFileAdapter::monitoringLoop, this);
    if (logger_)
      logger_->Info("Started FTP monitoring with " +
                    std::to_string(pollingInterval_.count()) + "s interval");
  } catch (const std::exception &e) {
    monitoring_ = false;
    if (logger_)
      logger_->Error("Failed to start FTP monitoring: " +
                     std::string(e.what()));
    throw std::runtime_error("FTP monitoring start failed: " +
                             std::string(e.what()));
  }
}

void FtpFileAdapter::stopMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!monitoring_) return;
  monitoring_ = false;
  if (monitoringThread_.joinable()) {
    monitoringThread_.join();
  }
  if (logger_) logger_->Info("Stopped FTP monitoring");
}

bool FtpFileAdapter::isMonitoring() const noexcept {
  return monitoring_.load();
}

void FtpFileAdapter::setCallback(FileDetectedCallback callback) {
  std::lock_guard<std::mutex> lock(mutex_);
  onFileDetected_ = std::move(callback);
}

size_t FtpFileAdapter::writeCallback(void *contents, size_t size, size_t nmemb,
                                     CurlResponse *response) {
  size_t totalSize = size * nmemb;
  response->data.append(static_cast<char *>(contents), totalSize);
  response->size += totalSize;
  return totalSize;
}

size_t FtpFileAdapter::readCallback(void *ptr, size_t size, size_t nmemb,
                                    FILE *stream) {
  return fread(ptr, size, nmemb, stream);
}

bool FtpFileAdapter::checkServerAvailability() const {
  CURL *curl = curl_easy_init();
  if (!curl) return false;
  bool available = false;
  try {
    CurlResponse response;
    curl_easy_setopt(curl, CURLOPT_URL, ftpUrl_.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 10L);
    curl_easy_setopt(curl, CURLOPT_DIRLISTONLY, 1L);
    CURLcode res = curl_easy_perform(curl);
    available = (res == CURLE_OK);
  } catch (...) {
    available = false;
  }
  curl_easy_cleanup(curl);
  return available;
}

void FtpFileAdapter::monitoringLoop() {
  while (monitoring_) {
    try {
      auto currentFiles = listFiles("");
      compareFilesList(currentFiles);
      lastFilesList_ = std::move(currentFiles);
    } catch (const std::exception &e) {
      if (logger_)
        logger_->Error("FTP monitoring error: " + std::string(e.what()));
    }
    auto start = std::chrono::steady_clock::now();
    while (monitoring_ &&
           (std::chrono::steady_clock::now() - start) < pollingInterval_) {
      std::this_thread::sleep_for(std::chrono::milliseconds(500));
    }
  }
}

std::vector<std::string> FtpFileAdapter::parseFileList(
    const std::string &listOutput) const {
  std::vector<std::string> files;
  std::istringstream stream(listOutput);
  std::string line;
  while (std::getline(stream, line)) {
    if (!line.empty() && line != "." && line != "..") {
      files.push_back(line);
    }
  }
  return files;
}

bool FtpFileAdapter::matchesFileMask(const std::string &filename) const {
  try {
    std::string pattern = config_.file_mask;
    std::replace(pattern.begin(), pattern.end(), '*', '.');
    size_t pos = 0;
    while ((pos = pattern.find(".", pos)) != std::string::npos) {
      if (pos + 1 < pattern.length() && pattern[pos + 1] != '*') {
        pattern.insert(pos, "\\");
        pos += 2;
      } else {
        pattern[pos] = '.';
        if (pos + 1 < pattern.length() && pattern[pos + 1] == '.') {
          pattern[pos + 1] = '*';
        }
        pos += 2;
      }
    }
    for (size_t i = 0; i < pattern.length(); ++i) {
      if (pattern[i] == '?') pattern[i] = '.';
    }
    std::regex mask_regex(pattern, std::regex_constants::icase);
    return std::regex_match(filename, mask_regex);
  } catch (const std::regex_error &e) {
    if (logger_)
      logger_->Warning("Invalid FTP file mask regex: " + config_.file_mask);
    return true;
  }
}

std::string FtpFileAdapter::buildFtpUrl(const std::string &path) const {
  std::string url = ftpUrl_;
  if (!path.empty()) {
    std::string cleanPath = path;
    if (cleanPath.front() == '/') cleanPath = cleanPath.substr(1);
    url += cleanPath;
  }
  return url;
}

void FtpFileAdapter::validateFtpConfig() const {
  if (config_.file_mask.empty()) {
    throw std::invalid_argument("FTP file mask cannot be empty");
  }
  std::vector<std::string> required_fields = {"username", "password"};
  for (const auto &field : required_fields) {
    if (config_.params.find(field) == config_.params.end()) {
      throw std::invalid_argument("Missing required FTP field: " + field);
    }
  }
}

void FtpFileAdapter::compareFilesList(
    const std::vector<std::string> &currentFiles) {
  for (const auto &file : currentFiles) {
    if (std::find(lastFilesList_.begin(), lastFilesList_.end(), file) ==
        lastFilesList_.end()) {
      if (logger_) logger_->Debug("New FTP file detected: " + file);
      if (onFileDetected_) onFileDetected_(file);
    }
  }
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/FtpFileAdapter.hpp
================================================
/**
 * @file FtpFileAdapter.hpp
 * @brief Адаптер для работы с FTP-хранилищами на базе libcurl.
 * @version 2.0.0
 * @date 2026-07-24
 */
#pragma once

#include <curl/curl.h>

#include <atomic>
#include <chrono>
#include <filesystem>
#include <memory>
#include <mutex>
#include <sstream>
#include <thread>
#include <vector>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace fs = std::filesystem;

namespace stc {

/**
 * @class FtpFileAdapter
 * @brief Реализует интерфейс IFileStorage для сетевых FTP-ресурсов.
 */
class FtpFileAdapter : public IFileStorage {
 public:
  /**
   * @brief Инициализирует адаптер FTP-соединения.
   * @param[in] config Строгая структура конфигурации источника.
   * @param[in] logger Диспетчер логирования.
   * @throw std::invalid_argument Если URL некорректен или отсутствуют
   * обязательные параметры (username, password).
   */
  explicit FtpFileAdapter(const SourceConfig &config,
                          std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Останавливает мониторинг, разрывает соединение и освобождает
  /// ресурсы libcurl.
  ~FtpFileAdapter() override;

  /**
   * @brief Возвращает список файлов в удаленной директории, соответствующих
   * маске.
   * @param[in] path Относительный путь к директории на FTP-сервере.
   * @return std::vector<std::string> Вектор имен найденных файлов.
   * @throw std::runtime_error При ошибках инициализации CURL, сетевого
   * взаимодействия или авторизации.
   */
  std::vector<std::string> listFiles(const std::string &path) override;

  /**
   * @brief Скачивает файл с FTP-сервера на локальный диск.
   * @param[in] remotePath Относительный путь к файлу на FTP-сервере.
   * @param[in] localPath Абсолютный или относительный путь для сохранения на
   * локальном диске.
   * @throw std::invalid_argument При некорректных путях (базовая проверка
   * validatePath).
   * @throw std::ios_base::failure При ошибках создания локального файла, записи
   * на диск или разрыва соединения.
   */
  void downloadFile(const std::string &remotePath,
                    const std::string &localPath) override;

  /**
   * @brief Загружает локальный файл на FTP-сервер.
   * @param[in] localPath Путь к существующему локальному файлу.
   * @param[in] remotePath Относительный путь для сохранения на FTP-сервере.
   * @throw std::invalid_argument При некорректных путях или отсутствии
   * локального файла.
   * @throw std::runtime_error При ошибках получения размера файла (stat) или
   * сетевого взаимодействия.
   */
  void upload(const std::string &localPath,
              const std::string &remotePath) override;

  /**
   * @brief Проверяет доступность FTP-сервера и устанавливает базовое
   * соединение.
   * @throw std::runtime_error Если сервер недоступен или неверны учетные
   * данные.
   */
  void connect() override;

  /// @brief Разрывает соединение с FTP-сервером.
  void disconnect() override;

  /**
   * @brief Проверяет статус соединения.
   * @return true Если базовое соединение установлено.
   */
  bool isConnected() const noexcept override;

  /**
   * @brief Запускает фоновый поток опроса (polling) FTP-директории.
   * @throw std::runtime_error Если соединение не установлено.
   */
  void startMonitoring() override;

  /// @brief Останавливает фоновый поток опроса.
  void stopMonitoring() override;

  /**
   * @brief Проверяет статус мониторинга.
   * @return true Если поток опроса активен.
   */
  bool isMonitoring() const noexcept override;

  /**
   * @brief Устанавливает коллбэк для асинхронных уведомлений о новых файлах.
   * @param[in] callback Функция, которая будет вызвана при обнаружении файла,
   * соответствующего маске конфигурации источника.
   */
  void setCallback(FileDetectedCallback callback) override;

 private:
  /**
   * @private
   * @brief Структура для агрегации данных ответа от libcurl.
   */
  struct CurlResponse {
    std::string data;  ///< Буфер накопленных данных.
    size_t size;  ///< Текущий размер накопленных данных.
  };

  /**
   * @private
   * @brief Callback записи данных, получаемых от libcurl.
   * @param[in] contents Указатель на полученные данные.
   * @param[in] size Размер одного элемента.
   * @param[in] nmemb Количество элементов.
   * @param[in] response Указатель на структуру-приемник.
   * @return size_t Общее количество обработанных байт.
   */
  static size_t writeCallback(void *contents, size_t size, size_t nmemb,
                              CurlResponse *response);

  /**
   * @private
   * @brief Callback чтения данных для отправки через libcurl.
   * @param[in] ptr Указатель на буфер для чтения.
   * @param[in] size Размер одного элемента.
   * @param[in] nmemb Количество элементов.
   * @param[in] stream Указатель на открытый файловый дескриптор.
   * @return size_t Количество успешно прочитанных байт.
   */
  static size_t readCallback(void *ptr, size_t size, size_t nmemb,
                             FILE *stream);

  /// @private Проверяет доступность FTP-сервера посредством тестового
  /// LIST-запроса.
  bool checkServerAvailability() const;

  /// @private Основной цикл фонового потока опроса директории.
  void monitoringLoop();

  /**
   * @private
   * @brief Парсит текстовый ответ FTP LIST в вектор имен файлов.
   * @param[in] listOutput Сырой текстовый вывод команды LIST.
   * @return std::vector<std::string> Вектор имен файлов.
   */
  std::vector<std::string> parseFileList(const std::string &listOutput) const;

  /**
   * @private
   * @brief Проверяет соответствие имени файла заданной маске.
   * @param[in] filename Имя файла для проверки.
   * @return true Если имя соответствует маске.
   */
  bool matchesFileMask(const std::string &filename) const;

  /**
   * @private
   * @brief Формирует полный FTP URL для заданного пути.
   * @param[in] path Относительный путь на сервере.
   * @return std::string Полный URL вида ftp://server:port/path.
   */
  std::string buildFtpUrl(const std::string &path = "") const;

  /// @private Валидирует обязательные поля конфигурации FTP.
  void validateFtpConfig() const;

  /**
   * @private
   * @brief Сравнивает текущий список файлов с предыдущим снимком.
   * @param[in] currentFiles Текущий список файлов, полученный от сервера.
   */
  void compareFilesList(const std::vector<std::string> &currentFiles);

  std::shared_ptr<stc::logger::ILogger> logger_;

  /**
   * @private
   * @brief Конфигурация источника данных.
   */
  SourceConfig config_;

  /**
   * @private
   * @brief Базовый FTP URL (схема, хост, порт).
   */
  std::string ftpUrl_;

  /**
   * @private
   * @brief Имя или IP-адрес FTP-сервера.
   */
  std::string server_;

  /**
   * @private
   * @brief Имя пользователя для аутентификации.
   */
  std::string username_;

  /**
   * @private
   * @brief Пароль для аутентификации.
   */
  std::string password_;

  /**
   * @private
   * @brief Порт FTP-сервера.
   */
  int port_;

  /**
   * @private
   * @brief Атомарный флаг состояния подключения.
   */
  std::atomic<bool> connected_{false};

  /**
   * @private
   * @brief Атомарный флаг состояния мониторинга.
   */
  std::atomic<bool> monitoring_{false};

  /**
   * @private
   * @brief Мьютекс для синхронизации доступа к состоянию и callback.
   */
  mutable std::mutex mutex_;

  /**
   * @private
   * @brief Поток выполнения фонового опроса.
   */
  std::thread monitoringThread_;

  /**
   * @private
   * @brief Предыдущий снимок списка файлов для вычисления дельты.
   */
  std::vector<std::string> lastFilesList_;

  /**
   * @private
   * @brief Интервал опроса.
   */
  std::chrono::seconds pollingInterval_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/storage/LocalStorageAdapter.cpp
================================================
/**
@file LocalStorageAdapter.cpp
@brief Реализация адаптера локальной файловой системы.
@version 2.0.0
@date 2026-07-24
*/
#include "localstorageadapter.hpp"

#include <algorithm>
#include <fstream>
#include <regex>
#include <stdexcept>

namespace stc {

LocalStorageAdapter::LocalStorageAdapter(
    const SourceConfig& config, std::shared_ptr<stc::logger::ILogger> logger)
    : config_(config) {
  logger_ = std::move(logger);
  validatePath(config_.path);
  if (config_.file_mask.empty()) {
    throw std::invalid_argument("File mask cannot be empty");
  }
  if (logger_) {
    logger_->Info("LocalStorageAdapter created for path: " + config_.path);
  }
}

LocalStorageAdapter::~LocalStorageAdapter() {
  try {
    stopMonitoring();
    disconnect();
    if (logger_) logger_->Debug("LocalStorageAdapter destroyed");
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

std::vector<std::string> LocalStorageAdapter::listFiles(
    const std::string& path) {
  std::vector<std::string> files;
  try {
    if (!std::filesystem::exists(path) ||
        !std::filesystem::is_directory(path)) {
      if (logger_)
        logger_->Warning("Directory does not exist or is not accessible: " +
                         path);
      return files;
    }
    for (const auto& entry : std::filesystem::directory_iterator(path)) {
      if (entry.is_regular_file()) {
        std::string filename = entry.path().filename().string();
        if (matchesFileMask(filename)) {
          files.push_back(entry.path().string());
        }
      }
    }
    if (logger_)
      logger_->Debug("Found " + std::to_string(files.size()) +
                     " files in: " + path);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Filesystem error in listFiles: " + std::string(e.what()));
    throw std::runtime_error("Failed to list files: " + std::string(e.what()));
  }
  return files;
}

void LocalStorageAdapter::downloadFile(const std::string& remotePath,
                                       const std::string& localPath) {
  validatePath(remotePath);
  validatePath(localPath);
  try {
    if (!std::filesystem::exists(remotePath)) {
      throw std::invalid_argument("Source file does not exist: " + remotePath);
    }
    std::filesystem::path localDir =
        std::filesystem::path(localPath).parent_path();
    if (!localDir.empty()) std::filesystem::create_directories(localDir);
    std::filesystem::copy_file(
        remotePath, localPath,
        std::filesystem::copy_options::overwrite_existing);
    if (logger_)
      logger_->Info("File copied from " + remotePath + " to " + localPath);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Failed to copy file: " + std::string(e.what()));
    throw std::ios_base::failure("File copy failed: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::upload(const std::string& localPath,
                                 const std::string& remotePath) {
  validatePath(localPath);
  validatePath(remotePath);
  try {
    if (!std::filesystem::exists(localPath)) {
      throw std::invalid_argument("Local file does not exist: " + localPath);
    }
    std::filesystem::path remoteDir =
        std::filesystem::path(remotePath).parent_path();
    if (!remoteDir.empty()) std::filesystem::create_directories(remoteDir);
    std::filesystem::copy_file(
        localPath, remotePath,
        std::filesystem::copy_options::overwrite_existing);
    if (logger_)
      logger_->Info("File uploaded from " + localPath + " to " + remotePath);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Failed to upload file: " + std::string(e.what()));
    throw std::runtime_error("File upload failed: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::connect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (connected_) {
    if (logger_) logger_->Warning("Already connected");
    return;
  }
  try {
    ensurePathExists();
    connected_ = true;
    if (logger_) logger_->Info("Connected to local storage: " + config_.path);
  } catch (const std::exception& e) {
    if (logger_) logger_->Error("Connection failed: " + std::string(e.what()));
    throw std::runtime_error("Failed to connect: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::disconnect() {
  if (!connected_) return;
  stopMonitoring();
  std::lock_guard<std::mutex> lock(mutex_);
  connected_ = false;
  if (logger_) logger_->Info("Disconnected from local storage");
}

bool LocalStorageAdapter::isConnected() const noexcept {
  return connected_.load();
}

void LocalStorageAdapter::startMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_)
    throw std::runtime_error("Cannot start monitoring: not connected");
  if (monitoring_) {
    if (logger_) logger_->Warning("Monitoring already started");
    return;
  }
  try {
    auto strategy = resolveStrategy();
    auto callback = [this](stc::fs::IDirectoryMonitor::Event event,
                           const std::string& filePath) {
      handleFileEvent(event, filePath);
    };

    monitor_ = stc::fs::DirectoryMonitor::CreateWithStrategy(
        strategy, config_.path, callback, config_.check_interval);

    monitor_->Start();
    monitoring_ = true;
    if (logger_)
      logger_->Info("Started monitoring [" + config_.monitoring_strategy +
                    "]: " + config_.path);
  } catch (const std::exception& e) {
    if (logger_)
      logger_->Error("Failed to start monitoring: " + std::string(e.what()));
    throw std::runtime_error("Monitoring start failed: " +
                             std::string(e.what()));
  }
}

void LocalStorageAdapter::stopMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!monitoring_) return;
  if (monitor_) {
    monitor_->Stop();
    monitor_.reset();
  }
  monitoring_ = false;
  if (logger_) logger_->Info("Stopped monitoring");
}

bool LocalStorageAdapter::isMonitoring() const noexcept {
  return monitoring_.load();
}

void LocalStorageAdapter::setCallback(FileDetectedCallback callback) {
  std::lock_guard<std::mutex> lock(mutex_);
  onFileDetected_ = std::move(callback);
}

void LocalStorageAdapter::ensurePathExists() {
  if (!std::filesystem::exists(config_.path)) {
    try {
      std::filesystem::create_directories(config_.path);
      if (logger_) logger_->Info("Created directory: " + config_.path);
    } catch (const std::filesystem::filesystem_error& e) {
      throw std::runtime_error("Cannot create directory " + config_.path +
                               ": " + e.what());
    }
  }
  if (!std::filesystem::is_directory(config_.path)) {
    throw std::runtime_error("Path is not a directory: " + config_.path);
  }
}

void LocalStorageAdapter::handleFileEvent(
    stc::fs::IDirectoryMonitor::Event event, const std::string& filePath) {
  try {
    if (event == stc::fs::IDirectoryMonitor::Event::Created) {
      std::string filename =
          std::filesystem::path(filePath).filename().string();
      if (matchesFileMask(filename)) {
        if (logger_) logger_->Debug("New file detected: " + filePath);
        if (onFileDetected_) onFileDetected_(filePath);
      }
    }
  } catch (const std::exception& e) {
    if (logger_)
      logger_->Error("Error handling file event: " + std::string(e.what()));
  }
}

bool LocalStorageAdapter::matchesFileMask(const std::string& filename) const {
  try {
    std::string pattern;
    pattern.reserve(config_.file_mask.size() * 2);
    const std::string special_chars = R"(^$.|?*+()[]{})-)";
    for (size_t i = 0; i < config_.file_mask.size(); ++i) {
      char c = config_.file_mask[i];
      if (c == '*')
        pattern += ".*";
      else if (c == '?')
        pattern += '.';
      else if (special_chars.find(c) != std::string::npos) {
        pattern += '\\';
        pattern += c;
      } else {
        pattern += c;
      }
    }
    pattern = "^" + pattern + "$";
    std::regex mask_regex(pattern, std::regex_constants::icase);
    return std::regex_match(filename, mask_regex);
  } catch (const std::regex_error& e) {
    if (logger_)
      logger_->Warning("Invalid file mask regex: '" + config_.file_mask +
                       "', error: " + e.what());
    return true;
  }
}

stc::fs::DirectoryMonitor::MonitoringStrategy
LocalStorageAdapter::resolveStrategy() const {
  if (config_.monitoring_strategy == "inotify") {
    return stc::fs::DirectoryMonitor::MonitoringStrategy::Inotify;
  }
  if (config_.monitoring_strategy == "polling") {
    return stc::fs::DirectoryMonitor::MonitoringStrategy::Polling;
  }
  return stc::fs::DirectoryMonitor::MonitoringStrategy::Auto;
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/LocalStorageAdapter.hpp
================================================
/**
 * @file localstorageadapter.hpp
 * @brief Адаптер для работы с локальной файловой системой и точками
 * монтирования SMB.
 * @version 2.2.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <filesystem>
#include <memory>
#include <mutex>
#include <string>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/fs/directory_monitor.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
 * @class LocalStorageAdapter
 * @brief Реализует интерфейс IFileStorage для локальных POSIX-путей и SMB-шар.
 */
class LocalStorageAdapter : public IFileStorage {
 public:
  /**
   * @brief Конструктор адаптера локальной файловой системы.
   * @param[in] config Строгая структура конфигурации источника.
   * @param[in] logger Диспетчер логирования.
   * @throw std::invalid_argument Если путь пуст или маска файлов не задана.
   */
  explicit LocalStorageAdapter(const SourceConfig& config,
                               std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Виртуальный деструктор. Останавливает мониторинг и освобождает
  /// ресурсы.
  ~LocalStorageAdapter() override;

  /**
   * @brief Возвращает список файлов, соответствующих маске из конфигурации.
   * @param[in] path Абсолютный путь к директории.
   * @return std::vector<std::string> Вектор полных путей к найденным файлам.
   * @throw std::runtime_error При ошибках доступа к файловой системе.
   */
  std::vector<std::string> listFiles(const std::string& path) override;

  /**
   * @brief Копирует файл из remotePath в localPath.
   * @param[in] remotePath Путь к исходному файлу.
   * @param[in] localPath Путь для сохранения копии.
   * @throw std::invalid_argument Если исходный файл не существует.
   * @throw std::ios_base::failure При ошибках копирования или создания
   * директорий.
   */
  void downloadFile(const std::string& remotePath,
                    const std::string& localPath) override;

  /**
   * @brief Копирует файл из localPath в remotePath.
   * @param[in] localPath Путь к исходному файлу.
   * @param[in] remotePath Путь для сохранения копии.
   * @throw std::invalid_argument Если локальный файл не существует.
   * @throw std::runtime_error При ошибках копирования или создания директорий.
   */
  void upload(const std::string& localPath,
              const std::string& remotePath) override;

  /**
   * @brief Проверяет существование директории и рекурсивно создает её при
   * необходимости.
   * @throw std::runtime_error Если путь не является директорией или недоступен.
   */
  void connect() override;

  /// @brief Разрывает соединение и останавливает мониторинг.
  void disconnect() override;

  /**
   * @brief Проверяет статус соединения.
   * @return true Если директория доступна и соединение установлено.
   */
  bool isConnected() const noexcept override;

  /**
   * @brief Запускает мониторинг директории через stc::fs::DirectoryMonitor.
   * @throw std::runtime_error Если соединение не установлено, мониторинг уже
   * запущен или стратегия не поддерживается.
   */
  void startMonitoring() override;

  /// @brief Останавливает мониторинг и освобождает дескрипторы stc::fs.
  void stopMonitoring() override;

  /**
   * @brief Проверяет статус мониторинга.
   * @return true Если поток мониторинга активен.
   */
  bool isMonitoring() const noexcept override;

  /**
   * @brief Устанавливает callback для уведомлений о новых файлах.
   * @param[in] callback Функция, вызываемая при обнаружении файла.
   */
  void setCallback(FileDetectedCallback callback) override;

 private:
  /**
   * @private
   * @brief Проверяет доступность config_.path и создает директории.
   * @throw std::runtime_error Если создание директории невозможно или путь
   * указывает на файл.
   */
  void ensurePathExists();

  /**
   * @private
   * @brief Обрабатывает события от stc::fs::IDirectoryMonitor.
   * @param[in] event Тип произошедшего события.
   * @param[in] filePath Абсолютный путь к файлу.
   */
  void handleFileEvent(stc::fs::IDirectoryMonitor::Event event,
                       const std::string& filePath);

  /**
   * @private
   * @brief Проверяет соответствие имени файла заданной маске (glob-синтаксис).
   * @param[in] filename Имя файла без пути.
   * @return true Если имя соответствует маске.
   */
  bool matchesFileMask(const std::string& filename) const;

  /**
   * @private
   * @brief Транслирует строковую стратегию мониторинга из конфигурации в
   * перечисление.
   * @return stc::fs::DirectoryMonitor::MonitoringStrategy Выбранная стратегия.
   */
  stc::fs::DirectoryMonitor::MonitoringStrategy resolveStrategy() const;

  /**
   * @private
   * @brief Конфигурация источника данных.
   */
  SourceConfig config_;

  /**
   * @private
   * @brief Инкапсулированный объект мониторинга файловой системы stc::fs.
   */
  std::unique_ptr<stc::fs::IDirectoryMonitor> monitor_;

  std::shared_ptr<stc::logger::ILogger> logger_;

  /**
   * @private
   * @brief Атомарный флаг состояния подключения.
   */
  std::atomic<bool> connected_{false};

  /**
   * @private
   * @brief Атомарный флаг состояния мониторинга.
   */
  std::atomic<bool> monitoring_{false};

  /**
   * @private
   * @brief Мьютекс для синхронизации многопоточного доступа.
   */
  mutable std::mutex mutex_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/system/pid_file_manager.cpp
================================================
#include "pid_file_manager.hpp"

#include <unistd.h>

#include <cerrno>
#include <fstream>
#include <stdexcept>
#include <system_error>

PidFileManager::PidFileManager(std::string path) : path_(std::move(path)) {}

PidFileManager::~PidFileManager() {}

void PidFileManager::write() {
  std::ofstream out(path_, std::ios::trunc);
  if (!out) {
    throw std::runtime_error("Cannot open PID file for writing: " + path_);
  }
  out << getpid() << "\n";
  if (!out) {
    throw std::runtime_error("Failed to write PID to file: " + path_);
  }
}

std::optional<pid_t> PidFileManager::read() const {
  std::ifstream in(path_);
  if (!in) return std::nullopt;
  pid_t pid;
  in >> pid;
  if (!in) return std::nullopt;
  return pid;
}

bool PidFileManager::exists() const {
  std::ifstream in(path_);
  return static_cast<bool>(in);
}

void PidFileManager::remove() { std::remove(path_.c_str()); }


================================================
FILE: src/infrastructure/system/pid_file_manager.hpp
================================================
#pragma once
#include <cstdio>
#include <optional>
#include <string>

/// Утилита для управления PID-файлом через RAII и явные методы.
class PidFileManager {
 public:
  /// Конструктор принимает путь к PID-файлу.
  explicit PidFileManager(std::string path);
  ~PidFileManager();

  /// Записать текущий PID процесса в файл. Перезаписывает файл.
  /// @throws std::runtime_error при ошибке записи.
  void write();

  /// Прочитать PID из файла. Если файл не существует или не может быть
  /// прочитан, возвращает пустую optional.
  std::optional<pid_t> read() const;

  /// Проверить, существует ли PID-файл и он содержит корректное число.
  bool exists() const;

  /// Удалить PID-файл. Без ошибок, если файла нет.
  void remove();

  const std::string& path() const { return path_; }

 private:
  std::string path_;
};


================================================
FILE: src/infrastructure/system/signal_mask_guard.hpp
================================================
#pragma once
#include <pthread.h>

#include <csignal>
#include <initializer_list>

class SignalMaskGuard {
 public:
  // При создании блокирует набор сигналов
  explicit SignalMaskGuard(const std::initializer_list<int>& signals) {
    sigemptyset(&mask_);
    for (int sig : signals) {
      sigaddset(&mask_, sig);
    }
    pthread_sigmask(SIG_BLOCK, &mask_, &oldMask_);
  }
  // При разрушении восстанавливает предыдущую маску
  ~SignalMaskGuard() { pthread_sigmask(SIG_SETMASK, &oldMask_, nullptr); }
  SignalMaskGuard(const SignalMaskGuard&) = delete;
  SignalMaskGuard& operator=(const SignalMaskGuard&) = delete;

 private:
  sigset_t mask_;
  sigset_t oldMask_;
};


================================================
FILE: tests/config.json
================================================
{
    "$schema": "https://example.com/config.schema.json",
    "environments": {
        "development": {
            "logging": [
                {
                    "type": "console",
                    "level": "debug"
                },
                {
                    "type": "sync_file",
                    "level": "info",
                    "file": "dev_app.log"
                }
            ]
        },
        "production": {
            "logging": [
                {
                    "type": "async_file",
                    "level": "info",
                    "file": "/var/log/myapp/prod_app.log"
                },
                {
                    "type": "console",
                    "level": "warning"
                }
            ]
        }
    },
    "sources": [
        {
            "name": "local_xml",
            "type": "local",
            "path": "/data/incoming",
            "file_mask": "*.xml",
            "enabled": true,
            "filtering_enabled": true,
            "processed_dir": "/data/processed",
            "filtered_template": "{filename}_filtered.{ext}",
            "excluded_template": "{filename}_excluded.{ext}"
        },
        {
            "name": "ftp_backup",
            "type": "ftp",
            "path": "ftp://backup.example.com/incoming",
            "file_mask": "data_*.xml",
            "enabled": true,
            "filtering_enabled": false,
            "username": "@env('FTP_USERNAME')",
            "password": "@env('FTP_PASSWORD')",
            "port": 21,
            "processed_dir": "/backup/processed",
            "filtered_template": "processed/{filename}_filtered.{ext}",
            "excluded_template": "excluded/{filename}_excluded.{ext}"
        }
    ],
    "global_excluded_file": "/var/log/xml_filter/excluded_{timestamp}.xml",
    "comparison_list": "./comparison_list.csv",
    "logging": {
        "file": "stc_filter_service.log",
        "color": true,
        "level": "debug",
        "syslog": true
    }
}


================================================
FILE: tests/conftest.cpp
================================================
#include <iostream>

#include "../include/configmanager.hpp"

int main() {
  try {
    ConfigManager::instance().loadFromFile("config.json");

    if (!ConfigManager::instance().isValid()) {
      std::cerr << "Invalid configuration!" << std::endl;
      return 1;
    }

    auto loggingConfig =
        ConfigManager::instance().getLoggingConfig("development");
    std::cout << "Logging config for development: " << loggingConfig.dump(2)
              << std::endl;

    // При необходимости перезагрузить конфигурацию:
    // ConfigManager::instance().reload();

  } catch (const std::exception& ex) {
    std::cerr << "Config error: " << ex.what() << std::endl;
    return 1;
  }
  return 0;
}




================================================
FILE: src/application/argumentparser.cpp
================================================
/**
 * @file argumentparser.cpp
 * @brief Реализация методов парсера аргументов командной строки.
 * @version 3.0.0
 * @date 2026-07-28
 */
#include "argumentparser.hpp"

#include <stdexcept>
#include <string>

namespace stc {

CliArguments ArgumentParser::Parse(int argc, char **argv) {
  CliArguments args;
  for (int i = 1; i < argc; ++i) {
    std::string arg = argv[i];
    if (arg == "--help" || arg == "-h") {
      args.help_requested = true;
    } else if (arg == "--version" || arg == "-v") {
      args.version_requested = true;
    } else if (arg == "--reload" || arg == "-r") {
      args.reload_requested = true;
    } else if (arg.starts_with("--override")) {
      ParseOverride(arg, args);
    } else if (arg.starts_with("--config-file")) {
      ParseConfigFile(arg, args, i, argc, argv);
    } else if (arg.starts_with("--environment")) {
      ParseEnvironment(arg, args, i, argc, argv);
    } else {
      throw std::invalid_argument("ArgumentParser: Unknown argument: " + arg);
    }
  }
  return args;
}

void ArgumentParser::ParseOverride(const std::string &arg, CliArguments &args) {
  size_t eq_pos = arg.find('=');
  if (eq_pos == std::string::npos) {
    throw std::invalid_argument(
        "Invalid override format. Use --override=key:value");
  }
  std::string override_str = arg.substr(eq_pos + 1);
  size_t colon_pos = override_str.find(':');
  if (colon_pos == std::string::npos) {
    throw std::invalid_argument("Invalid override format. Use key:value");
  }
  std::string key = override_str.substr(0, colon_pos);
  std::string value = override_str.substr(colon_pos + 1);
  args.overrides[key] = value;
}

void ArgumentParser::ParseConfigFile(const std::string &arg, CliArguments &args,
                                     int &i, int argc, char **argv) {
  if (arg.starts_with("--config-file=")) {
    args.config_path = arg.substr(14);
  } else if (i + 1 < argc) {
    args.config_path = argv[++i];
  } else {
    throw std::invalid_argument("--config-file requires a value");
  }
}

void ArgumentParser::ParseEnvironment(const std::string &arg,
                                      CliArguments &args, int &i, int argc,
                                      char **argv) {
  if (arg.starts_with("--environment=")) {
    args.environment = arg.substr(14);
  } else if (i + 1 < argc) {
    args.environment = argv[++i];
  } else {
    throw std::invalid_argument("--environment requires a value");
  }
}

}  // namespace stc


================================================
FILE: src/application/argumentparser.hpp
================================================
[Binary file]


================================================
FILE: src/application/master.cpp
================================================
/**
 * @file master.cpp
 * @brief Реализация оркестратора рабочих потоков.
 * @version 4.0.0
 * @date 2026-07-24
 */
#include "master.hpp"

#include <algorithm>
#include <stdexcept>

namespace stc {

Master::Master(std::shared_ptr<stc::logger::ILogger> logger,
               std::shared_ptr<stc::metrics::IMetricsRegistry> registry,
               GlobalMetricsDescriptors global_metrics,
               std::shared_ptr<FilterListManager> filter_list_manager)
    : logger_(std::move(logger)),
      metrics_registry_(std::move(registry)),
      global_metrics_(std::move(global_metrics)),
      filter_list_manager_(std::move(filter_list_manager)) {
  if (!metrics_registry_)
    throw std::invalid_argument("Master: MetricsRegistry cannot be null");
  if (!filter_list_manager_)
    throw std::invalid_argument("Master: FilterListManager cannot be null");
}

Master::~Master() { stop(); }

bool Master::start(const ApplicationConfiguration& config) {
  State expected = State::STOPPED;
  if (!state_.compare_exchange_strong(expected, State::STARTING)) {
    if (logger_) logger_->Warning("Master already running");
    return false;
  }
  try {
    spawnWorkers(config.sources, workers_);
    state_.store(State::RUNNING);
    if (logger_)
      logger_->Info("Master started with " + std::to_string(getWorkerCount()) +
                    " workers");
    return true;
  } catch (const std::exception& e) {
    state_.store(State::FATAL);
    if (logger_) logger_->Critical("Start failed: " + std::string(e.what()));
    return false;
  }
}

void Master::stop() noexcept {
  State current = state_.exchange(State::STOPPED);
  if (current != State::STOPPED) {
    terminateWorkers(workers_);
    if (global_metrics_.active_workers)
      global_metrics_.active_workers->Set(0.0);
    if (logger_) logger_->Info("Master stopped");
  }
}

void Master::reload(const ApplicationConfiguration& new_config) {
  State expected = State::RUNNING;
  if (!state_.compare_exchange_strong(expected, State::RELOADING)) {
    if (logger_) logger_->Warning("Reload: Invalid state");
    return;
  }
  if (logger_) logger_->Info("Master: reload procedure started.");
  // 1. СНАЧАЛА останавливаем старые воркеры и ждем их завершения
  WorkersContainer oldWorkers;
  workers_.swap(
      oldWorkers);  // Перемещаем старые в oldWorkers, workers_ теперь пуст
  terminateWorkers(
      oldWorkers);  // Блокирующе ждем завершения всех старых потоков
  // 2. ТОЛЬКО ПОСЛЕ полной остановки старых, создаем и запускаем новые
  WorkersContainer newWorkers;
  spawnWorkers(new_config.sources, newWorkers);
  // 3. Помещаем новые воркеры в основной контейнер
  workers_.swap(newWorkers);

  if (global_metrics_.active_workers) {
    global_metrics_.active_workers->Set(static_cast<double>(workers_.size()));
  }
  state_.store(State::RUNNING);
  if (logger_) logger_->Info("Master: Reload completed successfully");
}

void Master::spawnWorkers(const std::vector<SourceConfig>& sources,
                          WorkersContainer& target) {
  for (const auto& cfg : sources) {
    if (!cfg.enabled) continue;
    try {
      auto source_metrics = getOrCreateSourceMetrics(cfg.name);
      auto worker = std::make_unique<Worker>(cfg, logger_, filter_list_manager_,
                                             global_metrics_, source_metrics);
      worker->start();
      target.access([&](auto& w) { w.push_back(std::move(worker)); });
    } catch (const std::exception& e) {
      if (logger_)
        logger_->Error("Worker creation failed for source " + cfg.name + ": " +
                       std::string(e.what()));
    }
  }
}

void Master::terminateWorkers(WorkersContainer& target) {
  target.access([](auto& workers) {
    for (auto& w : workers) {
      if (w) w->stopGracefully();
    }
  });
}

void Master::healthCheck() {
  workers_.access([&](auto& workers) {
    for (auto& w : workers) {
      if (w && !w->isAlive()) {
        if (logger_)
          logger_->Warning("Master: Worker isn't alive, attempt to restart...");
        w->restart();
      }
    }
  });
}

void Master::restartAllMonitoring() {
  workers_.access([](auto& workers) {
    for (auto& worker : workers) {
      if (worker) worker->restartMonitoring();
    }
  });
  if (logger_) logger_->Info("All workers monitoring restarted");
}

size_t Master::getWorkerCount() const { return workers_.size(); }

Master::State Master::getState() const noexcept { return state_.load(); }

SourceMetricsDescriptors Master::getOrCreateSourceMetrics(
    const std::string& source_name) {
  auto it = source_metrics_cache_.find(source_name);
  if (it != source_metrics_cache_.end()) return it->second;

  SourceMetricsDescriptors sm;
  std::string prefix = "source_" + source_name + "_";
  sm.files_processed = metrics_registry_->RegisterCounter(
      prefix + "files_processed_total", "Files processed");
  sm.files_failed = metrics_registry_->RegisterCounter(
      prefix + "files_failed_total", "Failed files");
  sm.files_failed_parse = metrics_registry_->RegisterCounter(
      prefix + "files_failed_parse_total", "Parse errors");
  sm.files_failed_write = metrics_registry_->RegisterCounter(
      prefix + "files_failed_write_total", "Write errors");
  sm.records_processed = metrics_registry_->RegisterCounter(
      prefix + "records_processed_total", "Records processed");
  sm.records_matched = metrics_registry_->RegisterCounter(
      prefix + "records_matched_total", "Records matched");
  sm.bytes_processed = metrics_registry_->RegisterCounter(
      prefix + "bytes_processed_total", "Bytes processed");
  sm.templates_count = metrics_registry_->RegisterGauge(
      prefix + "comparison_templates_count", "Templates count");
  sm.worker_state =
      metrics_registry_->RegisterGauge(prefix + "worker_state", "Worker state");
  sm.last_file_processed_timestamp = metrics_registry_->RegisterGauge(
      prefix + "last_file_processed_timestamp_seconds",
      "Last processed timestamp");
  sm.duration_avg = metrics_registry_->RegisterGauge(
      prefix + "processing_duration_avg_seconds", "Avg duration");
  sm.duration_hist = metrics_registry_->RegisterHistogram(
      prefix + "processing_duration_seconds", "Processing duration",
      {0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 30.0, 60.0, 120.0, 300.0});

  source_metrics_cache_.emplace(source_name, sm);
  return sm;
}

}  // namespace stc


================================================
FILE: src/application/master.hpp
================================================
/**
 * @file master.hpp
 * @brief Оркестратор рабочих потоков и менеджер жизненного цикла источников.
 * @version 4.0.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <memory>
#include <mutex>
#include <unordered_map>
#include <vector>

#include "../domain/DTO/metrics_descriptors.hpp"
#include "../domain/FilterListManager.hpp"
#include "../domain/application_configuration.hpp"
#include "stc/logger/ilogger.hpp"
#include "stc/metrics/imetrics_registry.hpp"
#include "workercontainer.hpp"

namespace stc {

/**
 * @class Master
 * @brief Управляет созданием, перезагрузкой и мониторингом пула воркеров.
 */
class Master {
 public:
  /**
   * @brief Состояние жизненного цикла оркестратора.
   */
  enum class State { 
    STOPPED,    //< Оркестратор остановлен.
    STARTING,   //< Идет процесс запуска воркеров.
    RUNNING,    //< Оркестратор работает в штатном режиме.
    RELOADING,  //< Идет процесс транзакционной перезагрузки.
    FATAL       //< Состояние фатальной ошибки.
  };

  /**
   * @brief Конструктор мастера с инъекцией бизнес-зависимостей.
   *
   * @param[in] logger Диспетчер логирования.
   * @param[in] registry Реестр метрик.
   * @param[in] global_metrics Дескрипторы общих метрик сервиса.
   * @param[in] filter_list_manager Менеджер списков фильтрации.
   * @throw std::invalid_argument Если registry или filter_list_manager
   *        равны nullptr.
   */
  Master(std::shared_ptr<stc::logger::ILogger> logger,
         std::shared_ptr<stc::metrics::IMetricsRegistry> registry,
         GlobalMetricsDescriptors global_metrics,
         std::shared_ptr<FilterListManager> filter_list_manager);
  
  /// @brief Деструктор. Останавливает все воркеры.
  ~Master();

  /**
   * @brief Запускает воркеры на основе собранной конфигурации.
   *
   * @param[in] config Строгий DTO конфигурации.
   * @return bool Флаг успешности инициации запуска.
   * @retval true Запуск прошел успешно, состояние переведено в RUNNING.
   * @retval false Оркестратор уже запущен или произошла ошибка создания.
   */
  bool start(const ApplicationConfiguration& config);

  /// @brief Останавливает все воркеры и освобождает ресурсы.
  void stop() noexcept;

  /**
   * @brief Атомарно перезагружает воркеры с новой конфигурацией.
   *
   * @param[in] new_config Новый строгий DTO конфигурации.
   */
  void reload(const ApplicationConfiguration& new_config);

  /// @brief Проверяет здоровье воркеров и перезапускает упавшие.
  void healthCheck();

  /**
   * @brief Возвращает текущее состояние мастера.
   * @return State Текущее состояние оркестратора.
   */
  State getState() const noexcept;

  /** 
   * @brief Возвращает количество активных воркеров.
   * @return size_t Количество воркеров в контейнере.
   */
  size_t getWorkerCount() const;

  /// @brief Перезапускает мониторинг у всех активных воркеров.
  void restartAllMonitoring();

 private:
  /**
   * @brief Создает и запускает воркеры для указанных источников.
   *
   * @param[in] sources Вектор конфигураций источников.
   * @param[out] target Контейнер для сохранения новых воркеров.
   * @private
   */
  void spawnWorkers(const std::vector<SourceConfig>& sources,
                    WorkersContainer& target);

  /**
   * @brief Останавливает воркеры в указанном контейнере.
   *
   * @param[in] target Контейнер с воркерами для остановки.
   * @private
   */
  void terminateWorkers(WorkersContainer& target);

  /**
   * @brief Получает или создает дескрипторы метрик для источника.
   *
   * @param[in] source_name Имя источника.
   * @return SourceMetricsDescriptors Дескрипторы метрик источника.
   * @private
   */
  SourceMetricsDescriptors getOrCreateSourceMetrics(
      const std::string& source_name);

  /// @brief Контейнер активных воркеров.
  WorkersContainer workers_;
  /// @brief Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @brief Реестр метрик.
  std::shared_ptr<stc::metrics::IMetricsRegistry> metrics_registry_;
  /// @brief Дескрипторы общих метрик сервиса.
  GlobalMetricsDescriptors global_metrics_;
  /// @brief Менеджер списков фильтрации.
  std::shared_ptr<FilterListManager> filter_list_manager_;
  /// @brief Кэш дескрипторов детализированных метрик.
  std::unordered_map<std::string, SourceMetricsDescriptors>
      source_metrics_cache_;
  /// @brief Текущее состояние мастера.
  std::atomic<State> state_{State::STOPPED};
};

}  // namespace stc


================================================
FILE: src/application/service_controller.cpp
================================================
/**
 * @file service_controller.cpp
 * @brief Реализация методов ServiceController.
 * @version 4.1.0
 * @date 2026-07-24
 */
#include "service_controller.hpp"

#include <pthread.h>
#include <signal.h>
#include <fstream> 

#include <iostream>

#include "../infrastructure/logging/logger_factory.hpp"
#include "stc/metrics/metrics_registry.hpp"
#include "stc/metrics/prometheus_exporter.hpp"

using namespace std::chrono_literals;

namespace stc {

/** 
 * @brief Путь к PID-файлу по умолчанию.
 * @todo Сделать путь к PID-файлу настраиваемым через конфигурацию
 *        или использовать /tmp/ для локального тестирования.
 */
constexpr const char kPidFile[] = "/var/run/xmlfilter.pid";

constexpr const char kDefaultDbConfigPath[] = "/opt/xmlfilter/db_config.json";

constexpr const char kDefaultSqlitePath[] = "/opt/xmlfilter/data/app.db";

std::pair<std::string, int> ServiceController::LoadComparisonDbConfig() {
    std::string config_path = kDefaultDbConfigPath;
    if (const char* env_path = std::getenv("DB_CONFIG_PATH")) {
        config_path = env_path;
    }

    std::string db_path = kDefaultSqlitePath;
    int list_id = 1;

    std::ifstream file(config_path);
    if (file.is_open()) {
        try {
            nlohmann::json config;
            file >> config;
            if (config.contains("sqlite_db_path") && config["sqlite_db_path"].is_string()) {
                db_path = config["sqlite_db_path"].get<std::string>();
            }
            if (config.contains("comparison_list_id") && config["comparison_list_id"].is_number_integer()) {
                list_id = config["comparison_list_id"].get<int>();
            }
            if (logger_) {
                logger_->Info("Loaded comparison DB config from: " + config_path + 
                              " (db: " + db_path + ", list_id: " + std::to_string(list_id) + ")");
            }
        } catch (const std::exception& e) {
            if (logger_) {
                logger_->Warning("Failed to parse db_config.json: " + std::string(e.what()) + 
                                 ". Falling back to defaults.");
            }
        }
    } else {
        if (logger_) {
            logger_->Warning("db_config.json not found at " + config_path + ". Falling back to defaults.");
        }
    }
    return {db_path, list_id};
}

int ServiceController::Run(int argc, char** argv) {
  try {
    sigset_t mask;
        sigemptyset(&mask);
        sigaddset(&mask, SIGINT);
        sigaddset(&mask, SIGTERM);
        sigaddset(&mask, SIGHUP);
        sigaddset(&mask, SIGUSR1); // Блокируем SIGUSR1 до инициализации SignalRouter
        if (pthread_sigmask(SIG_BLOCK, &mask, nullptr) != 0) {
            std::cerr << "Failed to block signals\n";
            return EXIT_FAILURE;
        }

        CliArguments cli_args = ArgumentParser().Parse(argc, argv);
        pid_file_mgr_ = std::make_unique<PidFileManager>(kPidFile);

    if (cli_args.help_requested) {
      PrintHelp();
      return EXIT_SUCCESS;
    }
    if (cli_args.version_requested) {
      PrintVersion();
      return EXIT_SUCCESS;
    }
    if (cli_args.reload_requested) {
      if (auto pid_opt = pid_file_mgr_->read()) {
        kill(*pid_opt, SIGHUP);
        std::cout << "Reload signal sent (PID " << *pid_opt << ")\n";
        return EXIT_SUCCESS;
      }
      std::cerr << "Service is not running\n";
      return EXIT_FAILURE;
    }

    pid_file_mgr_->write();

        // 1. Сборка конфигурации
        config_service_ = std::make_unique<ConfigurationService>();
        ApplicationConfiguration app_config = config_service_->BuildConfiguration(cli_args);

        // 2. Инициализация логгера
        logger_ = LoggerFactory::Create(app_config.loggers);
        logger_->Info("Configuration loaded successfully.");

        // 3. Инициализация метрик
        metrics_registry_ = std::make_shared<stc::metrics::MetricsRegistry>();
        RegisterGlobalMetrics();

        // 4. Инициализация FilterListManager (ПЕРЕХОД НА SQLITE)
        auto [db_path, list_id] = LoadComparisonDbConfig();
        sqlite_db_path_ = db_path;
        comparison_list_id_ = list_id;

        filter_list_manager_ = std::make_shared<FilterListManager>(logger_);
        filter_list_manager_->initialize(sqlite_db_path_, comparison_list_id_);

        if (global_metrics_.templates_count) {
            global_metrics_.templates_count->Set(
                static_cast<double>(filter_list_manager_->getTotalRecordsCount()));
        }

        // 5. Запуск оркестрации
        Initialize(app_config);
        MainLoop();
        HandleShutdown();
        return EXIT_SUCCESS;
    } catch (const std::exception& e) {
        if (logger_) {
            logger_->Critical(std::string("Fatal error: ") + e.what());
            logger_->Flush();
        } else {
            std::cerr << "Fatal error: " << e.what() << std::endl;
        }
        return EXIT_FAILURE;
    }
}

void ServiceController::RegisterGlobalMetrics() {
  global_metrics_.files_processed = metrics_registry_->RegisterCounter(
      "xml_files_processed_total", "Total processed");
  global_metrics_.files_failed = metrics_registry_->RegisterCounter(
      "xml_files_failed_total", "Total failed");
  global_metrics_.records_processed = metrics_registry_->RegisterCounter(
      "xml_records_processed_total", "Total records");
  global_metrics_.records_matched = metrics_registry_->RegisterCounter(
      "xml_records_matched_total", "Matched records");
  global_metrics_.bytes_processed = metrics_registry_->RegisterCounter(
      "xml_bytes_processed_total", "Total bytes");
  global_metrics_.templates_count = metrics_registry_->RegisterGauge(
      "xml_comparison_templates_count", "Templates count");
  global_metrics_.active_workers = metrics_registry_->RegisterGauge(
      "active_workers_count", "Active workers");
  global_metrics_.duration_avg = metrics_registry_->RegisterGauge(
      "xml_processing_duration_avg_seconds", "Avg duration");
  global_metrics_.duration_hist = metrics_registry_->RegisterHistogram(
      "xml_processing_duration_seconds", "Duration",
      {0.01, 0.05, 0.1, 0.5, 1.0, 5.0, 10.0, 30.0, 60.0, 120.0, 300.0});
}

void ServiceController::Initialize(const ApplicationConfiguration& config) {
    signal_router_ = std::make_unique<stc::signals::SignalRouter>();
    
    signal_router_->RegisterHandler(SIGTERM, [this](int) {
        shutdown_requested_.store(true, std::memory_order_release);
        cv_.notify_one();
    });
    signal_router_->RegisterHandler(SIGINT, [this](int) {
        shutdown_requested_.store(true, std::memory_order_release);
        cv_.notify_one();
    });
    signal_router_->RegisterHandler(SIGHUP, [this](int) { HandleSighup(); });
    
    // НОВОЕ: Регистрация SIGUSR1 для Hot-Reload списков сравнения
    signal_router_->RegisterHandler(SIGUSR1, [this](int) { HandleSigusr1(); });
    
    signal_router_->Start();
    logger_->Info("SignalRouter started successfully (SIGTERM, SIGINT, SIGHUP, SIGUSR1).");

    if (config.metrics_port > 0) {
        metrics_server_ = std::make_unique<MetricsHttpServer>(
            config.metrics_port,
            [this]() { return GetMetricsPayload(); }
        );
        metrics_server_->Start();
        if (logger_) logger_->Info("Metrics HTTP server started on port " + std::to_string(config.metrics_port));
    }

    master_ = std::make_unique<Master>(logger_, metrics_registry_, global_metrics_, filter_list_manager_);
    master_->start(config);
}

void ServiceController::HandleSighup() {
    if (logger_) logger_->Info("Received SIGHUP, initiating full configuration reload...");
    try {
        ConfigReloadTransaction tx(*config_service_, logger_);
        ApplicationConfiguration new_config = tx.reload();
        
        // ВНИМАНИЕ: filter_list_manager_->reload() БОЛЬШЕ НЕ ВЫЗЫВАЕТСЯ ЗДЕСЬ.
        // Списки сравнения теперь управляются исключительно через SIGUSR1 и SQLite.
        // Это позволяет избежать остановки и пересоздания пула воркеров при обновлении словарей.
        
        master_->reload(new_config);
        if (logger_) logger_->Info("SIGHUP: configuration and workers reloaded successfully.");
    } catch (const std::exception& e) {
        if (logger_) logger_->Critical("SIGHUP: reload failed: " + std::string(e.what()));
    }
}

void ServiceController::HandleSigusr1() {
    if (logger_) logger_->Info("Received SIGUSR1, initiating hot-reload of comparison lists from SQLite...");
    try {
        // Вызов hotReload использует паттерн Read-Copy-Update (RCU).
        // Воркеры не останавливаются, блокировка происходит только на микросекунды
        // в момент атомарной подмены указателя на хеш-таблицу.
        filter_list_manager_->hotReload();
        
        if (global_metrics_.templates_count) {
            global_metrics_.templates_count->Set(
                static_cast<double>(filter_list_manager_->getTotalRecordsCount()));
        }
        
        if (logger_) {
            logger_->Info("SIGUSR1 processing completed. Total records loaded: " + 
                          std::to_string(filter_list_manager_->getTotalRecordsCount()));
        }
    } catch (const std::exception& e) {
        // При ошибке чтения SQLite или парсинга JSON, старые данные в памяти сохраняются.
        if (logger_) {
            logger_->Error("SIGUSR1 hot-reload failed. Keeping old data in memory. Error: " + std::string(e.what()));
        }
    }
}

void ServiceController::MainLoop() {
  std::unique_lock<std::mutex> lock(mtx_);
  running_ = true;
  while (!shutdown_requested_.load(std::memory_order_acquire)) {
    lock.unlock();
    if (master_) master_->healthCheck();
    lock.lock();
    cv_.wait_for(lock, 500ms, [this] {
      return shutdown_requested_.load(std::memory_order_acquire);
    });
  }
  running_ = false;
}

void ServiceController::HandleShutdown() {
  if (logger_) logger_->Info("HandleShutdown: initiating graceful shutdown...");

  if (metrics_server_) {
        if (logger_) logger_->Info("HandleShutdown: stopping metrics HTTP server...");
        metrics_server_->Stop();
        metrics_server_.reset();
  }

  if (master_) {
    if (logger_)
      logger_->Info("HandleShutdown: stopping master and workers...");
    master_->stop();
    if (logger_) logger_->Info("HandleShutdown: master stopped.");
  }

  if (signal_router_) {
    if (logger_) logger_->Info("HandleShutdown: stopping signal router...");
    signal_router_->Stop();
    if (logger_) logger_->Info("HandleShutdown: signal router stopped.");
  }

  if (pid_file_mgr_) pid_file_mgr_->remove();
  
  if (logger_) {
    logger_->Info("Service shutdown complete.");
    logger_->Flush();
  }
}

std::string ServiceController::GetMetricsPayload() const {
  if (!metrics_registry_) return "";
  return stc::metrics::ExportToPrometheus(*metrics_registry_, "xmlfilter");
}

void ServiceController::PrintHelp() {
  std::cout << "Usage: xmlfilter [options]\n";
}

void ServiceController::PrintVersion() { std::cout << "XML Filter Service v4.0.0\n"; }

}  // namespace stc


================================================
FILE: src/application/service_controller.hpp
================================================
/**
@file service_controller.hpp
@brief Корень композиции и контроллер жизненного цикла сервиса.
@version 4.2.0
@date 2026-10-24
*/
#pragma once

#include <atomic>
#include <condition_variable>
#include <memory>
#include <mutex>
#include <string>
#include <utility> // Для std::pair

#include "../domain/DTO/metrics_descriptors.hpp"
#include "../domain/FilterListManager.hpp"
#include "../domain/application_configuration.hpp"
#include "../infrastructure/configuration/config_reload_transaction.hpp"
#include "../infrastructure/configuration/configuration_service.hpp"
#include "../infrastructure/system/pid_file_manager.hpp"
#include "../infrastructure/metrics/metrics_http_server.hpp"
#include "argumentparser.hpp"
#include "master.hpp"
#include "stc/logger/ilogger.hpp"
#include "stc/metrics/imetrics_registry.hpp"
#include "stc/signals/signal_router.hpp"
#include "stc/signals/system_calls.hpp"

namespace stc {

class ServiceController {
public:
    int Run(int argc, char** argv); 
    [[nodiscard]] std::string GetMetricsPayload() const;

private:
    void Initialize(const ApplicationConfiguration& config);
    void RegisterGlobalMetrics();
    void MainLoop();
    void HandleShutdown();
    
    /// @brief Обработчик SIGHUP (транзакционная перезагрузка конфигурации и воркеров).
    void HandleSighup();
    
    /// @brief Обработчик SIGUSR1 (Hot-Reload списков сравнения из SQLite).
    void HandleSigusr1();

    /// @brief Загружает путь к SQLite и ID списка из db_config.json или ENV.
    /// @return std::pair<std::string, int> Путь к БД и ID списка.
    std::pair<std::string, int> LoadComparisonDbConfig();

    void PrintHelp();
    void PrintVersion();

    std::unique_ptr<PidFileManager> pid_file_mgr_;
    std::shared_ptr<stc::logger::ILogger> logger_;
    std::unique_ptr<Master> master_;
    std::unique_ptr<stc::signals::SignalRouter> signal_router_;
    std::shared_ptr<stc::metrics::IMetricsRegistry> metrics_registry_;
    std::shared_ptr<stc::FilterListManager> filter_list_manager_;
    std::unique_ptr<ConfigurationService> config_service_;
    std::unique_ptr<MetricsHttpServer> metrics_server_;
    
    GlobalMetricsDescriptors global_metrics_;
    
    std::atomic<bool> running_{false};
    std::mutex mtx_;
    std::condition_variable cv_;
    std::atomic<bool> shutdown_requested_{false};

    /// @private Путь к SQLite БД (кэшируется при старте для использования в SIGUSR1).
    std::string sqlite_db_path_;
    /// @private ID списка сравнения (кэшируется при старте для использования в SIGUSR1).
    int comparison_list_id_{1};
};

}  // namespace stc


================================================
FILE: src/application/worker.cpp
================================================
/**
 * @file worker.cpp
 * @brief Реализация рабочего потока обработки файлов.
 * @version 3.2.0
 * @date 2026-07-24
 */
#include "worker.hpp"

#include <openssl/evp.h>
#include <signal.h>

#include <fstream>
#include <iomanip>
#include <sstream>

#include "../infrastructure/storage/AdapterFactory.hpp"
#include "../infrastructure/system/signal_mask_guard.hpp"
#include "XMLProcessor.hpp"

namespace stc {

std::atomic<int> Worker::instanceCounter_{0};

Worker::Worker(const SourceConfig &config,
               std::shared_ptr<stc::logger::ILogger> logger,
               std::shared_ptr<FilterListManager> filter_list_manager,
               GlobalMetricsDescriptors global_metrics,
               SourceMetricsDescriptors source_metrics)
    : config_(config),
      logger_(std::move(logger)),
      filter_list_manager_(std::move(filter_list_manager)),
      global_metrics_(std::move(global_metrics)),
      source_metrics_(std::move(source_metrics)) {
  int id = instanceCounter_.fetch_add(1, std::memory_order_relaxed);
  workerTag_ = config_.name + "#" + std::to_string(id);
  try {
    AdapterFactory factory;
    adapter_ = factory.createAdapter(config_, logger_);

    if (!adapter_) {
      throw std::runtime_error("Failed to create adapter for type: " +
                               config_.type);
    }

    adapter_->setCallback([this](const std::string &filePath) {
      if (running_ && !paused_) {
        processFile(filePath);
      }
    });

    if (logger_)
      logger_->Info("Worker created for source: " + config_.name +
                    " (type: " + config_.type + "), " + workerTag_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to create worker: " + std::string(e.what()) +
                     ", " + workerTag_);
    throw;
  }
}

Worker::~Worker() {
  try {
    if (logger_) logger_->Debug("Worker destructor called for " + workerTag_);
    stopGracefully();
    if (logger_) logger_->Debug("Worker destroyed, " + workerTag_);
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

void Worker::start() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (running_) {
    if (logger_) logger_->Warning("Worker already running, " + workerTag_);
    return;
  }
  try {
    validatePaths();
    adapter_->connect();
    if (!adapter_->isConnected()) {
      throw std::runtime_error("Failed to connect to storage");
    }
    adapter_->startMonitoring();
    running_ = true;
    paused_ = false;
    start_time_ = std::chrono::steady_clock::now();
    worker_thread_ = std::thread(&Worker::run, this);
    if (logger_)
      logger_->Info("Worker started monitoring: " + config_.path + ", " +
                    workerTag_);
  } catch (const std::exception &e) {
    running_ = false;
    if (logger_)
      logger_->Error("Failed to start worker: " + std::string(e.what()) + ", " +
                     workerTag_);
    throw;
  }
}

void Worker::stop() {
  {
    std::lock_guard<std::mutex> lock(state_mutex_);
    if (!running_) return;
    running_ = false;
    paused_ = false;
  } 

  cv_.notify_all();

  if (adapter_) {
    adapter_->stopMonitoring();
    adapter_->disconnect();
  }
  if (worker_thread_.joinable()) {
    worker_thread_.join();
  }
  if (logger_) logger_->Info("Worker stopped, " + workerTag_);
}

void Worker::pause() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!running_ || paused_) return;
  paused_ = true;
  if (logger_) logger_->Info("Worker paused, " + workerTag_);
}

void Worker::resume() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!running_ || !paused_) return;
  paused_ = false;
  cv_.notify_all();
  if (logger_) logger_->Info("Worker resumed, " + workerTag_);
}

void Worker::restart() {
  if (logger_) logger_->Info("Restarting worker, " + workerTag_);
  stop();
  std::this_thread::sleep_for(std::chrono::milliseconds(100));
  start();
}

void Worker::stopGracefully() {
  if (logger_) logger_->Debug("Worker::stopGracefully() ENTER " + workerTag_);
  if (!running_) return;
  while (processing_) {
    std::this_thread::sleep_for(std::chrono::milliseconds(10));
  }
  stop();
  if (logger_) logger_->Debug("Worker::stopGracefully() EXIT " + workerTag_);
}

bool Worker::isAlive() const noexcept {
  return running_.load(std::memory_order_relaxed);
}
bool Worker::isPaused() const noexcept {
  return paused_.load(std::memory_order_relaxed);
}
const SourceConfig &Worker::getConfig() const noexcept { return config_; }

void Worker::run() {
  try {
    while (running_) {
      std::unique_lock<std::mutex> lock(state_mutex_);
      if (paused_) {
        cv_.wait(lock, [this] { return !paused_ || !running_; });
        continue;
      }

      cv_.wait_for(lock, std::chrono::seconds(config_.check_interval), [this] {
        return !running_.load(std::memory_order_acquire);
      });

      if (!running_) {
        break;
      }
      lock.unlock();
      if (std::chrono::steady_clock::now() - start_time_ >
          std::chrono::minutes(1)) {
        if (logger_)
          logger_->Debug("Worker stats - Avg duration: " +
                         std::to_string(avg_duration_.load()) + "s, " +
                         workerTag_);
      }
    }
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Worker crashed: " + std::string(e.what()) + ", " +
                     workerTag_);
    running_ = false;
  }
}

void Worker::processFile(const std::string &filePath) {
    if (!running_ || paused_) return;

    processing_ = true;
    if (source_metrics_.worker_state) source_metrics_.worker_state->Set(1.0);

    auto start_time = std::chrono::steady_clock::now();

    try {
        if (logger_)
            logger_->Debug("Processing file: " + filePath + ", " + workerTag_);

        if (!fs::exists(filePath)) {
            throw std::runtime_error("File not found: " + filePath);
        }

        std::string fileHash = getFileHash(filePath);
        fs::path inputFile(filePath);
        std::string filename = inputFile.filename().string();

        ProcessingResult result;

        if (config_.filtering_enabled) {
            XMLProcessor processor(config_, logger_, filter_list_manager_);
            result = processor.process(filePath);

            if (!result.success) {
                if (source_metrics_.files_failed)
                    source_metrics_.files_failed->Increment(1.0);
                if (global_metrics_.files_failed)
                    global_metrics_.files_failed->Increment(1.0);

                if (result.error_type == ProcessingResult::ErrorType::WRITE) {
                    if (source_metrics_.files_failed_write)
                        source_metrics_.files_failed_write->Increment(1.0);
                } else {
                    if (source_metrics_.files_failed_parse)
                        source_metrics_.files_failed_parse->Increment(1.0);
                }

                handleFileError(filePath, "XML processing failed");
                processing_ = false;
                if (source_metrics_.worker_state)
                    source_metrics_.worker_state->Set(0.0);
                return;
            }

            if (result.bypass) {
                // Режим bypass: перемещаем исходный файл в processed без изменений
                std::string dst = (fs::path(config_.processed_dir) / filename).string();
                moveToProcessed(filePath, dst);

                // Метрики для режима bypass
                if (source_metrics_.files_processed)
                    source_metrics_.files_processed->Increment(1.0);
                if (global_metrics_.files_processed)
                    global_metrics_.files_processed->Increment(1.0);
                if (source_metrics_.bytes_processed)
                    source_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
                if (global_metrics_.bytes_processed)
                    global_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
            } else {
                // Режим фильтрации: результат уже записан в processed и, возможно, в excluded.
                // Исходный файл удаляется, чтобы не перезаписывать результат.
                std::error_code ec;
                fs::remove(filePath, ec);
                if (ec && logger_) {
                    logger_->Warning("Failed to remove source file after filtering: " +
                                     filePath + ", error: " + ec.message() + ", " + workerTag_);
                }

                // Метрики для режима фильтрации
                if (source_metrics_.files_processed)
                    source_metrics_.files_processed->Increment(1.0);
                if (global_metrics_.files_processed)
                    global_metrics_.files_processed->Increment(1.0);

                if (source_metrics_.records_processed)
                    source_metrics_.records_processed->Increment(
                        static_cast<double>(result.records_processed));
                if (global_metrics_.records_processed)
                    global_metrics_.records_processed->Increment(
                        static_cast<double>(result.records_processed));

                if (source_metrics_.records_matched)
                    source_metrics_.records_matched->Increment(
                        static_cast<double>(result.records_matched));
                if (global_metrics_.records_matched)
                    global_metrics_.records_matched->Increment(
                        static_cast<double>(result.records_matched));

                if (source_metrics_.bytes_processed)
                    source_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
                if (global_metrics_.bytes_processed)
                    global_metrics_.bytes_processed->Increment(
                        static_cast<double>(result.bytes_processed));
            }
        } else {
            // Режим без фильтрации: исходный файл перемещается в processed
            std::string dst = (fs::path(config_.processed_dir) / filename).string();
            moveToProcessed(filePath, dst);

            if (source_metrics_.files_processed)
                source_metrics_.files_processed->Increment(1.0);
            if (global_metrics_.files_processed)
                global_metrics_.files_processed->Increment(1.0);

            result.success = true;
            try {
                result.bytes_processed = fs::file_size(filePath);
            } catch (...) {
                result.bytes_processed = 0;
            }

            if (source_metrics_.bytes_processed)
                source_metrics_.bytes_processed->Increment(
                    static_cast<double>(result.bytes_processed));
            if (global_metrics_.bytes_processed)
                global_metrics_.bytes_processed->Increment(
                    static_cast<double>(result.bytes_processed));
        }

        auto end_time = std::chrono::steady_clock::now();
        double duration = std::chrono::duration<double>(end_time - start_time).count();

        if (source_metrics_.duration_hist)
            source_metrics_.duration_hist->Observe(duration);
        if (global_metrics_.duration_hist)
            global_metrics_.duration_hist->Observe(duration);

        updateAverageDuration(duration);

        auto now = std::chrono::system_clock::now();
        double unix_timestamp = static_cast<double>(
            std::chrono::duration_cast<std::chrono::seconds>(now.time_since_epoch()).count());

        if (source_metrics_.last_file_processed_timestamp) {
            source_metrics_.last_file_processed_timestamp->Set(unix_timestamp);
        }

        if (logger_)
            logger_->Info("Successfully processed file: " + filePath +
                          " (hash: " + fileHash.substr(0, 8) + "...) in " +
                          std::to_string(duration) + "s, " + workerTag_);

    } catch (const std::exception &e) {
        if (source_metrics_.files_failed)
            source_metrics_.files_failed->Increment(1.0);
        if (global_metrics_.files_failed)
            global_metrics_.files_failed->Increment(1.0);
        if (source_metrics_.files_failed_parse)
            source_metrics_.files_failed_parse->Increment(1.0);

        handleFileError(filePath, e.what());

        auto end_time = std::chrono::steady_clock::now();
        double duration = std::chrono::duration<double>(end_time - start_time).count();

        if (source_metrics_.duration_hist)
            source_metrics_.duration_hist->Observe(duration);
        if (global_metrics_.duration_hist)
            global_metrics_.duration_hist->Observe(duration);

        updateAverageDuration(duration);
    }

    processing_ = false;
    if (source_metrics_.worker_state) source_metrics_.worker_state->Set(0.0);
}

void Worker::validatePaths() const {
  std::vector<std::string> paths = {config_.processed_dir, config_.bad_dir,
                                    config_.excluded_dir};
  for (const auto &path : paths) {
    if (!path.empty() && !fs::exists(path)) {
      try {
        fs::create_directories(path);
        if (logger_)
          logger_->Info("Created directory: " + path + ", " + workerTag_);
      } catch (const fs::filesystem_error &e) {
        throw std::runtime_error("Cannot create directory " + path + ": " +
                                 e.what());
      }
    }
  }
}

std::string Worker::getFileHash(const std::string &filePath) const {
  std::ifstream file(filePath, std::ios::binary);
  if (!file)
    throw std::runtime_error("Cannot open file for hashing: " + filePath);

  EVP_MD_CTX *mdctx = EVP_MD_CTX_new();
  if (!mdctx) throw std::runtime_error("Failed to create EVP context");

  const EVP_MD *md = EVP_sha256();
  const size_t hash_size = EVP_MD_size(md);

  if (EVP_DigestInit_ex(mdctx, md, nullptr) != 1) {
    EVP_MD_CTX_free(mdctx);
    throw std::runtime_error("Failed to initialize SHA256 digest");
  }

  char buffer[8192];
  while (file.read(buffer, sizeof(buffer)) || file.gcount() > 0) {
    if (EVP_DigestUpdate(mdctx, buffer, file.gcount()) != 1) {
      EVP_MD_CTX_free(mdctx);
      throw std::runtime_error("Failed to update SHA256 digest");
    }
  }

  unsigned char hash[EVP_MAX_MD_SIZE];
  unsigned int len = 0;
  if (EVP_DigestFinal_ex(mdctx, hash, &len) != 1) {
    EVP_MD_CTX_free(mdctx);
    throw std::runtime_error("Failed to finalize SHA256 digest");
  }
  EVP_MD_CTX_free(mdctx);

  if (len != hash_size)
    throw std::runtime_error("Invalid SHA256 digest length");

  std::stringstream ss;
  ss << std::hex << std::setfill('0');
  for (unsigned int i = 0; i < len; i++) {
    ss << std::setw(2) << static_cast<unsigned>(hash[i]);
  }
  return ss.str();
}

std::string Worker::getFilteredFilePath(const std::string &originalPath) const {
  fs::path inputFile(originalPath);
  std::string filename = inputFile.filename().string();
  std::string filteredName = config_.getFilteredFileName(filename);
  return (fs::path(config_.processed_dir) / filteredName).string();
}

void Worker::moveToProcessed(const std::string &filePath,
                             const std::string &processedPath) {
  try {
    fs::path dir = fs::path(processedPath).parent_path();
    if (!fs::exists(dir)) {
      fs::create_directories(dir);
      if (logger_) logger_->Info("Created directory: " + dir.string());
    }
    if (fs::equivalent(fs::path(filePath).root_path(), dir.root_path())) {
      fs::rename(filePath, processedPath);
    } else {
      fs::copy_file(filePath, processedPath,
                    fs::copy_options::overwrite_existing);
      fs::remove(filePath);
    }
    if (logger_)
      logger_->Debug("Moved file from " + filePath + " to " + processedPath +
                     ", " + workerTag_);
  } catch (const fs::filesystem_error &e) {
    throw std::runtime_error("Failed to move file to processed directory: " +
                             std::string(e.what()));
  }
}

void Worker::handleFileError(const std::string &filePath,
                             const std::string &error) {
  try {
    if (!config_.bad_dir.empty()) {
      fs::path inputFile(filePath);
      std::string filename = inputFile.filename().string();
      std::string badPath = (fs::path(config_.bad_dir) / filename).string();
      if (!fs::exists(config_.bad_dir)) fs::create_directories(config_.bad_dir);

      if (fs::equivalent(fs::path(filePath).root_path(),
                         fs::path(config_.bad_dir).root_path())) {
        fs::rename(filePath, badPath);
      } else {
        fs::copy_file(filePath, badPath, fs::copy_options::overwrite_existing);
        fs::remove(filePath);
      }
      if (logger_)
        logger_->Warning("Moved failed file to bad directory: " + badPath +
                         ", " + workerTag_);
    }
    if (logger_)
      logger_->Error("Failed to process file " + filePath + ": " + error +
                     ", " + workerTag_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to handle file error: " + std::string(e.what()) +
                     ", " + workerTag_);
  }
}

void Worker::restartMonitoring() {
  std::lock_guard<std::mutex> lock(state_mutex_);
  if (!adapter_) {
    if (logger_)
      logger_->Warning("Worker " + config_.name +
                       " has no adapter to restart, " + workerTag_);
    return;
  }
  try {
    if (running_) {
      adapter_->stopMonitoring();
      if (logger_)
        logger_->Debug("Worker " + config_.name + " monitoring stopped, " +
                       workerTag_);
      adapter_->startMonitoring();
      if (logger_)
        logger_->Info("Worker " + config_.name + " monitoring restarted, " +
                      workerTag_);
    } else {
      if (logger_)
        logger_->Warning("Worker " + config_.name +
                         " is not running, cannot restart monitoring, " +
                         workerTag_);
    }
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("Failed to restart monitoring for worker " + config_.name +
                     ": " + std::string(e.what()) + ", " + workerTag_);
    throw;
  }
}

void Worker::updateAverageDuration(double duration) {
  uint64_t n = file_count_.fetch_add(1, std::memory_order_relaxed) + 1;
  double old_avg = avg_duration_.load(std::memory_order_relaxed);
  double new_avg = old_avg + (duration - old_avg) / static_cast<double>(n);
  avg_duration_.store(new_avg, std::memory_order_relaxed);
  if (global_metrics_.duration_avg) global_metrics_.duration_avg->Set(new_avg);
  if (source_metrics_.duration_avg) source_metrics_.duration_avg->Set(new_avg);
}

}  // namespace stc


================================================
FILE: src/application/worker.hpp
================================================
/**
 * @file worker.hpp
 * @brief Рабочий поток обработки файлов из одного источника.
 * @version 3.2.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <chrono>
#include <condition_variable>
#include <filesystem>
#include <memory>
#include <mutex>
#include <string>
#include <thread>

#include "../domain/DTO/metrics_descriptors.hpp"
#include "../domain/FilterListManager.hpp"
#include "../domain/ports/Ifilestorage.hpp"
#include "../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace fs = std::filesystem;

namespace stc {

/**
 * @class Worker
 * @brief Инкапсулирует цикл мониторинга и обработки файлов.
 */
class Worker {
 public:
  /**
   * @brief Конструктор Worker с инъекцией зависимостей.
   *
   * @param[in] config Параметры источника данных.
   * @param[in] logger Диспетчер логирования.
   * @param[in] filter_list_manager Менеджер списков фильтрации.
   * @param[in] global_metrics Дескрипторы общих метрик.
   * @param[in] source_metrics Дескрипторы метрик источника.
   * @throw std::runtime_error При ошибке создания адаптера.
   */
  Worker(const SourceConfig &config,
         std::shared_ptr<stc::logger::ILogger> logger,
         std::shared_ptr<FilterListManager> filter_list_manager,
         GlobalMetricsDescriptors global_metrics,
         SourceMetricsDescriptors source_metrics);

  /// @brief Деструктор. Останавливает поток и освобождает ресурсы.
  ~Worker();

  /// @brief Запускает поток и мониторинг файлового хранилища.
  void start();

  /// @brief Останавливает поток и мониторинг.
  void stop();

  /// @brief Приостанавливает обработку новых файлов.
  void pause();

  /// @brief Возобновляет обработку файлов.
  void resume();

  /// @brief Полностью перезапускает воркер.
  void restart();

  /// @brief Останавливает воркер, ожидая завершения текущей обработки файла.
  void stopGracefully();

  /**
   * @brief Проверяет, активен ли поток воркера.
   * @return bool True, если поток активен.
   */
  bool isAlive() const noexcept;

  /**
   * @brief Проверяет, находится ли воркер на паузе.
   * @return bool True, если воркер на паузе.
   */
  bool isPaused() const noexcept;

  /**
   * @brief Возвращает конфигурацию источника.
   * @return const SourceConfig& Константная ссылка на конфиг.
   */
  const SourceConfig &getConfig() const noexcept;

  /// @brief Перезапускает только подсистему мониторинга адаптера.
  void restartMonitoring();

 private:
  /// @brief Основной цикл потока воркера.
  void run();

  /**
   * @brief Обрабатывает обнаруженный файл.
   *
   * @param[in] filePath Абсолютный путь к файлу.
   * @private
   */
  void processFile(const std::string &filePath);

  /// @brief Проверяет и создает необходимые директории.
  void validatePaths() const;

  /**
   * @brief Вычисляет SHA-256 хэш файла.
   *
   * @param[in] filePath Путь к файлу.
   * @return std::string Hex-представление хэша.
   * @private
   */
  std::string getFileHash(const std::string &filePath) const;

  /**
   * @brief Формирует путь для перемещения файла.
   *
   * @param[in] originalPath Исходный путь.
   * @return std::string Целевой путь.
   * @private
   */
  std::string getFilteredFilePath(const std::string &originalPath) const;

  /**
   * @brief Перемещает файл в директорию обработанных.
   *
   * @param[in] filePath Исходный путь.
   * @param[in] processedPath Целевой путь.
   * @private
   */
  void moveToProcessed(const std::string &filePath,
                       const std::string &processedPath);

  /**
   * @brief Перемещает файл в директорию ошибок.
   *
   * @param[in] filePath Исходный путь.
   * @param[in] error Текст ошибки.
   * @private
   */
  void handleFileError(const std::string &filePath, const std::string &error);

  /**
   * @brief Обновляет скользящее среднее время обработки.
   *
   * @param[in] duration Длительность в секундах.
   * @private
   */
  void updateAverageDuration(double duration);

  /// @brief Конфигурация источника.
  SourceConfig config_;
  /// @brief Уникальный тег воркера для логирования.
  std::string workerTag_;
  /// @brief Глобальный счетчик экземпляров воркеров.
  static std::atomic<int> instanceCounter_;
  /// @brief Полиморфный адаптер файлового хранилища.
  std::unique_ptr<IFileStorage> adapter_;
  /// @brief Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @brief Менеджер списков фильтрации.
  std::shared_ptr<FilterListManager> filter_list_manager_;
  /// @brief Дескрипторы общих метрик сервиса.
  GlobalMetricsDescriptors global_metrics_;
  /// @brief Дескрипторы детализированных метрик источника.
  SourceMetricsDescriptors source_metrics_;
  /// @brief Флаг активности потока.
  std::atomic<bool> running_{false};
  /// @brief Флаг паузы.
  std::atomic<bool> paused_{false};
  /// @brief Флаг текущей обработки файла.
  std::atomic<bool> processing_{false};
  /// @brief Поток выполнения.
  std::thread worker_thread_;
  /// @brief Мьютекс для синхронизации состояния.
  mutable std::mutex state_mutex_;
  /// @brief Условная переменная для паузы/остановки.
  std::condition_variable cv_;
  /// @brief Время старта воркера.
  std::chrono::steady_clock::time_point start_time_;
  /// @brief Счётчик обработанных файлов.
  std::atomic<uint64_t> file_count_{0};
  /// @brief Текущее скользящее среднее время обработки.
  std::atomic<double> avg_duration_{0.0};
};

}  // namespace stc


================================================
FILE: src/application/workercontainer.hpp
================================================
/**
 * @file workercontainer.hpp
 * @brief Потокобезопасный контейнер для управления пулом воркеров.
 * @version 2.0.0
 * @date 2026-07-17
 */
#pragma once

#include <memory>
#include <mutex>
#include <vector>

#include "worker.hpp"

namespace stc {

/**
 * @class WorkersContainer
 * @brief Обеспечивает потокобезопасный доступ к вектору рабочих потоков.
 */
class WorkersContainer {
 public:
  /**
   * @brief Выполняет произвольную операцию с внутренним вектором.
   *
   * @param[in] func Функтор, принимающий ссылку на вектор воркеров.
   */
  template <typename Func>
  void access(Func &&func) {
    std::lock_guard<std::mutex> lock(mutex_);
    func(workers_);
  }

  /**
   * @brief Возвращает текущий размер контейнера воркеров.
   *
   * @return size_t Число элементов в контейнере.
   */
  size_t size() const {
    std::lock_guard<std::mutex> lock(mutex_);
    return workers_.size();
  }

  /**
   * @brief Атомарно заменяет содержимое двух контейнеров.
   *
   * @param[in,out] other Контейнер, с которым будет выполнен обмен.
   */
  void swap(WorkersContainer &other) {
    std::unique_lock<std::mutex> lock1(mutex_, std::defer_lock);
    std::unique_lock<std::mutex> lock2(other.mutex_, std::defer_lock);
    std::lock(lock1, lock2);
    std::swap(workers_, other.workers_);
  }

 private:
  /// @brief Мьютекс для защиты доступа к внутреннему вектору.
  mutable std::mutex mutex_;

  /// @brief Вектор умных указателей на объекты Worker.
  std::vector<std::unique_ptr<Worker>> workers_;
};

}  // namespace stc


================================================
FILE: src/application/XMLProcessor.cpp
================================================
/**
@file XMLProcessor.cpp
@brief Реализация потокового процессора для обработки, фильтрации и сохранения
результатов XML-файлов с поддержкой иерархических групп.
@version 5.0.0
@date 2026-09-27
*/
#include "XMLProcessor.hpp"
#include <algorithm>
#include <cctype>
#include <cstdio>
#include <filesystem>
#include <stdexcept>

namespace fs = std::filesystem;

namespace stc {

XMLProcessor::XMLProcessor(const SourceConfig& config,
                           std::shared_ptr<stc::logger::ILogger> logger,
                           std::shared_ptr<FilterListManager> filter_list_manager)
    : config_(config),
      logger_(std::move(logger)),
      filter_list_manager_(std::move(filter_list_manager)) {
    if (!filter_list_manager_) {
        throw std::invalid_argument("FilterListManager cannot be null");
    }
}

ProcessingResult XMLProcessor::process(const std::string& xmlPath) {
    ProcessingResult result;

    try {
        result.bytes_processed = fs::file_size(xmlPath);
    } catch (const fs::filesystem_error& e) {
        if (logger_) {
            logger_->Warning("Failed to get file size: " + std::string(e.what()));
        }
        result.bytes_processed = 0;
    }

    try {
        streamingProcess(xmlPath, result);
        result.success = true;

        if (logger_) {
            logger_->Info("XML streaming processing completed: " + xmlPath);
        }
    } catch (const std::exception& e) {
        if (logger_) {
            logger_->Error("XMLProcessor error: " + std::string(e.what()));
        }
        result.success = false;

        if (result.error_type == ProcessingResult::ErrorType::NONE) {
            result.error_type = ProcessingResult::ErrorType::PARSE;
        }
    }

    return result;
}

bool XMLProcessor::isBypassMode() const {
    for (const auto& criterion : config_.xml_filter.criteria) {
        if (criterion.required) {
            return false;
        }
    }
    return true;
}

bool XMLProcessor::extractRootInfo(xmlTextReaderPtr reader,
                                   RootInfo& root_info) {
    int ret = xmlTextReaderRead(reader);
    while (ret == 1) {
        int type = xmlTextReaderNodeType(reader);
        if (type == XML_READER_TYPE_ELEMENT) {
            const xmlChar* name = xmlTextReaderConstName(reader);
            if (name) {
                root_info.name = reinterpret_cast<const char*>(name);
            }

            const xmlChar* nsUri = xmlTextReaderConstNamespaceUri(reader);
            if (nsUri) {
                root_info.namespace_uri = reinterpret_cast<const char*>(nsUri);
            }

            const xmlChar* nsPrefix = xmlTextReaderConstPrefix(reader);
            if (nsPrefix) {
                root_info.namespace_prefix = reinterpret_cast<const char*>(nsPrefix);
            }

            if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
                do {
                    const xmlChar* attrName = xmlTextReaderConstName(reader);
                    const xmlChar* attrValue = xmlTextReaderConstValue(reader);

                    if (attrName && attrValue) {
                        std::string aname = reinterpret_cast<const char*>(attrName);
                        std::string avalue = reinterpret_cast<const char*>(attrValue);

                        if (aname == "xmlns") {
                            root_info.namespace_declarations.push_back({"", avalue});
                        } else if (aname.starts_with("xmlns:")) {
                            std::string prefix = aname.substr(6);
                            root_info.namespace_declarations.push_back({prefix, avalue});
                        } else {
                            root_info.attributes.push_back({aname, avalue});
                        }
                    }
                } while (xmlTextReaderMoveToNextAttribute(reader) == 1);

                xmlTextReaderMoveToElement(reader);
            }

            return true;
        }
        ret = xmlTextReaderRead(reader);
    }

    return false;
}

bool XMLProcessor::isObject(xmlTextReaderPtr reader) const {
    int type = xmlTextReaderNodeType(reader);
    if (type != XML_READER_TYPE_ELEMENT) {
        return false;
    }

    const xmlChar* localName = xmlTextReaderConstLocalName(reader);
    if (!localName) {
        return false;
    }

    std::string local = reinterpret_cast<const char*>(localName);

    if (local != config_.xml_filter.object_name) {
        return false;
    }

    if (config_.xml_filter.object_namespace_uri.empty()) {
        return true;
    }

    const xmlChar* nsUri = xmlTextReaderConstNamespaceUri(reader);
    if (!nsUri) {
        return false;
    }

    std::string uri = reinterpret_cast<const char*>(nsUri);
    return uri == config_.xml_filter.object_namespace_uri;
}

std::string XMLProcessor::normalizeValue(const std::string& value) {
    return FilterListManager::normalizeValue(value);
}

std::string XMLProcessor::getTempFilePath(const std::string& filename,
                                          const std::string& prefix) const {
    std::string tempDir = config_.temp_dir;
    if (tempDir.empty()) {
        tempDir = "/var/xmlfilter/temp";
    }

    std::error_code ec;
    fs::create_directories(tempDir, ec);

    std::string tempPath = (fs::path(tempDir) / (prefix + "_" + filename)).string();
    return tempPath;
}

void XMLProcessor::cleanupTempFiles(const std::vector<std::string>& paths) const {
    for (const auto& path : paths) {
        std::error_code ec;
        fs::remove(path, ec);
    }
}

void XMLProcessor::extractObjectPropertiesFromNode(xmlNodePtr node,
                                                   ObjectInfo& obj_info) const {
    if (!node) {
        return;
    }

    // Извлекаем атрибуты объекта (с префиксом "@")
    for (xmlAttrPtr attr = node->properties; attr; attr = attr->next) {
        if (attr->children && attr->children->content) {
            std::string aname = reinterpret_cast<const char*>(attr->name);
            std::string avalue =
                reinterpret_cast<const char*>(attr->children->content);
            obj_info.properties.push_back({"@" + aname, avalue});
        }
    }

    // Обходим дочерние элементы объекта
    for (xmlNodePtr child = node->children; child; child = child->next) {
        if (child->type == XML_ELEMENT_NODE) {
            std::string childName = reinterpret_cast<const char*>(child->name);

            // Извлекаем атрибуты дочернего элемента
            for (xmlAttrPtr attr = child->properties; attr; attr = attr->next) {
                if (attr->children && attr->children->content) {
                    std::string aname =
                        reinterpret_cast<const char*>(attr->name);
                    std::string avalue =
                        reinterpret_cast<const char*>(attr->children->content);
                    obj_info.properties.push_back(
                        {childName + "/@" + aname, avalue});
                }
            }

            // Проверяем наличие CDATA внутри дочернего элемента
            bool hasCdata = false;
            for (xmlNodePtr subchild = child->children; subchild;
                 subchild = subchild->next) {
                if (subchild->type == XML_CDATA_SECTION_NODE) {
                    hasCdata = true;
                    obj_info.has_cdata = true;
                    break;
                }
            }

            // Извлекаем текстовое содержимое дочернего элемента
            if (!hasCdata) {
                for (xmlNodePtr subchild = child->children; subchild;
                     subchild = subchild->next) {
                    if (subchild->type == XML_TEXT_NODE && subchild->content) {
                        std::string value =
                            reinterpret_cast<const char*>(subchild->content);
                        obj_info.properties.push_back({childName, value});
                    }
                }
            }
        }
    }
}

void XMLProcessor::extractGroupProperties(xmlTextReaderPtr reader,
                                          GroupBuffer& group) const {
    // Извлекаем атрибуты группы
    if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
        do {
            const xmlChar* attrName = xmlTextReaderConstName(reader);
            const xmlChar* attrValue = xmlTextReaderConstValue(reader);
            if (attrName && attrValue) {
                std::string aname = reinterpret_cast<const char*>(attrName);
                std::string avalue = reinterpret_cast<const char*>(attrValue);
                group.properties.push_back({"@" + aname, avalue});
            }
        } while (xmlTextReaderMoveToNextAttribute(reader) == 1);
        xmlTextReaderMoveToElement(reader);
    }
}

bool XMLProcessor::evaluateObject(const ObjectInfo& obj_info,
                                  const GroupStack& groupStack) const {
    std::vector<bool> activeResults;
    bool hasActiveCriterion = false;

    for (const auto& criterion : config_.xml_filter.criteria) {
        if (!criterion.required) {
            continue;
        }

        hasActiveCriterion = true;

        std::string value = extractPropertyValue(obj_info, groupStack, criterion);

        bool matched = false;
        try {
            matched = filter_list_manager_->contains(criterion.csv_column, value);
        } catch (const std::invalid_argument&) {
            matched = false;
        }

        activeResults.push_back(matched);
    }

    if (!hasActiveCriterion) {
        return false;
    }

    return applyLogic(activeResults);
}

std::string XMLProcessor::extractPropertyValue(
    const ObjectInfo& obj_info,
    const GroupStack& groupStack,
    const SourceConfig::XmlFilterCriterion& criterion) const {
    std::string path = criterion.path;

    // Проверяем, является ли путь свойством группы
    if (path.starts_with("ancestor::")) {
        path = path.substr(10);  // Удаляем префикс "ancestor::"
    }

    size_t slashPos = path.find('/');
    if (slashPos != std::string::npos) {
        std::string firstPart = path.substr(0, slashPos);
        std::string propertyPath = path.substr(slashPos + 1);

        // Проверяем, является ли первая часть именем группы в стеке
        for (auto it = groupStack.rbegin(); it != groupStack.rend(); ++it) {
            if (it->name == firstPart) {
                // Это свойство группы: ищем в свойствах группы
                for (const auto& prop : it->properties) {
                    if (prop.name == propertyPath) {
                        return normalizeValue(prop.value);
                    }
                }
                return "";
            }
        }

        // ИСПРАВЛЕНИЕ: если первая часть не является именем группы,
        // это свойство объекта (например, "docNumber/@value")
        for (const auto& prop : obj_info.properties) {
            if (prop.name == path) {
                return normalizeValue(prop.value);
            }
        }
        return "";
    }

    // Свойство объекта без слэша (атрибут объекта или текстовое свойство)
    if (path.starts_with("@")) {
        for (const auto& prop : obj_info.properties) {
            if (prop.name == path) {
                return normalizeValue(prop.value);
            }
        }
        return "";
    }

    // Обычное текстовое свойство объекта
    for (const auto& prop : obj_info.properties) {
        if (prop.name == path) {
            if (obj_info.has_cdata) {
                return "";
            }
            return normalizeValue(prop.value);
        }
    }

    return "";
}

bool XMLProcessor::applyLogic(const std::vector<bool>& results) const {
    if (results.empty()) {
        return false;
    }

    const std::string& op = config_.xml_filter.logic_operator;

    if (op == "AND") {
        return std::all_of(results.begin(), results.end(),
                           [](bool v) { return v; });
    }

    if (op == "OR") {
        return std::any_of(results.begin(), results.end(),
                           [](bool v) { return v; });
    }

    if (op == "MAJORITY") {
        size_t count = std::count(results.begin(), results.end(), true);
        return count > results.size() / 2;
    }

    if (op == "WEIGHTED") {
        double score = 0.0;
        double total = 0.0;
        size_t activeIndex = 0;

        for (const auto& criterion : config_.xml_filter.criteria) {
            if (!criterion.required) continue;

            if (activeIndex < results.size()) {
                total += criterion.weight;
                if (results[activeIndex]) {
                    score += criterion.weight;
                }
                activeIndex++;
            }
        }

        if (total <= 0.0) return false;
        return (score / total) >= config_.xml_filter.threshold;
    }

    return false;
}

std::string XMLProcessor::buildOpeningTag(xmlTextReaderPtr reader) const {
    std::string tag;
    tag.reserve(256);

    const xmlChar* full_name = xmlTextReaderConstName(reader);
    if (!full_name) return "";

    tag += '<';
    tag += reinterpret_cast<const char*>(full_name);

    if (xmlTextReaderMoveToFirstAttribute(reader) == 1) {
        do {
            const xmlChar* attr_name = xmlTextReaderConstName(reader);
            const xmlChar* attr_value = xmlTextReaderConstValue(reader);
            if (attr_name && attr_value) {
                tag += ' ';
                tag += reinterpret_cast<const char*>(attr_name);
                tag += "=\"";
                tag += reinterpret_cast<const char*>(attr_value);
                tag += '"';
            }
        } while (xmlTextReaderMoveToNextAttribute(reader) == 1);

        xmlTextReaderMoveToElement(reader);
    }

    tag += '>';
    return tag;
}

void XMLProcessor::writeRootElementWithPlaceholder(FILE* file,
                                                   const RootInfo& root_info,
                                                   size_t& placeholderPosition) const {
    if (!file) return;

    placeholderPosition = 0;

    if (!root_info.xml_declaration.empty()) {
        fprintf(file, "%s\n", root_info.xml_declaration.c_str());
    } else {
        fprintf(file, "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
    }

    std::string rootTag = "<" + root_info.name;

    for (const auto& ns : root_info.namespace_declarations) {
        if (ns.first.empty()) {
            rootTag += " xmlns=\"" + ns.second + "\"";
        } else {
            rootTag += " xmlns:" + ns.first + "=\"" + ns.second + "\"";
        }
    }

    // Определяем имя атрибута счётчика
    std::string counterAttr;
    if (config_.xml_filter.record_count_config.enabled) {
        const std::string& counterPath =
            config_.xml_filter.record_count_config.path;
        if (counterPath.starts_with("@")) {
            counterAttr = counterPath.substr(1);
        }
    }

    bool countWritten = false;
    for (const auto& attr : root_info.attributes) {
        if (!counterAttr.empty() && attr.first == counterAttr) {
            // Записываем заполнитель вместо счётчика
            placeholderPosition = static_cast<size_t>(ftell(file)) +
                                  rootTag.size() + 1 + counterAttr.size() + 2;
            rootTag += " " + counterAttr + "=\"0000000000\"";
            countWritten = true;
        } else {
            rootTag += " " + attr.first + "=\"" + attr.second + "\"";
        }
    }

    if (!countWritten && !counterAttr.empty()) {
        placeholderPosition = static_cast<size_t>(ftell(file)) +
                              rootTag.size() + 1 + counterAttr.size() + 2;
        rootTag += " " + counterAttr + "=\"0000000000\"";
    }

    rootTag += ">\n";
    fwrite(rootTag.c_str(), 1, rootTag.size(), file);
}

void XMLProcessor::writeRootEndTag(FILE* file, const RootInfo& root_info) const {
    if (!file) return;
    fprintf(file, "</%s>\n", root_info.name.c_str());
}

void XMLProcessor::flushGroupsBeforeObject(FILE* file, GroupStack& stack,
                                           bool forExcluded) {
    if (!file) return;

    for (auto& group : stack) {
        bool alreadyWritten = forExcluded ? group.writtenToExcluded
                                          : group.writtenToProcessed;

        if (!alreadyWritten) {
            // Записываем открывающий тег группы
            fwrite(group.openingTag.c_str(), 1, group.openingTag.size(), file);
            fwrite("\n", 1, 1, file);

            // Записываем свойства группы
            for (const auto& prop : group.propertiesXml) {
                fwrite(prop.c_str(), 1, prop.size(), file);
                fwrite("\n", 1, 1, file);
            }

            // Помечаем группу как записанную
            if (forExcluded) {
                group.writtenToExcluded = true;
            } else {
                group.writtenToProcessed = true;
            }
        }
    }
}

void XMLProcessor::flushGroupClosing(FILE* file, GroupBuffer& group) const {
    if (!file) return;

    std::string closingTag = "</" + group.name + ">";
    fwrite(closingTag.c_str(), 1, closingTag.size(), file);
    fwrite("\n", 1, 1, file);
}

void XMLProcessor::updateRecordCountInFile(const std::string& filePath,
                                           int count,
                                           size_t placeholderPosition) const {
    if (placeholderPosition == 0) return;

    FILE* file = fopen(filePath.c_str(), "r+b");
    if (!file) return;

    char buffer[16];
    snprintf(buffer, sizeof(buffer), "%010d", count);

    if (fseek(file, static_cast<long>(placeholderPosition), SEEK_SET) == 0) {
        fwrite(buffer, 1, 10, file);
    }

    fclose(file);
}

void XMLProcessor::streamingProcess(const std::string& xmlPath,
                                    ProcessingResult& result) {
    if (logger_) {
        logger_->Debug("XMLProcessor::streamingProcess: starting single pass for " +
                       xmlPath);
    }

    xmlTextReaderPtr reader = xmlReaderForFile(xmlPath.c_str(), nullptr,
                                               XML_PARSE_NOBLANKS |
                                               XML_PARSE_NONET |
                                               XML_PARSE_HUGE);
    if (!reader) {
        result.error_type = ProcessingResult::ErrorType::PARSE;
        throw std::runtime_error("Failed to open XML file: " + xmlPath);
    }

    if (isBypassMode()) {
        if (logger_) {
            logger_->Debug("XMLProcessor::streamingProcess: bypass mode detected");
        }
        result.bypass = true;
        result.success = true;
        xmlFreeTextReader(reader);
        return;
    }

    RootInfo root_info;
    if (!extractRootInfo(reader, root_info)) {
        xmlFreeTextReader(reader);
        result.error_type = ProcessingResult::ErrorType::PARSE;
        throw std::runtime_error("Failed to extract root info from XML file");
    }

    std::string filename = fs::path(xmlPath).filename().string();
    std::string processedTmpPath = getTempFilePath(filename, "proc");
    std::string excludedTmpPath = getTempFilePath(filename, "excl");

    FILE* processedFile = fopen(processedTmpPath.c_str(), "wb");
    FILE* excludedFile = nullptr;

    if (!config_.excluded_dir.empty()) {
        excludedFile = fopen(excludedTmpPath.c_str(), "wb");
    }

    if (!processedFile) {
        if (excludedFile) fclose(excludedFile);
        xmlFreeTextReader(reader);
        result.error_type = ProcessingResult::ErrorType::WRITE;
        throw std::runtime_error("Failed to open temporary processed file");
    }

    // Записываем корневые элементы с заполнителями для счётчиков
    size_t processedCountPos = 0;
    size_t excludedCountPos = 0;

    writeRootElementWithPlaceholder(processedFile, root_info, processedCountPos);
    if (excludedFile) {
        writeRootElementWithPlaceholder(excludedFile, root_info, excludedCountPos);
    }

    // Инициализируем стек групп
    GroupStack groupStack;

    int totalRecords = 0;
    int matchedRecords = 0;

    try {
        int ret = xmlTextReaderRead(reader);
        while (ret == 1) {
            int type = xmlTextReaderNodeType(reader);

            if (type == XML_READER_TYPE_ELEMENT) {
                bool isEmpty = (xmlTextReaderIsEmptyElement(reader) == 1);

                if (isObject(reader)) {
    totalRecords++;

    if (totalRecords % 1000 == 0) {
        if (logger_) {
            logger_->Debug("Processing progress: " +
                           std::to_string(totalRecords) +
                           " objects processed, groups in stack=" +
                           std::to_string(groupStack.size()));
        }
    }

    bool matched = false;
    xmlChar* outerXml = nullptr;

    if (!isEmpty) {
        outerXml = xmlTextReaderReadOuterXml(reader);
        if (outerXml) {
            // ДИАГНОСТИКА: логируем первые 200 символов объекта
            if (totalRecords <= 3) {
                if (logger_) {
                    std::string preview(reinterpret_cast<const char*>(outerXml));
                    if (preview.size() > 200) preview = preview.substr(0, 200);
                    logger_->Debug("Object " + std::to_string(totalRecords) +
                                   " outerXml preview: " + preview);
                }
            }

            xmlDocPtr objDoc = xmlReadDoc(outerXml, nullptr, nullptr,
                                          XML_PARSE_NOBLANKS |
                                          XML_PARSE_NONET |
                                          XML_PARSE_HUGE);
            if (objDoc) {
                xmlNodePtr objRoot = xmlDocGetRootElement(objDoc);
                if (objRoot) {
                    ObjectInfo obj_info;
                    extractObjectPropertiesFromNode(objRoot, obj_info);

                    // ДИАГНОСТИКА: логируем количество извлечённых свойств
                    if (totalRecords <= 3) {
                        if (logger_) {
                            logger_->Debug("Object " + std::to_string(totalRecords) +
                                           " properties count=" +
                                           std::to_string(obj_info.properties.size()));
                            for (const auto& prop : obj_info.properties) {
                                logger_->Debug("  Property: " + prop.name +
                                               " = " + prop.value);
                            }
                        }
                    }

                    matched = evaluateObject(obj_info, groupStack);

                    // ДИАГНОСТИКА: логируем результат оценки
                    if (totalRecords <= 3) {
                        if (logger_) {
                            logger_->Debug("Object " + std::to_string(totalRecords) +
                                           " matched=" + std::to_string(matched));
                        }
                    }
                } else {
                    if (logger_) {
                        logger_->Warning("Object " + std::to_string(totalRecords) +
                                         " objRoot is nullptr");
                    }
                }
                xmlFreeDoc(objDoc);
            } else {
                if (logger_) {
                    logger_->Warning("Object " + std::to_string(totalRecords) +
                                     " objDoc is nullptr (parse failed)");
                }
            }
        }
    }

    if (matched) {
        matchedRecords++;
        if (excludedFile) {
            flushGroupsBeforeObject(excludedFile, groupStack, true);
            if (outerXml) {
                fwrite(outerXml, 1, xmlStrlen(outerXml), excludedFile);
                fwrite("\n", 1, 1, excludedFile);
            }
        }
    } else {
        flushGroupsBeforeObject(processedFile, groupStack, false);
        if (outerXml) {
            fwrite(outerXml, 1, xmlStrlen(outerXml), processedFile);
            fwrite("\n", 1, 1, processedFile);
        }
    }

    if (outerXml) {
        xmlFree(outerXml);
    }

    ret = xmlTextReaderNext(reader);
    continue;
} else if (isEmpty) {
    xmlChar* outerXml = xmlTextReaderReadOuterXml(reader);
    if (outerXml && !groupStack.empty()) {
        std::string propXml(reinterpret_cast<const char*>(outerXml));

        GroupBuffer& currentGroup = groupStack.back();

        // Если группа записана в processed, записываем свойство в processed
        if (currentGroup.writtenToProcessed) {
            fwrite(propXml.c_str(), 1, propXml.size(), processedFile);
            fwrite("\n", 1, 1, processedFile);
        } else {
            // Группа ещё не записана, добавляем свойство в буфер
            currentGroup.propertiesXml.push_back(propXml);
        }

        // Если группа записана в excluded, записываем свойство в excluded
        if (currentGroup.writtenToExcluded && excludedFile) {
            fwrite(propXml.c_str(), 1, propXml.size(), excludedFile);
            fwrite("\n", 1, 1, excludedFile);
        }

        xmlFree(outerXml);
    } else if (outerXml) {
        xmlFree(outerXml);
    }

    ret = xmlTextReaderNext(reader);
    continue;
} else {
                    // ===== НЕПУСТОЙ ЭЛЕМЕНТ (группа) =====
                    GroupBuffer group;
                    const xmlChar* name = xmlTextReaderConstName(reader);
                    if (name) {
                        group.name = reinterpret_cast<const char*>(name);
                    }
                    group.openingTag = buildOpeningTag(reader);
                    group.writtenToProcessed = false;
                    group.writtenToExcluded = false;

                    extractGroupProperties(reader, group);

                    groupStack.push_back(std::move(group));

                    ret = xmlTextReaderRead(reader);
                    continue;
                }
            } else if (type == XML_READER_TYPE_END_ELEMENT) {
                // ===== ВЫХОД ИЗ ГРУППЫ =====
                if (!groupStack.empty()) {
                    GroupBuffer group = std::move(groupStack.back());
                    groupStack.pop_back();

                    if (group.writtenToProcessed) {
                        flushGroupClosing(processedFile, group);
                    }
                    if (group.writtenToExcluded && excludedFile) {
                        flushGroupClosing(excludedFile, group);
                    }
                }
            }

            ret = xmlTextReaderRead(reader);
        }

        xmlFreeTextReader(reader);

    } catch (const std::exception&) {
        fclose(processedFile);
        if (excludedFile) fclose(excludedFile);
        xmlFreeTextReader(reader);
        throw;
    }

    // Записываем закрывающие теги корневых элементов
    writeRootEndTag(processedFile, root_info);
    if (excludedFile) {
        writeRootEndTag(excludedFile, root_info);
    }

    fclose(processedFile);
    if (excludedFile) fclose(excludedFile);

    int processedCount = totalRecords - matchedRecords;
    int excludedCount = matchedRecords;

    // Обновляем счётчики во временных файлах
    if (processedCountPos > 0) {
        updateRecordCountInFile(processedTmpPath, processedCount,
                                processedCountPos);
    }
    if (excludedFile && excludedCountPos > 0) {
        updateRecordCountInFile(excludedTmpPath, excludedCount,
                                excludedCountPos);
    }

    // Перемещаем временные файлы в целевые директории
    std::string processedDstPath = (fs::path(config_.processed_dir) /
                                    config_.getFilteredFileName(filename)).string();
    std::error_code ec;
    fs::create_directories(config_.processed_dir, ec);
    fs::rename(processedTmpPath, processedDstPath, ec);
    if (ec) {
        result.error_type = ProcessingResult::ErrorType::WRITE;
        throw std::runtime_error("Failed to move processed file: " + ec.message());
    }

    if (excludedFile && excludedCount > 0 && !config_.excluded_dir.empty()) {
        std::string excludedDstPath = (fs::path(config_.excluded_dir) /
                                       config_.getExcludedFileName(filename)).string();
        fs::create_directories(config_.excluded_dir, ec);
        fs::rename(excludedTmpPath, excludedDstPath, ec);
        if (ec) {
            result.error_type = ProcessingResult::ErrorType::WRITE;
            throw std::runtime_error("Failed to move excluded file: " +
                                     ec.message());
        }
    } else if (excludedFile) {
        fs::remove(excludedTmpPath, ec);
    }

    result.success = true;
    result.records_processed = static_cast<size_t>(totalRecords);
    result.records_matched = static_cast<size_t>(matchedRecords);
    result.records_kept = static_cast<size_t>(processedCount);

    if (logger_) {
        logger_->Debug("XMLProcessor::streamingProcess: completed, total=" +
                       std::to_string(totalRecords) + ", matched=" +
                       std::to_string(matchedRecords) + ", kept=" +
                       std::to_string(processedCount));
    }
}

}  // namespace stc


================================================
FILE: src/application/XMLProcessor.hpp
================================================
/**
@file XMLProcessor.hpp
@brief Потоковый процессор для обработки, фильтрации и сохранения результатов
XML-файлов с поддержкой иерархических групп.
@version 5.0.0
@date 2026-09-27
*/
#pragma once
#include <libxml/parser.h>
#include <libxml/tree.h>
#include <libxml/xmlreader.h>
#include <libxml/xmlstring.h>
#include <cstdio>
#include <memory>
#include <string>
#include <vector>
#include "../domain/FilterListManager.hpp"
#include "../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@struct ProcessingResult
@brief Результат обработки XML-файла, содержащий статистику для метрик.
*/
struct ProcessingResult {
    bool success{false};
    bool bypass{false};
    size_t records_processed{0};
    size_t records_matched{0};
    size_t records_kept{0};
    size_t bytes_processed{0};
    enum class ErrorType { NONE, PARSE, WRITE, STRUCTURE };
    ErrorType error_type{ErrorType::NONE};
};

/**
@class XMLProcessor
@brief Выполняет многокритериальную потоковую фильтрацию XML-документов
с поддержкой иерархических групп и ленивой записью.
*/
class XMLProcessor {
public:
    /**
    @brief Конструктор процессора.
    @param[in] config Конфигурация источника данных.
    @param[in] logger Диспетчер логирования.
    @param[in] filter_list_manager Менеджер списков фильтрации.
    @throw std::invalid_argument Если filter_list_manager равен nullptr.
    */
    explicit XMLProcessor(const SourceConfig& config,
                          std::shared_ptr<stc::logger::ILogger> logger,
                          std::shared_ptr<FilterListManager> filter_list_manager);

    /**
    @brief Обрабатывает XML-файл по указанному пути.
    @param[in] xmlPath Путь к входному файлу.
    @return ProcessingResult Структура с результатом и статистикой обработки.
    @throw std::runtime_error При критических ошибках парсинга или записи.
    */
    ProcessingResult process(const std::string& xmlPath);

private:
    /// @private Конфигурация источника данных.
    const SourceConfig& config_;

    /// @private Диспетчер логирования.
    std::shared_ptr<stc::logger::ILogger> logger_;

    /// @private Менеджер списков фильтрации.
    std::shared_ptr<FilterListManager> filter_list_manager_;

    /**
    @struct RootInfo
    @brief Информация о корневом элементе документа.
    */
    struct RootInfo {
        std::string name;
        std::string namespace_uri;
        std::string namespace_prefix;
        std::vector<std::pair<std::string, std::string>> attributes;
        std::vector<std::pair<std::string, std::string>> namespace_declarations;
        std::string xml_declaration;
    };

    /**
    @struct Property
    @brief Свойство объекта или группы.
    */
    struct Property {
        std::string name;
        std::string value;
    };

    /**
    @struct ObjectInfo
    @brief Информация об объекте для оценки критериев.
    */
    struct ObjectInfo {
        std::vector<Property> properties;
        bool has_cdata{false};
    };

    /**
    @struct GroupBuffer
    @brief Буфер для группы в стеке однопроходной обработки.
    */
    struct GroupBuffer {
        /// @private Имя элемента группы.
        std::string name;

        /// @private Открывающий тег группы с атрибутами.
        std::string openingTag;

        /// @private Свойства группы в формате внешнего XML для записи в файлы.
        std::vector<std::string> propertiesXml;

        /// @private Свойства группы для оценки критериев объектов.
        std::vector<Property> properties;

        /// @private Флаг записи открывающего тега в processed.
        bool writtenToProcessed{false};

        /// @private Флаг записи открывающего тега в excluded.
        bool writtenToExcluded{false};
    };

    /// @private Стек групп для однопроходной обработки.
    using GroupStack = std::vector<GroupBuffer>;

    /// @private Выполняет однопроходную потоковую обработку файла.
    void streamingProcess(const std::string& xmlPath, ProcessingResult& result);

    /// @private Проверяет режим bypass.
    bool isBypassMode() const;

    /// @private Извлекает информацию о корневом элементе.
    bool extractRootInfo(xmlTextReaderPtr reader, RootInfo& root_info);

    /// @private Распознаёт объект по имени и пространству имён.
    bool isObject(xmlTextReaderPtr reader) const;

    /// @private Извлекает свойства объекта из узла.
    void extractObjectPropertiesFromNode(xmlNodePtr node,
                                         ObjectInfo& obj_info) const;

    /// @private Оценивает объект по критериям, включая свойства групп из стека.
    bool evaluateObject(const ObjectInfo& obj_info,
                        const GroupStack& groupStack) const;

    /// @private Извлекает значение свойства по пути из объекта и групп.
    std::string extractPropertyValue(
        const ObjectInfo& obj_info,
        const GroupStack& groupStack,
        const SourceConfig::XmlFilterCriterion& criterion) const;

    /// @private Нормализует значение свойства.
    static std::string normalizeValue(const std::string& value);

    /// @private Применяет логический оператор к результатам критериев.
    bool applyLogic(const std::vector<bool>& results) const;

    /// @private Записывает корневой элемент с заполнителем счётчика.
    void writeRootElementWithPlaceholder(FILE* file, const RootInfo& root_info,
                                         size_t& placeholderPosition) const;

    /// @private Записывает закрывающий тег корневого элемента.
    void writeRootEndTag(FILE* file, const RootInfo& root_info) const;

    /// @private Формирует открывающий тег элемента из текущей позиции читателя.
    std::string buildOpeningTag(xmlTextReaderPtr reader) const;

    /// @private Извлекает свойства группы из узла для оценки критериев.
    void extractGroupProperties(xmlTextReaderPtr reader,
                                GroupBuffer& group) const;

    /// @private Записывает открывающие теги групп и их свойства в файл.
    void flushGroupsBeforeObject(FILE* file, GroupStack& stack,
                                 bool forExcluded);

    /// @private Записывает свойства группы и закрывающий тег в файл.
    void flushGroupClosing(FILE* file, GroupBuffer& group) const;

    /// @private Обновляет счётчик в файле по позиции заполнителя.
    void updateRecordCountInFile(const std::string& filePath, int count,
                                 size_t placeholderPosition) const;

    /// @private Формирует путь к временному файлу.
    std::string getTempFilePath(const std::string& filename,
                                const std::string& prefix) const;

    /// @private Удаляет временные файлы.
    void cleanupTempFiles(const std::vector<std::string>& paths) const;
};

}  // namespace stc


================================================
FILE: src/domain/application_configuration.hpp
================================================
[Binary file]


================================================
FILE: src/domain/FilterListManager.cpp
================================================
/**
@file FilterListManager.cpp
@brief Реализация менеджера списков фильтрации на базе SQLite и nlohmann::json.
@version 4.0.0
@date 2026-10-24
*/
#include "FilterListManager.hpp"

#include <sqlite3.h>
#include <nlohmann/json.hpp>

#include <algorithm>
#include <cctype>
#include <filesystem>
#include <mutex> 

namespace fs = std::filesystem;

namespace stc {

FilterListManager::FilterListManager(std::shared_ptr<stc::logger::ILogger> logger)
    : logger_(std::move(logger)) {}

void FilterListManager::initialize(const std::string& db_path, int list_id) {
    std::unique_lock<std::shared_mutex> lock(mutex_);
    
    if (db_path.empty()) {
        throw std::invalid_argument("SQLite DB path cannot be empty");
    }
    if (!fs::exists(db_path)) {
        throw std::runtime_error("SQLite DB file does not exist: " + db_path);
    }
    
    db_path_ = db_path;
    list_id_ = list_id;
    
    try {
        loadFromSqlite();
        initialized_.store(true);
        if (logger_) {
            logger_->Info("FilterListManager initialized from SQLite. DB: " + db_path_ + 
                          ", List ID: " + std::to_string(list_id_) + 
                          ", Records: " + std::to_string(total_records_count_.load()));
        }
    } catch (const std::exception& e) {
        initialized_.store(false);
        if (logger_) {
            logger_->Error("FilterListManager initialization failed: " + std::string(e.what()));
        }
        throw std::runtime_error("Failed to initialize FilterListManager: " + std::string(e.what()));
    }
}

void FilterListManager::hotReload() {
    if (!initialized_.load()) {
        if (logger_) logger_->Warning("hotReload called but manager is not initialized.");
        return;
    }
    
    if (logger_) logger_->Info("Starting hot-reload of comparison lists from SQLite...");
    
    try {
        // loadFromSqlite инкапсулирует логику RCU и сам захватывает unique_lock для подмены
        loadFromSqlite();
        if (logger_) {
            logger_->Info("Hot-reload completed successfully. Total records: " + 
                          std::to_string(total_records_count_.load()));
        }
    } catch (const std::exception& e) {
        if (logger_) {
            logger_->Error("Hot-reload failed: " + std::string(e.what()) + ". Keeping old data in memory.");
        }
    }
}

void FilterListManager::loadFromSqlite() {
    sqlite3* db = nullptr;
    // Открываем строго в режиме READONLY. Это позволяет Flask-приложению (Writer) 
    // продолжать записи в WAL-файл без блокировок.
    int rc = sqlite3_open_v2(db_path_.c_str(), &db, SQLITE_OPEN_READONLY, nullptr);
    if (rc != SQLITE_OK) {
        std::string err = sqlite3_errmsg(db);
        sqlite3_close(db);
        throw std::runtime_error("Failed to open SQLite DB: " + err);
    }

    const char* sql = "SELECT data FROM comparison_records WHERE list_id = ? AND is_deleted = 0";
    sqlite3_stmt* stmt = nullptr;
    rc = sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr);
    if (rc != SQLITE_OK) {
        std::string err = sqlite3_errmsg(db);
        sqlite3_close(db);
        throw std::runtime_error("Failed to prepare SQL statement: " + err);
    }

    sqlite3_bind_int(stmt, 1, list_id_);

    // Временный контейнер для новых данных (Фаза Copy в паттерне RCU)
    std::unordered_map<std::string, std::unordered_set<std::string>> tempData;
    size_t record_count = 0;

    while ((rc = sqlite3_step(stmt)) == SQLITE_ROW) {
        const unsigned char* text = sqlite3_column_text(stmt, 0);
        if (!text) continue;

        try {
            std::string json_str(reinterpret_cast<const char*>(text));
            auto json_obj = nlohmann::json::parse(json_str);

            for (auto& [key, value] : json_obj.items()) {
                std::string norm_key = normalizeValue(key);
                // Приводим значение к строке (поддержка строк, чисел и т.д. из JSON)
                std::string val_str = value.is_string() ? value.get<std::string>() : value.dump();
                std::string norm_val = normalizeValue(val_str);
                
                tempData[norm_key].insert(norm_val);
            }
            record_count++;
        } catch (const nlohmann::json::exception& e) {
            if (logger_) {
                logger_->Warning("Failed to parse JSON record in SQLite: " + std::string(e.what()));
            }
            // Пропускаем битую запись, не прерываем весь reload (Fail-Safe)
        }
    }

    sqlite3_finalize(stmt);
    sqlite3_close(db);

    if (rc != SQLITE_DONE) {
        throw std::runtime_error("Error during SQL execution");
    }

    // Фаза Update в паттерне RCU: атомарная подмена данных под эксклюзивной блокировкой
    {
        std::unique_lock<std::shared_mutex> lock(mutex_);
        columnData_ = std::move(tempData);
    }
    
    total_records_count_.store(record_count, std::memory_order_relaxed);
}

bool FilterListManager::contains(const std::string& column, const std::string& value) const {
    if (!initialized_.load()) {
        throw std::runtime_error("FilterListManager not initialized");
    }

    // Захватываем shared_lock. Множество воркеров могут читать данные параллельно.
    std::shared_lock<std::shared_mutex> lock(mutex_);
    
    std::string norm_col = normalizeValue(column);
    auto columnIt = columnData_.find(norm_col);
    if (columnIt == columnData_.end()) {
        return false; // В текущем списке нет такой колонки
    }

    std::string norm_val = normalizeValue(value);
    return columnIt->second.find(norm_val) != columnIt->second.end();
}

bool FilterListManager::isInitialized() const noexcept {
    return initialized_.load();
}

size_t FilterListManager::getTotalRecordsCount() const noexcept {
    return total_records_count_.load(std::memory_order_relaxed);
}

std::string FilterListManager::normalizeValue(const std::string& value) {
    // Логика нормализации (trim, lowercase, UTF-8 Cyrillic handling) 
    // остается идентичной предыдущей версии для сохранения обратной совместимости
    // с логикой XMLProcessor.
    std::string result;
    result.reserve(value.size());
    bool inWhitespace = false;
    bool hasContent = false;

    for (size_t i = 0; i < value.size();) {
        const unsigned char c = static_cast<unsigned char>(value[i]);
        if (c == ' ' || c == '\t' || c == '\n' || c == '\r') {
            if (hasContent) inWhitespace = true;
            i++;
        } else if (i + 1 < value.size() && c == 0xC2 && static_cast<unsigned char>(value[i + 1]) == 0xA0) {
            if (hasContent) inWhitespace = true;
            i += 2;
        } else {
            if (inWhitespace) {
                result += ' ';
                inWhitespace = false;
            }
            hasContent = true;
            if (c < 0x80) {
                result += static_cast<char>(std::tolower(c));
                i++;
            } else if (i + 1 < value.size() && c == 0xD0) {
                const unsigned char second = static_cast<unsigned char>(value[i + 1]);
                if (second >= 0x90 && second <= 0xAF) {
                    result += static_cast<char>(0xD0);
                    result += static_cast<char>(second + 0x20);
                } else if (second == 0x81) {
                    result += static_cast<char>(0xD1);
                    result += static_cast<char>(0x91);
                } else {
                    result += static_cast<char>(value[i]);
                    result += static_cast<char>(value[i + 1]);
                }
                i += 2;
            } else if (i + 1 < value.size() && c == 0xD1) {
                result += static_cast<char>(value[i]);
                result += static_cast<char>(value[i + 1]);
                i += 2;
            } else {
                result += static_cast<char>(value[i]);
                i++;
            }
        }
    }
    return result;
}

} // namespace stc


================================================
FILE: src/domain/FilterListManager.hpp
================================================
[Binary file]


================================================
FILE: src/domain/logging_config.hpp
================================================
/**
 * @file logging_config.hpp
 * @brief Строгие структуры данных (DTO) для конфигурации
 *        подсистемы логирования.
 * @version 1.0.0
 * @date 2026-07-20
 */
#pragma once

#include <chrono>
#include <cstdint>
#include <optional>
#include <string>

namespace stc {

/**
 * @struct RotationConfig
 * @brief Параметры стратегии ротации лог-файлов.
 */
struct RotationConfig {
  /// @brief Тип ротации: "size", "time" или "circular".
  std::string type;
  /// @brief Максимальный размер файла в байтах (для "size" и "circular").
  std::uint64_t max_size_bytes{0};
  /// @brief Максимальное число хранимых архивов (для "size" и "circular").
  std::size_t max_archives{0};
  /// @brief Интервал ротации в секундах (для "time").
  std::chrono::seconds interval_sec{0};
  /// @brief Формат времени имени архива, совместимый со strftime (для "time").
  std::string time_format;
};

/**
 * @struct LoggerSinkConfig
 * @brief Параметры конфигурации одного приемника (Sink) логирования.
 */
struct LoggerSinkConfig {
  /// @brief Тип приемника: "console", "sync_file" или "async_file".
  std::string type;
  /** 
   * @brief Уровень логирования. Допустимые значения: "trace",
   *         "debug", "info", "warning", "error", "critical".
   */
  std::string level;
  /// @brief Тип форматтера: "text", "json" или "xml".
  std::string formatter;
  /// @brief Путь к лог-файлу (обязателен для "sync_file" и "async_file").
  std::string file_path;
  /// @brief Опциональные параметры ротации.
  std::optional<RotationConfig> rotation;
};

}  // namespace stc


================================================
FILE: src/domain/sourceconfig.cpp
================================================
/**
@file sourceconfig.cpp
@brief Реализация десериализации, сериализации и валидации SourceConfig.
@version 2.1.0
@date 2026-07-24
*/
#include "sourceconfig.hpp"

#include <algorithm>
#include <filesystem>
#include <stdexcept>

namespace fs = std::filesystem;

namespace stc {

SourceConfig SourceConfig::fromJson(const nlohmann::json& src) {
    SourceConfig config;

    // --- Обязательные поля ---
    if (!src.contains("name") || !src["name"].is_string()) {
        throw std::runtime_error("Source config missing required 'name' field");
    }
    config.name = src["name"].get<std::string>();

    if (!src.contains("type") || !src["type"].is_string()) {
        throw std::runtime_error("Source config missing required 'type' field");
    }
    config.type = src["type"].get<std::string>();

    if (!src.contains("path") || !src["path"].is_string()) {
        throw std::runtime_error("Source config missing required 'path' field");
    }
    config.path = src["path"].get<std::string>();

    if (!src.contains("file_mask") || !src["file_mask"].is_string()) {
        throw std::runtime_error("Source config missing required 'file_mask' field");
    }
    config.file_mask = src["file_mask"].get<std::string>();

    if (!src.contains("processed_dir") || !src["processed_dir"].is_string()) {
        throw std::runtime_error("Source config missing required 'processed_dir' field");
    }
    config.processed_dir = src["processed_dir"].get<std::string>();

    // --- Опциональные поля ---
    config.bad_dir = src.value("bad_dir", "");
    config.excluded_dir = src.value("excluded_dir", "");
    config.temp_dir = src.value("temp_dir", "");
    config.filtered_template = src.value("filtered_template", "{filename}_filtered.{ext}");
    config.excluded_template = src.value("excluded_template", "{filename}_excluded.{ext}");
    config.comparison_list = src.value("comparison_list", "./comparison_list.csv");
    config.filtering_enabled = src.value("filtering_enabled", true);
    config.enabled = src.value("enabled", true);
    config.monitoring_strategy = src.value("monitoring_strategy", "auto");

    if (src.contains("check_interval")) {
        if (src["check_interval"].is_number_integer()) {
            config.check_interval = std::chrono::seconds(src["check_interval"].get<int>());
        } else {
            config.check_interval = std::chrono::seconds(5);
        }
    }

    // --- Параметры подключения ---
    if (src.contains("params") && src["params"].is_object()) {
        for (auto it = src["params"].begin(); it != src["params"].end(); ++it) {
            if (it.value().is_string()) {
                config.params[it.key()] = it.value().get<std::string>();
            } else if (it.value().is_number()) {
                config.params[it.key()] = std::to_string(it.value().get<double>());
            }
        }
    }

    // --- Секция xml_filter ---
    if (src.contains("xml_filter") && src["xml_filter"].is_object()) {
        const auto& xf = src["xml_filter"];

        config.xml_filter.object_name = xf.value("object_name", "");
        config.xml_filter.object_namespace_uri = xf.value("object_namespace_uri", "");
        config.xml_filter.logic_operator = xf.value("logic_operator", "AND");
        config.xml_filter.threshold = xf.value("threshold", 0.5);

        if (xf.contains("comparison_list")) {
            config.xml_filter.comparison_list = xf["comparison_list"].get<std::string>();
        } else {
            config.xml_filter.comparison_list = config.comparison_list;
        }

        if (xf.contains("namespaces") && xf["namespaces"].is_array()) {
            for (const auto& ns : xf["namespaces"]) {
                XmlNamespace xmlNs;
                xmlNs.prefix = ns.value("prefix", "");
                xmlNs.uri = ns.value("uri", "");
                if (!xmlNs.prefix.empty() && !xmlNs.uri.empty()) {
                    config.xml_filter.namespaces.push_back(xmlNs);
                }
            }
        }

        if (xf.contains("criteria") && xf["criteria"].is_array()) {
            for (const auto& crit : xf["criteria"]) {
                XmlFilterCriterion criterion;
                criterion.path = crit.value("path", "");
                criterion.attribute = crit.value("attribute", "");
                criterion.csv_column = crit.value("csv_column", "");
                criterion.required = crit.value("required", true);
                criterion.weight = crit.value("weight", 1.0);
                config.xml_filter.criteria.push_back(criterion);
            }
        }

        if (xf.contains("record_count") && xf["record_count"].is_object()) {
            const auto& rcObj = xf["record_count"];
            if (rcObj.contains("path") && rcObj["path"].is_string()) {
                config.xml_filter.record_count_config.path = rcObj["path"].get<std::string>();
                config.xml_filter.record_count_config.enabled = true;
            }
        }
    }

    config.validate();
    return config;
}

nlohmann::json SourceConfig::toJson() const {
    nlohmann::json j;
    j["name"] = name;
    j["type"] = type;
    j["path"] = path;
    j["file_mask"] = file_mask;
    j["processed_dir"] = processed_dir;

    if (!bad_dir.empty()) j["bad_dir"] = bad_dir;
    if (!excluded_dir.empty()) j["excluded_dir"] = excluded_dir;
    if (!temp_dir.empty()) j["temp_dir"] = temp_dir;

    j["filtered_template"] = filtered_template;
    j["excluded_template"] = excluded_template;
    j["comparison_list"] = comparison_list;
    j["filtering_enabled"] = filtering_enabled;
    j["check_interval"] = check_interval.count();
    j["enabled"] = enabled;
    j["monitoring_strategy"] = monitoring_strategy;

    if (!params.empty()) {
        j["params"] = params;
    }

    if (!xml_filter.criteria.empty()) {
        nlohmann::json xf;
        xf["object_name"] = xml_filter.object_name;
        if (!xml_filter.object_namespace_uri.empty()) {
            xf["object_namespace_uri"] = xml_filter.object_namespace_uri;
        }
        xf["logic_operator"] = xml_filter.logic_operator;
        xf["threshold"] = xml_filter.threshold;

        if (!xml_filter.comparison_list.empty() &&
            xml_filter.comparison_list != comparison_list) {
            xf["comparison_list"] = xml_filter.comparison_list;
        }

        if (!xml_filter.namespaces.empty()) {
            nlohmann::json namespaces = nlohmann::json::array();
            for (const auto& ns : xml_filter.namespaces) {
                nlohmann::json nsObj;
                nsObj["prefix"] = ns.prefix;
                nsObj["uri"] = ns.uri;
                namespaces.push_back(nsObj);
            }
            xf["namespaces"] = namespaces;
        }

        nlohmann::json criteria = nlohmann::json::array();
        for (const auto& crit : xml_filter.criteria) {
            nlohmann::json c;
            c["path"] = crit.path;
            if (!crit.attribute.empty()) c["attribute"] = crit.attribute;
            c["csv_column"] = crit.csv_column;
            c["required"] = crit.required;
            c["weight"] = crit.weight;
            criteria.push_back(c);
        }
        xf["criteria"] = criteria;

        if (xml_filter.record_count_config.enabled) {
            nlohmann::json rc;
            rc["path"] = xml_filter.record_count_config.path;
            xf["record_count"] = rc;
        }

        j["xml_filter"] = xf;
    }

    return j;
}

void SourceConfig::validate() const {
    if (name.empty()) throw std::invalid_argument("Source name cannot be empty");
    if (type.empty()) throw std::invalid_argument("Source type cannot be empty");
    if (path.empty()) throw std::invalid_argument("Source path cannot be empty");
    if (file_mask.empty()) throw std::invalid_argument("File mask cannot be empty");
    if (processed_dir.empty()) throw std::invalid_argument("Processed directory cannot be empty");

    const std::vector<std::string> supported_types = {"local", "smb", "ftp"};
    if (std::find(supported_types.begin(), supported_types.end(), type) == supported_types.end()) {
        throw std::invalid_argument("Unsupported source type: " + type);
    }

    if (type == "smb" && !hasRequiredParams({"username"})) {
        throw std::invalid_argument("SMB source requires 'username' parameter");
    }

    if (type == "ftp" && !hasRequiredParams({"username", "password"})) {
        throw std::invalid_argument("FTP source requires 'username' and 'password' parameters");
    }

    if (check_interval.count() <= 0) {
        throw std::invalid_argument("Check interval must be positive");
    }

    const std::vector<std::string> valid_strategies = {"auto", "inotify", "polling"};
    if (std::find(valid_strategies.begin(), valid_strategies.end(), monitoring_strategy) == valid_strategies.end()) {
        throw std::invalid_argument("Invalid monitoring strategy: " + monitoring_strategy);
    }

    if (filtering_enabled) {
        if (xml_filter.object_name.empty()) {
            throw std::invalid_argument("XML filter requires 'object_name'");
        }

        if (xml_filter.criteria.empty()) {
            throw std::invalid_argument("XML filter requires at least one criterion");
        }

        for (const auto& crit : xml_filter.criteria) {
            if (crit.path.empty()) {
                throw std::invalid_argument("Criterion path cannot be empty");
            }
            if (crit.csv_column.empty()) {
                throw std::invalid_argument("Criterion csv_column cannot be empty");
            }
        }

        const std::vector<std::string> valid_operators = {"AND", "OR", "MAJORITY", "WEIGHTED"};
        if (std::find(valid_operators.begin(), valid_operators.end(), xml_filter.logic_operator) == valid_operators.end()) {
            throw std::invalid_argument("Invalid logic operator: " + xml_filter.logic_operator);
        }

        if (xml_filter.logic_operator == "WEIGHTED") {
            double total_weight = 0.0;
            for (const auto& crit : xml_filter.criteria) {
                if (crit.weight <= 0) {
                    throw std::invalid_argument("Criterion weight must be positive");
                }
                total_weight += crit.weight;
            }
            if (total_weight <= 0) {
                throw std::invalid_argument("Total criteria weight must be positive");
            }
        }

        if (xml_filter.threshold < 0.0 || xml_filter.threshold > 1.0) {
            throw std::invalid_argument("Threshold must be in range [0.0, 1.0]");
        }
    }
}

std::string SourceConfig::getFilteredFileName(
    const std::string& original_filename) const {
  return applyTemplate(original_filename, filtered_template);
}

std::string SourceConfig::getExcludedFileName(
    const std::string& original_filename) const {
  return applyTemplate(original_filename, excluded_template);
}

bool SourceConfig::hasRequiredParams(
    const std::vector<std::string>& required_params) const {
  for (const auto& param : required_params) {
    auto it = params.find(param);
    if (it == params.end() || it->second.empty()) return false;
  }
  return true;
}

std::string SourceConfig::applyTemplate(const std::string& filename,
                                        const std::string& template_str) const {
  fs::path file_path(filename);
  std::string stem = file_path.stem().string();
  std::string ext = file_path.extension().string();

  if (!ext.empty() && ext[0] == '.') ext = ext.substr(1);

  std::string result = template_str;
  size_t pos = 0;
  while ((pos = result.find("{filename}", pos)) != std::string::npos) {
    result.replace(pos, 10, stem);
    pos += stem.length();
  }

  pos = 0;
  while ((pos = result.find("{ext}", pos)) != std::string::npos) {
    result.replace(pos, 5, ext);
    pos += ext.length();
  }

  return result;
}

}  // namespace stc


================================================
FILE: src/domain/sourceconfig.hpp
================================================
[Binary file]


================================================
FILE: src/domain/DTO/metrics_descriptors.hpp
================================================
/**
 * @file metrics_descriptors.hpp
 * @brief Структуры данных (DTO) для группировки дескрипторов метрик.
 * @version 1.0.0
 * @date 2026-07-21
 */
#pragma once

#include <memory>

#include "stc/metrics/imetric.hpp"

namespace stc {

/**
 * @struct stc::GlobalMetricsDescriptors
 * @brief Агрегирует дескрипторы общих (агрегированных) метрик сервиса.
 */
struct GlobalMetricsDescriptors {
  /// @brief Общее количество успешно обработанных файлов.
  std::shared_ptr<stc::metrics::ICounter> files_processed;
  /// @brief Общее количество файлов, обработанных с ошибкой.
  std::shared_ptr<stc::metrics::ICounter> files_failed;
  /// @brief Общее количество обработанных записей (строк).
  std::shared_ptr<stc::metrics::ICounter> records_processed;
  /// @brief Общее количество записей, совпавших с фильтрами.
  std::shared_ptr<stc::metrics::ICounter> records_matched;
  /// @brief Общий объем обработанных данных в байтах.
  std::shared_ptr<stc::metrics::ICounter> bytes_processed;
  /// @brief Текущее количество загруженных шаблонов фильтрации.
  std::shared_ptr<stc::metrics::IGauge> templates_count;
  /// @brief Текущее количество активных рабочих потоков.
  std::shared_ptr<stc::metrics::IGauge> active_workers;
  /// @brief Гистограмма времени обработки одного файла.
  std::shared_ptr<stc::metrics::IHistogram> duration_hist;
  /// @brief Скользящее среднее время обработки файла.
  std::shared_ptr<stc::metrics::IGauge> duration_avg;
};

/**
 * @struct stc::SourceMetricsDescriptors
 * @brief Агрегирует дескрипторы детализированных (пер-источниковых) метрик.
 */
struct SourceMetricsDescriptors {
  /// @brief Количество файлов, обработанных для данного источника.
  std::shared_ptr<stc::metrics::ICounter> files_processed;
  /// @brief Количество файлов с ошибками для данного источника.
  std::shared_ptr<stc::metrics::ICounter> files_failed;
  /// @brief Количество файлов с ошибками парсинга (источник).
  std::shared_ptr<stc::metrics::ICounter> files_failed_parse;
  /// @brief Количество файлов с ошибками записи (источник).
  std::shared_ptr<stc::metrics::ICounter> files_failed_write;
  /// @brief Количество обработанных записей (источник).
  std::shared_ptr<stc::metrics::ICounter> records_processed;
  /// @brief Количество записей, совпавших с фильтрами (источник).
  std::shared_ptr<stc::metrics::ICounter> records_matched;
  /// @brief Объем обработанных данных в байтах (источник).
  std::shared_ptr<stc::metrics::ICounter> bytes_processed;
  /// @brief Текущее количество шаблонов для данного источника.
  std::shared_ptr<stc::metrics::IGauge> templates_count;
  /// @brief Текущее состояние рабочего потока (0 или 1).
  std::shared_ptr<stc::metrics::IGauge> worker_state;
  /// @brief Unix-время последней обработки файла (источник).
  std::shared_ptr<stc::metrics::IGauge> last_file_processed_timestamp;
  /// @brief Гистограмма времени обработки файла (источник).
  std::shared_ptr<stc::metrics::IHistogram> duration_hist;
  /// @brief Скользящее среднее время обработки (источник).
  std::shared_ptr<stc::metrics::IGauge> duration_avg;
};

}  // namespace stc


================================================
FILE: src/domain/ports/Ifilestorage.hpp
================================================
[Binary file]


================================================
FILE: src/infrastructure/configuration/config_reload_transaction.cpp
================================================
/**
@file config_reload_transaction.cpp
@brief Реализация транзакционной перезагрузки конфигурации.
@version 3.0.0
@date 2026-07-24
*/
#include "config_reload_transaction.hpp"

#include <stdexcept>

namespace stc {

ConfigReloadTransaction::ConfigReloadTransaction(
    ConfigurationService& service, std::shared_ptr<stc::logger::ILogger> logger)
    : service_(service), logger_(std::move(logger)) {}

ConfigReloadTransaction::~ConfigReloadTransaction() {
  if (active_) {
    try {
      service_.RestoreState();
      if (logger_)
        logger_->Warning(
            "ConfigReloadTransaction: auto-rolled back on destruction");
    } catch (...) {
    }
  }
}

ApplicationConfiguration ConfigReloadTransaction::reload() {
  service_.BackupState();
  active_ = true;

  try {
    ApplicationConfiguration new_config = service_.ReloadConfiguration();
    active_ = false;  // Фиксация транзакции
    if (logger_) logger_->Info("ConfigReloadTransaction: reload successful");
    return new_config;
  } catch (const std::exception& e) {
    service_.RestoreState();
    active_ = false;
    if (logger_)
      logger_->Error("ConfigReloadTransaction: reload failed, rolled back: " +
                     std::string(e.what()));
    throw;
  }
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/config_reload_transaction.hpp
================================================
/**
@file config_reload_transaction.hpp
@brief Транзакционная перезагрузка конфигурации с механизмом отката.
@version 3.0.0
@date 2026-07-24
*/
#pragma once

#include <memory>

#include "../../domain/application_configuration.hpp"
#include "configuration_service.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@class ConfigReloadTransaction
@brief Обеспечивает атомарную перезагрузку конфигурации через
ConfigurationService.
*/
class ConfigReloadTransaction {
 public:
  /**
  @brief Конструктор транзакции.
  @param[in] service Сервис управления конфигурацией.
  @param[in] logger Диспетчер логирования.
  */
  explicit ConfigReloadTransaction(
      ConfigurationService& service,
      std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Деструктор. Автоматически откатывает состояние, если транзакция не
  /// завершена.
  ~ConfigReloadTransaction();

  ConfigReloadTransaction(const ConfigReloadTransaction&) = delete;
  ConfigReloadTransaction& operator=(const ConfigReloadTransaction&) = delete;

  /**
  @brief Выполняет полную перезагрузку конфигурации.
  @return ApplicationConfiguration Новая конфигурация.
  @throw std::runtime_error При ошибке чтения или валидации.
  */
  ApplicationConfiguration reload();

 private:
  /// @private Сервис управления конфигурацией.
  ConfigurationService& service_;
  /// @private Диспетчер логирования.
  std::shared_ptr<stc::logger::ILogger> logger_;
  /// @private Флаг активности транзакции.
  bool active_{false};
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configloader.cpp
================================================
[Binary file]


================================================
FILE: src/infrastructure/configuration/configloader.hpp
================================================
/**
 * @file configloader.hpp
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 * @brief Загрузчик конфигураций из JSON-файлов
 *
 * @details
 * Модуль предоставляет функциональность для загрузки и перезагрузки
 * конфигураций из JSON-файлов. Реализует паттерн "File Reader" с поддержкой
 * кэширования последнего загруженного файла для операций перезагрузки.
 * Обеспечивает надежное чтение конфигурационных файлов с детальной обработкой
 * ошибок.
 *
 * Ключевые особенности реализации:
 * - Поддержка полного парсинга JSON с валидацией синтаксиса
 * - Кэширование пути к последнему загруженному файлу
 * - Детальная обработка ошибок ввода-вывода и парсинга
 * - Интеграция с библиотекой nlohmann/json для оптимальной производительности
 *
 * Используемые паттерны:
 * - File Reader Pattern для чтения конфигурационных файлов
 * - Error Handling Pattern для обработки исключительных ситуаций
 * - State Pattern для отслеживания последнего загруженного файла
 *
 * @version 1.0
 * @since 1.0
 * @see ConfigManager, ConfigCache
 */

#pragma once
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <string>

/**
 * @defgroup Configuration Компоненты управления конфигурацией
 */

/**
 * @defgroup Constructors Конструкторы (методы создания структур данных)
 */

/**
 * @defgroup Destructors Деструкторы (методы уничтожения структур данных)
 */

/**
 * @defgroup MainAPI Основные методы
 */

/**
 * @defgroup Getters Методы получения данных (getters)
 */

/**
 * @defgroup ValidationMethods Методы валидации данных
 */

/**
 * @defgroup InternalMethods Внутренние (приватные) методы классов
 */

/**
 * @class ConfigLoader
 * @brief Загрузчик конфигураций из JSON-файлов
 * @ingroup Configuration
 *
 * @details
 * Класс предоставляет функциональность для загрузки конфигураций из JSON-файлов
 * с поддержкой операций перезагрузки. Обеспечивает надежное чтение файлов
 * с детальной обработкой ошибок парсинга и ввода-вывода. Используется как
 * базовый компонент системы управления конфигурациями.
 *
 * Основные возможности:
 * - Загрузка конфигурации из указанного JSON-файла
 * - Перезагрузка ранее загруженной конфигурации
 * - Валидация синтаксиса JSON с подробными сообщениями об ошибках
 * - Отслеживание пути к последнему загруженному файлу
 *
 * @note Класс не является потокобезопасным. Для многопоточного использования
 *       требуется внешняя синхронизация
 * @warning Требует наличия библиотеки nlohmann/json для корректной работы
 *
 * @see ConfigManager
 * @since 1.0
 */
class ConfigLoader {
 public:
  /**
     * @brief Конструктор по умолчанию
     * @ingroup Constructors
     *
     * @details
     * Инициализирует экземпляр ConfigLoader с пустым состоянием.
     * После создания объекта необходимо вызвать loadFromFile() для
     * загрузки первой конфигурации.
     *
     * @note Не выполняет никаких операций ввода-вывода
     * @warning Вызов reload() до loadFromFile() приведет к исключению
     *
     * @code
     ConfigLoader loader;
     // Объект готов к использованию
     @endcode
     */
  ConfigLoader() = default;

  /**
   * @brief Деструктор
   * @ingroup Destructors
   *
   * @details
   * Освобождает ресурсы, используемые объектом ConfigLoader.
   * Автоматически закрывает открытые файловые дескрипторы, если таковые
   * имеются.
   *
   * @note Не генерирует исключений
   */
  ~ConfigLoader() = default;

  /**
     * @brief Загружает конфигурацию из указанного JSON-файла
     * @ingroup MainAPI
     *
     * @details
     * Основной метод класса для загрузки конфигурации из JSON-файла.
     * Выполняет полный цикл: открытие файла, чтение содержимого, парсинг JSON
     * и валидацию синтаксиса. Сохраняет путь к файлу для последующих операций
     * перезагрузки. Поддерживает как относительные, так и абсолютные пути.
     *
     * Процесс загрузки включает:
     * 1. Валидацию входного параметра filename
     * 2. Открытие файла для чтения
     * 3. Парсинг JSON-содержимого
     * 4. Сохранение пути файла для reload()
     *
     * @param[in] filename Путь к JSON-файлу конфигурации (относительный или
     абсолютный)
     * @return nlohmann::json Объект с распарсенной конфигурацией
     *
     * @throw std::invalid_argument Если filename пустой или содержит
     недопустимые символы
     * @throw std::runtime_error При ошибках открытия файла или недостатке прав
     доступа
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     *
     * @note Метод сохраняет путь к файлу для последующих вызовов reload()
     * @warning Файл должен быть доступен для чтения и содержать валидный JSON
     *
     * @code
     ConfigLoader loader;
     try {
         auto config = loader.loadFromFile("config.json");
         // Использование загруженной конфигурации
         std::string dbHost = config["database"]["host"];
     } catch (const std::exception& e) {
         // Обработка ошибок загрузки
         std::cerr << "Config load error: " << e.what() << std::endl;
     }
     @endcode
     *
     * @see reload(), readFileContents()
     */
  nlohmann::json loadFromFile(const std::string &filename);

  /**
     * @brief Перезагружает конфигурацию из указанного файла
     * @ingroup MainAPI
     *
     * @details
     * Метод выполняет перезагрузку конфигурации из указанного файла.
     * Используется для обновления конфигурации во время работы приложения
     * без перезапуска. Выполняет те же операции валидации и парсинга,
     * что и loadFromFile(), но работает с переданным путем к файлу.
     *
     * Метод полезен в следующих сценариях:
     * - Обновление конфигурации по сигналу SIGHUP
     * - Переключение между различными конфигурационными файлами
     * - Откат к предыдущей версии конфигурации
     *
     * @param[in] currentFile Путь к файлу конфигурации для перезагрузки
     * @return nlohmann::json Обновленный объект конфигурации
     *
     * @throw std::runtime_error Если указанный файл недоступен или поврежден
     * @throw std::invalid_argument Если currentFile пустой
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     *
     * @note Метод не изменяет внутреннее состояние объекта (lastLoadedFile)
     * @warning Убедитесь в существовании и доступности файла перед вызовом
     *
     * @code
     ConfigLoader loader;
     loader.loadFromFile("config.json");

     // Перезагрузка при получении сигнала
     try {
         auto updatedConfig = loader.reload("config.json");
         // Применение обновленной конфигурации
     } catch (const std::exception& e) {
         // Обработка ошибок перезагрузки
     }
     @endcode
     *
     * @see loadFromFile(), readFileContents()
     */
  nlohmann::json reload(const std::string &currentFile);

  /**
     * @brief Возвращает путь к последнему загруженному файлу
     * @ingroup Getters
     *
     * @details
     * Метод предоставляет доступ к пути последнего успешно загруженного
     * конфигурационного файла. Используется для отладки, логирования
     * и информационных целей.
     *
     * @return std::string Путь к последнему загруженному файлу или пустая
     строка
     *
     * @note Возвращает пустую строку, если loadFromFile() не был вызван
     * @warning Путь может стать недействительным при перемещении файлов
     *
     * @code
     ConfigLoader loader;
     loader.loadFromFile("config.json");
     std::cout << "Loaded from: " << loader.getLastLoadedFile() << std::endl;
     @endcode
     */
  std::string getLastLoadedFile() const;

  /**
   * @brief Проверяет, был ли загружен какой-либо файл
   * @ingroup ValidationMethods
   *
   * @details
   * Вспомогательный метод для проверки состояния объекта ConfigLoader.
   * Возвращает true, если был успешно загружен хотя бы один конфигурационный
   * файл с помощью loadFromFile().
   *
   * @return bool true, если файл был загружен; false в противном случае
   *
   * @note Метод не проверяет текущую доступность файла
   * @warning Не гарантирует актуальность загруженной конфигурации
   *
   * @code
   // Пример использования
   ConfigLoader loader;
   if (!loader.hasLoadedFile()) {
       auto config = loader.loadFromFile("default.json");
   }
   @endcode
   */
  bool hasLoadedFile() const;

 private:
  /**
     * @brief Внутренний метод чтения и парсинга содержимого файла
     * @ingroup InternalMethods
     *
     * @details
     * Низкоуровневый метод для чтения содержимого JSON-файла и его парсинга.
     * Выполняет операции открытия файла, чтения данных в память и парсинга
     * с помощью библиотеки nlohmann/json. Используется внутренними методами
     * loadFromFile() и reload() для унификации процесса чтения.
     *
     * Алгоритм работы:
     * 1. Открытие файла в режиме чтения
     * 2. Проверка успешности открытия
     * 3. Передача потока парсеру JSON
     * 4. Обработка ошибок парсинга
     *
     * @param[in] filename Путь к файлу для чтения
     * @return nlohmann::json Распарсенный JSON объект
     *
     * @throw std::runtime_error При ошибках открытия файла или ввода-вывода
     * @throw nlohmann::json::parse_error При синтаксических ошибках JSON
     * @throw std::bad_alloc При нехватке памяти для загрузки файла
     *
     * @note Использует стандартный парсер nlohmann/json без дополнительных
     опций
     * @warning Не обрабатывает кодировки, отличные от UTF-8
     * @warning Загружает весь файл в память, что может быть неэффективно для
     больших файлов
     *
     * @code
     // Внутреннее использование (пример для понимания логики):
     try {
         auto config = readFileContents("config.json");
         // config содержит распарсенный JSON
     } catch (const nlohmann::json::parse_error& e) {
         // Обработка ошибок JSON
     }
     @endcode
     */
  nlohmann::json readFileContents(const std::string &filename) const;

  /**
   * @brief Путь к последнему успешно загруженному файлу
   * @details Сохраняет полный путь к файлу, загруженному последним вызовом
   * loadFromFile(). Используется для операций перезагрузки и информационных
   * запросов. Пустая строка означает, что ни один файл не был загружен.
   */
  std::string _lastLoadedFile;
};


================================================
FILE: src/infrastructure/configuration/configuration_service.cpp
================================================
/**
@file configuration_service.cpp
@brief Реализация сервиса управления конфигурацией.
@version 1.0.0
@date 2026-07-24
*/
#include "configuration_service.hpp"

#include <nlohmann/json.hpp>
#include <stdexcept>

#include "../../domain/logging_config.hpp"
#include "../../domain/sourceconfig.hpp"

namespace stc {

ConfigurationService::ConfigurationService() = default;

ApplicationConfiguration ConfigurationService::BuildConfiguration(
    const CliArguments& cli_args) {
  // 1. Загрузка и обработка ENV (работаем с локальной копией для безопасности)
  nlohmann::json new_config = loader_.loadFromFile(cli_args.config_path);
  env_processor_.process(new_config);

  // 2. Применение CLI-переопределений
  if (!cli_args.overrides.empty()) {
    ApplyCliOverrides(new_config, cli_args.overrides);
  }

  // 3. Валидация структуры
  if (!validator_.validateRoot(new_config)) {
    throw std::runtime_error("ConfigurationService: Root validation failed");
  }

  // 4. Десериализация в строгий DTO
  ApplicationConfiguration app_config =
      Deserialize(new_config, cli_args.environment);

  // 5. Фиксация состояния (только после успешного прохождения всех этапов)
  base_config_ = std::move(new_config);
  current_cli_args_ = cli_args;
  is_initialized_ = true;

  return app_config;
}

ApplicationConfiguration ConfigurationService::ReloadConfiguration() {
  if (!is_initialized_) {
    throw std::runtime_error(
        "ConfigurationService: Cannot reload, service not initialized");
  }
  return BuildConfiguration(current_cli_args_);
}

void ConfigurationService::BackupState() {
  backup_config_ = base_config_;
  backup_cli_args_ = current_cli_args_;
}

void ConfigurationService::RestoreState() {
  if (!backup_config_.is_null()) {
    base_config_ = std::move(backup_config_);
    current_cli_args_ = backup_cli_args_;
    backup_config_.clear();
  }
}

void ConfigurationService::ApplyCliOverrides(
    nlohmann::json& config,
    const std::unordered_map<std::string, std::string>& overrides) {
  nlohmann::json override_json;
  for (const auto& [key, value] : overrides) {
    override_json[key] = value;
  }
  config.merge_patch(override_json);
}

ApplicationConfiguration ConfigurationService::Deserialize(
    const nlohmann::json& config, const std::string& env_name) {
  if (!config.contains("environments") ||
      !config["environments"].contains(env_name)) {
    throw std::runtime_error("Environment '" + env_name + "' not found");
  }

  const auto& env_config = config["environments"][env_name];
  ApplicationConfiguration app_config;
  app_config.environment_name = env_name;

  // Десериализация источников (Sources)
  if (!env_config.contains("sources") || !env_config["sources"].is_array()) {
    throw std::runtime_error("Sources array not found for environment: " +
                             env_name);
  }

  nlohmann::json default_sources =
      config.value("defaults", nlohmann::json::object())
          .value("sources", nlohmann::json::object());

  for (const auto& src_json : env_config["sources"]) {
    nlohmann::json merged_src = default_sources;
    merged_src.merge_patch(src_json);
    app_config.sources.push_back(SourceConfig::fromJson(merged_src));
  }

  // Десериализация логгеров (Loggers)
  if (env_config.contains("logging") && env_config["logging"].is_array()) {
    for (const auto& entry : env_config["logging"]) {
      LoggerSinkConfig cfg;
      cfg.type = entry.value("type", "console");
      cfg.level = entry.value("level", "info");
      cfg.formatter = entry.value("formatter", "text");
      cfg.file_path = entry.value("file", "");

      if (entry.contains("rotation") && entry["rotation"].is_object()) {
        const auto& rot = entry["rotation"];
        RotationConfig rc;
        rc.type = rot.value("type", "size");
        double max_size_mb = rot.value("max_size_mb", 10.0);
        rc.max_size_bytes =
            static_cast<std::uint64_t>(max_size_mb * 1024 * 1024);
        rc.max_archives = rot.value("max_archives", 5);
        rc.interval_sec =
            std::chrono::seconds(rot.value("interval_sec", 86400));
        rc.time_format = rot.value("time_format", "%Y%m%d_%H%M%S");
        cfg.rotation = rc;
      }
      app_config.loggers.push_back(std::move(cfg));
    }
  }

  // Глобальный CSV
  app_config.global_comparison_list =
      env_config.value("comparison_list", "./comparison_list.csv");

  app_config.metrics_port = env_config.value("metrics_port", 0);

  return app_config;
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configuration_service.hpp
================================================
/**
 * @file configuration_service.hpp
 * @brief Сервис управления конфигурацией, реализующий конвейер сборки
 * (Configuration Pipeline).
 * @version 1.0.0
 * @date 2026-07-24
 */
#pragma once

#include <memory>
#include <string>
#include <unordered_map>

#include "../../application/argumentparser.hpp"
#include "../../domain/application_configuration.hpp"
#include "configloader.hpp"
#include "configvalidator.hpp"
#include "enviromentprocessor.hpp"

namespace stc {

/**
 * @class ConfigurationService
 * @brief Инкапсулирует загрузку, валидацию и мердж конфигурации из различных
 * источников.
 */
class ConfigurationService {
 public:
  /// @brief Конструктор сервиса конфигурации.
  ConfigurationService();

  /**
   * @brief Выполняет полный конвейер сборки конфигурации.
   * @param[in] cli_args Аргументы командной строки.
   * @return ApplicationConfiguration Строгий DTO с итоговой конфигурацией.
   * @throw std::runtime_error При ошибках чтения файла, валидации или парсинга.
   */
  ApplicationConfiguration BuildConfiguration(const CliArguments& cli_args);

  /**
   * @brief Перезагружает конфигурацию, используя ранее сохраненные
   * CLI-аргументы.
   * @return ApplicationConfiguration Обновленный строгий DTO.
   * @throw std::runtime_error Если сервис не был инициализирован или произошла
   * ошибка чтения.
   */
  ApplicationConfiguration ReloadConfiguration();

  /**
   * @brief Создает резервную копию текущего состояния сервиса для
   * транзакционной перезагрузки.
   */
  void BackupState();

  /**
   * @brief Восстанавливает состояние сервиса из резервной копии при откате
   * транзакции.
   */
  void RestoreState();

 private:
  /**
   * @private
   * @brief Применяет CLI-переопределения к сырому JSON.
   * @param[in,out] config JSON-объект для модификации.
   * @param[in] overrides Карта переопределений.
   */
  void ApplyCliOverrides(
      nlohmann::json& config,
      const std::unordered_map<std::string, std::string>& overrides);

  /**
   * @private
   * @brief Десериализует сырой JSON в строгий DTO ApplicationConfiguration.
   * @param[in] config Валидный JSON-объект окружения.
   * @param[in] env_name Имя целевого окружения.
   * @return ApplicationConfiguration Заполненный DTO.
   * @throw std::runtime_error При отсутствии обязательных полей.
   */
  ApplicationConfiguration Deserialize(const nlohmann::json& config,
                                       const std::string& env_name);

  /** @private
   * @brief Загрузчик JSON-файлов.*/
  ConfigLoader loader_;
  /** @private
   * @brief Валидатор структуры JSON.*/
  ConfigValidator validator_;
  /** @private
   * @brief Процессор переменных окружения.*/
  EnvironmentProcessor env_processor_;
  /** @private
   * @brief Сырая базовая конфигурация (для поддержки Reload).*/
  nlohmann::json base_config_;
  /** @private
   * @brief Резервная копия сырой конфигурации (для транзакций).*/
  nlohmann::json backup_config_;
  /** @private
   * @brief Сохраненные аргументы CLI (для поддержки Reload). */
  CliArguments current_cli_args_;
  /** @private
   * @brief Резервная копия аргументов CLI.*/
  CliArguments backup_cli_args_;
  /** @private
   * @brief Флаг первичной инициализации.*/
  bool is_initialized_{false};
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configvalidator.cpp
================================================
/**
@file configvalidator.cpp
@brief Реализация валидатора структуры JSON-конфигурации.
@version 2.1.0
@date 2026-07-24
*/
#include "configvalidator.hpp"

#include <algorithm>
#include <stdexcept>
#include <string>
#include <vector>

namespace stc {

bool ConfigValidator::validateRoot(const nlohmann::json &config) const {
  const std::vector<std::string> required_sections = {"defaults",
                                                      "environments"};
  for (const auto &section : required_sections) {
    if (!config.contains(section) || !config[section].is_object()) {
      throw std::runtime_error("ConfigValidator: Missing required section: " +
                               section);
    }
  }
  if (config["defaults"].empty()) {
    throw std::runtime_error(
        "ConfigValidator: Defaults section cannot be empty");
  }
  
  if (config.contains("metrics_port")) {
    if (!config["metrics_port"].is_number_integer()) {
        throw std::runtime_error("ConfigValidator: 'metrics_port' must be an integer");
    }
    int port = config["metrics_port"].get<int>();
    if (port < 0 || port > 65535) {
        throw std::runtime_error("ConfigValidator: 'metrics_port' out of range [0, 65535]");
    }
}
  return true;
}

bool ConfigValidator::validateSources(const nlohmann::json &sources) const {
  if (!sources.is_array()) {
    throw std::runtime_error("ConfigValidator: Sources must be an array");
  }
  // обязательные параметры
  const std::vector<std::string> required_fields = {
      "name", "type", "path", "file_mask", "processed_dir"};
  // Допустимые стратегии мониторинга файловой системы
  const std::vector<std::string> valid_strategies = {"auto", "inotify",
                                                     "polling"};

  for (const auto &source : sources) {
    if (!source.is_object()) {
      throw std::runtime_error(
          "ConfigValidator: Source entry must be an object");
    }

    for (const auto &field : required_fields) {
      if (!source.contains(field) || !source[field].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: Missing or invalid required field in source: " +
            field);
      }
    }

    const std::string source_name = source["name"].get<std::string>();
    const std::string type = source["type"].get<std::string>();

    if (type == "ftp" || type == "sftp") {
      validateFtpFields(source);
    }

    // --- НОВОЕ: Валидация стратегии мониторинга ФС ---
    if (source.contains("monitoring_strategy")) {
      if (!source["monitoring_strategy"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: 'monitoring_strategy' must be a string in "
            "source: " +
            source_name);
      }
      const std::string strategy =
          source["monitoring_strategy"].get<std::string>();
      if (std::find(valid_strategies.begin(), valid_strategies.end(),
                    strategy) == valid_strategies.end()) {
        throw std::runtime_error(
            "ConfigValidator: Invalid 'monitoring_strategy' value '" +
            strategy + "' in source: " + source_name);
      }
    }
  }
  return true;
}

void ConfigValidator::validateFtpFields(const nlohmann::json &source) const {
  const std::vector<std::string> required_ftp_fields = {"username", "password"};
  for (const auto &field : required_ftp_fields) {
    if (!source.contains(field) || !source[field].is_string()) {
      throw std::runtime_error(
          "ConfigValidator: FTP source missing required field: " + field);
    }
  }
  if (source.contains("port") && !source["port"].is_number()) {
    throw std::runtime_error(
        "ConfigValidator: Invalid port type in FTP source");
  }
}

bool ConfigValidator::validateLogging(const nlohmann::json &logging) const {
  if (!logging.is_array()) {
    throw std::runtime_error(
        "ConfigValidator: Logging config must be an array");
  }

  const std::vector<std::string> valid_types = {"console", "sync_file",
                                                "async_file"};
  const std::vector<std::string> valid_levels = {
      "trace", "debug", "info", "warning", "error", "critical"};
  const std::vector<std::string> valid_formatters = {"text", "json", "xml"};
  const std::vector<std::string> valid_rotation_types = {"size", "time",
                                                         "circular"};

  for (const auto &logger : logging) {
    if (!logger.is_object()) {
      throw std::runtime_error(
          "ConfigValidator: Logger entry must be an object");
    }

    // 1. Валидация типа приемника (Sink)
    if (!logger.contains("type") || !logger["type"].is_string()) {
      throw std::runtime_error(
          "ConfigValidator: Logger missing 'type' field or it is not a string");
    }
    const std::string type = logger["type"].get<std::string>();
    if (std::find(valid_types.begin(), valid_types.end(), type) ==
        valid_types.end()) {
      throw std::runtime_error("ConfigValidator: Invalid logger type: " + type);
    }

    // 2. Валидация уровня логирования (опционально)
    if (logger.contains("level")) {
      if (!logger["level"].is_string()) {
        throw std::runtime_error("ConfigValidator: 'level' must be a string");
      }
      const std::string level = logger["level"].get<std::string>();
      if (std::find(valid_levels.begin(), valid_levels.end(), level) ==
          valid_levels.end()) {
        throw std::runtime_error("ConfigValidator: Invalid log level: " +
                                 level);
      }
    }

    // 3. Валидация форматтера (опционально)
    if (logger.contains("formatter")) {
      if (!logger["formatter"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: 'formatter' must be a string");
      }
      const std::string formatter = logger["formatter"].get<std::string>();
      if (std::find(valid_formatters.begin(), valid_formatters.end(),
                    formatter) == valid_formatters.end()) {
        throw std::runtime_error("ConfigValidator: Invalid formatter type: " +
                                 formatter);
      }
    }

    // 4. Валидация пути к файлу (обязательно для файловых синков)
    if (type == "sync_file" || type == "async_file") {
      if (!logger.contains("file") || !logger["file"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: File logger missing 'file' path or it is not a "
            "string");
      }
    }

    // 5. Валидация политики ротации (опционально)
    if (logger.contains("rotation")) {
      const auto &rot = logger["rotation"];
      if (!rot.is_object()) {
        throw std::runtime_error(
            "ConfigValidator: 'rotation' must be an object");
      }
      if (!rot.contains("type") || !rot["type"].is_string()) {
        throw std::runtime_error(
            "ConfigValidator: Rotation missing 'type' field");
      }
      const std::string rot_type = rot["type"].get<std::string>();
      if (std::find(valid_rotation_types.begin(), valid_rotation_types.end(),
                    rot_type) == valid_rotation_types.end()) {
        throw std::runtime_error("ConfigValidator: Invalid rotation type: " +
                                 rot_type);
      }
      if (rot_type == "size" || rot_type == "circular") {
        if (!rot.contains("max_size_mb") || !rot["max_size_mb"].is_number() ||
            rot["max_size_mb"].get<double>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'max_size_mb' must be a positive number for " +
              rot_type + " rotation");
        }
        if (!rot.contains("max_archives") ||
            !rot["max_archives"].is_number_integer() ||
            rot["max_archives"].get<int>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'max_archives' must be a positive integer "
              "for " +
              rot_type + " rotation");
        }
      } else if (rot_type == "time") {
        if (!rot.contains("interval_sec") || !rot["interval_sec"].is_number() ||
            rot["interval_sec"].get<int>() <= 0) {
          throw std::runtime_error(
              "ConfigValidator: 'interval_sec' must be a positive number for "
              "time rotation");
        }
        if (!rot.contains("time_format") || !rot["time_format"].is_string() ||
            rot["time_format"].get<std::string>().empty()) {
          throw std::runtime_error(
              "ConfigValidator: 'time_format' must be a non-empty string for "
              "time rotation");
        }
      }
    }
  }
  return true;
}

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/configvalidator.hpp
================================================
/**
@file configvalidator.hpp
@brief Валидация структуры JSON-конфигурации.
@version 2.0.0
@date 2026-07-20
*/
#pragma once

#include <nlohmann/json.hpp>

namespace stc {

/**
@class ConfigValidator
@brief Предоставляет методы валидации JSON-конфига сервиса.
*/
class ConfigValidator {
 public:
  /**
  @brief Проверяет наличие обязательных корневых секций.
  @param[in] config JSON-объект конфигурации.
  @return true Если обе секции присутствуют и корректны.
  @throw std::runtime_error При отсутствии или некорректном типе секции.
  */
  bool validateRoot(const nlohmann::json &config) const;

  /**
  @brief Проверяет массив источников файлов.
  @param[in] sources JSON-массив объектов-источников.
  @return true Если все элементы массива валидны.
  @throw std::runtime_error При некорректном формате или отсутствии полей.
  */
  bool validateSources(const nlohmann::json &sources) const;

  /**
  @brief Проверяет секцию логирования конфигурации.
  @param[in] logging JSON-массив конфигураций логгеров.
  @return true Если все записи корректны.
  @throw std::runtime_error При нарушении структуры или типов.
  */
  bool validateLogging(const nlohmann::json &logging) const;

 private:
  /**
  @private
  @brief Проверяет обязательные поля FTP/SFTP-источника.
  @param[in] source JSON-объект одного источника.
  @throw std::runtime_error При отсутствии или неверном типе полей.
  */
  void validateFtpFields(const nlohmann::json &source) const;
};

}  // namespace stc


================================================
FILE: src/infrastructure/configuration/enviromentprocessor.cpp
================================================
/**
 * @file environmentprocessor.cpp
 *
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 *
 * @brief Реализация методов EnvironmentProcessor
 */
#include "enviromentprocessor.hpp"

#include <algorithm>
#include <cstdlib>

using namespace std;

void EnvironmentProcessor::process(nlohmann::json &config) const {
  walkJson(config, [this](string &value) { resolveVariable(value); });
}

void EnvironmentProcessor::walkJson(nlohmann::json &node,
                                    function<void(string &)> func) const {
  if (node.is_object()) {
    for (auto &item : node.items()) {
      auto &value = item.value();
      walkJson(value, func);
    }
  } else if (node.is_array()) {
    for (auto &element : node) {
      walkJson(element, func);
    }
  } else if (node.is_string()) {
    string str = node.get<string>();
    func(str);
    node = str;
  }
}

void EnvironmentProcessor::resolveVariable(std::string &value) const {
  size_t start_pos = 0;
  const string prefix = "$ENV{";

  while ((start_pos = value.find(prefix, start_pos)) != string::npos) {
    size_t end_pos = value.find('}', start_pos + prefix.length());
    if (end_pos == string::npos) break;

    string var_name = value.substr(start_pos + prefix.length(),
                                   end_pos - start_pos - prefix.length());

    if (const char *env_val = getenv(var_name.c_str())) {
      value.replace(start_pos, end_pos - start_pos + 1, env_val);
      start_pos += strlen(env_val);
    } else {
      start_pos = end_pos + 1;
    }
  }
}


================================================
FILE: src/infrastructure/configuration/enviromentprocessor.hpp
================================================
/**
 * @file environmentprocessor.hpp
 * @brief Подстановка значений переменных окружения в JSON-конфигурацию
 *
 * @author Artem Ulyanov
 * @company STC Ltd.
 * @date May 2025
 *
 * @details
 * Модуль реализует рекурсивную подстановку шаблонов `$ENV{VAR}` в любом
 * строковом узле JSON-объекта конфигурации. Поддерживает вложенные объекты
 * и массивы, создавая механизмы обхода на всех уровнях. Использует
 * стандартную функцию `getenv()` для получения значений переменных
 * окружения.
 *
 * @note Не потокобезопасенне, не обеспечивает внутреннюю синхронизацию и
 * должен вызываться в однопоточном режиме или защищаться внешними мьютексами.
 * @warning Шаблоны вида `$ENV{VAR}` остаются неизменными, если переменная
 *          не установлена в окружении
 *
 * @version 1.0
 * @since 1.0
 */

#pragma once

#include <nlohmann/json.hpp>
#include <string>

/**
 * @defgroup Configuration Компоненты управления конфигурацией
 */

/**
 * @defgroup InternalMethods Внутренние (приватные) методы классов
 */

/**
 * @class EnvironmentProcessor
 * @brief Обработка шаблонов переменных окружения в конфиге
 *
 * @details
 * Обходит JSON-дерево, заменяя все вхождения `$ENV{VAR}` в строках на
 * значения переменных окружения. Поддержка объектов, массивов и строковых
 * узлов обеспечивает универсальность даже для сложных конфигураций.
 *
 * @ingroup Configuration
 */
class EnvironmentProcessor {
 public:
  /**
     * @brief Выполняет подстановку переменных среды в JSON
     *
     * @param[in,out] config JSON-объект для обработки; строковые узлы
     *                       изменяются на значения переменных среды
     *
     * @throw std::bad_alloc Если не хватает памяти для обхода JSON [1]
     *
     * @note Вызов разбивает JSON на узлы и передаёт каждую строку в
     *       `resolveVariable()`
     * @warning Не бросает исключений при отсутствии переменной окружения
     *
     * @code
     nlohmann::json cfg = R"({
       "path": "$ENV{HOME}/app",
       "nested": { "user": "$ENV{USER}" }
     })"_json;
     EnvironmentProcessor ep;
     ep.process(cfg);
     // После выполнения cfg["path"] == "/home/alice/app"
     @endcode
     */
  void process(nlohmann::json &config) const;

  /**
     * @brief Заменяет все шаблоны `$ENV{VAR}` в строке
     *
     * @param[in,out] value Исходная строка; в ней все вхождения
     *                      `$ENV{VAR}` заменяются на getenv("VAR")
     *
     * @details
     * Выполняет поиск префикса `$ENV{`, извлекает имя переменной до `}`,
     * получает её значение через `getenv()` и заменяет в строке.
     *
     * @warning Не поддерживает вложенные или пересекающиеся шаблоны
     *
     * @code
     std::string s = "Service: $ENV{SERVICE_NAME}";
     EnvironmentProcessor ep;
     ep.resolveVariable(s);
     // При SERVICE_NAME=filter => s == "Service: filter"
     @endcode
     */
  void resolveVariable(std::string &value) const;

 private:
  /**
     * @brief Рекурсивный обход JSON-узлов с применением функции к строкам
     * @ingroup InternalMethods
     *
     * @param[in,out] node JSON-узел (объект, массив или строка)
     * @param[in] func Функция-обработчик, применяемая к каждому строковому узлу
     *
     * @details
     * - Если `node` объект — обходит все поля
     * - Если `node` массив — обходит каждый элемент
     * - Если `node` строка — применяет `func` к значению
     *
     * @warning Игнорирует числовые, логические и null-узлы
     *
     * @code
     nlohmann::json j = R"({
       "arr": ["$ENV{A}", {"k":"$ENV{B}"}]
     })"_json;
     EnvironmentProcessor ep;
     ep.walkJson(j, [](std::string &s){ s += "_OK"; });
     @endcode
     */
  void walkJson(nlohmann::json &node,
                std::function<void(std::string &)> func) const;
};


================================================
FILE: src/infrastructure/logging/logger_factory.cpp
================================================
/**
@file logger_factory.cpp
@brief Реализация фабрики диспетчера логирования.
@version 1.0.0
@date 2026-07-17
*/
#include "logger_factory.hpp"

#include <stdexcept>
#include <string>

#include "stc/logger/filters/level_filter.hpp"
#include "stc/logger/formatters/json_formatter.hpp"
#include "stc/logger/formatters/text_formatter.hpp"
#include "stc/logger/formatters/xml_formatter.hpp"
#include "stc/logger/logger.hpp"
#include "stc/logger/sinks/console/console_sink.hpp"
#include "stc/logger/sinks/file/async_file_sink.hpp"
#include "stc/logger/sinks/file/circular_rotation_policy.hpp"
#include "stc/logger/sinks/file/file_sink.hpp"
#include "stc/logger/sinks/file/size_rotation_policy.hpp"
#include "stc/logger/sinks/file/time_rotation_policy.hpp"

namespace stc {

stc::logger::LogLevel LoggerFactory::ParseLogLevel(
    const std::string& level_str) {
  if (level_str == "trace") return stc::logger::LogLevel::kTrace;
  if (level_str == "debug") return stc::logger::LogLevel::kDebug;
  if (level_str == "info") return stc::logger::LogLevel::kInfo;
  if (level_str == "warning") return stc::logger::LogLevel::kWarning;
  if (level_str == "error") return stc::logger::LogLevel::kError;
  if (level_str == "critical") return stc::logger::LogLevel::kCritical;

  // Defensive programming: fallback на Info вместо генерации исключения,
  // так как валидация уже должна была быть пройдена в ConfigValidator.
  return stc::logger::LogLevel::kInfo;
}

std::shared_ptr<stc::logger::ILogFormatter> LoggerFactory::CreateFormatter(
    const std::string& type) {
  if (type == "json") return std::make_shared<stc::logger::JsonFormatter>();
  if (type == "xml") return std::make_shared<stc::logger::XmlFormatter>();
  return std::make_shared<stc::logger::TextFormatter>();
}

std::shared_ptr<stc::logger::IRotationPolicy>
LoggerFactory::CreateRotationPolicy(
    const std::optional<RotationConfig>& config) {
  if (!config.has_value()) {
    return nullptr;
  }

  const auto& rc = config.value();
  if (rc.type == "size") {
    return std::make_shared<stc::logger::SizeRotationPolicy>(rc.max_size_bytes,
                                                             rc.max_archives);
  }
  if (rc.type == "time") {
    return std::make_shared<stc::logger::TimeRotationPolicy>(rc.interval_sec,
                                                             rc.time_format);
  }
  if (rc.type == "circular") {
    return std::make_shared<stc::logger::CircularRotationPolicy>(
        rc.max_size_bytes, rc.max_archives);
  }

  return nullptr;
}

std::shared_ptr<stc::logger::ILogSink> LoggerFactory::CreateSink(
    const LoggerSinkConfig& config) {
  auto formatter = CreateFormatter(config.formatter);
  auto filter =
      std::make_shared<stc::logger::LevelFilter>(ParseLogLevel(config.level));
  auto rotation = CreateRotationPolicy(config.rotation);

  if (config.type == "console") {
    return std::make_shared<stc::logger::ConsoleSink>(std::move(formatter),
                                                      std::move(filter));
  }

  if (config.type == "sync_file") {
    return std::make_shared<stc::logger::FileSink>(
        config.file_path, std::move(formatter), std::move(filter),
        std::move(rotation));
  }

  if (config.type == "async_file") {
    return std::make_shared<stc::logger::AsyncFileSink>(
        config.file_path, std::move(formatter), std::move(filter),
        std::move(rotation));
  }

  throw std::invalid_argument("LoggerFactory: Unsupported sink type: " +
                              config.type);
}

std::shared_ptr<stc::logger::ILogger> LoggerFactory::Create(
    const std::vector<LoggerSinkConfig>& sinks_configs) {
  auto logger = std::make_shared<stc::logger::Logger>("XmlFilterService");

  if (sinks_configs.empty()) {
    // Fallback: если конфигурация не содержит синков, гарантируем
    // наличие хотя бы консольного вывода для предотвращения "немого" режима.
    auto fallback_formatter = std::make_shared<stc::logger::TextFormatter>();
    auto fallback_filter = std::make_shared<stc::logger::LevelFilter>(
        stc::logger::LogLevel::kInfo);
    logger->AddSink(std::make_shared<stc::logger::ConsoleSink>(
        std::move(fallback_formatter), std::move(fallback_filter)));
    return logger;
  }

  for (const auto& sink_config : sinks_configs) {
    auto sink = CreateSink(sink_config);
    logger->AddSink(std::move(sink));
  }

  return logger;
}

}  // namespace stc


================================================
FILE: src/infrastructure/logging/logger_factory.hpp
================================================
/**
@file logger_factory.hpp
@brief Фабрика для создания и конфигурирования диспетчера логирования.
@version 1.0.0
@date 2026-07-17
*/
#pragma once

#include <memory>
#include <vector>

#include "../../domain/logging_config.hpp"
#include "stc/logger/core/ilog_formatter.hpp"
#include "stc/logger/core/ilog_sink.hpp"
#include "stc/logger/ilogger.hpp"
#include "stc/logger/sinks/file/rotation_policy.hpp"

namespace stc {

/**
@class LoggerFactory
@brief Предоставляет статические методы для сборки экземпляра
stc::logger::ILogger.
*/
class LoggerFactory {
 public:
  /**
  @brief Создает и конфигурирует диспетчер логирования на основе DTO.
  @param[in] sinks_configs Вектор строгих структур конфигурации приемников.
  @return std::shared_ptr<stc::logger::ILogger> Указатель на настроенный логгер.
  @throw std::invalid_argument При наличии неподдерживаемых типов в DTO.
  */
  static std::shared_ptr<stc::logger::ILogger> Create(
      const std::vector<LoggerSinkConfig>& sinks_configs);

 private:
  /**
  @private
  @brief Преобразует строковое представление уровня в строгий enum.
  @param[in] level_str Строка уровня (trace, debug, info, warning, error,
  critical).
  @return stc::logger::LogLevel Соответствующее значение перечисления.
  */
  static stc::logger::LogLevel ParseLogLevel(const std::string& level_str);

  /**
  @private
  @brief Создает экземпляр форматтера по его строковому идентификатору.
  @param[in] type Тип форматтера (text, json, xml).
  @return std::shared_ptr<stc::logger::ILogFormatter> Указатель на форматтер.
  */
  static std::shared_ptr<stc::logger::ILogFormatter> CreateFormatter(
      const std::string& type);

  /**
  @private
  @brief Создает стратегию ротации на основе опциональных параметров DTO.
  @param[in] config Опциональная структура параметров ротации.
  @return std::shared_ptr<stc::logger::IRotationPolicy> Указатель на политику
  или nullptr.
  */
  static std::shared_ptr<stc::logger::IRotationPolicy> CreateRotationPolicy(
      const std::optional<RotationConfig>& config);

  /**
  @private
  @brief Агрегирует компоненты (Formatter, Filter, Policy) в готовый Sink.
  @param[in] config Конфигурация конкретного приемника.
  @return std::shared_ptr<stc::logger::ILogSink> Указатель на созданный Sink.
  @throw std::invalid_argument Если тип приемника не поддерживается.
  */
  static std::shared_ptr<stc::logger::ILogSink> CreateSink(
      const LoggerSinkConfig& config);
};

}  // namespace stc


================================================
FILE: src/infrastructure/metrics/metrics_http_server.cpp
================================================
/**
 * @file metrics_http_server.cpp
 * @brief Реализация минималистичного HTTP-сервера для экспозиции.
 * @since 4.1.0
 * @date 28.09.2026
 */
#include "metrics_http_server.hpp"

#include <arpa/inet.h>
#include <poll.h>
#include <sys/socket.h>
#include <unistd.h>

#include <cstring>
#include <stdexcept>
#include <string_view>

namespace stc {

MetricsHttpServer::MetricsHttpServer(uint16_t port, 
                                     std::function<std::string()> payload_provider)
    : port_(port), payload_provider_(std::move(payload_provider)) {
    if (port_ == 0) {
        throw std::invalid_argument("MetricsHttpServer: port cannot be 0");
    }
    if (!payload_provider_) {
        throw std::invalid_argument("MetricsHttpServer: payload_provider cannot be null");
    }
}

MetricsHttpServer::~MetricsHttpServer() {
    Stop();
}

void MetricsHttpServer::Start() {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    if (fd < 0) {
        throw std::runtime_error("MetricsHttpServer: socket creation failed");
    }

    int opt = 1;
    setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));

    struct sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY;
    address.sin_port = htons(port_);

    if (bind(fd, (struct sockaddr*)&address, sizeof(address)) < 0) {
        close(fd);
        throw std::runtime_error("MetricsHttpServer: bind failed on port " + std::to_string(port_));
    }

    if (listen(fd, 10) < 0) {
        close(fd);
        throw std::runtime_error("MetricsHttpServer: listen failed");
    }

    server_fd_.store(fd, std::memory_order_release);

    worker_thread_ = std::jthread([this](std::stop_token stoken) {
        WorkerLoop(stoken);
    });
}

void MetricsHttpServer::Stop() noexcept {
    worker_thread_.request_stop();
    
    int fd = server_fd_.exchange(-1, std::memory_order_acq_rel);
    if (fd >= 0) {
        shutdown(fd, SHUT_RDWR);
        close(fd);
    }

    if (worker_thread_.joinable()) {
        worker_thread_.join();
    }
}

void MetricsHttpServer::WorkerLoop(std::stop_token stoken) {
    struct pollfd pfd{};
    pfd.fd = server_fd_.load(std::memory_order_acquire);
    pfd.events = POLLIN;

    while (!stoken.stop_requested()) {
        // Таймаут 500 мс для периодической проверки stoken
        int poll_result = poll(&pfd, 1, 500);

        if (poll_result < 0) {
            if (errno == EINTR) continue;
            break; // Сокет закрыт или произошла ошибка
        }

        if (poll_result > 0 && (pfd.revents & POLLIN)) {
            struct sockaddr_in client_addr{};
            socklen_t client_len = sizeof(client_addr);
            int client_fd = accept(pfd.fd, (struct sockaddr*)&client_addr, &client_len);
            
            if (client_fd >= 0) {
                HandleClient(client_fd);
            }
        }
    }
}

void MetricsHttpServer::HandleClient(int client_fd) {
    // Установка таймаута на чтение, чтобы избежать зависания на медленных клиентах
    struct timeval tv{1, 0};
    setsockopt(client_fd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof(tv));

    char buffer[1024];
    ssize_t bytes_read = read(client_fd, buffer, sizeof(buffer) - 1);
    
    std::string response;

    if (bytes_read > 0) {
        buffer[bytes_read] = '\0';
        std::string_view request(buffer, bytes_read);

        // Минималистичный парсинг: проверяем только первую строку
        if (request.starts_with("GET /metrics") && 
            (request.size() < 13 || request[12] == ' ' || request[12] == '?')) {
            try {
                std::string payload = payload_provider_();
                response = BuildHttpResponse(200, "OK", payload);
            } catch (...) {
                response = BuildHttpResponse(500, "Internal Server Error", "Metrics generation failed");
            }
        } else {
            response = BuildHttpResponse(404, "Not Found", "Use GET /metrics");
        }
    } else {
        response = BuildHttpResponse(400, "Bad Request", "Empty request");
    }

    send(client_fd, response.c_str(), response.size(), MSG_NOSIGNAL);
    close(client_fd);
}

std::string MetricsHttpServer::BuildHttpResponse(int status_code, 
                                                 const std::string& status_text, 
                                                 const std::string& body) {
    std::string response;
    response.reserve(128 + body.size());
    
    response.append("HTTP/1.1 ");
    response.append(std::to_string(status_code));
    response.append(" ");
    response.append(status_text);
    response.append("\r\n");
    
    response.append("Content-Type: text/plain; version=0.0.4; charset=utf-8\r\n");
    response.append("Content-Length: ");
    response.append(std::to_string(body.size()));
    response.append("\r\n");
    response.append("Connection: close\r\n");
    response.append("\r\n");
    
    response.append(body);
    return response;
}

} // namespace stc


================================================
FILE: src/infrastructure/metrics/metrics_http_server.hpp
================================================
/**
 * @file metrics_http_server.hpp
 * @brief Минималистичный HTTP-сервер для экспозиции метрик.
 * @since 4.1.0
 * @date 28.09.2026
 */
#pragma once

#include <atomic>
#include <cstdint>
#include <functional>
#include <string>
#include <thread>

namespace stc {

/**
 * @class MetricsHttpServer
 * @brief Инкапсулирует сетевой ввод-вывод для отдачи текстового
 *        дампа метрик в формате Prometheus Text Exposition.
 * @since 4.1.0
 */
class MetricsHttpServer {
public:
    /**
     * @brief Конструирует экземпляр HTTP-сервера.
     * @param[in] port TCP-порт для прослушивания.
     * @param[in] payload_provider Делегат для получения текста.
     * @throws std::invalid_argument Если port равен 0 или
     *         payload_provider пуст.
     * @since 4.1.0
     */
    MetricsHttpServer(uint16_t port, std::function<std::string()> payload_provider);

    /// @brief Деструктор. Останавливает поток и закрывает сокет.
    ~MetricsHttpServer();

    MetricsHttpServer(const MetricsHttpServer&) = delete;
    MetricsHttpServer& operator=(const MetricsHttpServer&) = delete;

    /**
     * @brief Инициализирует сокет и запускает фоновый поток.
     * @throws std::runtime_error При ошибках создания сокета,
     *         bind или listen.
     * @since 4.1.0
     */
    void Start();

    /// @brief Останавливает фоновый поток и освобождает ресурсы.
    void Stop() noexcept;

private:
    /**
     * @brief Основной цикл обработки входящих соединений.
     * @param[in] stoken Токен кооперативной остановки потока.
     * @private
     * @since 4.1.0
     */
    void WorkerLoop(std::stop_token stoken);

    /**
     * @brief Обрабатывает один HTTP-запрос от клиента.
     * @param[in] client_fd Файловый дескриптор соединения.
     * @private
     * @since 4.1.0
     */
    void HandleClient(int client_fd);

    /**
     * @brief Формирует валидный HTTP-ответ.
     * @param[in] status_code Код состояния HTTP.
     * @param[in] status_text Текстовое представление статуса.
     * @param[in] body Тело ответа.
     * @return std::string Сформированная строка HTTP-ответа.
     * @private
     * @since 4.1.0
     */
    static std::string BuildHttpResponse(int status_code, 
                                         const std::string& status_text, 
                                         const std::string& body);

    /// @brief TCP-порт для прослушивания.
    uint16_t port_;
    
    /// @brief Делегат для получения payload.
    std::function<std::string()> payload_provider_;
    
    /// @brief Файловый дескриптор слушающего сокета.
    std::atomic<int> server_fd_{-1};
    
    /// @brief Фоновый поток обработки соединений.
    std::jthread worker_thread_;
};

} // namespace stc


================================================
FILE: src/infrastructure/storage/AdapterFactory.cpp
================================================
/**
@file adapterfactory.cpp
@brief Реализация фабрики адаптеров файловых хранилищ.
@version 2.2.0
@date 2026-07-24
*/
#include "AdapterFactory.hpp"

#include <algorithm>
#include <stdexcept>

#include "FtpFileAdapter.hpp"
#include "LocalStorageAdapter.hpp"

namespace stc {

AdapterFactory::AdapterFactory() { registerBuiltinAdapters(); }

std::unique_ptr<IFileStorage> AdapterFactory::createAdapter(
    const SourceConfig& config,
    std::shared_ptr<stc::logger::ILogger> logger) const {
  std::lock_guard<std::mutex> lock(mutex_);

  if (config.type.empty()) {
    throw std::invalid_argument("Storage type cannot be empty");
  }

  auto it = creators_.find(config.type);
  if (it == creators_.end()) {
    throw std::invalid_argument("Unsupported storage type: " + config.type);
  }

  try {
    auto adapter = it->second(config, logger);
    if (logger) {
      logger->Info("Created adapter for type: " + config.type +
                   ", path: " + config.path);
    }
    return adapter;
  } catch (const std::exception& e) {
    if (logger) {
      logger->Error("Failed to create adapter for type " + config.type + ": " +
                    e.what());
    }
    throw std::runtime_error("Adapter creation failed: " +
                             std::string(e.what()));
  }
}

void AdapterFactory::registerAdapter(const std::string& type,
                                     CreatorFunction creator) {
  std::lock_guard<std::mutex> lock(mutex_);
  if (type.empty()) {
    throw std::invalid_argument("Adapter type cannot be empty");
  }
  if (!creator) {
    throw std::invalid_argument("Creator function cannot be null");
  }
  creators_[type] = std::move(creator);
}

bool AdapterFactory::isSupported(const std::string& type) const noexcept {
  std::lock_guard<std::mutex> lock(mutex_);
  return creators_.find(type) != creators_.end();
}

std::vector<std::string> AdapterFactory::getSupportedTypes() const {
  std::lock_guard<std::mutex> lock(mutex_);
  std::vector<std::string> types;
  types.reserve(creators_.size());
  for (const auto& [type, _] : creators_) {
    types.push_back(type);
  }
  std::sort(types.begin(), types.end());
  return types;
}

void AdapterFactory::registerBuiltinAdapters() {
  registerAdapter("local", [](const SourceConfig& config,
                              std::shared_ptr<stc::logger::ILogger> logger) {
    return std::make_unique<LocalStorageAdapter>(config, std::move(logger));
  });

  registerAdapter("ftp", [](const SourceConfig& config,
                            std::shared_ptr<stc::logger::ILogger> logger) {
    if (!config.hasRequiredParams({"username", "password"})) {
      throw std::invalid_argument(
          "FTP source requires 'username' and 'password' parameters");
    }
    return std::make_unique<FtpFileAdapter>(config, std::move(logger));
  });
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/AdapterFactory.hpp
================================================
/**
@file adapterfactory.hpp
@brief Фабрика для создания адаптеров файловых хранилищ.
@version 2.2.0
@date 2026-07-24
*/
#pragma once

#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <unordered_map>
#include <vector>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
@class AdapterFactory
@brief Фабрика для создания адаптеров файловых хранилищ.
*/
class AdapterFactory {
 public:
  /// @brief Тип функции-производителя адаптеров.
  using CreatorFunction = std::function<std::unique_ptr<IFileStorage>(
      const SourceConfig&, std::shared_ptr<stc::logger::ILogger>)>;

  /// @brief Конструктор фабрики. Регистрирует встроенные адаптеры.
  AdapterFactory();

  /**
   * @brief Создаёт адаптер указанного типа на основе конфигурации.
   * @param[in] config Настройки источника данных.
   * @param[in] logger Диспетчер логирования.
   * @return std::unique_ptr<IFileStorage> Умный указатель на созданный адаптер.
   * @throw std::invalid_argument Если тип хранилища не поддерживается или
   * конфигурация невалидна.
   */
  std::unique_ptr<IFileStorage> createAdapter(
      const SourceConfig& config,
      std::shared_ptr<stc::logger::ILogger> logger) const;

  /**
   * @brief Регистрирует новый тип адаптера в фабрике.
   * @param[in] type Строковый идентификатор типа хранилища.
   * @param[in] creator Функция-производитель адаптера.
   * @throw std::invalid_argument Если тип пуст или функция-производитель равна
   * nullptr.
   */
  void registerAdapter(const std::string& type, CreatorFunction creator);

  /**
   * @brief Проверяет поддержку типа хранилища.
   * @param[in] type Строковый идентификатор типа хранилища.
   * @return true Если тип поддерживается, иначе false.
   */
  bool isSupported(const std::string& type) const noexcept;

  /**
   * @brief Возвращает список всех поддерживаемых типов адаптеров.
   * @return std::vector<std::string> Вектор поддерживаемых типов.
   */
  std::vector<std::string> getSupportedTypes() const;

 private:
  /** @private
   * @brief Регистрирует встроенные адаптеры: local, ftp. */
  void registerBuiltinAdapters();

  /** @private
   * @brief Реестр функций-производителей адаптеров. */
  std::unordered_map<std::string, CreatorFunction> creators_;

  /** @private
   * @brief Мьютекс для синхронизации доступа к реестру. */
  mutable std::mutex mutex_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/storage/FtpFileAdapter.cpp
================================================
/**
@file FtpFileAdapter.cpp
@brief Реализация адаптера FTP файловой системы.
@version 2.0.0
@date 2026-07-17
*/
#include "FtpFileAdapter.hpp"

#include <sys/stat.h>

#include <algorithm>
#include <fstream>
#include <regex>
#include <sstream>

namespace stc {

FtpFileAdapter::FtpFileAdapter(const SourceConfig &config,
                               std::shared_ptr<stc::logger::ILogger> logger)
    : config_(config), port_(21), pollingInterval_(config.check_interval) {
  logger_ = std::move(logger);  // Инициализация члена базового класса

  validatePath(config_.path);
  validateFtpConfig();

  std::regex ftpRegex(R"(ftp://([^:/]+)(?::(\d+))?(/.*)?$)");
  std::smatch matches;
  if (std::regex_match(config_.path, matches, ftpRegex)) {
    server_ = matches[1].str();
    if (matches[2].matched) {
      port_ = std::stoi(matches[2].str());
    }
    ftpUrl_ = "ftp://" + server_ + ":" + std::to_string(port_) + "/";
  } else {
    throw std::invalid_argument("Invalid FTP URL format: " + config_.path);
  }

  auto it = config_.params.find("username");
  if (it != config_.params.end()) username_ = it->second;
  it = config_.params.find("password");
  if (it != config_.params.end()) password_ = it->second;

  if (logger_) logger_->Info("FtpFileAdapter created for: " + ftpUrl_);
}

FtpFileAdapter::~FtpFileAdapter() {
  try {
    stopMonitoring();
    disconnect();
    if (logger_) logger_->Debug("FtpFileAdapter destroyed");
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

std::vector<std::string> FtpFileAdapter::listFiles(const std::string &path) {
  std::vector<std::string> files;
  if (!connected_) {
    if (logger_) logger_->Warning("FTP adapter not connected");
    return files;
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(path);
    CurlResponse response;
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    curl_easy_setopt(curl, CURLOPT_DIRLISTONLY, 1L);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 30L);
    CURLcode res = curl_easy_perform(curl);
    if (res != CURLE_OK) {
      curl_easy_cleanup(curl);
      throw std::runtime_error("FTP LIST failed: " +
                               std::string(curl_easy_strerror(res)));
    }
    files = parseFileList(response.data);
    files.erase(std::remove_if(files.begin(), files.end(),
                               [this](const std::string &filename) {
                                 return !matchesFileMask(
                                     fs::path(filename).filename().string());
                               }),
                files.end());
    if (logger_)
      logger_->Debug("Found " + std::to_string(files.size()) +
                     " files on FTP server");
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
  return files;
}

void FtpFileAdapter::downloadFile(const std::string &remotePath,
                                  const std::string &localPath) {
  validatePath(remotePath);
  validatePath(localPath);
  if (!connected_) {
    throw std::runtime_error("FTP adapter not connected");
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(remotePath);
    fs::path localDir = fs::path(localPath).parent_path();
    if (!localDir.empty()) fs::create_directories(localDir);
    FILE *file = fopen(localPath.c_str(), "wb");
    if (!file) {
      curl_easy_cleanup(curl);
      throw std::ios_base::failure("Cannot create local file: " + localPath);
    }
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, file);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 300L);
    CURLcode res = curl_easy_perform(curl);
    fclose(file);
    if (res != CURLE_OK) {
      fs::remove(localPath);
      curl_easy_cleanup(curl);
      throw std::ios_base::failure("FTP download failed: " +
                                   std::string(curl_easy_strerror(res)));
    }
    if (logger_)
      logger_->Info("FTP file downloaded from " + url + " to " + localPath);
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
}

void FtpFileAdapter::upload(const std::string &localPath,
                            const std::string &remotePath) {
  validatePath(localPath);
  validatePath(remotePath);
  if (!connected_) {
    throw std::runtime_error("FTP adapter not connected");
  }
  if (!fs::exists(localPath)) {
    throw std::invalid_argument("Local file does not exist: " + localPath);
  }
  CURL *curl = curl_easy_init();
  if (!curl) {
    throw std::runtime_error("Failed to initialize CURL");
  }
  try {
    std::string url = buildFtpUrl(remotePath);
    FILE *file = fopen(localPath.c_str(), "rb");
    if (!file) {
      curl_easy_cleanup(curl);
      throw std::invalid_argument("Cannot open local file: " + localPath);
    }
    struct stat file_info;
    if (stat(localPath.c_str(), &file_info) != 0) {
      fclose(file);
      curl_easy_cleanup(curl);
      throw std::runtime_error("Cannot get file size: " + localPath);
    }
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_UPLOAD, 1L);
    curl_easy_setopt(curl, CURLOPT_READFUNCTION, readCallback);
    curl_easy_setopt(curl, CURLOPT_READDATA, file);
    curl_easy_setopt(curl, CURLOPT_INFILESIZE_LARGE,
                     (curl_off_t)file_info.st_size);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 600L);
    CURLcode res = curl_easy_perform(curl);
    fclose(file);
    if (res != CURLE_OK) {
      curl_easy_cleanup(curl);
      throw std::runtime_error("FTP upload failed: " +
                               std::string(curl_easy_strerror(res)));
    }
    if (logger_)
      logger_->Info("File uploaded from " + localPath + " to FTP: " + url);
  } catch (...) {
    curl_easy_cleanup(curl);
    throw;
  }
  curl_easy_cleanup(curl);
}

void FtpFileAdapter::connect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (connected_) {
    if (logger_) logger_->Warning("FTP adapter already connected");
    return;
  }
  try {
    if (!checkServerAvailability()) {
      throw std::runtime_error("FTP server is not accessible: " + server_);
    }
    connected_ = true;
    if (logger_) logger_->Info("Connected to FTP server: " + ftpUrl_);
  } catch (const std::exception &e) {
    if (logger_)
      logger_->Error("FTP connection failed: " + std::string(e.what()));
    throw std::runtime_error("Failed to connect to FTP: " +
                             std::string(e.what()));
  }
}

void FtpFileAdapter::disconnect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_) return;
  stopMonitoring();
  connected_ = false;
  if (logger_) logger_->Info("Disconnected from FTP server");
}

bool FtpFileAdapter::isConnected() const noexcept { return connected_.load(); }

void FtpFileAdapter::startMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_) {
    throw std::runtime_error("Cannot start FTP monitoring: not connected");
  }
  if (monitoring_) {
    if (logger_) logger_->Warning("FTP monitoring already started");
    return;
  }
  try {
    monitoring_ = true;
    monitoringThread_ = std::thread(&FtpFileAdapter::monitoringLoop, this);
    if (logger_)
      logger_->Info("Started FTP monitoring with " +
                    std::to_string(pollingInterval_.count()) + "s interval");
  } catch (const std::exception &e) {
    monitoring_ = false;
    if (logger_)
      logger_->Error("Failed to start FTP monitoring: " +
                     std::string(e.what()));
    throw std::runtime_error("FTP monitoring start failed: " +
                             std::string(e.what()));
  }
}

void FtpFileAdapter::stopMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!monitoring_) return;
  monitoring_ = false;
  if (monitoringThread_.joinable()) {
    monitoringThread_.join();
  }
  if (logger_) logger_->Info("Stopped FTP monitoring");
}

bool FtpFileAdapter::isMonitoring() const noexcept {
  return monitoring_.load();
}

void FtpFileAdapter::setCallback(FileDetectedCallback callback) {
  std::lock_guard<std::mutex> lock(mutex_);
  onFileDetected_ = std::move(callback);
}

size_t FtpFileAdapter::writeCallback(void *contents, size_t size, size_t nmemb,
                                     CurlResponse *response) {
  size_t totalSize = size * nmemb;
  response->data.append(static_cast<char *>(contents), totalSize);
  response->size += totalSize;
  return totalSize;
}

size_t FtpFileAdapter::readCallback(void *ptr, size_t size, size_t nmemb,
                                    FILE *stream) {
  return fread(ptr, size, nmemb, stream);
}

bool FtpFileAdapter::checkServerAvailability() const {
  CURL *curl = curl_easy_init();
  if (!curl) return false;
  bool available = false;
  try {
    CurlResponse response;
    curl_easy_setopt(curl, CURLOPT_URL, ftpUrl_.c_str());
    curl_easy_setopt(curl, CURLOPT_USERPWD,
                     (username_ + ":" + password_).c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &response);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 10L);
    curl_easy_setopt(curl, CURLOPT_DIRLISTONLY, 1L);
    CURLcode res = curl_easy_perform(curl);
    available = (res == CURLE_OK);
  } catch (...) {
    available = false;
  }
  curl_easy_cleanup(curl);
  return available;
}

void FtpFileAdapter::monitoringLoop() {
  while (monitoring_) {
    try {
      auto currentFiles = listFiles("");
      compareFilesList(currentFiles);
      lastFilesList_ = std::move(currentFiles);
    } catch (const std::exception &e) {
      if (logger_)
        logger_->Error("FTP monitoring error: " + std::string(e.what()));
    }
    auto start = std::chrono::steady_clock::now();
    while (monitoring_ &&
           (std::chrono::steady_clock::now() - start) < pollingInterval_) {
      std::this_thread::sleep_for(std::chrono::milliseconds(500));
    }
  }
}

std::vector<std::string> FtpFileAdapter::parseFileList(
    const std::string &listOutput) const {
  std::vector<std::string> files;
  std::istringstream stream(listOutput);
  std::string line;
  while (std::getline(stream, line)) {
    if (!line.empty() && line != "." && line != "..") {
      files.push_back(line);
    }
  }
  return files;
}

bool FtpFileAdapter::matchesFileMask(const std::string &filename) const {
  try {
    std::string pattern = config_.file_mask;
    std::replace(pattern.begin(), pattern.end(), '*', '.');
    size_t pos = 0;
    while ((pos = pattern.find(".", pos)) != std::string::npos) {
      if (pos + 1 < pattern.length() && pattern[pos + 1] != '*') {
        pattern.insert(pos, "\\");
        pos += 2;
      } else {
        pattern[pos] = '.';
        if (pos + 1 < pattern.length() && pattern[pos + 1] == '.') {
          pattern[pos + 1] = '*';
        }
        pos += 2;
      }
    }
    for (size_t i = 0; i < pattern.length(); ++i) {
      if (pattern[i] == '?') pattern[i] = '.';
    }
    std::regex mask_regex(pattern, std::regex_constants::icase);
    return std::regex_match(filename, mask_regex);
  } catch (const std::regex_error &e) {
    if (logger_)
      logger_->Warning("Invalid FTP file mask regex: " + config_.file_mask);
    return true;
  }
}

std::string FtpFileAdapter::buildFtpUrl(const std::string &path) const {
  std::string url = ftpUrl_;
  if (!path.empty()) {
    std::string cleanPath = path;
    if (cleanPath.front() == '/') cleanPath = cleanPath.substr(1);
    url += cleanPath;
  }
  return url;
}

void FtpFileAdapter::validateFtpConfig() const {
  if (config_.file_mask.empty()) {
    throw std::invalid_argument("FTP file mask cannot be empty");
  }
  std::vector<std::string> required_fields = {"username", "password"};
  for (const auto &field : required_fields) {
    if (config_.params.find(field) == config_.params.end()) {
      throw std::invalid_argument("Missing required FTP field: " + field);
    }
  }
}

void FtpFileAdapter::compareFilesList(
    const std::vector<std::string> &currentFiles) {
  for (const auto &file : currentFiles) {
    if (std::find(lastFilesList_.begin(), lastFilesList_.end(), file) ==
        lastFilesList_.end()) {
      if (logger_) logger_->Debug("New FTP file detected: " + file);
      if (onFileDetected_) onFileDetected_(file);
    }
  }
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/FtpFileAdapter.hpp
================================================
/**
 * @file FtpFileAdapter.hpp
 * @brief Адаптер для работы с FTP-хранилищами на базе libcurl.
 * @version 2.0.0
 * @date 2026-07-24
 */
#pragma once

#include <curl/curl.h>

#include <atomic>
#include <chrono>
#include <filesystem>
#include <memory>
#include <mutex>
#include <sstream>
#include <thread>
#include <vector>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/logger/ilogger.hpp"

namespace fs = std::filesystem;

namespace stc {

/**
 * @class FtpFileAdapter
 * @brief Реализует интерфейс IFileStorage для сетевых FTP-ресурсов.
 */
class FtpFileAdapter : public IFileStorage {
 public:
  /**
   * @brief Инициализирует адаптер FTP-соединения.
   * @param[in] config Строгая структура конфигурации источника.
   * @param[in] logger Диспетчер логирования.
   * @throw std::invalid_argument Если URL некорректен или отсутствуют
   * обязательные параметры (username, password).
   */
  explicit FtpFileAdapter(const SourceConfig &config,
                          std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Останавливает мониторинг, разрывает соединение и освобождает
  /// ресурсы libcurl.
  ~FtpFileAdapter() override;

  /**
   * @brief Возвращает список файлов в удаленной директории, соответствующих
   * маске.
   * @param[in] path Относительный путь к директории на FTP-сервере.
   * @return std::vector<std::string> Вектор имен найденных файлов.
   * @throw std::runtime_error При ошибках инициализации CURL, сетевого
   * взаимодействия или авторизации.
   */
  std::vector<std::string> listFiles(const std::string &path) override;

  /**
   * @brief Скачивает файл с FTP-сервера на локальный диск.
   * @param[in] remotePath Относительный путь к файлу на FTP-сервере.
   * @param[in] localPath Абсолютный или относительный путь для сохранения на
   * локальном диске.
   * @throw std::invalid_argument При некорректных путях (базовая проверка
   * validatePath).
   * @throw std::ios_base::failure При ошибках создания локального файла, записи
   * на диск или разрыва соединения.
   */
  void downloadFile(const std::string &remotePath,
                    const std::string &localPath) override;

  /**
   * @brief Загружает локальный файл на FTP-сервер.
   * @param[in] localPath Путь к существующему локальному файлу.
   * @param[in] remotePath Относительный путь для сохранения на FTP-сервере.
   * @throw std::invalid_argument При некорректных путях или отсутствии
   * локального файла.
   * @throw std::runtime_error При ошибках получения размера файла (stat) или
   * сетевого взаимодействия.
   */
  void upload(const std::string &localPath,
              const std::string &remotePath) override;

  /**
   * @brief Проверяет доступность FTP-сервера и устанавливает базовое
   * соединение.
   * @throw std::runtime_error Если сервер недоступен или неверны учетные
   * данные.
   */
  void connect() override;

  /// @brief Разрывает соединение с FTP-сервером.
  void disconnect() override;

  /**
   * @brief Проверяет статус соединения.
   * @return true Если базовое соединение установлено.
   */
  bool isConnected() const noexcept override;

  /**
   * @brief Запускает фоновый поток опроса (polling) FTP-директории.
   * @throw std::runtime_error Если соединение не установлено.
   */
  void startMonitoring() override;

  /// @brief Останавливает фоновый поток опроса.
  void stopMonitoring() override;

  /**
   * @brief Проверяет статус мониторинга.
   * @return true Если поток опроса активен.
   */
  bool isMonitoring() const noexcept override;

  /**
   * @brief Устанавливает коллбэк для асинхронных уведомлений о новых файлах.
   * @param[in] callback Функция, которая будет вызвана при обнаружении файла,
   * соответствующего маске конфигурации источника.
   */
  void setCallback(FileDetectedCallback callback) override;

 private:
  /**
   * @private
   * @brief Структура для агрегации данных ответа от libcurl.
   */
  struct CurlResponse {
    std::string data;  ///< Буфер накопленных данных.
    size_t size;  ///< Текущий размер накопленных данных.
  };

  /**
   * @private
   * @brief Callback записи данных, получаемых от libcurl.
   * @param[in] contents Указатель на полученные данные.
   * @param[in] size Размер одного элемента.
   * @param[in] nmemb Количество элементов.
   * @param[in] response Указатель на структуру-приемник.
   * @return size_t Общее количество обработанных байт.
   */
  static size_t writeCallback(void *contents, size_t size, size_t nmemb,
                              CurlResponse *response);

  /**
   * @private
   * @brief Callback чтения данных для отправки через libcurl.
   * @param[in] ptr Указатель на буфер для чтения.
   * @param[in] size Размер одного элемента.
   * @param[in] nmemb Количество элементов.
   * @param[in] stream Указатель на открытый файловый дескриптор.
   * @return size_t Количество успешно прочитанных байт.
   */
  static size_t readCallback(void *ptr, size_t size, size_t nmemb,
                             FILE *stream);

  /// @private Проверяет доступность FTP-сервера посредством тестового
  /// LIST-запроса.
  bool checkServerAvailability() const;

  /// @private Основной цикл фонового потока опроса директории.
  void monitoringLoop();

  /**
   * @private
   * @brief Парсит текстовый ответ FTP LIST в вектор имен файлов.
   * @param[in] listOutput Сырой текстовый вывод команды LIST.
   * @return std::vector<std::string> Вектор имен файлов.
   */
  std::vector<std::string> parseFileList(const std::string &listOutput) const;

  /**
   * @private
   * @brief Проверяет соответствие имени файла заданной маске.
   * @param[in] filename Имя файла для проверки.
   * @return true Если имя соответствует маске.
   */
  bool matchesFileMask(const std::string &filename) const;

  /**
   * @private
   * @brief Формирует полный FTP URL для заданного пути.
   * @param[in] path Относительный путь на сервере.
   * @return std::string Полный URL вида ftp://server:port/path.
   */
  std::string buildFtpUrl(const std::string &path = "") const;

  /// @private Валидирует обязательные поля конфигурации FTP.
  void validateFtpConfig() const;

  /**
   * @private
   * @brief Сравнивает текущий список файлов с предыдущим снимком.
   * @param[in] currentFiles Текущий список файлов, полученный от сервера.
   */
  void compareFilesList(const std::vector<std::string> &currentFiles);

  std::shared_ptr<stc::logger::ILogger> logger_;

  /**
   * @private
   * @brief Конфигурация источника данных.
   */
  SourceConfig config_;

  /**
   * @private
   * @brief Базовый FTP URL (схема, хост, порт).
   */
  std::string ftpUrl_;

  /**
   * @private
   * @brief Имя или IP-адрес FTP-сервера.
   */
  std::string server_;

  /**
   * @private
   * @brief Имя пользователя для аутентификации.
   */
  std::string username_;

  /**
   * @private
   * @brief Пароль для аутентификации.
   */
  std::string password_;

  /**
   * @private
   * @brief Порт FTP-сервера.
   */
  int port_;

  /**
   * @private
   * @brief Атомарный флаг состояния подключения.
   */
  std::atomic<bool> connected_{false};

  /**
   * @private
   * @brief Атомарный флаг состояния мониторинга.
   */
  std::atomic<bool> monitoring_{false};

  /**
   * @private
   * @brief Мьютекс для синхронизации доступа к состоянию и callback.
   */
  mutable std::mutex mutex_;

  /**
   * @private
   * @brief Поток выполнения фонового опроса.
   */
  std::thread monitoringThread_;

  /**
   * @private
   * @brief Предыдущий снимок списка файлов для вычисления дельты.
   */
  std::vector<std::string> lastFilesList_;

  /**
   * @private
   * @brief Интервал опроса.
   */
  std::chrono::seconds pollingInterval_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/storage/LocalStorageAdapter.cpp
================================================
/**
@file LocalStorageAdapter.cpp
@brief Реализация адаптера локальной файловой системы.
@version 2.0.0
@date 2026-07-24
*/
#include "localstorageadapter.hpp"

#include <algorithm>
#include <fstream>
#include <regex>
#include <stdexcept>

namespace stc {

LocalStorageAdapter::LocalStorageAdapter(
    const SourceConfig& config, std::shared_ptr<stc::logger::ILogger> logger)
    : config_(config) {
  logger_ = std::move(logger);
  validatePath(config_.path);
  if (config_.file_mask.empty()) {
    throw std::invalid_argument("File mask cannot be empty");
  }
  if (logger_) {
    logger_->Info("LocalStorageAdapter created for path: " + config_.path);
  }
}

LocalStorageAdapter::~LocalStorageAdapter() {
  try {
    stopMonitoring();
    disconnect();
    if (logger_) logger_->Debug("LocalStorageAdapter destroyed");
  } catch (...) {
    // Подавляем исключения в деструкторе
  }
}

std::vector<std::string> LocalStorageAdapter::listFiles(
    const std::string& path) {
  std::vector<std::string> files;
  try {
    if (!std::filesystem::exists(path) ||
        !std::filesystem::is_directory(path)) {
      if (logger_)
        logger_->Warning("Directory does not exist or is not accessible: " +
                         path);
      return files;
    }
    for (const auto& entry : std::filesystem::directory_iterator(path)) {
      if (entry.is_regular_file()) {
        std::string filename = entry.path().filename().string();
        if (matchesFileMask(filename)) {
          files.push_back(entry.path().string());
        }
      }
    }
    if (logger_)
      logger_->Debug("Found " + std::to_string(files.size()) +
                     " files in: " + path);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Filesystem error in listFiles: " + std::string(e.what()));
    throw std::runtime_error("Failed to list files: " + std::string(e.what()));
  }
  return files;
}

void LocalStorageAdapter::downloadFile(const std::string& remotePath,
                                       const std::string& localPath) {
  validatePath(remotePath);
  validatePath(localPath);
  try {
    if (!std::filesystem::exists(remotePath)) {
      throw std::invalid_argument("Source file does not exist: " + remotePath);
    }
    std::filesystem::path localDir =
        std::filesystem::path(localPath).parent_path();
    if (!localDir.empty()) std::filesystem::create_directories(localDir);
    std::filesystem::copy_file(
        remotePath, localPath,
        std::filesystem::copy_options::overwrite_existing);
    if (logger_)
      logger_->Info("File copied from " + remotePath + " to " + localPath);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Failed to copy file: " + std::string(e.what()));
    throw std::ios_base::failure("File copy failed: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::upload(const std::string& localPath,
                                 const std::string& remotePath) {
  validatePath(localPath);
  validatePath(remotePath);
  try {
    if (!std::filesystem::exists(localPath)) {
      throw std::invalid_argument("Local file does not exist: " + localPath);
    }
    std::filesystem::path remoteDir =
        std::filesystem::path(remotePath).parent_path();
    if (!remoteDir.empty()) std::filesystem::create_directories(remoteDir);
    std::filesystem::copy_file(
        localPath, remotePath,
        std::filesystem::copy_options::overwrite_existing);
    if (logger_)
      logger_->Info("File uploaded from " + localPath + " to " + remotePath);
  } catch (const std::filesystem::filesystem_error& e) {
    if (logger_)
      logger_->Error("Failed to upload file: " + std::string(e.what()));
    throw std::runtime_error("File upload failed: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::connect() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (connected_) {
    if (logger_) logger_->Warning("Already connected");
    return;
  }
  try {
    ensurePathExists();
    connected_ = true;
    if (logger_) logger_->Info("Connected to local storage: " + config_.path);
  } catch (const std::exception& e) {
    if (logger_) logger_->Error("Connection failed: " + std::string(e.what()));
    throw std::runtime_error("Failed to connect: " + std::string(e.what()));
  }
}

void LocalStorageAdapter::disconnect() {
  if (!connected_) return;
  stopMonitoring();
  std::lock_guard<std::mutex> lock(mutex_);
  connected_ = false;
  if (logger_) logger_->Info("Disconnected from local storage");
}

bool LocalStorageAdapter::isConnected() const noexcept {
  return connected_.load();
}

void LocalStorageAdapter::startMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!connected_)
    throw std::runtime_error("Cannot start monitoring: not connected");
  if (monitoring_) {
    if (logger_) logger_->Warning("Monitoring already started");
    return;
  }
  try {
    auto strategy = resolveStrategy();
    auto callback = [this](stc::fs::IDirectoryMonitor::Event event,
                           const std::string& filePath) {
      handleFileEvent(event, filePath);
    };

    monitor_ = stc::fs::DirectoryMonitor::CreateWithStrategy(
        strategy, config_.path, callback, config_.check_interval);

    monitor_->Start();
    monitoring_ = true;
    if (logger_)
      logger_->Info("Started monitoring [" + config_.monitoring_strategy +
                    "]: " + config_.path);
  } catch (const std::exception& e) {
    if (logger_)
      logger_->Error("Failed to start monitoring: " + std::string(e.what()));
    throw std::runtime_error("Monitoring start failed: " +
                             std::string(e.what()));
  }
}

void LocalStorageAdapter::stopMonitoring() {
  std::lock_guard<std::mutex> lock(mutex_);
  if (!monitoring_) return;
  if (monitor_) {
    monitor_->Stop();
    monitor_.reset();
  }
  monitoring_ = false;
  if (logger_) logger_->Info("Stopped monitoring");
}

bool LocalStorageAdapter::isMonitoring() const noexcept {
  return monitoring_.load();
}

void LocalStorageAdapter::setCallback(FileDetectedCallback callback) {
  std::lock_guard<std::mutex> lock(mutex_);
  onFileDetected_ = std::move(callback);
}

void LocalStorageAdapter::ensurePathExists() {
  if (!std::filesystem::exists(config_.path)) {
    try {
      std::filesystem::create_directories(config_.path);
      if (logger_) logger_->Info("Created directory: " + config_.path);
    } catch (const std::filesystem::filesystem_error& e) {
      throw std::runtime_error("Cannot create directory " + config_.path +
                               ": " + e.what());
    }
  }
  if (!std::filesystem::is_directory(config_.path)) {
    throw std::runtime_error("Path is not a directory: " + config_.path);
  }
}

void LocalStorageAdapter::handleFileEvent(
    stc::fs::IDirectoryMonitor::Event event, const std::string& filePath) {
  try {
    if (event == stc::fs::IDirectoryMonitor::Event::Created) {
      std::string filename =
          std::filesystem::path(filePath).filename().string();
      if (matchesFileMask(filename)) {
        if (logger_) logger_->Debug("New file detected: " + filePath);
        if (onFileDetected_) onFileDetected_(filePath);
      }
    }
  } catch (const std::exception& e) {
    if (logger_)
      logger_->Error("Error handling file event: " + std::string(e.what()));
  }
}

bool LocalStorageAdapter::matchesFileMask(const std::string& filename) const {
  try {
    std::string pattern;
    pattern.reserve(config_.file_mask.size() * 2);
    const std::string special_chars = R"(^$.|?*+()[]{})-)";
    for (size_t i = 0; i < config_.file_mask.size(); ++i) {
      char c = config_.file_mask[i];
      if (c == '*')
        pattern += ".*";
      else if (c == '?')
        pattern += '.';
      else if (special_chars.find(c) != std::string::npos) {
        pattern += '\\';
        pattern += c;
      } else {
        pattern += c;
      }
    }
    pattern = "^" + pattern + "$";
    std::regex mask_regex(pattern, std::regex_constants::icase);
    return std::regex_match(filename, mask_regex);
  } catch (const std::regex_error& e) {
    if (logger_)
      logger_->Warning("Invalid file mask regex: '" + config_.file_mask +
                       "', error: " + e.what());
    return true;
  }
}

stc::fs::DirectoryMonitor::MonitoringStrategy
LocalStorageAdapter::resolveStrategy() const {
  if (config_.monitoring_strategy == "inotify") {
    return stc::fs::DirectoryMonitor::MonitoringStrategy::Inotify;
  }
  if (config_.monitoring_strategy == "polling") {
    return stc::fs::DirectoryMonitor::MonitoringStrategy::Polling;
  }
  return stc::fs::DirectoryMonitor::MonitoringStrategy::Auto;
}

}  // namespace stc


================================================
FILE: src/infrastructure/storage/LocalStorageAdapter.hpp
================================================
/**
 * @file localstorageadapter.hpp
 * @brief Адаптер для работы с локальной файловой системой и точками
 * монтирования SMB.
 * @version 2.2.0
 * @date 2026-07-24
 */
#pragma once

#include <atomic>
#include <filesystem>
#include <memory>
#include <mutex>
#include <string>

#include "../../domain/ports/Ifilestorage.hpp"
#include "../../domain/sourceconfig.hpp"
#include "stc/fs/directory_monitor.hpp"
#include "stc/logger/ilogger.hpp"

namespace stc {

/**
 * @class LocalStorageAdapter
 * @brief Реализует интерфейс IFileStorage для локальных POSIX-путей и SMB-шар.
 */
class LocalStorageAdapter : public IFileStorage {
 public:
  /**
   * @brief Конструктор адаптера локальной файловой системы.
   * @param[in] config Строгая структура конфигурации источника.
   * @param[in] logger Диспетчер логирования.
   * @throw std::invalid_argument Если путь пуст или маска файлов не задана.
   */
  explicit LocalStorageAdapter(const SourceConfig& config,
                               std::shared_ptr<stc::logger::ILogger> logger);

  /// @brief Виртуальный деструктор. Останавливает мониторинг и освобождает
  /// ресурсы.
  ~LocalStorageAdapter() override;

  /**
   * @brief Возвращает список файлов, соответствующих маске из конфигурации.
   * @param[in] path Абсолютный путь к директории.
   * @return std::vector<std::string> Вектор полных путей к найденным файлам.
   * @throw std::runtime_error При ошибках доступа к файловой системе.
   */
  std::vector<std::string> listFiles(const std::string& path) override;

  /**
   * @brief Копирует файл из remotePath в localPath.
   * @param[in] remotePath Путь к исходному файлу.
   * @param[in] localPath Путь для сохранения копии.
   * @throw std::invalid_argument Если исходный файл не существует.
   * @throw std::ios_base::failure При ошибках копирования или создания
   * директорий.
   */
  void downloadFile(const std::string& remotePath,
                    const std::string& localPath) override;

  /**
   * @brief Копирует файл из localPath в remotePath.
   * @param[in] localPath Путь к исходному файлу.
   * @param[in] remotePath Путь для сохранения копии.
   * @throw std::invalid_argument Если локальный файл не существует.
   * @throw std::runtime_error При ошибках копирования или создания директорий.
   */
  void upload(const std::string& localPath,
              const std::string& remotePath) override;

  /**
   * @brief Проверяет существование директории и рекурсивно создает её при
   * необходимости.
   * @throw std::runtime_error Если путь не является директорией или недоступен.
   */
  void connect() override;

  /// @brief Разрывает соединение и останавливает мониторинг.
  void disconnect() override;

  /**
   * @brief Проверяет статус соединения.
   * @return true Если директория доступна и соединение установлено.
   */
  bool isConnected() const noexcept override;

  /**
   * @brief Запускает мониторинг директории через stc::fs::DirectoryMonitor.
   * @throw std::runtime_error Если соединение не установлено, мониторинг уже
   * запущен или стратегия не поддерживается.
   */
  void startMonitoring() override;

  /// @brief Останавливает мониторинг и освобождает дескрипторы stc::fs.
  void stopMonitoring() override;

  /**
   * @brief Проверяет статус мониторинга.
   * @return true Если поток мониторинга активен.
   */
  bool isMonitoring() const noexcept override;

  /**
   * @brief Устанавливает callback для уведомлений о новых файлах.
   * @param[in] callback Функция, вызываемая при обнаружении файла.
   */
  void setCallback(FileDetectedCallback callback) override;

 private:
  /**
   * @private
   * @brief Проверяет доступность config_.path и создает директории.
   * @throw std::runtime_error Если создание директории невозможно или путь
   * указывает на файл.
   */
  void ensurePathExists();

  /**
   * @private
   * @brief Обрабатывает события от stc::fs::IDirectoryMonitor.
   * @param[in] event Тип произошедшего события.
   * @param[in] filePath Абсолютный путь к файлу.
   */
  void handleFileEvent(stc::fs::IDirectoryMonitor::Event event,
                       const std::string& filePath);

  /**
   * @private
   * @brief Проверяет соответствие имени файла заданной маске (glob-синтаксис).
   * @param[in] filename Имя файла без пути.
   * @return true Если имя соответствует маске.
   */
  bool matchesFileMask(const std::string& filename) const;

  /**
   * @private
   * @brief Транслирует строковую стратегию мониторинга из конфигурации в
   * перечисление.
   * @return stc::fs::DirectoryMonitor::MonitoringStrategy Выбранная стратегия.
   */
  stc::fs::DirectoryMonitor::MonitoringStrategy resolveStrategy() const;

  /**
   * @private
   * @brief Конфигурация источника данных.
   */
  SourceConfig config_;

  /**
   * @private
   * @brief Инкапсулированный объект мониторинга файловой системы stc::fs.
   */
  std::unique_ptr<stc::fs::IDirectoryMonitor> monitor_;

  std::shared_ptr<stc::logger::ILogger> logger_;

  /**
   * @private
   * @brief Атомарный флаг состояния подключения.
   */
  std::atomic<bool> connected_{false};

  /**
   * @private
   * @brief Атомарный флаг состояния мониторинга.
   */
  std::atomic<bool> monitoring_{false};

  /**
   * @private
   * @brief Мьютекс для синхронизации многопоточного доступа.
   */
  mutable std::mutex mutex_;
};

}  // namespace stc


================================================
FILE: src/infrastructure/system/pid_file_manager.cpp
================================================
#include "pid_file_manager.hpp"

#include <unistd.h>

#include <cerrno>
#include <fstream>
#include <stdexcept>
#include <system_error>

PidFileManager::PidFileManager(std::string path) : path_(std::move(path)) {}

PidFileManager::~PidFileManager() {}

void PidFileManager::write() {
  std::ofstream out(path_, std::ios::trunc);
  if (!out) {
    throw std::runtime_error("Cannot open PID file for writing: " + path_);
  }
  out << getpid() << "\n";
  if (!out) {
    throw std::runtime_error("Failed to write PID to file: " + path_);
  }
}

std::optional<pid_t> PidFileManager::read() const {
  std::ifstream in(path_);
  if (!in) return std::nullopt;
  pid_t pid;
  in >> pid;
  if (!in) return std::nullopt;
  return pid;
}

bool PidFileManager::exists() const {
  std::ifstream in(path_);
  return static_cast<bool>(in);
}

void PidFileManager::remove() { std::remove(path_.c_str()); }


================================================
FILE: src/infrastructure/system/pid_file_manager.hpp
================================================
#pragma once
#include <cstdio>
#include <optional>
#include <string>

/// Утилита для управления PID-файлом через RAII и явные методы.
class PidFileManager {
 public:
  /// Конструктор принимает путь к PID-файлу.
  explicit PidFileManager(std::string path);
  ~PidFileManager();

  /// Записать текущий PID процесса в файл. Перезаписывает файл.
  /// @throws std::runtime_error при ошибке записи.
  void write();

  /// Прочитать PID из файла. Если файл не существует или не может быть
  /// прочитан, возвращает пустую optional.
  std::optional<pid_t> read() const;

  /// Проверить, существует ли PID-файл и он содержит корректное число.
  bool exists() const;

  /// Удалить PID-файл. Без ошибок, если файла нет.
  void remove();

  const std::string& path() const { return path_; }

 private:
  std::string path_;
};


================================================
FILE: src/infrastructure/system/signal_mask_guard.hpp
================================================
#pragma once
#include <pthread.h>

#include <csignal>
#include <initializer_list>

class SignalMaskGuard {
 public:
  // При создании блокирует набор сигналов
  explicit SignalMaskGuard(const std::initializer_list<int>& signals) {
    sigemptyset(&mask_);
    for (int sig : signals) {
      sigaddset(&mask_, sig);
    }
    pthread_sigmask(SIG_BLOCK, &mask_, &oldMask_);
  }
  // При разрушении восстанавливает предыдущую маску
  ~SignalMaskGuard() { pthread_sigmask(SIG_SETMASK, &oldMask_, nullptr); }
  SignalMaskGuard(const SignalMaskGuard&) = delete;
  SignalMaskGuard& operator=(const SignalMaskGuard&) = delete;

 private:
  sigset_t mask_;
  sigset_t oldMask_;
};


================================================
FILE: tests/config.json
================================================
{
    "$schema": "https://example.com/config.schema.json",
    "environments": {
        "development": {
            "logging": [
                {
                    "type": "console",
                    "level": "debug"
                },
                {
                    "type": "sync_file",
                    "level": "info",
                    "file": "dev_app.log"
                }
            ]
        },
        "production": {
            "logging": [
                {
                    "type": "async_file",
                    "level": "info",
                    "file": "/var/log/myapp/prod_app.log"
                },
                {
                    "type": "console",
                    "level": "warning"
                }
            ]
        }
    },
    "sources": [
        {
            "name": "local_xml",
            "type": "local",
            "path": "/data/incoming",
            "file_mask": "*.xml",
            "enabled": true,
            "filtering_enabled": true,
            "processed_dir": "/data/processed",
            "filtered_template": "{filename}_filtered.{ext}",
            "excluded_template": "{filename}_excluded.{ext}"
        },
        {
            "name": "ftp_backup",
            "type": "ftp",
            "path": "ftp://backup.example.com/incoming",
            "file_mask": "data_*.xml",
            "enabled": true,
            "filtering_enabled": false,
            "username": "@env('FTP_USERNAME')",
            "password": "@env('FTP_PASSWORD')",
            "port": 21,
            "processed_dir": "/backup/processed",
            "filtered_template": "processed/{filename}_filtered.{ext}",
            "excluded_template": "excluded/{filename}_excluded.{ext}"
        }
    ],
    "global_excluded_file": "/var/log/xml_filter/excluded_{timestamp}.xml",
    "comparison_list": "./comparison_list.csv",
    "logging": {
        "file": "stc_filter_service.log",
        "color": true,
        "level": "debug",
        "syslog": true
    }
}


================================================
FILE: tests/conftest.cpp
================================================
#include <iostream>

#include "../include/configmanager.hpp"

int main() {
  try {
    ConfigManager::instance().loadFromFile("config.json");

    if (!ConfigManager::instance().isValid()) {
      std::cerr << "Invalid configuration!" << std::endl;
      return 1;
    }

    auto loggingConfig =
        ConfigManager::instance().getLoggingConfig("development");
    std::cout << "Logging config for development: " << loggingConfig.dump(2)
              << std::endl;

    // При необходимости перезагрузить конфигурацию:
    // ConfigManager::instance().reload();

  } catch (const std::exception& ex) {
    std::cerr << "Config error: " << ex.what() << std::endl;
    return 1;
  }
  return 0;
}

