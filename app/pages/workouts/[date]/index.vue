<script setup lang="ts">
const { workout } = defineProps<{ workout?: Workout }>();
defineEmits<{
  (e: 'delete'): void;
}>();

const user = useState<User>('user');
</script>

<template>
  <UContainer v-if="workout" class="min-h-0 md:min-h-auto my-1 flex flex-col gap-4">
    <WorkoutsItem
      v-bind="workout"
      class="overflow-y-auto"
      @delete="$emit('delete')"
    />

    <WorkoutsResults
      :results="workout.results"
    />
  </UContainer>

  <UContainer v-else-if="['admin', 'coach'].includes(user.role)" class="flex flex-col">
    <UButton
      label="Add workout"
      size="xl"
      class="justify-center py-3 rounded-lg"
      :to="{ name: 'workouts-date-edit' }"
    />
  </UContainer>
</template>
