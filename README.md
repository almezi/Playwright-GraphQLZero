# Playwright GraphQLZero (Cucumber BDD)

API tests for https://graphqlzero.almansi.me/api written as Gherkin scenarios. Requests use Playwright's `APIRequestContext`.

```bash
npm ci
npm test            # run all scenarios, report in reports/cucumber.html
npm run test:sanity      # fast critical happy paths
npm run test:integration # cross-entity behavior and mutations
npm run test:negative    # error and edge cases
npm run test:regression  # everything
npm run check       # typecheck + lint + format + tests
```

## Example

```gherkin
Scenario: Get a user by id
  When I run the "GetUser" operation with variables:
    """
    { "id": "1" }
    """
  Then the HTTP status is 200
  And the response has no errors
  And "user.id" equals "1"
```

## Test suites

| Suite          | Cases | Purpose                                      |
| -------------- | ----- | -------------------------------------------- |
| `@sanity`      | 4     | Fast critical happy paths                    |
| `@integration` | 4     | Nested data, search, mutations               |
| `@negative`    | 6     | Invalid input, validation errors, edge cases |
| `@regression`  | 14    | Whole suite                                  |

The full list of cases is in [`testcases.md`](testcases.md).

## Configuration

Read from environment variables (see `.env.example`):

| Variable             | Default                          |
| -------------------- | -------------------------------- |
| `GRAPHQL_BASE_URL`   | `https://graphqlzero.almansi.me` |
| `GRAPHQL_PATH`       | `/api`                           |
| `REQUEST_TIMEOUT_MS` | `30000`                          |

## Documents

- [`SPEC.md`](SPEC.md): what is tested and observed server behavior
- [`testcases.md`](testcases.md): every test case
- [`CONSTRAINTS.md`](CONSTRAINTS.md): the quality bar
- [`AGENTS.md`](AGENTS.md): layout, rules and tags for contributors
