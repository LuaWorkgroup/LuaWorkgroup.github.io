[← Back to start page](../index.md)

# Lua Package Manager Comparison

<style>
.tip { position: relative; cursor: help; outline: none; }
.tip::after {
  content: attr(data-tip);
  position: absolute; bottom: 130%; right: 0; z-index: 10;
  width: max-content; max-width: 18em; white-space: normal; text-align: left;
  padding: 0.4em 0.7em; border: 1px solid #555; border-radius: 4px;
  background: #1a1a1a; color: #eee; font-size: 0.8em; line-height: 1.4;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.15s;
}
.tip:hover::after, .tip:focus::after { opacity: 1; visibility: visible; }
</style>

## Feature Overview

❔ unknown  ✅ supported  ⚠️ supported, with a caveat  ❌ not supported<br/>
Hover over the icons for more information.

Feature                                                          | [LuaRocks](https://luarocks.org) | [Lux](https://lux.lumen-labs.org)
-----------------------------------------------------------------|:--------------------------------:|:--------------------------------:
Search packages                                                   | <span class="tip" tabindex="0" data-tip="luarocks search &lt;rock&gt;">✅</span>                                                   | <span class="tip" tabindex="0" data-tip="lx search &lt;pkg&gt;">✅</span>
Print list of available packages                                  | <span class="tip" tabindex="0" data-tip="luarocks search --all">✅</span>                                                          | <span class="tip" tabindex="0" data-tip="lx search --no-prompt">✅</span>
Print list of explicitly installed packages (without dependencies) | <span class="tip" tabindex="0" data-tip="luarocks list always includes dependencies">❌</span>                                     | <span class="tip" tabindex="0" data-tip="lx list --removable">✅</span>
Print list of all installed packages including dependencies       | <span class="tip" tabindex="0" data-tip="luarocks list (dependencies included)">✅</span>                                          | <span class="tip" tabindex="0" data-tip="lx list (dependencies included)">✅</span>
Print list of outdated packages                                   | <span class="tip" tabindex="0" data-tip="luarocks list --outdated">✅</span>                                                       | <span class="tip" tabindex="0" data-tip="lx outdated">✅</span>
Print package info<br/>– before installing the package<br/>– version<br/>– author<br/>– description<br/>– license<br/>– homepage<br/>– release date<br/>– dependencies<br/>– modules (names for require) | &nbsp;<br/><span class="tip" tabindex="0" data-tip="luarocks show only works for installed packages">❌</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span><br/><span class="tip" tabindex="0" data-tip="luarocks show does not print the author">❌</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span><br/><span class="tip" tabindex="0" data-tip="luarocks show does not print the release date">❌</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span><br/><span class="tip" tabindex="0" data-tip="luarocks show &lt;rock&gt; (installed packages only)">✅</span> | &nbsp;<br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt; (no need to install it first)">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt;">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt;">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt;">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt;">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info does not print the homepage">❌</span><br/><span class="tip" tabindex="0" data-tip="lx info does not print the release date">❌</span><br/><span class="tip" tabindex="0" data-tip="lx info &lt;pkg&gt;">✅</span><br/><span class="tip" tabindex="0" data-tip="lx info does not print the modules">❌</span>
Install packages system wide                                      | <span class="tip" tabindex="0" data-tip="luarocks install &lt;rock&gt; (default system tree). Usually needs root: be careful, packages are not audited and can run code during installation">⚠️</span> | <span class="tip" tabindex="0" data-tip="By design: Lux discourages running as root. Installs per user, or into a folder given with --tree">❌</span>
Install packages in user space                                    | <span class="tip" tabindex="0" data-tip="luarocks install --local &lt;rock&gt;">✅</span>                                          | <span class="tip" tabindex="0" data-tip="lx install &lt;pkg&gt; (user install tree)">✅</span>
Install packages in project directory                             | <span class="tip" tabindex="0" data-tip="luarocks init, then ./luarocks install &lt;rock&gt;">✅</span>                            | <span class="tip" tabindex="0" data-tip="lx add &lt;pkg&gt;, or lx sync to install everything in lux.toml">✅</span>
Install packages in any specified folder                          | <span class="tip" tabindex="0" data-tip="luarocks install --tree DIR &lt;rock&gt;">✅</span>                                       | <span class="tip" tabindex="0" data-tip="lx install &lt;pkg&gt; --tree DIR">✅</span>
Install specific package version                                  | <span class="tip" tabindex="0" data-tip="luarocks install &lt;rock&gt; VERSION">✅</span>                                          | <span class="tip" tabindex="0" data-tip="lx install &lt;pkg&gt; with a version or version constraint">✅</span>
Install multiple package versions                                 | <span class="tip" tabindex="0" data-tip="luarocks install --keep &lt;rock&gt; VERSION">✅</span>                                   | <span class="tip" tabindex="0" data-tip="Versioned install tree; lux.loader picks the right version at runtime">✅</span>
Install packages from Git URL or local folder                     | <span class="tip" tabindex="0" data-tip="luarocks make in a local folder, or a rockspec with a git+https source">✅</span>         | <span class="tip" tabindex="0" data-tip="Git and local dependencies in lux.toml">✅</span>
Install all dependencies from project file                        | <span class="tip" tabindex="0" data-tip="luarocks install --only-deps ROCKSPEC">✅</span>                                          | <span class="tip" tabindex="0" data-tip="lx sync (reads lux.toml)">✅</span>
Lock file for reproducible installs                               | <span class="tip" tabindex="0" data-tip="luarocks build --pin writes luarocks.lock (versions only, no integrity checks)">✅</span> | <span class="tip" tabindex="0" data-tip="lux.lock with integrity checks">✅</span>
Build C modules from source                                       | <span class="tip" tabindex="0" data-tip="Rockspec build types: builtin, make, cmake, command">✅</span>                            | <span class="tip" tabindex="0" data-tip="lx build; builtin, make, cmake, rust-mlua, treesitter-parser and more">✅</span>
Support multiple Lua versions (5.1 - 5.5, LuaJIT)                 | <span class="tip" tabindex="0" data-tip="luarocks --lua-version 5.x ...">✅</span>                                                 | <span class="tip" tabindex="0" data-tip="Installs the matching Lua headers automatically">✅</span>
Update outdated packages                                          | <span class="tip" tabindex="0" data-tip="No update command: reinstall with luarocks install">❌</span>                             | <span class="tip" tabindex="0" data-tip="lx update">✅</span>
Uninstall packages                                                | <span class="tip" tabindex="0" data-tip="luarocks remove &lt;rock&gt;">✅</span>                                                   | <span class="tip" tabindex="0" data-tip="lx uninstall &lt;pkg&gt;">✅</span>
Uninstall packages and unused dependencies                        | <span class="tip" tabindex="0" data-tip="luarocks remove keeps the dependencies">❌</span>                                         | <span class="tip" tabindex="0" data-tip="lx uninstall also removes dependencies nothing else needs">✅</span>
Publish/upload packages                                           | <span class="tip" tabindex="0" data-tip="luarocks upload ROCKSPEC">✅</span>                                                       | <span class="tip" tabindex="0" data-tip="lx upload (generates the rockspec for you)">✅</span>

## Deprecated Package Managers

- **[LuaDist](https://github.com/LuaDist)**: the project was archived on GitHub in November 2020 and is no longer maintained.
- **[uLua](http://ulua.io)**: the distribution still works, but its packages have not been updated since early 2020.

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
