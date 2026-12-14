import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { ApiWorld } from '../support/world';

// Assertions on the GraphQL response envelope: HTTP status, `errors`, `data`.

Then('the HTTP status is {int}', function (this: ApiWorld, status: number) {
  expect(this.last.status).toBe(status);
});

Then('the response has no errors', function (this: ApiWorld) {
  expect(this.last.body.errors).toBeUndefined();
});

Then('the response has no data', function (this: ApiWorld) {
  expect(this.last.body.data).toBeUndefined();
});

Then('the first error has code {string}', function (this: ApiWorld, code: string) {
  expect(this.last.body.errors?.[0]?.extensions?.code).toBe(code);
});

Then('the first error message contains {string}', function (this: ApiWorld, text: string) {
  expect(this.last.body.errors?.[0]?.message).toContain(text);
});
