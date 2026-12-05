<script setup lang="ts">
const client = useNeonClient();

async function login() {
  await client.auth.signIn.social({
    provider: 'google',
    callbackURL: '/auth/callback?referer=' + window.location.pathname,
  });
}
</script>

<template>
  <UButton label="Login" @click="login" />
</template>
