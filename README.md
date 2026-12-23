# gg
    npm install && npm run build && npm link
    export GEMINI_API_KEY=your-key      # fish: set -Ux GEMINI_API_KEY your-key

- `gg c` commits what you staged (or everything if nothing is staged), then pushes. `--no-push` skips the push.
- `gg ask "undo my last commit but keep the changes"`
- `gg config style conventional|plain|repo`

Your diff (first 30,000 characters) is sent to Google. The secret check looks at file names only, not contents.
