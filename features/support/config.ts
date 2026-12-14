/** Runtime configuration. Every value can be overridden by an environment variable. */
export const config = {
  baseURL: process.env.GRAPHQL_BASE_URL ?? 'https://graphqlzero.almansi.me',
  graphqlPath: process.env.GRAPHQL_PATH ?? '/api',
  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS ?? 30_000),
} as const;
