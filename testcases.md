# Test cases

All cases run against `https://graphqlzero.almansi.me/api`. The source of truth is the `.feature` files in `features/`. Keep this file in sync with them.

Every case asserts, in order: HTTP status, errors, then data.

Summary: 14 cases (13 scenarios, one `Scenario Outline` with 2 examples).

| Suite          | Cases |
| -------------- | ----- |
| `@sanity`      | 4     |
| `@integration` | 4     |
| `@negative`    | 6     |
| `@regression`  | 14    |

## Users (`features/users.feature`)

| ID    | Scenario                                              | Tags                  | Operation          | Input                    | Expected                                                                                                |
| ----- | ----------------------------------------------------- | --------------------- | ------------------ | ------------------------ | ------------------------------------------------------------------------------------------------------- |
| TC-01 | Get a user by id                                      | `@sanity @query`      | `GetUser`          | `id: "1"`                | 200, no errors, `user.id` = "1", `user.name` not empty, `user.email` looks like an email                |
| TC-02 | Get a user together with their posts                  | `@integration @query` | `GetUserWithPosts` | `id: "1"`                | 200, no errors, `user.id` = "1", `user.posts.data` has at least 1 item                                  |
| TC-03 | Missing required variable                             | `@negative`           | `GetUser`          | `{}`                     | 200, no `data`, error code `BAD_USER_INPUT`, message contains `of required type "ID!" was not provided` |
| TC-04 | Variable of the wrong type                            | `@negative`           | `GetUser`          | `id: { "not": "an id" }` | 200, no `data`, error code `BAD_USER_INPUT`, message contains `ID cannot represent value`               |
| TC-05 | Unknown user id returns empty fields instead of error | `@negative`           | `GetUser`          | `id: "999999"`           | 200, no errors, `user.id` is null, `user.name` is null                                                  |

## Posts (`features/posts.feature`)

Mutations are accepted but not persisted, so only the response is asserted.

| ID    | Scenario                              | Tags                     | Operation    | Input                                                  | Expected                                                                                                |
| ----- | ------------------------------------- | ------------------------ | ------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| TC-06 | Get a post by id                      | `@sanity @query`         | `GetPost`    | `id: "1"`                                              | 200, no errors, `post.id` = "1", `post.title` and `post.body` not empty                                 |
| TC-07 | List posts with a page size of 5      | `@sanity @query`         | `ListPosts`  | `paginate: { page: 1, limit: 5 }`                      | 200, no errors, `posts.data` has 5 items, `posts.meta.totalCount` is at least 5                         |
| TC-08 | Create a post                         | `@sanity @mutation`      | `CreatePost` | `title: "Playwright title"`, `body: "Playwright body"` | 200, no errors, `createPost.id` not empty, title and body echo the input                                |
| TC-09 | Update a post title                   | `@integration @mutation` | `UpdatePost` | `id: "1"`, `title: "Updated title"`                    | 200, no errors, `updatePost.id` = "1", `updatePost.title` = "Updated title"                             |
| TC-10 | Delete a post                         | `@integration @mutation` | `DeletePost` | `id: "1"`                                              | 200, no errors, `deletePost` is true                                                                    |
| TC-11 | Input object missing a required field | `@negative @mutation`    | `CreatePost` | `title: "no body"` (no `body`)                         | 200, no `data`, error code `BAD_USER_INPUT`, message contains `Field "body" of required type "String!"` |

## Todos (`features/todos.feature`)

| ID    | Scenario                   | Tags                  | Operation     | Input                                                 | Expected                                                                       |
| ----- | -------------------------- | --------------------- | ------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| TC-12 | Search todos by title text | `@integration @query` | `SearchTodos` | `search.q: "quo"`, `paginate: { page: 1, limit: 10 }` | 200, no errors, `todos.data` has at least 1 item, every `title` contains "quo" |

## GraphQL request validation (`features/request-validation.feature`)

Scenario Outline "Invalid query documents are rejected with HTTP 400", tagged `@negative`.

| ID    | Operation       | Expected                                                                                      |
| ----- | --------------- | --------------------------------------------------------------------------------------------- |
| TC-13 | `InvalidSyntax` | 400, no `data`, error code `GRAPHQL_PARSE_FAILED`, message contains `Syntax Error`            |
| TC-14 | `UnknownField`  | 400, no `data`, error code `GRAPHQL_VALIDATION_FAILED`, message contains `Cannot query field` |

## Coverage by requirement

| Requirement            | Cases                                    |
| ---------------------- | ---------------------------------------- |
| Queries (5)            | TC-01, TC-02, TC-06, TC-07, TC-12        |
| Mutations (3 + 1 neg.) | TC-08, TC-09, TC-10, TC-11               |
| Negative cases (6)     | TC-03, TC-04, TC-05, TC-11, TC-13, TC-14 |
| Authorization          | Not applicable, the endpoint has no auth |
