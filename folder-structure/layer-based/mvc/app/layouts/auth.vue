<script setup lang="ts">
import { GraduationCap } from '@lucide/vue'
</script>

<template>
  <div class="grid min-h-dvh place-items-center px-4 py-10" style="background: radial-gradient(ellipse at 50% 12%, #eae5ff 0%, transparent 58%)">
    <main class="w-full max-w-sm">
      <div class="mb-6 flex items-center justify-center gap-2 font-bold">
        <span class="grid size-9 place-items-center rounded-lg bg-primary text-white"><GraduationCap class="size-5" /></span>
        Student directory
      </div>
      <slot />
    </main>
  </div>
</template>
