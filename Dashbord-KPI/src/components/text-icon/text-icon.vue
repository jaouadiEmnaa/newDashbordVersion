<template>
  <div class="text-icon" :style="{ width: width }">
    <img :src="icon" :style="{ width: iconWidth, height: iconHeight }" />
    <div>
      <div class="title">{{ name }}</div>
      <div class="value" :style="{ color: color }">{{ value }}</div>
    </div>
  </div>
</template>

<script setup>
import "../text-icon/text-icon.scss";

defineProps({
  width: {
    default: "",
    type: String,
  },
  icon: {
    default: "",
    type: String,
  },

  iconWidth: {
    default: "",
    type: String,
  },
  iconHeight: {
    default: "",
    type: String,
  },
  name: {
    default: "",
    type: String,
  },
  value: {
    default: "",
    type: String,
  },
  color: {
    default: "",
    type: String,
  },
});
</script>
