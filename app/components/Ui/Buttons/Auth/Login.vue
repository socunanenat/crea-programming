<script setup lang="ts">
const client = useNeonClient();

async function login() {
  await client.auth.signIn.social({
    provider: 'google',
    callbackURL: window.location.href,
  });
}
</script>

<template>
  <UButton label="Login" @click="login" />
</template>
