<template>
  <UApp>
    <div class="h-dvh flex flex-col overflow-hidden bg-neutral-50">
      <UHeader title="CREA" :toggle="false" class="border-b-0 shadow-sm shadow-primary-500/30">
        <template #right>
          <AuthUser />
        </template>
      </UHeader>

      <UMain class="my-6 sm:my-8 min-h-0 flex-1 flex flex-col overflow-hidden gap-4">
        <NuxtPage />
      </UMain>
    </div>
  </UApp>
</template>
