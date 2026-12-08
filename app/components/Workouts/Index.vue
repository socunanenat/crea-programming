<script setup lang="ts">
import { parseDate, today, getLocalTimeZone } from '@internationalized/date';

const client = useNeonClient();

const date = shallowRef(today(getLocalTimeZone()));

const editing = shallowRef(false);
const workouts = useState<Workout[]>('workouts');

const dateWorkout = computed(
  () => workouts.value.find(
    workout => parseDate(workout.date).compare(date.value) === 0
  ),
);

function addWorkout() {
  workouts.value.push({
    date: date.value.toString(),
    description: '',
    results: [],
  });

  editing.value = true;
}

async function saveWorkout(editedWorkout: WorkoutSchema) {
  if (!dateWorkout.value) {
    console.warn('Trying to save an empty workout.');
    return;
  }

  const table = client.from('workout');
  const query = dateWorkout.value.id
    ? table.update({
        description: editedWorkout.description,
      })
      .eq('id', dateWorkout.value.id)
    : table.insert({
        date: dateWorkout.value.date,
        description: editedWorkout.description,
      });
  const { data: workout, error } = await query.select().single();

  if (error) {
    return;
  }

  dateWorkout.value.id = workout?.id;
  dateWorkout.value.description = workout?.description || '';
  editing.value = false;
}

async function deleteWorkout() {
  if (!dateWorkout.value?.id) {
    console.warn('Trying to delete a non-existing workout.');
    return;
  }

  await client
    .from('workout')
    .delete()
    .eq('id', dateWorkout.value.id)
    .select()
    .single();

  workouts.value.splice(
    workouts.value.findIndex(({ id }) => id === dateWorkout.value?.id),
    1,
  );
}
</script>

<template>
  <UContainer class="py-6">
    <WorkoutsCalendar
      v-model="date"
      :workouts="workouts"
      :editing="editing"
    />
  </UContainer>

  <UContainer class="min-h-0 flex-1 flex flex-col">
    <WorkoutsItemForm
      v-if="dateWorkout && editing"
      v-bind="dateWorkout"
      @discard="editing = false"
      @submitted="saveWorkout"
      class="p-0.5 pb-4 overflow-y-auto"
    />

    <WorkoutsItem
      v-else-if="dateWorkout"
      v-bind="dateWorkout"
      @edit="editing = true"
      @delete="deleteWorkout"
      class="mb-4 overflow-y-auto"
    />

    <UButton v-else
      label="Add workout"
      @click="addWorkout"
      class="justify-center"
    />
  </UContainer>
</template>
