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
  >
    <UFormField>
      <UEditor
        v-model="state.description"
        content-type="markdown"
        class="w-full"
        :ui="{
          base: '',
        }"
      />
    </UFormField>
    <UButton
      label="Discard"
      variant="ghost"
      @click="$emit('discard')"
    />
    <UButton
      type="submit"
      label="Save"
    />
  </UForm>
</template>
