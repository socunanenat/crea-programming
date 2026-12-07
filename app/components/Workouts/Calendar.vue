<script setup lang="ts">
import { CalendarDate, type DateValue } from '@internationalized/date';

const date = defineModel<CalendarDate>({ required: true });
const { workouts } = defineProps<{
  workouts: Workout[];
  editing: boolean;
}>();

function showChip(day: DateValue) {
  return date.value.compare(day) !== 0 && workouts.some(({ date }) => date === day.toString())
}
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
      >
        <template #day="{ day }">
          <UChip :show="showChip(day)" color="secondary">
            {{ day.day }}
          </UChip>
        </template>
      </UCalendar>
    </template>
  </UCollapsible>
</template>
