import { When } from '@cucumber/cucumber';
import type { ApiWorld } from '../support/world';

When('I run the {string} operation', async function (this: ApiWorld, name: string) {
  await this.runOperation(name);
});

When(
  'I run the {string} operation with variables:',
  async function (this: ApiWorld, name: string, json: string) {
    await this.runOperation(name, JSON.parse(json) as Record<string, unknown>);
  },
);
