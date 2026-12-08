<script setup lang="ts">
import type { NuxtError } from '#app';

defineProps<{ error: NuxtError }>();
</script>

<template>
  <NuxtLayout>
    <div class="flex flex-col justify-center gap-3 text-center text-3xl">
      <div>
        {{ error.status }}
      </div>
      <div>
        {{ error.statusText }}
      </div>
      {{ error }}
    </div>
  </NuxtLayout>
</template>
