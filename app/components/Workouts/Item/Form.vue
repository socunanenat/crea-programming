<script setup lang="ts">
import type { Workout } from '#shared/types/models';
const { description } = defineProps<Workout>();

const state = reactive<WorkoutSchema>({
  description,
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
      class="max-h-100 overflow-scroll"
      :ui="{
        root: 'ring-primary',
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
      />
      <UButton
        type="submit"
        label="Save"
      />
    </div>
  </UForm>
</template>
