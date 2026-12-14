@regression @users
Feature: Users
  As an API consumer
  I want to query users
  So that I can read user data, with clear errors when my request is wrong

  @sanity @query
  Scenario: Get a user by id
    When I run the "GetUser" operation with variables:
      """
      { "id": "1" }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "user.id" equals "1"
    And "user.name" is not empty
    And "user.email" looks like an email address

  @integration @query
  Scenario: Get a user together with their posts
    When I run the "GetUserWithPosts" operation with variables:
      """
      { "id": "1" }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "user.id" equals "1"
    And "user.posts.data" has at least 1 items

  @negative
  Scenario: Missing required variable
    When I run the "GetUser" operation with variables:
      """
      {}
      """
    Then the HTTP status is 200
    And the response has no data
    And the first error has code "BAD_USER_INPUT"
    And the first error message contains "of required type \"ID!\" was not provided"

  @negative
  Scenario: Variable of the wrong type
    When I run the "GetUser" operation with variables:
      """
      { "id": { "not": "an id" } }
      """
    Then the HTTP status is 200
    And the response has no data
    And the first error has code "BAD_USER_INPUT"
    And the first error message contains "ID cannot represent value"

  @negative
  Scenario: Unknown user id returns empty fields instead of an error
    When I run the "GetUser" operation with variables:
      """
      { "id": "999999" }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "user.id" is null
    And "user.name" is null
