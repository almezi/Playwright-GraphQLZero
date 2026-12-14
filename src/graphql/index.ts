import * as invalid from './invalid';
import * as posts from './posts';
import * as todos from './todos';
import * as users from './users';

/**
 * Registry of named operations. Feature files refer to documents by export name,
 * e.g. `I run the "GetUser" operation`. Add new documents to a resource file.
 */
export const operations: Readonly<Record<string, string>> = {
  ...users,
  ...posts,
  ...todos,
  ...invalid,
};

export function getOperation(name: string): string {
  const query = operations[name];
  if (!query) {
    const known = Object.keys(operations).join(', ');
    throw new Error(`Unknown operation "${name}". Known operations: ${known}`);
  }
  return query;
}
