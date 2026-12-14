@regression @graphql
Feature: GraphQL request validation
  The server must report invalid documents in the "errors" field
  and must not return partial data.

  @negative
  Scenario Outline: Invalid query documents are rejected with HTTP 400
    When I run the "<operation>" operation
    Then the HTTP status is 400
    And the response has no data
    And the first error has code "<code>"
    And the first error message contains "<message>"

    Examples:
      | operation     | code                      | message            |
      | InvalidSyntax | GRAPHQL_PARSE_FAILED      | Syntax Error       |
      | UnknownField  | GRAPHQL_VALIDATION_FAILED | Cannot query field |
