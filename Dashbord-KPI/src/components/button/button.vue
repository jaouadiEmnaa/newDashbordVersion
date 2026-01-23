<template>
  <div
    class="btn"
    :class="[
      'btn-' + variant,
      'btn--' + size,
      disabledstate ? 'btn--disabled' : '',
    ]"
    @click="emit('close')"
  >
    <span>{{ label }}</span>
    <img :src="icon" class="btn-icon" v-if="withIcon" />
  </div>
</template>
<script setup>
import "./button.scss";
defineProps({
  icon: {
    type: String,
    default: "",
  },
  label: {
    type: String,
    default: "",
  },

  disabledstate: {
    type: Boolean,
    default: false,
  },
  variant: {
    type: String,
    default: "primary",
  },
  size: {
    type: String,
    default: "small" | "large" | "meduim",
  },
  withIcon: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits["click"];
</script>
