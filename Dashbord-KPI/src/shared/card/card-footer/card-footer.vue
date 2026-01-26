<template>
  <div class="footer">
    <slot />
  </div>
</template>

<script setup>
import "./card-footer.scss";
defineProps({
  height: { type: String, default: "" },
});
</script>
