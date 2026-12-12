const storageKey = (uid) => `pg_gh_username_${uid}`;

export function saveGithubUsername(uid, username) {
  if (!uid || !username) return;
  try {
    localStorage.setItem(storageKey(uid), username);
  } catch {
    /* storage unavailable */
  }
}

/** The user's real GitHub username (never guessed from email / display name). */
export function getGithubUsername(user) {
  if (!user) return '';
  try {
    const saved = localStorage.getItem(storageKey(user.uid));
    if (saved) return saved;
  } catch {
    /* ignore */
  }
  return user.reloadUserInfo?.screenName || '';
}

/** Friendly name for the UI. */
export function getDisplayName(user) {
  if (!user) return '';
  return (
    getGithubUsername(user) ||
    user.displayName ||
    user.email?.split('@')[0] ||
    'Developer'
  );
}
