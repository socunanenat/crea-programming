<script setup lang="ts">
const { workout } = defineProps<{ workout: Workout }>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const client = useNeonClient();

const user = useState<User>('user');

const result = computed(
  () => workout.results.find(
    result => result.user.id === user.value.id,
  ),
);

if (!result.value) {
  workout.results.push({
    createdAt: '',
    editedAt: '',
    user: user.value,
    description: '',
  });
}

async function saveResult(editedResult: ResultSchema) {
  if (!result.value) {
    console.warn('Trying to save an empty result.');
    return;
  }

  if (!workout.id) {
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
        workout_id: workout.id,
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
  <ResultsItemForm
    v-bind="result!"
    @discard="$emit('close')"
    @submitted="saveResult"
    class="p-0.5 overflow-y-auto"
  />
</template>
