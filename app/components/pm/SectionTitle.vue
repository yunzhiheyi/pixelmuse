<script setup lang="ts">
const tok = useTokens()

defineProps<{
  title: string
  hint?: string
}>()
</script>

<template>
  <div class="flex justify-between items-center mb-3">
    <div class="flex items-baseline gap-2">
      <span :style="{ fontSize: '13px', fontWeight: 600 }">{{ title }}</span>
      <span
        v-if="hint"
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10.5px',
          color: tok.text3,
        }"
      >{{ hint }}</span>
    </div>
    <slot name="action" />
  </div>
</template>
