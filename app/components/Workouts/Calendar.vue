<script setup lang="ts">
import { parseDate, type DateValue } from '@internationalized/date';

const { date, workouts } = defineProps<{
  date: string;
  workouts: Workout[];
}>();

const open = shallowRef(true);
const calendarDate = shallowRef(parseDate(date));

function showChip(day: DateValue) {
  return calendarDate.value.compare(day) !== 0 && workouts.some(({ date }) => date === day.toString())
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
      class="md:hidden"
    />

    <template #content>
      <UCalendar
        v-model="calendarDate"
        :week-starts-on="1"
        prevent-deselect
        :disabled="false"
        @update:model-value="navigateTo(`/workouts/${calendarDate.toString()}`)"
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
