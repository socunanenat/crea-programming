<script setup lang="ts">
</script>

<template>
  <UApp>
    <UHeader>
      <template #right>
        <AuthUser />
      </template>
    </UHeader>

    <UMain class="mb-13">
      <UContainer class="mt-7">
        <UPage>
          <slot />
        </UPage>
      </UContainer>
    </UMain>
  </UApp>
</template>
