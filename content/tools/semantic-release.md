---
license: MIT
language: JavaScript
---

## Features
- Version from commits: `fix:` is a patch, `feat:` a minor and a `BREAKING CHANGE:` footer a major (Angular convention by default).
- Release notes: Generated from the same commits.
- Full pipeline: Verify, find the last release from git tags, analyse commits, write notes, tag, prepare and publish.
- Channels: Prerelease branches such as `beta` and `next` publish to their own npm dist-tags.
- npm provenance: Signed attestations when publishing from GitHub Actions.
- Plugins and shared configs: GitHub and GitLab releases, changelog files, and support for other languages and package managers.

## Strengths
- Removes the human from releasing, so every merge to main gets a correct version and notes.
- Enforces Semantic Versioning, which your users rely on.
- Mature and battle-tested over many years, with a big plugin ecosystem.
- Works with any CI that can store credentials securely.

## Watch out for
- Depends on disciplined commit messages; a sloppy `feat:` ships a minor release.
- Designed for CI only; running it locally is awkward by design.
- Monorepos need extra plugins or a different tool.
- Needs a token with publish rights in CI; scope it tightly.

## Alternatives
- release-please: Google's tool that opens a release PR you merge, instead of releasing on every push.
- Changesets: Contributors write change files by hand; popular for monorepos.
- git-cliff: Just generates changelogs from commits.

## In depth
### Set it up

```bash
npm install --save-dev semantic-release
```

### GitHub Actions job

```yaml
release:
  runs-on: ubuntu-latest
  permissions:
    contents: write
    id-token: write   # for npm provenance
  steps:
    - uses: actions/checkout@v4
      with: { fetch-depth: 0 }
    - uses: actions/setup-node@v4
      with: { node-version: lts/* }
    - run: npm ci
    - run: npx semantic-release
      env:
        GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### Good to know
- Add commitlint with a commit-msg hook (Lefthook works well) so bad messages never reach main.
- The core engine is now published separately as `@semantic-release/core`.
