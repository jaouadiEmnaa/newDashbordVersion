<template>
  <div class="card__header" >
    <p class="header__title">{{ title }}</p>
    <div class="header__info" >
      <p class="name" >{{ name }}</p>
      <p class="value" :style="{color:color}">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
import "./card-header.scss";
defineProps({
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
