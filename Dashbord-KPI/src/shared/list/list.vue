<template>
  <table :style="{ width }" v-if=" dataList.length>0">
    <!-- HEADER -->
    <thead>
      <tr>
        <th 
          style="text-transform: capitalize;color:var(--coloumn-list-color);font-weight:bold;"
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
        <td style="height:40px;font-size: 19px;"
          v-for="(col, colIndex) in columnsName"
          :key="colIndex"
          :style="{ width: columnsWidth[colIndex], textAlign: 'center' }"
        >
         {{ col === 'cost' ? `$${row[col]}` : row[col] }}

        </td>
       
      </tr>
    </tbody>
  </table>
   <div style="height:100%" v-if="dataList.length==0">
   <NoData  ></NoData>
   </div>
  
</template>


<script setup>
  import './list.scss';
  import NoData from '../NoData/NoData.vue';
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
