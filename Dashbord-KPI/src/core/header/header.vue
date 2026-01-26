<template>
  <div class="menu">
    <router-link
     class="item"
      v-for="item in items"
      :key="item.label"
      :class="{ active: activeItem === item.label }"
      @click="activeItem = item.label"
     :to="item.to"
    >
      {{ item.label }}
    </router-link>
  </div>
</template>

<script setup>
import "./header.scss";

import { ref } from "vue";

const activeItem = ref("Dashboard");

const items = [
  { label: "Dashboard", to: "/" },
  { label: "Configure", to: "/configure" },
  { label: "Settings", to: "/settings" }
];
</script>
