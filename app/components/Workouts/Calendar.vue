<script setup lang="ts">
import { CalendarDate, type DateValue } from '@internationalized/date';

const date = defineModel<CalendarDate>({ required: true });
const { workouts } = defineProps<{
  workouts: Workout[];
  editing: boolean;
}>();

const open = shallowRef(true);

function showChip(day: DateValue) {
  return date.value.compare(day) !== 0 && workouts.some(({ date }) => date === day.toString())
}
</script>

<template>
  <UCollapsible
    v-model:open="open"
    class="flex flex-col gap-2"
  >
    <UButton
      :label="date.toString()"
      :variant="open ? 'outline' : 'solid'"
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
