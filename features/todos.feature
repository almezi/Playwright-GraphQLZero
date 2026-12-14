@regression @todos
Feature: Todos
  As an API consumer
  I want to search todos
  So that I can find the ones I need

  @integration @query
  Scenario: Search todos by title text
    When I run the "SearchTodos" operation with variables:
      """
      { "options": { "search": { "q": "quo" }, "paginate": { "page": 1, "limit": 10 } } }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "todos.data" has at least 1 items
    And every "title" in "todos.data" contains "quo"
