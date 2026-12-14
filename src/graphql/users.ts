export const GetUser = /* GraphQL */ `
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
`;

export const GetUserWithPosts = /* GraphQL */ `
  query GetUserWithPosts($id: ID!) {
    user(id: $id) {
      id
      name
      posts {
        data {
          id
          title
        }
      }
    }
  }
`;
