<script setup lang="ts">
const client = useNeonClient();

const { data: workouts } = await client.from('workout').select().order('date');

useState('workouts', () => workouts);
</script>

<template>
  <div>
    <UContainer>
      <WorkoutsCalendar />
    </UContainer>
  </div>
</template>
