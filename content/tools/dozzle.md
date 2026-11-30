---
license: MIT
language: Go
---

## Features
- Live logs: Real-time log streaming for every container in the browser.
- Search: Fuzzy search for container names, regex search in logs, and SQL queries over log lines.
- Split screen: Watch several containers side by side.
- Stats: Live CPU and memory per container.
- Multi-host: Agent mode lets one UI cover several Docker hosts.
- Swarm and Kubernetes: Supports Swarm mode and Kubernetes as well as plain Docker.
- Authentication: Built-in users or forward-proxy auth (Authelia, Authentik and others).

## Strengths
- Tiny: about 7 MB compressed, built `FROM scratch`.
- Stores nothing, so there's no database, retention or disk usage to manage.
- Takes one `docker run` to set up.
- Very actively maintained, with frequent releases.

## Watch out for
- It's for live viewing: there's no long-term storage or offline search of old logs.
- Mounting the Docker socket gives it root-equivalent access; turn on authentication if it's reachable from outside.
- Don't expose it publicly without auth; logs often contain secrets.
- Use a pinned version tag in production rather than `latest`.

## Alternatives
- lazydocker: The same visibility in a terminal UI.
- Grafana Loki or the ELK stack: For storing and searching logs over time.
- Portainer: A broader Docker management UI that also shows logs.

## In depth
### Run it

```bash
docker run -d --name dozzle -p 8080:8080 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v dozzle_data:/data amir20/dozzle:latest
```

### Docker Compose

```yaml
services:
  dozzle:
    image: amir20/dozzle:latest
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - dozzle_data:/data
    ports:
      - 8080:8080
volumes:
  dozzle_data:
```

### Good to know
- Use the `alpine` tag if your platform needs a shell inside the container.
- The same author makes `dtop`, a top-style monitor that links straight to Dozzle's log views.
