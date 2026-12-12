/** How many projects each template shows before the "Show all" button. */
export const PROJECTS_PREVIEW = 6;

/** Make a user-entered website value a valid absolute URL ("example.com" -> "https://example.com"). */
export function externalUrl(value) {
  if (!value) return '';
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

/** The text shown as the developer's intro: AI/user summary first, then the GitHub bio. */
export function introText(developer) {
  return developer.summary || developer.bio || '';
}
