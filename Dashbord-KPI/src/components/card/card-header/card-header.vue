<template>
  <div class="header">
    <p class="title">{{ title }}</p>
    <div style="display: flex;flex-direction: row">
      <p class="name">{{ name }}:</p>
      <p class="value">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
import "./card-header.scss";
defineProps({
  title: {
    text: String,
    default: "",
  },
  name: {
    text: String,
    default: "",
  },
  value: {
    text: String,
    default: "",
  },
});
</script>
