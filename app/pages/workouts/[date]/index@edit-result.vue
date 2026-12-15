<script setup lang="ts">
const { workout } = defineProps<{
  workout: Workout;
}>();

const open = defineModel({ default: false });
const user = useState<User>('user');

const client = useNeonClient();

const result = computed(
  () => workout.results.find(
    result => result.user.id === user.value.id,
  ),
);

function addResult() {
  workout.results.push({
    createdAt: '',
    editedAt: '',
    user: user.value,
    description: '',
  });
}

function removeResult() {
  workout.results.splice(
    workout.results.findIndex(result => result.user.id === user.value.id),
    1,
  );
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
  const { data, error } = await query.select(`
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
  `).single();

  if (error) {
    return;
  }

  result.value.id = data.id;
  result.value.createdAt = data.createdAt;
  result.value.editedAt = data.editedAt;
  result.value.description = data.description || '';

  open.value = false;
}
</script>

<template>
  <UDrawer
    v-model:open="open"
    :title="workout.date"
    :ui="{
      content: 'max-h-2/3 bg-neutral-50',
      container: 'overflow-y-hidden',
      body: 'flex flex-col overflow-y-auto',
    }"
    @after:enter="!result && addResult()"
    @close="!result?.id && removeResult()"
  >
    <template #body>
      <ResultsItemForm
        :description="result?.description ?? ''"
        @discard="open = false"
        @submitted="saveResult"
        class="p-0.5 overflow-y-auto"
      />
    </template>
  </UDrawer>
</template>
