# Spec: GraphQL API tests (BDD)

## Goal

Automate GraphQL queries and mutations against GraphQLZero as Cucumber scenarios, using Playwright's `APIRequestContext`.

## Requirements

| ID  | Requirement                                              | Covered by                                                   |
| --- | -------------------------------------------------------- | ------------------------------------------------------------ |
| R1  | At least 5 queries automated                             | `@query` scenarios in `users`, `posts`, `todos` features (5) |
| R2  | Uses Playwright `APIRequestContext`                      | `src/client/graphql-client.ts`                               |
| R3  | Negative tests                                           | `@negative` scenarios (5 scenarios, 6 cases)                 |
| R4  | Input sent as GraphQL variables, no string concatenation | variables docstrings; ESLint rule on `src/`                  |
| R5  | Assert HTTP status, `data` and `errors`                  | every scenario                                               |
| R6  | Mutations                                                | `@mutation` scenarios in `posts.feature` (3 + 1 negative)    |
| R7  | Authorization tests                                      | N/A: endpoint has no authentication                          |
| R8  | Clear tests                                              | Gherkin, named operations, generic steps (AGENTS.md)         |

The list of cases is in `testcases.md`.

## Observed server behavior (basis for negative scenarios)

| Case                                            | HTTP | `data`                  | `errors[0].extensions.code` |
| ----------------------------------------------- | ---- | ----------------------- | --------------------------- |
| Syntax error                                    | 400  | absent                  | GRAPHQL_PARSE_FAILED        |
| Unknown field                                   | 400  | absent                  | GRAPHQL_VALIDATION_FAILED   |
| Missing / wrong-type variable, bad input object | 200  | absent                  | BAD_USER_INPUT              |
| Non-existent id                                 | 200  | object with null fields | none                        |

## Out of scope

Authentication, persistence checks, performance and load testing.
