<script setup lang="ts">
definePageMeta({
  middleware: [
    () => navigateTo(
      `/workouts/${new Date().toISOString().split('T')[0]}`,
    ),
  ],
});
</script>
