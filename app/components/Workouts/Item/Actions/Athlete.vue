<script setup lang="ts">
const openResultEditor = inject<() => void>('openResultEditor');
</script>

<template>
  <UButton
    label="Log result"
    @click="openResultEditor"
  />
</template>
