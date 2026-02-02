<template>
  <div class="label" :class="['label--'+size]">
    <p :class="{ 'label-required': required }">{{ label }}</p>
  </div>
</template>
<script setup>
import "./label.scss";
defineProps({
  label: {
    type: String,
    default: "",
  },
  required: {
    type: Boolean,
    default: false,
  },

  size: {
    type: String,
    default: "meduim",
  },
});
</script>
