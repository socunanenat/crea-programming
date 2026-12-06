<script setup lang="ts">
import type { Workout } from '#shared/types/models';
import type { EditorToolbarItem } from '@nuxt/ui';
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
    <UFormField>
      <UCard
        class="max-h-100 overflow-scroll"
        :ui="{
          body: 'p-0 sm:p-0',
        }"
      >
        <WorkoutsItemEditor v-model="state.description" />
      </UCard>
    </UFormField>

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
