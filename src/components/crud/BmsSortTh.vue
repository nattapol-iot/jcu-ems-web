<script setup>
import { computed } from 'vue'
import { IconSortAsc, IconSortDesc } from '../icons.js'
const props = defineProps({
  sortKey: {},
  label: {},
  sort: {},
  numeric: {
    type: Boolean,
  },
})
const emit = defineEmits(['sort'])
const _ = emit
const v = computed(() => props.sort?.key === props.sortKey)
const y = computed(() => (v.value ? (props.sort?.order === 'asc' ? 'ascending' : 'descending') : 'none'))
</script>

<template>
  <th :aria-sort="y" :class="{ num: numeric }">
    <button type="button" class="th" @click="_('sort', sortKey)">
      {{ label }} <template v-if="v">
        <IconSortAsc v-if="sort?.order === 'asc'" class="size-3" aria-hidden="true" />
        <IconSortDesc v-else class="size-3" aria-hidden="true" />
      </template>
    </button>
  </th>
</template>
