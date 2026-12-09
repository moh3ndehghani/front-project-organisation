<script setup lang="ts">
import ShadcnSelect from "./ShadcnSelect.vue"
import {
  SelectTrigger, SelectValue, SelectPortal, SelectContent,
  SelectViewport, SelectItem, SelectItemIndicator, SelectItemText,
} from 'reka-ui'
import { Check, ChevronDown } from '@lucide/vue'

defineProps<{ id?: string; label?: string; options: { value: string; label: string }[]; placeholder?: string }>()
const value = defineModel<string>({ required: true })
</script>

<template>
  <ShadcnSelect v-model="value">
    <SelectTrigger
      :id="id"
      :aria-label="label"
      class="flex h-10 w-full items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
    >
      <SelectValue :placeholder="placeholder" />
      <ChevronDown class="size-4 text-muted-foreground" aria-hidden="true" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent position="popper" :side-offset="5" class="z-60 min-w-(--reka-select-trigger-width) rounded-lg border border-border bg-card p-1 shadow-lg">
        <SelectViewport>
          <SelectItem
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            class="relative flex cursor-default items-center rounded-md py-2 pr-8 pl-3 text-sm outline-none data-highlighted:bg-muted"
          >
            <SelectItemText>{{ option.label }}</SelectItemText>
            <SelectItemIndicator class="absolute right-2"><Check class="size-4" /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </ShadcnSelect>
</template>
