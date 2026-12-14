/** Tag vocabulary. Keep in sync with the table in AGENTS.md. */

/** Every scenario needs at least one of these. */
export const TYPE_TAGS = ['@sanity', '@integration', '@negative'] as const;

export const KNOWN_TAGS: ReadonlySet<string> = new Set([
  ...TYPE_TAGS,
  '@regression',
  '@query',
  '@mutation',
  '@users',
  '@posts',
  '@todos',
  '@graphql',
]);

/** Returns a problem description, or undefined if the tags are valid. */
export function validateTags(tags: readonly string[]): string | undefined {
  const unknown = tags.filter((tag) => !KNOWN_TAGS.has(tag));
  if (unknown.length > 0) return `Unknown tag(s): ${unknown.join(', ')}`;
  if (!tags.some((tag) => (TYPE_TAGS as readonly string[]).includes(tag))) {
    return `Scenario needs one of ${TYPE_TAGS.join(', ')}`;
  }
  return undefined;
}
