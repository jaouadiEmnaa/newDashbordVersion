<template>
  <div class="content">
    <slot />
  </div>
</template>

<script setup>
import "./card-content.scss";
defineProps({
  height: {
    type: String,
    default: "",
  },
});
</script>
