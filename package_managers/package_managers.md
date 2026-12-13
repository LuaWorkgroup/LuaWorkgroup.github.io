# Lua Package Manager Comparison

## Feature Overview

Feature                                                          | [LuaRocks](https://luarocks.org) | [LuaDist](http://luadist.org) | [uLua](http://ulua.io) | [Lux](https://lux.lumen-labs.org)
-----------------------------------------------------------------|:--------------------------------:|:-----------------------------:|:---------------------:|:--------------------------------:
Search packages                                                  |                 ✅               |               ✅              |            ✅          |                 ✅
Print list of available packages                                 |                 ✅               |               ✅              |            ✅          |                 ❌
Print list of installed/selected packages                        |                 ✅               |               ✅              |            ✅          |                 ✅
Print list of all installed packages including dependencies      |                 ✅               |               ✅              |            ✅          |                 ✅
Print list of outdated packages                                  |                 ✅               |               ❌              |            ❌          |                 ✅
Print package info (author, homepage, description, date, version)|                 ✅               |               ✅              |            ✅          |                 ✅
Print package dependencies                                       |                 ✅               |               ✅              |            ✅          |                 ❌
Install packages system wide                                     |                 ✅               |               ❌              |            ❌          |                 ✅
Install packages in user space                                   |                 ✅               |               ❌              |            ❌          |                 ✅
Install packages in project directory / specified folder         |                 ✅               |               ✅              |            ❌          |                 ✅
Install specific package version                                 |                 ✅               |               ✅              |            ✅          |                 ✅
Install multiple package versions                                |                 ✅               |               ❌              |            ❌          |                 ❌
Install packages from Git URL or local folder                    |                 ✅               |               ✅              |            ❌          |                 ✅
Install all dependencies from project file                       |                 ✅               |               ❌              |            ❌          |                 ✅
Lock file for reproducible installs                              |                 ✅               |               ❌              |            ❌          |                 ✅
Build C modules from source                                      |                 ✅               |               ✅              |            ❌          |                 ✅
Support multiple Lua versions (5.1 - 5.4, LuaJIT)                |                 ✅               |               ✅              |            ❌          |                 ✅
Update outdated packages                                         |                 ❌               |               ✅              |            ✅          |                 ✅
Uninstall packages                                               |                 ✅               |               ✅              |            ✅          |                 ✅
Uninstall packages and unused dependencies                       |                 ❌               |               ❌              |            ❌          |                 ✅
Publish/upload packages                                          |                 ✅               |               ✅              |            ❌          |                 ✅

❔ unknown  ✅ supported  ❌ not supported

## Project Status

- **LuaDist**: the project was archived on GitHub in November 2020 and is no longer maintained.
- **uLua**: the distribution still works, but its packages have not been updated since early 2020.
