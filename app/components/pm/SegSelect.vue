<script setup lang="ts">
const tok = useTokens()

const props = defineProps<{
  modelValue: string | number
  options: (string | number)[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <div
    class="flex"
    :style="{
      background: tok.bg,
      border: `1px solid ${tok.rule}`,
      borderRadius: `${tok.radiusSm}px`,
      padding: '2px',
    }"
  >
    <div
      v-for="opt in options"
      :key="opt"
      class="cursor-pointer text-center"
      :style="{
        flex: 1,
        padding: '5px 0',
        fontSize: '11px',
        fontFamily: tok.font.mono,
        background: opt === modelValue ? tok.panel2 : 'transparent',
        color: opt === modelValue ? tok.text : tok.text3,
        borderRadius: `${tok.radiusSm}px`,
        fontWeight: opt === modelValue ? 500 : 400,
      }"
      @click="emit('update:modelValue', opt)"
    >
      {{ opt }}
    </div>
  </div>
</template>
