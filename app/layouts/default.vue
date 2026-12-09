<script setup lang="ts">
</script>

<template>
  <UApp>
    <div class="h-dvh flex flex-col overflow-hidden bg-neutral-50">
      <UHeader title="CREA" :toggle="false" class="border-b-0 shadow-sm shadow-primary-500/30">
        <template #right>
          <AuthUser />
        </template>
      </UHeader>

      <UMain class="mb-4 min-h-0 flex-1 flex flex-col overflow-hidden">
        <slot />
      </UMain>
    </div>
  </UApp>
</template>
