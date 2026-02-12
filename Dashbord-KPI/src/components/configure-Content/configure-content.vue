<template>
  
  <div class="configure-content" v-for="(item,index) in data" >
      <div style=" width:80%; display: flex;flex-direction: row;align-items: center;justify-content:space-around">
      <div style="width:40%;">
      <span class="name" >lineName:</span>
       <span class="value">{{ item['lineName'] }}</span>
       </div>
       
       <div style="width:40%">
         <span class="name">productName:</span>
       
       <span class="value">{{ item['productName'] }}</span>
        </div>
        <div>
         <span class="name">cycleTime:</span>
       <span class="highlight" >{{ item['cycleTime'] }}s</span>
       </div>

      <!--span v-if="key.toUpperCase()=='CYCLETIME' " class="value highlight" >{{ value }}s</span>
        <span v-else class="value" >{{ value }}</span-->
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
    <!--Button
      buttonSize="small"
      variant="secondary"
      label="delete"
      :withIcon="true"
      :icon="Delete"
      iconSize="meduim"
      @click="openModalDelete(item)"
    ></Button-->
  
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
    <UpdateCycleTime v-if="openModal" @closeModal="closeModal" :item="itemUpdated" @success="notifsuccess" @fail="notifFail"></UpdateCycleTime>

        <Notification   v-if="notifSuccess" notification="success"  description="The cycle Time has been successfully updated" @close="notifSuccess=false" ></Notification>
      

         
          <Notification   v-if="notifFailed"   notification="failed"  description="Failed to update cycle Time" @close="notifFailed=false"></Notification>
         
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
import Notification from "@/shared/Notification/Notification.vue";
import "./configure-content.scss";
import {ref} from 'vue';
import UpdateCycleTime from "../modals/update-cycleTime-modal/update-cycleTime.vue";
import ConfirmDelete from "../modals/confirm-delete-modal/confirmDelete.vue";
const emit=defineEmits(['update','delete'])
const openModal=ref(false);
const confirmDelete=ref(false);
const itemUpdated=ref('');
const notifSuccess=ref(false);
const notifFailed=ref(false)
let itemDeleted={};

function update(item){
    //console.log(item)
    console.log(item);
    itemUpdated.value=item
     openModal.value=true;
}

function openModalDelete(item){ 
  itemDeleted=item
  confirmDelete.value=true;
   

}
function closeModal(){
  openModal.value=false;
  //notifSuccess.value=true;
} 

function notifsuccess(){
  notifSuccess.value=true;
} 

function notifFail(){
  notifFail.value=true;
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
