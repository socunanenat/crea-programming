<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();

const open = shallowRef(false);
</script>

<template>
  <UDrawer
    v-model:open="open"
    :title="date.toString()"
    :ui="{
      content: 'max-h-2/3 bg-neutral-50',
      container: 'overflow-y-hidden',
      body: 'flex flex-col overflow-y-auto',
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
