---
license: MIT
language: Go
---

## Features
- One screen: Containers, compose services, images, volumes and networks in panels.
- Live logs: Stream logs for the selected container or service.
- Stats graphs: CPU and memory usage over time, with configurable graphs.
- Quick actions: Restart, stop, remove, rebuild, attach or open a shell with a keypress.
- Compose aware: Groups containers by compose project and runs compose commands.
- Prune: Clean up unused images, containers and volumes.
- Custom commands: Add your own commands to the menus in the config file.

## Strengths
- Much faster than chaining `docker ps`, `docker logs` and `docker stats`.
- Works over SSH on any server with Docker; nothing to install on the host besides the binary.
- Same keyboard style as lazygit, from the same author.
- Single binary with no daemon or web server.

## Watch out for
- It's a viewer and quick-action tool, not a full management platform; there's no multi-host view.
- Releases are infrequent, though it's stable and widely used.
- Default keybindings take a few minutes to learn; press `?` for help.
- Needs access to the Docker socket, which is root-equivalent.

## Alternatives
- Dozzle: A browser-based log viewer for many containers at once.
- Portainer: A full web UI for managing Docker and Kubernetes.
- k9s: The same idea for Kubernetes clusters.
- ctop or dtop: Lightweight top-style container monitors.

## In depth
### Install

```bash
brew install lazydocker
scoop install lazydocker
go install github.com/jesseduffield/lazydocker@latest
# or run it in Docker:
docker run --rm -it -v /var/run/docker.sock:/var/run/docker.sock lazyteam/lazydocker
```

### Keys worth knowing
- `[` and `]` switch tabs (logs, stats, config, env).
- `r` restarts, `s` stops, `d` removes, `E` opens a shell in the container.
- `m` views logs, `b` opens bulk commands, `x` opens the menu.

### Good to know
- Add `alias lzd='lazydocker'` to your shell config.
- The config file is in `~/.config/lazydocker/config.yml` on Linux; `lazydocker --config` shows where.
