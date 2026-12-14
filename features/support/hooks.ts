import { After, Before } from '@cucumber/cucumber';
import { GraphQLClient } from '../../src/client/graphql-client';
import { config } from './config';
import { validateTags } from './tags';
import type { ApiWorld } from './world';

// Guardrail: every scenario needs a test-type tag and only known tags.
Before(function (this: ApiWorld, { pickle }) {
  const problem = validateTags(pickle.tags.map((tag) => tag.name));
  if (problem) throw new Error(problem);
});

Before(async function (this: ApiWorld) {
  this.client = await GraphQLClient.create(config);
});

After(async function (this: ApiWorld) {
  // `client` is unset if an earlier Before hook failed.
  await (this.client as GraphQLClient | undefined)?.dispose();
});
