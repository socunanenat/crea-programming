<script setup lang="ts">
import type { Workout } from '#shared/types/models';
defineProps<Workout>();
</script>

<template>
  <UCard
    :ui="{
      title: 'flex items-center',
      body: 'flex flex-col',
    }"
  >
    <template #title>
      <div class="flex-1">
        {{ date }}
      </div>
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

    <Suspense>
      <Markdown :value="description || ''" />
    </Suspense>
  </UCard>
</template>
