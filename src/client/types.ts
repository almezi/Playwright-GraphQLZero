export type Variables = Record<string, unknown>;

export interface GraphQLError {
  message: string;
  extensions?: { code?: string };
}

/** Standard GraphQL response envelope. */
export interface GraphQLBody {
  data?: Record<string, unknown> | null;
  errors?: GraphQLError[];
}

export interface GraphQLResult {
  status: number;
  body: GraphQLBody;
}
