<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();
defineEmits<{
  (e: 'edit'): void;
  (e: 'delete'): void;
}>();
</script>

<template>
  <UButton
    label="Edit"
    variant="link"
    @click="$emit('edit')"
  />
  <WorkoutsItemDelete
    :date="date"
    @delete="$emit('delete')"
  />
</template>
