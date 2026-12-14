<script setup lang="ts">
const { workout } = defineProps<{ workout?: Workout }>();
const emit = defineEmits<{
  (e: 'add'): void;
  (e: 'remove'): void;
  (e: 'save', data: Pick<Workout, 'id'> & WorkoutSchema): void;
}>();

const user = useState<User>('user');

if (!['admin', 'coach'].includes(user.value.role)) {
  throw createError({
    status: 403,
    statusText: `You don't have permissions to edit a workout.`,
  });
}

if (!workout) {
  emit('add');
}
</script>

<template>
  <UContainer class="min-h-0 flex-1 flex flex-col">
    <WorkoutsItemForm
      :description="workout?.description ?? ''"
      @submitted="editedWorkout => $emit('save', {
        id: workout?.id,
        description: editedWorkout.description,
      })"
      @discard="$emit('remove')"
      class="p-0.5 overflow-y-auto"
    />
  </UContainer>
</template>
