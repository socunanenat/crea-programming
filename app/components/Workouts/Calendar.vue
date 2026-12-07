<script setup lang="ts">
import { CalendarDate } from '@internationalized/date';

const date = defineModel<CalendarDate>({ required: true });
defineProps<{ editing: boolean }>();
</script>

<template>
  <UCollapsible
    defaultOpen
    class="flex flex-col gap-2"
  >
    <UButton
      :label="date.toString()"
      block
    />

    <template #content>
      <UCalendar
        v-model="date"
        :weekStartsOn="1"
        preventDeselect
        :disabled="editing"
      />
    </template>
  </UCollapsible>
</template>
