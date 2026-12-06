<script setup lang="ts">
const client = useNeonClient();

const { data: workouts, error } = await client.from('workout').select().order('date');

if (error) {
  throw createError({
    status: 401,
    statusText: 'Unauthorized. You need to log in.',
  });
}

useState('workouts', () => workouts);
</script>

<template>
  <UContainer>
    <WorkoutsCalendar />
  </UContainer>
</template>
