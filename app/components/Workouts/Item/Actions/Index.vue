<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();
defineEmits<{
  (e: 'edit'): void;
  (e: 'delete'): void;
}>();

const user = useState<User>('user');
</script>

<template>
  <WorkoutsItemActionsCoach
    v-if="user.role === 'coach'"
    :date="date"
    @edit="$emit('edit')"
    @delete="$emit('delete')"
  />
  <WorkoutsItemActionsAthlete
    v-else
    :date="date"
  />
</template>
