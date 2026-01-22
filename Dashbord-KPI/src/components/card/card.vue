<template>
  <div class="ui__card" :style="{ height: height, width: width }">
    <cardHeader :title="title"></cardHeader>
    <cardContent>
      <slot name="content"></slot>
    </cardContent>
    <cardFooter>
      <slot name="footer"></slot>
    </cardFooter>
  </div>
</template>

<script setup>
import cardContent from "./card-content/card-content.vue";
import cardFooter from "./card-footer/card-footer.vue";
import cardHeader from "./card-header/card-header.vue";
defineProps({
  width: {
    type: String,
    default: "",
  },
  height: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
});
</script>
