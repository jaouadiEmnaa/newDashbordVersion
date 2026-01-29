<script setup>
import Header from './core/header/header.vue';


</script>

<template>
  <main></main>
  <div style="height:30%">
  <Header></Header>
   <!--router-view /-->

   </div>
   <div>
  <router-view />
 
   </div>
</template>

<style >
body{
  background-color: rgb(241, 241, 241);
  padding: 7px;
}

</style>
