<script setup lang="ts">
useHead({
  title: 'Home',
});

const today = (new Date()).toISOString().split('T')[0];

navigateTo(`/workouts/${today}`);
</script>

<template />
