<template>
  <div
    class="btn"
    :class="[
      'btn-' + variant,
      'btn--' + buttonSize,
      disabledstate ? 'btn--disabled' : '',
    ]"
  @click="emit('click')">
    <span>{{ label }}</span>
    <img :src="icon" :class="['btn-icon--']+iconSize" v-if="withIcon" />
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
  buttonSize: {
    type: String,
    default: "small" | "large" | "meduim",
  },

  iconSize:{
     type: String,
    default: "small" | "large" | "meduim"|"",
  },
  withIcon: {
    type: Boolean,
    default: false,
  },
});
const emit=defineEmits(['click'])
</script>
