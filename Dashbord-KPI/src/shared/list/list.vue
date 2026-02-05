<template>
  <table :style="{ width }">
    <!-- HEADER -->
    <thead>
      <tr>
        <th
          v-for="(column, index) in columnsName"
          :key="index"
          :style="{ width: columnsWidth[index], textAlign: 'center' }" 
        >
          {{ column }}
          <img  src ="../../assets/icons/Up.svg" v-if="sortableColumns.includes(column) && showIcon==false" @click="sortedAsc">
          <img src ="../../assets/icons/Down.svg" v-if="sortableColumns.includes(column) && showIcon==true" @click="sortedDes">
        </th>
          
      </tr>
    </thead>

    <!-- BODY -->
    <tbody>
      <tr v-for="(row, id) in dataList" :key="id">
        <td
          v-for="(col, colIndex) in columnsName"
          :key="colIndex"
          :style="{ width: columnsWidth[colIndex], textAlign: 'center' }"
        >
          {{ row[col] }}

        </td>
       
      </tr>
    </tbody>
  </table>
</template>


<script setup>
  import './list.scss';
  import {ref} from 'vue';
 defineProps({

    width: {
      type: String,
      default: "",
    },
    dataList: {
      type: Array,
      default: () => [],
    },
    columnsName: {
      type: Array,
      default: () => [],
    }, 

     columnsWidth: {
      type: Array,
      default: () => [],
    },
   
   sortableColumns:{
      type:Array,
      default:()=>[]
    }
 }) 


//const down=ref(false);
 const emit=defineEmits(['sortAsc','sortDesc'])
 const showIcon=ref(false)

 function sortedAsc(column){
  console.log("asc")
  emit('sortAsc',column);
  showIcon.value=true
 } 

function sortedDes(column){
  emit('sortDesc',column);
  showIcon.value=false
 } 
</script>
