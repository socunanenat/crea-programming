<script setup lang="ts">
const { results } = defineProps<{ results: Workout['results'] }>();

const hasResults = computed(() => results.length !== 0);

const open = shallowRef(false);
const items = computed(() => results.map(result => ({
  label: result.user.name,
  avatar: result.user.image,
  content: result.description || '',
})));
</script>

<template>
  <UCollapsible
    v-model:open="open"
    class="flex flex-col gap-2"
  >
    <UButton
      :label="hasResults ? !open ? 'Show results' : 'Hide results' : 'No results yet'"
      :variant="hasResults ? 'solid' : 'outline'"
      size="xl"
      :disabled="!hasResults"
      class="justify-center py-3 rounded-lg"
    />

    <template #content>
      <UContainer>
        <UAccordion
          :items="items"
          :ui="{
            trigger: 'gap-3',
            content: 'max-h-100 overflow-y-auto',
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
      </UContainer>
    </template>
  </UCollapsible>
</template>
