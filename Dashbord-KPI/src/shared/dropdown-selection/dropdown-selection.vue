<template>
  <div class="ui__dropdown-selection" :style="{ width: width }">
    <div class="dropdown-selected">
      <div class="default-text" >{{ defaultText }}</div>
      <img src="../../assets/icons/FullDown.svg" @click="emit('toggle')" />
    </div>
    <div class="dropdown-menu" v-if="visible" >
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

  src: {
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
