<script setup lang="ts">
const { results } = defineProps<{ results: Workout['results'] }>();

const items = computed(() => results.map(result => ({
  label: result.user.name,
  avatar: result.user.image,
  content: result.description,
})));
</script>

<template>
  <UAccordion
    :items="items"
    :ui="{
      root: 'min-h-0 flex-1 flex flex-col overflow-y-hidden',
      trigger: 'gap-3',
      item: 'flex flex-col overflow-hidden data-[state=open]:flex-1 data-[state=open]:min-h-0',
      content: 'min-h-0 flex-1 flex flex-col overflow-y-auto',
    }"
  >
    <template #leading="{ item }">
      <UAvatar v-if="item.avatar" :src="item.avatar" size="xl" />
    </template>

    <template #content="{ item }">
      <Suspense>
        <Markdown :value="item.content || ''" />
      </Suspense>
    </template>
  </UAccordion>
</template>
