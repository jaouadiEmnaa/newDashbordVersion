<template>
  <div class="ui__card" :style="{height:height,width:width }">
    <cardHeader :title="title" :value="value" :name="name" :color="color"></cardHeader>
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
import './card.scss';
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
    name: {
    type: String,
    default: "",
  },

    value: {
    type: String,
    default: "",
  },
  color:{
    type:String,
    default:""
  }
});
</script>
