<script setup lang="ts">
defineProps<{
  date: Workout['date'];
  collapsible: boolean;
  open: boolean;
}>();
defineEmits<{
  (e: 'edit'): void;
  (e: 'delete'): void;
  (e: 'toggle-collapse'): void;
}>();

const user = useState<User>('user');
</script>

<template>
  <UButton
    v-if="collapsible"
    variant="link"
    icon="i-lucide-chevron-down"
    class="transition-transform duration-200"
    :class="{ 'rotate-180': open }"
    @click="$emit('toggle-collapse')"
  />
  <WorkoutsItemActionsCoach
    v-else-if="user.role === 'coach'"
    :date="date"
    @edit="$emit('edit')"
    @delete="$emit('delete')"
  />
  <WorkoutsItemActionsAthlete
    v-else
    :date="date"
  />
</template>
