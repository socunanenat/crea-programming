<script setup lang="ts">
const client = useNeonClient();

const { data } = await client.auth.getSession();
</script>

<template>
  <UiButtonsAuthLogin v-if="!data?.user" />
  <div v-else class="flex gap-3 items-center">
    <span class="font-medium">{{ data.user.name }}</span>
    <UiButtonsAuthLogout />
  </div>
</template>
