<script setup lang="ts">
import type { Workout } from '#shared/types/models';
const workout = defineProps<Workout>();

useHead({
  title: `Results for ${workout.date}`,
});
</script>

<template>
  <UContainer class="my-4 max-h-1/3 flex flex-col">
    <WorkoutsItem
      v-bind="workout"
      collapsible
      class="overflow-y-auto"
    />
  </UContainer>
  <UContainer class="flex-1 overflow-hidden flex flex-col">
    <UCard
      title="Results"
      :ui="{
        root: 'bg-inherit ring-0 divide-primary',
      }"
    >
      <Results :results="results" />
    </UCard>
  </UContainer>
</template>
