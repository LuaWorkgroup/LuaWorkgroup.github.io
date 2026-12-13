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
Install multiple package versions                                |                 ✅               |               ❌              |            ❌          |                 ✅
Install packages from Git URL or local folder                    |                 ✅               |               ✅              |            ❌          |                 ✅
Install all dependencies from project file                       |                 ✅               |               ❌              |            ❌          |                 ✅
Lock file for reproducible installs                              |                 ✅               |               ❌              |            ❌          |                 ✅
Build C modules from source                                      |                 ✅               |               ✅              |            ❌          |                 ✅
Support multiple Lua versions (5.1 - 5.4, LuaJIT)                |                 ✅               |               ✅              |            ❌          |                 ✅
Support Lua 5.5                                                  |                 ✅               |               ❌              |            ❌          |                 ✅
Update outdated packages                                         |                 ❌               |               ✅              |            ✅          |                 ✅
Uninstall packages                                               |                 ✅               |               ✅              |            ✅          |                 ✅
Uninstall packages and unused dependencies                       |                 ❌               |               ❌              |            ❌          |                 ✅
Publish/upload packages                                          |                 ✅               |               ✅              |            ❌          |                 ✅

❔ unknown  ✅ supported  ❌ not supported

## Project Status

- **LuaDist**: the project was archived on GitHub in November 2020 and is no longer maintained.
- **uLua**: the distribution still works, but its packages have not been updated since early 2020.

## Package Files

Both examples describe the same project: a package `myproject` that needs Lua 5.1 or newer, depends on Penlight and uses Busted for testing.

### LuaRocks

A rockspec file, named `<package>-<version>-<revision>.rockspec` (here `myproject-0.1.0-1.rockspec`).
Install the dependencies with `luarocks install --only-deps myproject-0.1.0-1.rockspec`, install the package from the project folder with `luarocks make`,
and publish it with `luarocks upload myproject-0.1.0-1.rockspec`.

```lua
rockspec_format = "3.0"
package = "myproject"
version = "0.1.0-1"

source = {
   url = "git+https://github.com/user/myproject.git",
   tag = "v0.1.0",
}

description = {
   summary = "A short description",
   detailed = "A longer description of the project.",
   homepage = "https://github.com/user/myproject",
   license = "MIT",
   maintainer = "Your Name",
   labels = { "cli", "utility" },
}

dependencies = {
   "lua >= 5.1",
   "penlight >= 1.14",
}

test_dependencies = {
   "busted >= 2.0",
}

build = {
   type = "builtin",
   modules = {
      myproject = "src/myproject.lua",
   },
}
```

### Lux

A `lux.toml` file in the project folder. `lx new` creates it, `lx add <package>` adds dependencies,
`lx sync` installs them (and writes the lock file `lux.lock`), and `lx upload` generates a rockspec and publishes it to LuaRocks.

```toml
package = "myproject"
version = "0.1.0"
lua = ">=5.1"

[description]
summary = "A short description"
maintainer = "Your Name"
labels = [ "cli", "utility" ]
license = "MIT"

# Needed for publishing with `lx upload`
# [source]
# url = "https://github.com/user/$(PACKAGE)/archive/refs/tags/v$(VERSION).zip"

[dependencies]
penlight = ">=1.14"

[test_dependencies]
busted = ">=2.0"

[run]
args = [ "src/main.lua" ]

[build]
type = "builtin"
```
