const HINTS: [RegExp, string][] = [
  [/ENOENT.*git|spawnSync git/i, "Git is not installed. Get it from https://git-scm.com/downloads"],
  [/not a git repository/i, "Not a Git repository. Go to your project folder, or run git init."],
  [/does not have any commits|unknown revision|bad revision/i, "There are no commits to compare yet. Make one with gg c."],
  [/git push/i, "The push failed; your commit is saved. Read Git's message above, then try git push."],
  [/git commit/i, "The commit failed. Read Git's message above (check user.name, user.email and hooks)."],
  [/git switch/i, "Could not create the branch. It may already exist."],
  [/ (401|403):/, "The API key was rejected. Check the key for your provider."],
  [/ 404:/, "Model not found. Try: gg config model <id>"],
  [/ (429|503|529):/, "The provider is busy or you hit a limit. Wait a moment, or switch with gg config."],
  [/timeout|aborted/i, "The request took too long. Check your connection and try again."],
  [/fetch failed/i, "Could not reach the provider. Check your connection (for Ollama: is it running?)."],
];

export function explain(error: unknown) {
  const message = (error as Error).message;
  const hint = HINTS.find(([pattern]) => pattern.test(message))?.[1];
  return hint && !message.includes(hint) ? `${hint}\n  Details: ${message.split("\n")[0].slice(0, 200)}` : message;
}
