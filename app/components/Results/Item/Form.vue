<script setup lang="ts">
const { description } = defineProps<{ description: Result['description'] }>();
defineEmits<{
  (e: 'submitted', data: ResultSchema): void;
  (e: 'discard'): void;
}>();

const state = reactive<ResultSchema>({
  description: description || '',
});
</script>

<template>
  <UForm
    :schema="resultSchema"
    :state="state"
    class="flex flex-col gap-3"
    @submit="({ data }) => $emit('submitted', data)"
  >
    <UCard
      :ui="{
        root: 'ring-primary overflow-auto',
        body: 'p-0 sm:p-0',
      }"
    >
      <UFormField name="description" required>
        <SharedEditor v-model="state.description" />
      </UFormField>
    </UCard>

    <div class="flex gap-1 justify-end">
      <UButton
        label="Discard"
        variant="ghost"
        @click="$emit('discard')"
      />
      <UButton
        type="submit"
        label="Save"
      />
    </div>
  </UForm>
</template>
