import { describe, it, expect } from 'vitest';
import { getGithubUsername, getDisplayName } from '../utils/githubUsername';

describe('getGithubUsername', () => {
  it('never guesses from email or display name', () => {
    const user = { uid: 'x', displayName: 'Ahmed', email: 'ahmed@gmail.com' };
    expect(getGithubUsername(user)).toBe('');
  });

  it('uses Firebase screenName when present', () => {
    expect(getGithubUsername({ uid: 'x', reloadUserInfo: { screenName: 'octocat' } })).toBe('octocat');
  });
});

describe('getDisplayName', () => {
  it('falls back to email prefix', () => {
    expect(getDisplayName({ uid: 'x', email: 'sara@dev.io' })).toBe('sara');
  });
});
