<script setup lang="ts">
defineProps<{ workout: Workout }>();

const open = shallowRef(false);
</script>

<template>
  <UDrawer
    v-model:open="open"
    :title="workout.date.toString()"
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
        :workout="workout"
        @close="open = false"
      />
    </template>
  </UDrawer>
</template>
