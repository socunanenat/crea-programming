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
  <template v-else>
    <WorkoutsItemActionsAthlete
      v-if="['admin', 'athlete'].includes(user.role)"
      :date="date"
    />
    <WorkoutsItemActionsCoach
      v-if="['admin', 'coach'].includes(user.role)"
      :date="date"
      @edit="$emit('edit')"
      @delete="$emit('delete')"
    />
  </template>
</template>
