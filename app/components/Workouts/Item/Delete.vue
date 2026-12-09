<script setup lang="ts">
defineProps<{ date: Workout['date'] }>();
defineEmits<{
  (e: 'delete'): void;
}>();

const open = shallowRef(false);
</script>

<template>
  <UModal
    v-model:open="open"
    :ui="{
      content: 'p-4',
    }"
  >
    <UButton
      label="Delete"
      variant="link"
      color="error"
    />

    <template #content>
      <div class="flex flex-col gap-3">
        <div>
          This will delete workout from day <span class="font-medium">{{ date }}</span>.
        </div>
        <div class="place-self-end flex gap-1">
          <UButton
            label="Cancel"
            variant="link"
            color="neutral"
            @click="open = false"
          />
          <UButton
            label="Confirm"
            @click="$emit('delete'); open = false"
          />
        </div>
      </div>
    </template>
  </UModal>
</template>
