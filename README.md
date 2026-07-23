# Visionary CLI

Command line tools for AI-assisted writing workflows, content publishing, and Visionary article management.

## Install

```bash
npm install -g visionary-cli
```

After installation, run the CLI from any directory:

```bash
visionary --help
visionary auth login --username <username> --password <password>
visionary draft create --title <title> --content-file <path> --summary <text> --tags <a,b>
visionary draft publish --id <id> --confirm
```

The `visionary-cli` command is also available as an alias.

## Development Install

When developing locally, link the package instead of installing it from npm:

```bash
npm link
```

## Configuration

The CLI reads auth and target site values from these sources, in priority order:

1. Command options such as `--base-url`, `--token`, and `--cookie`
2. Environment variables: `VISIONARY_BASE_URL`, `VISIONARY_TOKEN`, `VISIONARY_COOKIE`
3. Saved config at `~/.visionary-cli/config.json`
4. Default service: `https://visionaryblog.cn`

Run `visionary auth login ...` to save the token and base URL locally.
