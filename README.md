<div align="center">

# 🚀 gg

**Stop naming commits. Start shipping.**

A friendly AI Git helper for your terminal.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A520-339933?logo=nodedotjs&logoColor=white)
![Dependencies](https://img.shields.io/badge/runtime_dependencies-0-brightgreen)
![Providers](https://img.shields.io/badge/AI_providers-5-8A2BE2)
![License](https://img.shields.io/badge/license-MIT-blue)

</div>

## 💡 Why pick gg?

- **Your AI, your choice.** Gemini, OpenAI, Anthropic, OpenRouter or local Ollama.
- **You stay in control.** See each commit message before it's used, and confirm any command that isn't read-only.
- **Lightweight.** No runtime npm packages.
- **Beginner friendly.** A menu, a chat and plain-language error hints.

## ✨ Features

| | Feature | Command |
| --- | --- | --- |
| 📝 | AI commit messages with edit and retry, then push | `gg c` |
| 💬 | Ask Git questions | `gg ask` |
| 🌿 | Branch name suggestions | `gg branch` |
| 🔀 | Pull request drafts | `gg pr` |
| ↩️ | Undo the last commit, keep your changes | `gg undo` |
| 🩺 | Test your setup | `gg doctor` |
| 🔐 | Warnings for common secret files and key formats | built into `gg c` |

## 📦 Install

Works on Windows, macOS and Linux. You need [Node.js 20+](https://nodejs.org) and [Git](https://git-scm.com/downloads).

```sh
git clone https://github.com/YOUR_USERNAME/gg.git
cd gg
npm install
npm install -g .
```

Replace `YOUR_USERNAME` with the repository owner.

**Permission error (`EACCES`) on macOS or Linux?** Don't use `sudo`. Run `npm config set prefix ~/.local`, add `~/.local/bin` to your `PATH`, and retry.

**Blocked script on Windows PowerShell?** Use `gg.cmd` instead of `gg`, or run it from Command Prompt.

## 🔑 Set your API key

| Shell | Command |
| --- | --- |
| bash, zsh | `export GEMINI_API_KEY=your-key` (add to `~/.bashrc` or `~/.zshrc` to keep it) |
| fish | `set -Ux GEMINI_API_KEY your-key` |
| PowerShell | `setx GEMINI_API_KEY "your-key"`, then open a new terminal |

Then run `gg doctor`, and `gg` to open the menu. For other providers, see below.

## 🔄 Update

```sh
git pull
npm install
npm install -g .
```

To uninstall: `npm uninstall -g gg-git-helper`.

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

## Optional: pacman package (Arch, CachyOS)

Uninstall any npm copy first (`npm uninstall -g gg-git-helper`), then:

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

GitHub Actions builds on Windows, macOS and Linux on every push and pull request.

## ⭐ Like it? Give it a star

If `gg` saved you from writing another "fix stuff" commit, a star helps others find it and tells me to keep improving it.

- ⭐ **Star** the repo
- 🐛 **Open an issue** with bugs or ideas
- 🤝 **Send a pull request**

## 📄 License

[MIT](LICENSE)
