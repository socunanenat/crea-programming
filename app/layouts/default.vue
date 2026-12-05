<script setup lang="ts">
</script>

<template>
  <UApp>
    <UHeader title="CREA" :toggle="false">
      <template #right>
        <AuthUser />
      </template>
    </UHeader>

    <UMain>
      <UPage>
        <slot />
      </UPage>
    </UMain>
  </UApp>
</template>
