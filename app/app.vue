<template>
  <UApp>
    <div class="h-dvh md:h-auto flex flex-col overflow-hidden md:overflow-auto">
      <UHeader title="CREA" :toggle="false" class="border-b-0 shadow-sm shadow-primary-500/30">
        <template #right>
          <AuthUser />
        </template>
      </UHeader>

      <UMain class="my-6 sm:my-8 min-h-0 flex-1 flex flex-col">
        <NuxtPage />
      </UMain>
    </div>
  </UApp>
</template>
