<script setup lang="ts">
const client = useNeonClient();

const route = useRoute();

useHead({
  title: `Workout ${route.params.date}`,
});

const { data: workout, error } = await client.from('workout').select(`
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
`).eq('date', route.params.date as string).single();

if (error) {
  throw createError({
    status: 500,
    statusText: error.message,
  });
}
</script>

<template>
  <NuxtPage v-bind="workout" />
</template>
