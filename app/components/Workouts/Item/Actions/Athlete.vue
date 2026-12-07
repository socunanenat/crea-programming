<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();

const open = shallowRef(false);
</script>

<template>
  <UDrawer
    v-model:open="open"
    :title="date.toString()"
    :modal="false"
    :ui="{
      content: 'max-h-2/3',
      container: 'h-full',
    }"
  >
    <UButton
      label="Log result"
    />

    <template #body>
      <ResultsItemEdit
        :date="date"
        @close="open = false"
      />
    </template>
  </UDrawer>
</template>
