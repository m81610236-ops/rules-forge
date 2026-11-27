# Rules Forge

Focused, reviewable project instructions for AI coding agents. Choose from 52 domain-specific templates, combine them, preview the result, and install locally without an API key or third-party dependencies.

## Quick start

Requires Node.js 20+. From this repository:

```sh
npm test
node bin/cli.js list
node bin/cli.js init --template python,pytest --agent claude,codex --dry-run
node bin/cli.js init --template python,pytest --agent claude,codex --dir /path/to/project
```

The target directory must already exist. For a global local installation, run `npm install -g .`, then use `rules-forge` instead of `node bin/cli.js`. The package has not been published to npm.

| Agent | Project file |
| --- | --- |
| Claude Code | `CLAUDE.md` |
| Codex | `AGENTS.md` |
| OpenCode | `AGENTS.md` |
| Cursor | `.cursor/rules/forge.mdc` |

Codex and OpenCode share a target file. Existing files are never overwritten; merge manually after reviewing a dry run. The installer preflights targets, but a disk or permission failure during writing may leave a partial installation. Agent instruction discovery depends on the installed agent version and configuration. These templates are recommendations, not security controls or guaranteed agent behavior.

## Local web interface

Run `npm run web` and open http://127.0.0.1:4173. Search templates, choose an agent, preview, copy or download the result. The browser does not write into your repository; place the downloaded file at the displayed path. The server binds to loopback only.

## Contributing

We welcome focused domain templates, bug reports and tests. See [CONTRIBUTING.md](CONTRIBUTING.md). Please do not submit credentials, proprietary prompts or generated filler.

## License

MIT. This independent project is not affiliated with any supported agent vendor.
