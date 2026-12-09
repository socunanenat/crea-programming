export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/auth/callback') return;

  const client = useNeonClient();

  const { data: session } = await client.auth.getSession();

  if (!session) return;

  const { data } = await client
    .from('user')
    .update({
      name: session.user.name,
      image: session.user.image,
    })
    .eq('user_id', session.user.id)
    .select()
    .single();

  if (!data) {
    await client.auth.signOut();
    return;
  }

  useState<User>('user', () => ({
    id: data.id,
    name: session.user.name,
    email: session.user.email,
    image: session.user.image,
    role: data.role || 'athlete',
  }));
});
