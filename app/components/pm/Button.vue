<script setup lang="ts">
const tok = useTokens()

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>(), {
  variant: 'secondary',
  size: 'md',
  disabled: false,
})

const sizeStyles = computed(() => ({
  sm: { padding: '5px 10px', fontSize: '11.5px' },
  md: { padding: '7px 14px', fontSize: '12.5px' },
  lg: { padding: '10px 18px', fontSize: '13.5px' },
}[props.size]))

const variantStyles = computed(() => ({
  primary: { background: tok.value.accent, color: tok.value.accentText, border: '1px solid transparent' },
  secondary: { background: tok.value.panel, color: tok.value.text, border: `1px solid ${tok.value.rule}` },
  ghost: { background: 'transparent', color: tok.value.text2, border: '1px solid transparent' },
  danger: { background: 'transparent', color: '#f87171', border: `1px solid ${tok.value.rule}` },
}[props.variant]))
</script>

<template>
  <button
    :disabled="disabled"
    :style="{
      ...sizeStyles,
      ...variantStyles,
      borderRadius: `${tok.radiusSm}px`,
      fontWeight: 500,
      cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '7px',
      fontFamily: tok.font.sans,
      opacity: disabled ? 0.5 : 1,
      transition: 'transform 0.08s ease',
    }"
  >
    <slot />
  </button>
</template>
