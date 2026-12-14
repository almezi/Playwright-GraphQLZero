import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { GraphQLClient } from '../../src/client/graphql-client';
import type { GraphQLResult, Variables } from '../../src/client/types';
import { getOperation } from '../../src/graphql';

/** Per-scenario state: one GraphQL client and the last response. */
export class ApiWorld extends World {
  client!: GraphQLClient;
  private result?: GraphQLResult;

  async runOperation(name: string, variables?: Variables): Promise<void> {
    this.result = await this.client.execute(getOperation(name), variables);
  }

  /** The last result; fails loudly if no operation has run yet. */
  get last(): GraphQLResult {
    if (!this.result) throw new Error('No operation has been run yet.');
    return this.result;
  }
}

setWorldConstructor(ApiWorld);
