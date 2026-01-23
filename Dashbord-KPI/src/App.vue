<script setup>
import dropdownSelection from "./components/dropdown-selection/dropdown-selection.vue";
import {ref} from "vue";
const data = ["male", "female"];
const defaultText=ref('Gender');
const toggle=ref(false)
function selectedValue(value){
defaultText.value=value;
toggleState();

}
function toggleState(){
  toggle.value=!toggle.value
}
</script>

<template>
  <main></main>
  <dropdownSelection
    :default-text="defaultText"
    :menu-list="data"
    width="150px"
    height="40px"
    @toggle="toggleState"
    @select="selectedValue"
    :visible="toggle"
  ></dropdownSelection>
   
</template>

<style scoped></style>
