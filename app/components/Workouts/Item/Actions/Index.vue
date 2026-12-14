<script setup lang="ts">
defineProps<{
  workout: Workout;
  collapsible: boolean;
  open: boolean;
}>();
defineEmits<{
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
  <template v-else>
    <WorkoutsItemActionsAthlete
      v-if="['admin', 'athlete'].includes(user.role)"
      :workout="workout"
    />
    <WorkoutsItemActionsCoach
      v-if="['admin', 'coach'].includes(user.role)"
      :date="workout.date"
      @delete="$emit('delete')"
    />
  </template>
</template>
