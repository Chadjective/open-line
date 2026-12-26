// annotate.mjs — log a problem so it is visible on the GitHub Actions run page,
// not just buried in the step log. Plain console output everywhere else.

export function annotate(level, message) {
  const text = String(message).replace(/\s+/g, ' ').trim();
  if (process.env.GITHUB_ACTIONS) console.log(`::${level}::${text}`);
  else console[level === 'error' ? 'error' : 'warn'](`  ${text}`);
}
