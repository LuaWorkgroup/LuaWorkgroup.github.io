# Lua Package Manager Comparison

## Feature Overview

Feature                                                          | [LuaRocks](https://luarocks.org) | [LuaDist](http://luadist.org) | [uLua](http://ulua.io) | [Lux](https://lux.lumen-labs.org)
-----------------------------------------------------------------|:--------------------------------:|:-----------------------------:|:---------------------:|:--------------------------------:
Search packages                                                  |                 ✅               |               ✅              |            ✅          |                 ✅
Print list of available packages                                 |                 ✅               |               ✅              |            ✅          |                 ❌
Print list of installed/selected packages                        |                 ✅               |               ✅              |            ✅          |                 ✅
Print list of all installed packages including dependencies      |                 ✅               |               ✅              |            ❔          |                 ✅
Print list of outdated packages                                  |                 ✅               |               ❌              |            ❌          |                 ✅
Print package info (author, homepage, description, date, version)|                 ✅               |               ✅              |            ❔          |                 ✅
Print package dependencies                                       |                 ✅               |               ✅              |            ❌          |                 ❌
Install packages system wide                                     |                 ✅               |               ❌              |            ❌          |                 ✅
Install packages in user space                                   |                 ✅               |               ❌              |            ❌          |                 ✅
Install packages in project directory / specified folder         |                 ✅               |               ✅              |            ❌          |                 ✅
Install specific package version                                 |                 ✅               |               ✅              |            ✅          |                 ✅
Install multiple package versions                                |                 ✅               |               ❌              |            ❌          |                 ❌
Update outdated packages                                         |                 ❌               |               ✅              |            ✅          |                 ✅
Uninstall packages                                               |                 ✅               |               ✅              |            ✅          |                 ✅
Uninstall packages and unused dependencies                       |                 ❌               |               ❌              |            ❌          |                 ✅

❔ unknown  ✅ supported  ❌ not supported

## Project Status

- **LuaDist**: the project was archived on GitHub in November 2020 and is no longer maintained.
- **uLua**: the distribution still works, but its packages have not been updated since early 2020.
