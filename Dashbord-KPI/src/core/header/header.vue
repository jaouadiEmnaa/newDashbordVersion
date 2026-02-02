<template>
  <div class="header">
  
  <div style="width:80%;display: flex;align-items: center;flex-direction: row;gap:50px">
  <p class="title">Unobtainium</p>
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
</div>
  <div style="display: flex;flex-direction: row;align-items:center;justify-content: flex-end;">
  <p class="time" >
        {{ currentTime }}
  </p> 
  <img class="icon" src="../../assets/icons/light-mode.png" @click="emit('theme')">
  </div>
  </div>

</template>

<script setup>
import "./header.scss";
import {  ref, onMounted,watch } from 'vue';
import { useRoute } from "vue-router";

const route = useRoute();
const activeItem = ref("Dashboard");
const currentTime=ref('');
const emit=defineEmits('theme')


const items = [
  { label: "Dashboard", to: "/" },
  { label: "Configure", to: "/configure" },
  { label: "Settings", to: "/settings" }
];
const updateActiveItem = () => {
  const current = items.find(item => item.to === route.path);
  activeItem.value = current ? current.label : "Dashboard";
};

// initialisation
updateActiveItem();

// surveille les changements de route
watch(
  () => route.path,
  () => {
    updateActiveItem();
  }
);
function updateTime() {
 
      const now = new Date();

      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0"); // 
      const year = now.getFullYear();

      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");

      currentTime.value = `${day}/${month}/${year} - ${hours}:${minutes}:${seconds}`;
    } ;
let intervalId;
 onMounted(() => {
  updateTime();
  intervalId = setInterval(updateTime, 1000);
});


</script>
