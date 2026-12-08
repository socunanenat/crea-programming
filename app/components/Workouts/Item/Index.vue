<script setup lang="ts">
import type { Workout } from '#shared/types/models';
defineProps<Workout>();
defineEmits<{
  (e: 'edit'): void;
  (e: 'delete'): void;
}>();
</script>

<template>
  <UCard
    :ui="{
      root: 'ring-primary divide-primary',
      header: 'bg-primary-50 sticky top-0 z-50 py-3',
      title: 'flex items-center',
      body: 'flex flex-col',
    }"
  >
    <template #title>
      <div class="flex-1">
        {{ date }}
      </div>
      <WorkoutsItemActions
        :date="date"
        @edit="$emit('edit')"
        @delete="$emit('delete')"
      />
    </template>

    <Suspense>
      <Markdown :value="description || ''" />
    </Suspense>
  </UCard>
</template>
