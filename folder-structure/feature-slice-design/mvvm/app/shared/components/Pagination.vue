<script setup lang="ts">
import ShadcnPagination from "./ShadcnPagination.vue"
import { PaginationList, PaginationListItem, PaginationNext, PaginationPrev } from 'reka-ui'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import Button from './Button.vue'

defineProps<{ total: number; pageSize: number }>()
const page = defineModel<number>({ required: true })
</script>

<template>
  <ShadcnPagination v-model:page="page" :total="total" :items-per-page="pageSize" :sibling-count="1" as="nav" class="mx-0 w-auto" aria-label="Pagination">
    <PaginationList v-slot="{ items }" class="flex items-center gap-1">
      <PaginationPrev as-child>
        <Button size="icon" variant="outline" aria-label="Previous page"><ChevronLeft /></Button>
      </PaginationPrev>
      <template v-for="(item, index) in items" :key="index">
        <PaginationListItem v-if="item.type === 'page'" :value="item.value" as-child>
          <Button size="icon" :variant="page === item.value ? 'default' : 'ghost'" :aria-label="'Page ' + item.value">{{ item.value }}</Button>
        </PaginationListItem>
        <span v-else class="px-1 text-muted-foreground" aria-hidden="true">…</span>
      </template>
      <PaginationNext as-child>
        <Button size="icon" variant="outline" aria-label="Next page"><ChevronRight /></Button>
      </PaginationNext>
    </PaginationList>
  </ShadcnPagination>
</template>
