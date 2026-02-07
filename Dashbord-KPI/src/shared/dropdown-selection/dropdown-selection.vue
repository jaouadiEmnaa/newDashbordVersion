<template>
  <div
    class="ui__dropdown-selection"
    :style="{
      width: width,
      height: height,
      backgroundColor: backgroundColor,
      boxShadow: boxShadow,
      border: border,
    }"

    
  > 
    <div class="dropdown-selected"  @click="emit('toggle')">
      <div class="default-text">{{ defaultText }}</div>
      <img src="../../assets/icons/FullDown.svg"  />
    </div>
    <div class="dropdown-menu" v-if="visible" :style="{  maxHeight: menuHeight }">
      <div
        class="item"
        v-for="item in menuList"
        :key="index"
        @click="emit('select', item)"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup>
import "./dropdown-selection.scss";

defineProps({
  defaultText: {
    type: String,
    default: "",
  },

  width: {
    type: String,
    default: "",
  },

  height: {
    type: String,
    default: "",
  },
  backgroundColor: {
    type: String,
    default: "rgba(255, 255, 255, 1)",
  },

  boxShadow: {
    type: String,
    default: "",
  },

  border: {
    type: String,
    default: "",
  },
  src: {
    type: String,
    default: "",
  },

  menuHeight: {
    type: String,
    default: "",
  },
  menuList: {
    type: Array,
    default: () => [],
  },
  visible: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["select", "toggle"]);
</script>
