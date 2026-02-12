<script setup>
import Header from "./core/header/header.vue";
import { ref, watch, onMounted } from "vue";

const darkMode = ref(false);

// Lire le mode dans sessionStorage au démarrage
onMounted(() => {
  const savedMode = sessionStorage.getItem("theme");
  if (savedMode) {
    darkMode.value = savedMode === "dark";
    setTheme(darkMode.value);
  }
});

// Fonction pour appliquer le thème
function setTheme(isDark) {
  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "dark" : "light",
  );
}

// Quand l'utilisateur change le mode
function toggleTheme() {
  darkMode.value = !darkMode.value;
  setTheme(darkMode.value);
  sessionStorage.setItem("theme", darkMode.value ? "dark" : "light");
}

// Optionnel : watcher si tu veux réagir automatiquement
watch(darkMode, (newVal) => {
  setTheme(newVal);
});
</script>

<template>
  <main></main>
  <div style="height: 30%">
    <Header @theme="toggleTheme"></Header>
    <!--router-view /-->
  </div>
  <div>
    <router-view />
  </div>
</template>

<style>
/*body{
  background-color: rgb(241, 241, 241);
  padding: 7px;
}*/

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition:
    background-color 0.3s,
    color 0.3s;
}

:root {
  --bg-color: rgb(241, 241, 241);
  --title-color:rgb(27, 31, 36);
  --text-color: #000000;
  --card-bg: #ffffff;
  --header-color:#eaeaea;
  --card-box-shadow: 0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5;
  --card-header-color: #4d4d4d;
  --table-bg: #ffffff;
  --table-box-shadow: 5px -1px 19px 0px #d4d4d5;
  --modal-bg: #ffffff;
  --modal-box-shadow: 5px -1px 19px 0px #d4d4d5;
  --modal-text-color:#000000;
  --coloumn-list-color:#000000;
  --item-active-color:#f5f5f5;
  --dropDown-color:#ffffff;
  --dropDown-text-color:#000000;
  --btn-outline-color:rgba(255, 255, 255, 1);
  --btn-secondary-color:rgba(243, 243, 243, 1);
  --btn-secondary-textColor:rgb(162, 159, 159);
  --input-bg-color:#ffffff;

}

[data-theme="dark"] {
  --bg-color: rgb(27, 31, 36);
  --text-color: #ffffff;
  --card-bg: transparent;
   --header-color:transparent;
  --title-color:rgb(23, 155, 174);
  --card-box-shadow: rgb(23, 155, 174) -1px -1px 9px 0px;
  --card-header-color: #ffffff;
  --table-bg: transparent;
  --table-box-shadow: rgb(23, 155, 174) -1px -1px 7px 0px;
  --modal-bg: rgb(27, 31, 36);;
  --modal-box-shadow: rgb(23, 155, 174) -1px -1px 7px 0px;
  --modal-text-color:#ffffff;
  --coloumn-list-color:rgb(23, 155, 174);
   --item-active-color:rgba(23,155,174, 0.15);
  --dropDown-color:rgb(27, 31, 36);
  --dropDown-text-color:#ffffff;
  --btn-outline-color:rgb(27, 31, 36);
  --btn-secondary-color:rgba(23,155,174, 0.15);
  --btn-secondary-textColor:rgb(23, 155, 174);
  --input-bg-color:rgb(27, 31, 36);
}
</style>
