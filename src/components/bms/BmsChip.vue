<script setup>
defineProps({
  tone: {},
  icon: {},
  label: {},
  title: {},
})
</script>

<template>
  <span class="st" :class="`st-${tone}`" :title="title">
    <component v-if="icon" :is="icon" class="ic" aria-hidden="true" />{{ label }}</span>
</template>
