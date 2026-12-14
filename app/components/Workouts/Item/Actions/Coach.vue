<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();
defineEmits<{
  (e: 'delete'): void;
}>();
</script>

<template>
  <UButton
    label="Edit"
    variant="link"
    :to="{ name: 'workouts-date-edit' }"
  />
  <WorkoutsItemDelete
    :date="date"
    @delete="$emit('delete')"
  />
</template>
