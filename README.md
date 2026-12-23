<div align="center">

# gg

**Commit, push and get Git help without leaving your terminal.**

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A520-339933?logo=nodedotjs&logoColor=white)
![Dependencies](https://img.shields.io/badge/runtime_dependencies-0-brightgreen)
![Providers](https://img.shields.io/badge/AI_providers-5-8A2BE2)

</div>

## Features

- AI commit messages with retry, edit and push
- Secret warnings for risky file names and common key formats
- Git chat that asks before running anything that isn't read-only
- Branch naming, PR drafts, safe undo and a setup check
- Automatic retries when a provider is busy

## Quick start

```sh
npm install && npm run build && npm link
```

If `npm link` fails with `EACCES`, run `npm config set prefix ~/.local`, add `~/.local/bin` to your `PATH`, and retry.

Set the key for your provider (fish shown; use `export` in bash or zsh):

```fish
set -Ux GEMINI_API_KEY your-key
gg doctor
gg
```

## Commands

| Command | What it does |
| --- | --- |
| `gg` | Interactive menu |
| `gg c [--no-push]` | Commit staged files (or everything) and push |
| `gg ask [question]` | One question, or a chat |
| `gg branch [purpose]` | Suggest and create a branch |
| `gg pr` | Draft a PR title and description |
| `gg undo` | Undo the last commit, keeping changes |
| `gg doctor` | Test the provider connection |
| `gg config [key value]` | `provider`, `model`, `style`, `push` |

## Providers

| Provider | Key variable | Default model |
| --- | --- | --- |
| `gemini` | `GEMINI_API_KEY` | `gemini-3.8-flash` |
| `openai` | `OPENAI_API_KEY` | `gpt-6-luna` |
| `anthropic` | `ANTHROPIC_API_KEY` | `claude-haiku-5-5` |
| `openrouter` | `OPENROUTER_API_KEY` | `google/gemini-3.8-flash` |
| `ollama` | none (local) | `llama3.2` (pull it first) |

```sh
gg config provider ollama
gg config model llama3.2
```

## Privacy

Diffs, commit history and questions go to your chosen provider. With `ollama` on the default local address they stay on your machine. The secret check catches common patterns only, so review what you commit.

## Install with pacman (Arch, CachyOS)

Remove an `npm link` copy first (`npm unlink -g gg-git-helper`), then:

```sh
cd packaging
makepkg -si
```

The package does not update when you edit the code. Rebuild with `makepkg -sif`. Uninstall with `sudo pacman -R gg-git-helper`.

## Troubleshooting

Common errors come with a hint on what to try next.

| Problem | Fix |
| --- | --- |
| Not a Git repository | Go to your project folder, or run `git init` |
| API key rejected | Check the key variable for your provider |
| Model not found | `gg config model <id>` |
| Provider busy or rate limited | Wait, or switch with `gg config provider <name>` |
| `uv_cwd` or "unable to read current working directory" | Your shell is in a deleted folder; `cd` to the project again |

## Development

```sh
npm install
npm run build
```

GitHub Actions runs the same build on every push and pull request.