cmake_minimum_required(VERSION 3.10)
project(JobSchedulerBackend)

set(CMAKE_CXX_STANDARD 17)

add_executable(backend
    src/main.cpp
    src/Scheduler.cpp
)

target_include_directories(backend PRIVATE include)
