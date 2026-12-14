# AGENTS.md

Cucumber (Gherkin) BDD API tests for the GraphQLZero endpoint (`https://graphqlzero.almansi.me/api`),
sending requests with Playwright's `APIRequestContext`.
Read `SPEC.md` (what to test) and `CONSTRAINTS.md` (the quality bar) before changing anything.
`testcases.md` lists every case. Update it, and the counts in `README.md` and `SPEC.md`, whenever you add, remove or change a scenario.

## Commands

| Command                                                                          | Purpose                                                               |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `npm test`                                                                       | Run all scenarios (report in `reports/`)                              |
| `npm run test:sanity` / `test:integration` / `test:negative` / `test:regression` | Run one suite by tag (Cucumber profiles in `cucumber.mjs`)            |
| `npm run check`                                                                  | Typecheck + lint + format check + tests. Must pass before you finish. |
| `npm run format`                                                                 | Auto-format                                                           |
| `npx cucumber-js --name "<scenario name>"`                                       | Run one scenario                                                      |

## Layout

```
features/                     WHAT is tested (Gherkin) and the glue code
  users.feature               one .feature file per resource
  posts.feature
  todos.feature
  request-validation.feature  GraphQL-level behavior (syntax / unknown field)
  step_definitions/           reusable steps, grouped by purpose
    request.steps.ts            When: run an operation
    response.steps.ts           Then: HTTP status and errors
    data.steps.ts               Then: values in `data`, addressed by path
  support/
    world.ts                  per-scenario state (client, last response)
    hooks.ts                  setup, teardown, tag guardrail
    tags.ts                   allowed tag vocabulary
    config.ts                 base URL, path, timeout from environment
src/                          HOW we talk to the API (no Cucumber imports)
  client/                     GraphQLClient (Playwright APIRequestContext) and types
  graphql/                    named documents per resource + registry (index.ts)
  utils/                      pure helpers
cucumber.mjs                  profiles: default, sanity, integration, negative, regression, ci
reports/                      generated HTML and JSON reports (git-ignored)
package.json
```

Dependency direction: `features/` may import `src/`. `src/` never imports `features/`.

## Rules

1. Tests live in `.feature` files. Write scenarios in business language; keep GraphQL text out of them.
2. One `.feature` file per resource, in `features/`. Add a new file for a new resource.
3. Reuse existing steps before adding new ones. A new step must be generic (path-based), not scenario-specific, and goes in the matching `*.steps.ts`.
4. Reference documents by name (`I run the "GetUser" operation`). Add new documents to the resource file in `src/graphql/`; the registry picks up every export.
5. Never build GraphQL documents with string concatenation or template interpolation. Pass input through the `variables` docstring. ESLint enforces this.
6. Every scenario asserts, in order: HTTP status, errors, then data.
7. One behavior per scenario. Use `Scenario Outline` + `Examples` for the same flow with different data.
8. No `any`, `@ts-ignore`, `eslint-disable`, or fixed sleeps.
9. Do not weaken or delete an assertion to make a scenario pass. If the server behavior changed, update the assertion and note why in the commit.
10. The API has no authentication, so no auth scenarios. Mutations are not persisted, so assert the response only.
11. Configuration comes from `features/support/config.ts` and is passed into the client. Never hard-code URLs elsewhere. See `.env.example`.

## Tags

Every scenario needs a test-type tag. The `Before` hook fails the run on a missing or unknown tag.

| Tag                                   | Meaning                                                                      |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| `@sanity`                             | Fast critical happy paths. Run first; if these fail, stop.                   |
| `@integration`                        | Behavior across entities or state: nested data, pagination/search, mutations |
| `@negative`                           | Invalid input, validation errors, edge cases                                 |
| `@regression`                         | Whole suite. Set once on each Feature line, so it covers every scenario      |
| `@query` `@mutation`                  | Operation kind (optional)                                                    |
| `@users` `@posts` `@todos` `@graphql` | Resource, set on the Feature line                                            |

Add a new tag to `features/support/tags.ts` and to this table together.
