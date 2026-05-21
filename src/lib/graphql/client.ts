import { execute } from 'graphql';
import type { DocumentNode } from 'graphql';
import { schema } from './schema';
import { rootResolver } from './resolvers';

async function query<TData>(
  document: DocumentNode,
  variables?: Record<string, unknown>,
): Promise<TData> {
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
