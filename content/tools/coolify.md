---
license: Apache-2.0
language: PHP
---

## Features
- Git-push deploys: From GitHub, GitLab, Bitbucket, Gitea or a Docker image, built with Railpack, a Dockerfile or Compose.
- Previews and rollbacks: Pull-request preview deployments, webhooks, rolling updates and one-click rollbacks.
- Databases and services: Postgres, MongoDB, Redis and more, plus 360+ one-click services.
- Networking: Reverse proxy with automatic HTTPS, custom domains and isolated Docker networks.
- Servers: Manage any number of servers over SSH, or provision new ones from hosting providers.
- Operations: Metrics, logs, a web terminal, health checks, scheduled backups, secrets and notifications.
- Automation: Teams with access control, a REST API, a CLI and an MCP server.

## Strengths
- Runs on anything you can SSH into: a VPS, bare metal, a Raspberry Pi or an old laptop.
- No lock-in: config lives on your servers and running apps keep working if you remove Coolify.
- Nothing is behind a paywall in the self-hosted version.
- One install script, and a large, active community.

## Watch out for
- You're now running your own platform: OS updates, server security and backups are your job.
- The install script runs as root and sets up Docker; read it first on a server that already has other work on it.
- One Coolify instance managing everything is a single point of failure for deployments (not for running apps).
- Big upgrades occasionally need care; read the release notes before updating.

## Alternatives
- Dokploy: A similar self-hosted PaaS with a smaller feature set.
- Kamal: Basecamp's deploy tool; config files and the CLI instead of a UI.
- CapRover: An older, simpler self-hosted PaaS.

## In depth
### Install

```bash
# on a fresh Linux server, as root:
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash
```

Then open `http://<server-ip>:8000` and create the admin account straight away.

### Good to know
- Check server requirements in the installation guide before you start.
- Coolify Cloud (app.coolify.io) runs the control panel for you while your apps stay on your own servers.
