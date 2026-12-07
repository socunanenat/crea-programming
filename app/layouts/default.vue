<script setup lang="ts">
</script>

<template>
  <UApp>
    <div class="h-dvh flex flex-col overflow-hidden">
      <UHeader title="CREA" :toggle="false">
        <template #right>
          <AuthUser />
        </template>
      </UHeader>

      <UMain class="min-h-0 flex-1 flex flex-col overflow-hidden">
        <slot />
      </UMain>
    </div>
  </UApp>
</template>
