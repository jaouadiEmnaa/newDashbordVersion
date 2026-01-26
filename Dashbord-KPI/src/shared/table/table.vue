<template>
  <div class="ui__table" :style="{ width: width, height: height }">
    <slot name="table_header"></slot>
    <slot name="table_content"></slot>
    <slot name="table_footer"></slot>
  </div>
</template>

<script setup>
import "./table.scss";

defineProps({
  width: {
    type: String,
    default: "",
  },
  height: {
    type: String,
    default: "",
  },
});
</script>
