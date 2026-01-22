<template>
  <div class="header">
    {{ title }}
  </div>
</template>

<script setup>
import "./card-header.scss";
defineProps({
  title: {
    text: String,
    default: "",
  },

});
</script>
