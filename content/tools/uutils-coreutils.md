---
license: MIT
language: Rust
---

## Features
- All the utilities: Every GNU coreutils program has a Rust version: ls, cp, mv, cat, sort, date, du and the rest.
- GNU-compatible: Aims to match GNU's output and exit codes exactly, and treats any difference as a bug.
- Cross-platform: Linux, macOS, the BSDs, Windows and WASI.
- Clearer errors: Compiler-style diagnostics in a terminal, plain GNU-style messages in scripts and pipes.
- Multicall or separate: One `coreutils` binary, BusyBox-style, or one binary per utility.
- Extras: A few useful extensions, such as `--progress`.

## Strengths
- Now the default coreutils on Ubuntu (since 25.10), so it's well tested in real use.
- Passes about 97% of the GNU test suite as of 0.13.0.
- Gives you GNU behaviour on macOS and Windows, which helps when scripts must run everywhere.
- MIT-licensed, unlike GNU's GPL.

## Watch out for
- A few options are still missing or behave differently from GNU.
- If the `-gnu` release build won't run on an older Linux, use the `-musl` build.
- Windows support is a goal rather than a guarantee for every utility.
- For bug reports, the project asks you to try the latest-commit build first.

## Alternatives
- GNU coreutils: The original; `brew install coreutils` gives you g-prefixed GNU tools on a Mac.
- BusyBox: A tiny multicall set for embedded systems and minimal containers.
- Modern replacements: bat, fd, ripgrep and eza replace individual tools with friendlier but non-compatible versions.

## In depth
### Install

```bash
cargo install coreutils --locked
coreutils ls -la
```

Prebuilt binaries for each platform are on the Releases page.

### Build from source

```bash
git clone https://github.com/uutils/coreutils
cd coreutils
cargo build --release
# or with make, to install separate binaries:
make PROFILE=release
sudo -E make install
```

### Good to know
- There's a WebAssembly playground on uutils.org if you want to try it without installing.
- Build with the `openssl` feature for faster checksum utilities.
