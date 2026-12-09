<script setup lang="ts">
const client = useNeonClient();

useHead({
  title: 'Workouts',
});

const { data: workouts, error } = await client.from('workout').select(`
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

useState('workouts', () => workouts);
</script>

<template>
  <Workouts />
</template>
