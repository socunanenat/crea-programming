export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/auth/callback') return;

  const client = useNeonClient();

  const { data: session } = await client.auth.getSession();

  if (!session) return;

  const { data } = await client.from('user').select();

  if (data?.length === 0) {
    await client.auth.signOut();
  }
});
