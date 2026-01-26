<template>
  <div class="menu">
    <a
      v-for="item in items"
      :key="item"
      :class="{ active: activeItem === item }"
      @click="activeItem = item"
    >
      {{ item }}
    </a>
  </div>
</template>

<script setup>
import "./header.scss";

import { ref } from "vue";

const activeItem = ref("Dashboard");

const items = ["Dashboard", "Configure", "Settings"];
</script>
