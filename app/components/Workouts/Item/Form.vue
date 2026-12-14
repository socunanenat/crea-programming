<script setup lang="ts">
import type { Workout } from '#shared/types/models';
const { description } = defineProps<{ description: Workout['description'] }>();
defineEmits<{
  (e: 'submitted', data: WorkoutSchema): void;
  (e: 'discard'): void;
}>();

const state = reactive<WorkoutSchema>({
  description: description || '',
});
</script>

<template>
  <UForm
    :schema="workoutSchema"
    :state="state"
    @submit="({ data }) => $emit('submitted', data)"
    class="flex flex-col gap-3"
  >
    <UCard
      :ui="{
        root: 'ring-primary overflow-y-auto',
        body: 'p-0 sm:p-0',
      }"
    >
      <UFormField>
        <SharedEditor v-model="state.description" />
      </UFormField>
    </UCard>

    <div class="flex gap-1 justify-end">
      <UButton
        label="Discard"
        variant="ghost"
        @click="$emit('discard')"
        :to="{ name: 'workouts-date' }"
      />
      <UButton
        type="submit"
        label="Save"
      />
    </div>
  </UForm>
</template>
