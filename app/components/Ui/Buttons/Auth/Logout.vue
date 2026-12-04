<script setup lang="ts">
const client = useNeonClient();

async function logout() {
  await client.auth.signOut();

  reloadNuxtApp();
}
</script>

<template>
  <UButton label="Logout" variant="outline" @click="logout" />
</template>
