export const SearchTodos = /* GraphQL */ `
  query SearchTodos($options: PageQueryOptions) {
    todos(options: $options) {
      data {
        id
        title
        completed
      }
    }
  }
`;
