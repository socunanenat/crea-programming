<script setup lang="ts">
import { today, getLocalTimeZone } from '@internationalized/date';

const client = useNeonClient();

const date = shallowRef(today(getLocalTimeZone()));

const editing = shallowRef(false);
const workouts = useState<Workout[]>('workouts');
const user = useState<User>('user');

const dateWorkout = computed(
  () => workouts.value.find(
    workout => workout.date === date.value.toString(),
  ),
);
const withResults = computed(() => dateWorkout.value?.results.length !== 0);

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
  if (dateWorkout.value?.id) {
    await client
    .from('workout')
    .delete()
    .eq('id', dateWorkout.value.id)
    .select()
    .single();
  }

  workouts.value.splice(
    workouts.value.findIndex(({ date }) => date === dateWorkout.value?.date),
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

  <UContainer v-if="dateWorkout && editing" class="min-h-0 flex-1 flex flex-col">
    <WorkoutsItemForm
      v-bind="dateWorkout"
      @discard="editing = false"
      @submitted="saveWorkout"
      class="p-0.5 overflow-y-auto"
    />
  </UContainer>

  <UContainer v-else-if="dateWorkout" class="min-h-0 flex-1 flex flex-col gap-4">
    <WorkoutsItem
      v-bind="dateWorkout"
      @edit="editing = true"
      @delete="deleteWorkout"
      class="overflow-y-auto"
    />

    <UButton
      :label="withResults ? 'Show results' : 'No results yet'"
      :variant="withResults ? 'solid' : 'outline'"
      size="xl"
      :disabled="!withResults"
      :to="`/workouts/${date}/results`"
      class="justify-center py-3 rounded-lg"
    />
  </UContainer>

  <UContainer v-else-if="['admin', 'coach'].includes(user.role)" class="flex flex-col">
    <UButton
      label="Add workout"
      size="xl"
      @click="addWorkout"
      class="justify-center py-3 rounded-lg"
    />
  </UContainer>
</template>
