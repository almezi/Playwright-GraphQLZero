import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { valueAt } from '../../src/utils/path';
import type { ApiWorld } from '../support/world';

// Assertions on `data`, addressed by dotted path such as "user.posts.data".

function dataAt(world: ApiWorld, path: string): unknown {
  return valueAt(world.last.body.data, path);
}

function listAt(world: ApiWorld, path: string): unknown[] {
  const value = dataAt(world, path);
  expect(Array.isArray(value), `"${path}" should be a list`).toBe(true);
  return value as unknown[];
}

Then('{string} equals {string}', function (this: ApiWorld, path: string, expected: string) {
  expect(dataAt(this, path)).toBe(expected);
});

Then('{string} is not empty', function (this: ApiWorld, path: string) {
  expect(dataAt(this, path)).toBeTruthy();
});

Then('{string} is null', function (this: ApiWorld, path: string) {
  expect(dataAt(this, path)).toBeNull();
});

Then('{string} is true', function (this: ApiWorld, path: string) {
  expect(dataAt(this, path)).toBe(true);
});

Then('{string} is at least {int}', function (this: ApiWorld, path: string, min: number) {
  expect(dataAt(this, path) as number).toBeGreaterThanOrEqual(min);
});

Then('{string} looks like an email address', function (this: ApiWorld, path: string) {
  expect(dataAt(this, path)).toMatch(/.+@.+/);
});

Then('{string} has {int} items', function (this: ApiWorld, path: string, count: number) {
  expect(listAt(this, path)).toHaveLength(count);
});

Then('{string} has at least {int} items', function (this: ApiWorld, path: string, min: number) {
  expect(listAt(this, path).length).toBeGreaterThanOrEqual(min);
});

Then(
  'every {string} in {string} contains {string}',
  function (this: ApiWorld, field: string, path: string, text: string) {
    for (const item of listAt(this, path)) {
      expect((item as Record<string, unknown>)[field]).toContain(text);
    }
  },
);
