<script setup lang="ts">
definePageMeta({
  layout: false,
});

const route = useRoute();

if (import.meta.client) {
  await navigateTo(route.query.referer as string, { replace: true });
}
</script>

<template />
