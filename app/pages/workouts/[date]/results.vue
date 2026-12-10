<script setup lang="ts">
import type { Workout } from '#shared/types/models';
const workout = defineProps<Workout>();

useHead({
  title: `Results for ${workout.date}`,
});
</script>

<template>
  <UContainer>
    <UButton
      label="Back to workouts"
      icon="i-lucide-chevron-left"
      variant="link"
      color="neutral"
      to="/workouts"
      class="py-4 px-0"
    />
  </UContainer>

  <UContainer class="max-h-1/3 flex flex-col">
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
        root: 'bg-inherit ring-0 divide-primary flex flex-col',
        body: 'pb-0 overflow-y-hidden flex flex-col',
      }"
    >
      <Results :results="results" />
    </UCard>
  </UContainer>
</template>
