<script setup lang="ts">
const client = useNeonClient();

const route = useRoute();
const user = useState<User>('user');
const date = computed(() => route.params.date as string);

useHead({
  title: `Workout ${date.value}`,
});

const openResultEditor = shallowRef(false);
provide('openResultEditor', () => {
  openResultEditor.value = true;
});

const { data, error } = await client.from('workout').select(`
  id,
  date,
  description,
  results:result(
    id,
    createdAt:created_at,
    editedAt:edited_at,
    description,
    user(
      id,
      name,
      email,
      image,
      role
    )
  )
`).order('date');

if (error) {
  throw createError({
    status: 500,
    statusText: error.message,
  });
}

const workouts = ref<Workout[]>(data || []);
const workout = computed<Workout | undefined>(
  () => workouts.value.find(
    workout => workout.date === date.value,
  ),
);

function addWorkout() {
  workouts.value.push({
    date: date.value,
    description: '',
    results: [],
  });
}

function removeWorkout() {
  workouts.value.splice(
    workouts.value.findIndex(({ date }) => date === workout.value?.date),
    1,
  );
}

function addResult() {
  if (!workout.value) {
    console.warn('Trying to add a result to an empty workout.');
    return;
  }

  workout.value.results.push({
    createdAt: '',
    editedAt: '',
    user: user.value,
    description: '',
  });
}

function removeResult() {
  if (!workout.value) {
    console.warn('Trying to remove a result from an empty workout.');
    return;
  }

  workout.value.results.splice(
    workout.value.results.findIndex(result => result.user.id === user.value.id),
    1,
  );
}

async function saveWorkout(editedWorkout: WorkoutSchema) {
  if (!workout.value) {
    console.warn('Trying to save an empty workout.');
    return;
  }

  const table = client.from('workout');
  const query = workout.value?.id
    ? table.update({
        description: editedWorkout.description,
      })
      .eq('id', workout.value.id)
    : table.insert({
        date: date.value,
        description: editedWorkout.description,
      });
  const { data, error } = await query.select().single();

  if (error) {
    return;
  }

  workout.value.id = data.id;
  workout.value.description = data.description || '';

  navigateTo({ name: 'workouts-date' });
}

async function deleteWorkout() {
  if (workout.value?.id) {
    await client
      .from('workout')
      .delete()
      .eq('id', workout.value.id)
      .select()
      .single();
  }

  removeWorkout();
}
</script>

<template>
  <UContainer class="px-0 sm:px-0 lg:px-0 flex-1 flex flex-col md:flex-row overflow-y-hidden gap-4">
    <UContainer class="md:w-auto">
      <WorkoutsCalendar
        :date="date"
        :workouts="workouts"
      />
    </UContainer>

    <NuxtPage
      :workout="workout"
      @add="addWorkout"
      @remove="!workout?.id && removeWorkout()"
      @save="saveWorkout"
      @delete="deleteWorkout"
    />

    <NuxtPage
      v-if="!!workout"
      v-model="openResultEditor"
      name="edit-result"
      :workout="workout"
      @add="addResult"
      @remove="removeResult"
    />
  </UContainer>
</template>
