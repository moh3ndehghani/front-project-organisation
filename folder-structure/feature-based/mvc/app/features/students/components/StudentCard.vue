<script setup lang="ts">
import { ArrowUpRight, Mail } from '@lucide/vue'
import type { Student } from '~/features/students/model/student.model'
import { initials } from '~/features/students/model/student'
import Avatar from '~/shared/components/Avatar.vue'
import Badge from '~/shared/components/Badge.vue'
import Card from '~/shared/components/Card.vue'

defineProps<{ student: Student; className: string }>()
</script>

<template>
  <Card class="overflow-hidden" data-student-card>
    <NuxtLink
      :to="`/students/${student.id}`"
      :aria-label="`View ${student.name}`"
      class="group flex flex-col gap-4 p-5 outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <div class="flex items-start gap-3">
        <Avatar :initials="initials(student.name)" />
        <div class="min-w-0 flex-1">
          <h2 class="truncate font-bold tracking-tight">{{ student.name }}</h2>
          <Badge class="mt-1">{{ className }}</Badge>
        </div>
        <ArrowUpRight class="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
      </div>
      <p class="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
        <Mail class="size-4 shrink-0" aria-hidden="true" />
        <span class="truncate">{{ student.email }}</span>
      </p>
    </NuxtLink>
    <div v-if="$slots.actions" class="flex items-center justify-end gap-1 border-t border-border px-3 py-2">
      <slot name="actions" />
    </div>
  </Card>
</template>
