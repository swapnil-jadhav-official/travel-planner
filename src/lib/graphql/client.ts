import { execute, validate } from 'graphql';
import type { DocumentNode } from 'graphql';
import { schema } from './schema';
import { rootResolver } from './resolvers';

async function query<TData>(
  document: DocumentNode,
  variables?: Record<string, unknown>,
): Promise<TData> {
  const validationErrors = validate(schema, document);
  if (validationErrors.length) {
    throw new Error(`GraphQL validation error: ${validationErrors[0].message}`);
  }

  const result = await execute({
    schema,
    document,
    rootValue: rootResolver,
    variableValues: variables,
  });

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  return result.data as TData;
}

export const gqlClient = { query };
