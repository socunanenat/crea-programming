<script setup lang="ts">
const { date } = defineProps<{ date: Workout['date'] }>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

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

  const table = client.from('result');
  const query = result.value.id
    ? table.update({
        description: editedResult.description,
        edited_at: (new Date()).toISOString(),
      })
      .eq('id', result.value.id)
    : table.insert({
        description: editedResult.description,
        created_at: (new Date()).toISOString(),
        edited_at: (new Date()).toISOString(),
        user_id: user.value.id,
        workout_id: workout.value.id,
      });
  const { data, error } = await query.select().single();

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
