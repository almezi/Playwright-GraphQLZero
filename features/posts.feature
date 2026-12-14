@regression @posts
Feature: Posts
  As an API consumer
  I want to read and change posts
  GraphQLZero accepts mutations but does not persist them,
  so mutation scenarios check the response contract only.

  @sanity @query
  Scenario: Get a post by id
    When I run the "GetPost" operation with variables:
      """
      { "id": "1" }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "post.id" equals "1"
    And "post.title" is not empty
    And "post.body" is not empty

  @sanity @query
  Scenario: List posts with a page size of 5
    When I run the "ListPosts" operation with variables:
      """
      { "options": { "paginate": { "page": 1, "limit": 5 } } }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "posts.data" has 5 items
    And "posts.meta.totalCount" is at least 5

  @sanity @mutation
  Scenario: Create a post
    When I run the "CreatePost" operation with variables:
      """
      { "input": { "title": "Playwright title", "body": "Playwright body" } }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "createPost.id" is not empty
    And "createPost.title" equals "Playwright title"
    And "createPost.body" equals "Playwright body"

  @integration @mutation
  Scenario: Update a post title
    When I run the "UpdatePost" operation with variables:
      """
      { "id": "1", "input": { "title": "Updated title" } }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "updatePost.id" equals "1"
    And "updatePost.title" equals "Updated title"

  @integration @mutation
  Scenario: Delete a post
    When I run the "DeletePost" operation with variables:
      """
      { "id": "1" }
      """
    Then the HTTP status is 200
    And the response has no errors
    And "deletePost" is true

  @negative @mutation
  Scenario: Input object missing a required field
    When I run the "CreatePost" operation with variables:
      """
      { "input": { "title": "no body" } }
      """
    Then the HTTP status is 200
    And the response has no data
    And the first error has code "BAD_USER_INPUT"
    And the first error message contains "Field \"body\" of required type \"String!\""
