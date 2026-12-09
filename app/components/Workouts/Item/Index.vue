<script setup lang="ts">
import type { Workout } from '#shared/types/models';
defineProps<Workout & { collapsible?: boolean }>();
defineEmits<{
  (e: 'edit'): void;
  (e: 'delete'): void;
}>();

const open = shallowRef(true);
</script>

<template>
  <UCard
    :ui="{
      root: 'ring-primary ' + (open ? 'divide-primary' : 'divide-none'),
      header: 'bg-primary-50 sticky top-0 z-50 py-3 flex items-center font-bold',
      body: 'flex flex-col ' + (open ? 'p-4 sm:p-6' : 'p-0 sm:p-0'),
    }"
  >
    <template #header>
      <div class="flex-1">
        {{ date }}
      </div>
      <WorkoutsItemActions
        :collapsible
        :open
        :date="date"
        @edit="$emit('edit')"
        @delete="$emit('delete')"
        @toggle-collapse="open = !open"
      />
    </template>

    <UCollapsible v-model:open="open">
      <template #content>
        <Suspense>
          <Markdown :value="description || ''" />
        </Suspense>
      </template>
    </UCollapsible>
  </UCard>
</template>
