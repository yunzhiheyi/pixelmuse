<script setup lang="ts">
const tok = useTokens()

const props = withDefaults(defineProps<{
  label: string
  modelValue: string
  placeholder?: string
  type?: string
  hint?: string
  autofocus?: boolean
}>(), {
  type: 'text',
  placeholder: '',
  autofocus: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const focused = ref(false)
</script>

<template>
  <label class="block">
    <PmFieldLabel>
      {{ label }}
      <template v-if="hint">
        <span :style="{ marginLeft: 'auto', color: tok.text3, fontWeight: 400, fontSize: '11px' }">{{ hint }}</span>
      </template>
    </PmFieldLabel>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :autofocus="autofocus"
      :style="{
        width: '100%',
        background: tok.bg,
        border: `1px solid ${focused ? tok.accent : tok.rule}`,
        boxShadow: focused ? `0 0 0 3px ${tok.accentDim}` : 'none',
        borderRadius: `${tok.radiusSm}px`,
        padding: '10px 12px',
        fontSize: '13px',
        color: tok.text,
        fontFamily: type === 'password' ? tok.font.mono : tok.font.sans,
        outline: 'none',
        letterSpacing: type === 'password' && modelValue ? '0.15em' : 'normal',
        transition: 'all 0.15s ease',
      }"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @focus="focused = true"
      @blur="focused = false"
    />
  </label>
</template>
