/** Intentionally invalid documents, used only by negative scenarios. */

export const InvalidSyntax = /* GraphQL */ `
  {
    user(id: 1) {
      id
      name
    }
`;

export const UnknownField = /* GraphQL */ `
  query {
    user(id: 1) {
      notAField
    }
  }
`;
