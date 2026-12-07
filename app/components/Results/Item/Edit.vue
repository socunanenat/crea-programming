<script setup lang="ts">
const { date } = defineProps<{ date: Workout['date'] }>();

const emit = defineEmits(['close']);

const client = useNeonClient();

const user = useState<User>('user');
const workouts = useState<Workout[]>('workouts');

const workout = computed(
  () => workouts.value.find(
    workout => workout.date === date,
  )!,
);

const result = computed(
  () => workout.value.results.find(
    result => {
      return result.userId === user.value.id
    },
  ),
);

if (!result.value) {
  workout.value.results.push({
    createdAt: '',
    editedAt: '',
    userId: user.value.id,
    description: '',
  });
}

async function saveResult(editedResult: ResultSchema) {
  if (!result.value) {
    console.warn('Trying to save an empty result.');
    return;
  }

  if (!workout.value.id) {
    console.warn('Trying to save a result with no workout id.');
    return;
  }

  const { data, error } = result.value.id
    ? await client
      .from('result')
      .update({
        id: result.value.id,
        description: editedResult.description,
        edited_at: (new Date()).toISOString(),
      })
      .select()
      .single()
    : await client
      .from('result')
      .insert({
        description: editedResult.description,
        created_at: (new Date()).toISOString(),
        edited_at: (new Date()).toISOString(),
        user_id: user.value.id,
        workout_id: workout.value.id,
      })
      .select()
      .single();

  if (error) {
    return;
  }

  result.value.id = data?.id;
  result.value.description = data?.description || '';

  emit('close');
}
</script>

<template>
  <div class="h-full p-4">
    <ResultsItemForm
      v-bind="result!"
      @discard="$emit('close')"
      @submitted="saveResult"
      class="h-full"
    />
  </div>
</template>
