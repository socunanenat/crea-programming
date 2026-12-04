import { createClient } from '@neon/neon-js';

function createDbClient() {
  const { public: { neon: { authUrl, apiUrl } } } = useRuntimeConfig();

  return createClient<Database>({
    auth: {
      url: authUrl,
    },
    dataApi: {
      url: apiUrl,
    },
  });
}

let client: ReturnType<typeof createDbClient> | undefined;

export function useNeonClient() {
  if (!client) {
    client = createDbClient();
  }

  return createDbClient();
}
