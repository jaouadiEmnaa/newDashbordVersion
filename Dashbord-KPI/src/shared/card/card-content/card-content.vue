<template>
  <div class="card__content">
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
