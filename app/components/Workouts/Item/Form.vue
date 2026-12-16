<script setup lang="ts">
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
    class="flex flex-col gap-3"
    @submit="({ data }) => $emit('submitted', data)"
  >
    <UCard
      :ui="{
        root: 'ring-primary overflow-y-auto',
        body: 'p-0 sm:p-0',
      }"
    >
      <UFormField name="description" required>
        <SharedEditor v-model="state.description" />
      </UFormField>
    </UCard>

    <div class="flex gap-1 justify-end">
      <UButton
        label="Discard"
        variant="ghost"
        :to="{ name: 'workouts-date' }"
        @click="$emit('discard')"
      />
      <UButton
        type="submit"
        label="Save"
      />
    </div>
  </UForm>
</template>
