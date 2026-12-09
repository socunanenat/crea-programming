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
      trigger: 'gap-3',
    }"
  >
    <template #leading="{ item }">
      <UAvatar v-if="item.avatar" :src="item.avatar" size="xl" />
    </template>

    <template #content="{ item }">
      <Suspense>
        <Markdown :value="item.content || ''" unwrap="p" />
      </Suspense>
    </template>
  </UAccordion>
</template>
