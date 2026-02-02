<template>
  
  <div class="configure-content" v-for="(item,index) in data" >
    <div v-for="(value,key) in item">
      <span class="name">{{ key }}:</span>
      <span class="value" :class="{highlight:key.toUpperCase()=='CYCLETIME'}">{{ value }}</span>
    </div>
     <Button
      buttonSize="small"
      variant="secondary"
      label="Edit"
      :withIcon="true"
      :icon="Edit"
      iconSize="meduim"
      @click="update(item)"
    ></Button>
    <Button
      buttonSize="small"
      variant="secondary"
      label="delete"
      :withIcon="true"
      :icon="Delete"
      iconSize="meduim"
      @click="openModalDelete(item)"
    ></Button>
  
  </div>
 
     <div
       
        style="
          z-index: 99999999999999;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        " 
      
      >
    <UpdateCycleTime v-if="openModal" @closeModal="openModal=false" :item="itemUpdated"></UpdateCycleTime>
    </div> 

     <div
       
        style="
          z-index: 99999999999999;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        " 
      
      >
    <ConfirmDelete v-if="confirmDelete" @closeModal="confirmDelete=!confirmDelete" @delete="deleteItem"></ConfirmDelete>
    </div>
</template>

<script setup>
import Button from "@/shared/button/button.vue";
import Edit from "../../assets/icons/Edit.svg";
import Delete from "../../assets/icons/Delete.svg";
import "./configure-content.scss";
import {ref} from 'vue';
import UpdateCycleTime from "../modals/update-cycleTime-modal/update-cycleTime.vue";
import ConfirmDelete from "../modals/confirm-delete-modal/confirmDelete.vue";
const emit=defineEmits(['update','delete'])
const openModal=ref(false);
const confirmDelete=ref(false);
const itemUpdated=ref('')
let itemDeleted={};

function update(item){
    //console.log(item)
    itemUpdated.value=item
     openModal.value=true;
}

function openModalDelete(item){ 
  itemDeleted=item
  confirmDelete.value=true;
   

}

function deleteItem(){
  console.log(itemDeleted)
  emit('delete',itemDeleted)
}
defineProps({
  data: {
    type: Array,
    default: () => [],
  },
 

}); 


</script>
