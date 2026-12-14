import { request, type APIRequestContext } from 'playwright';
import type { GraphQLBody, GraphQLResult, Variables } from './types';

export interface GraphQLClientOptions {
  baseURL: string;
  /** Path of the GraphQL endpoint, e.g. "/api". */
  graphqlPath: string;
  requestTimeoutMs: number;
}

/**
 * Thin GraphQL client over Playwright's APIRequestContext.
 * The query is a static document; every dynamic value must travel in
 * `variables` (never concatenated into the query string).
 */
export class GraphQLClient {
  private constructor(
    private readonly context: APIRequestContext,
    private readonly graphqlPath: string,
  ) {}

  static async create(options: GraphQLClientOptions): Promise<GraphQLClient> {
    const context = await request.newContext({
      baseURL: options.baseURL,
      timeout: options.requestTimeoutMs,
      extraHTTPHeaders: { 'Content-Type': 'application/json', Accept: 'application/json' },
    });
    return new GraphQLClient(context, options.graphqlPath);
  }

  async execute(query: string, variables?: Variables): Promise<GraphQLResult> {
    const response = await this.context.post(this.graphqlPath, {
      data: variables === undefined ? { query } : { query, variables },
    });
    return { status: response.status(), body: (await response.json()) as GraphQLBody };
  }

  async dispose(): Promise<void> {
    await this.context.dispose();
  }
}
