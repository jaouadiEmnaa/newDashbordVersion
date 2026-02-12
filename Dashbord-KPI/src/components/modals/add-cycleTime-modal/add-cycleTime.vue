<template>
  <modal
    width="350px"
    height="450px"
    modalTitle="Add Cycle Time"
    style="z-index: 99999999999999;"
    @close="emit('closeModal')"
  >
    <template #content >
          
          <Label
            label="Line"
              style="position: absolute;top:16%"
            placeholder="select Line"
            :required="true"
          ></Label>
          <DropdownSelection 
           style="position: absolute;top:25%"
            :defaultText="selectedLineValue"
            backgroundColor="rgb(243, 243, 243)"
            :visible="showLine"
            width="90%"
            @toggle="showLine=!showLine"
            :menuList="lineList"
            @select="selectedLine"
          ></DropdownSelection>
          <Label
            style="position: absolute;top:39%"
            label="Product"
            placeholder="select Product"
            :required="true"
            
            
              
          ></Label>
          <DropdownSelection
          style="position: absolute;top:47%;border:none "
            :defaultText="selectedproductValue"
            backgroundColor="rgb(243, 243, 243)"
             :visible="showproducts"
             @toggle="showproducts=!showproducts"
             :menuList="productList"
             menuHeight="32px"
             @select="selectedProduct"
             width="90%"
            
          ></DropdownSelection>
          <Label
              style="position: absolute;top:62%"
            label="Theoretical Cycle Time"
            placeholder="select Line"
            :required="true"
          ></Label>

          <InputField placeholder="Cycle Time" type="text" style="position: absolute;top:70%;" inputWidth="320px" inputHeight="15px" @keyup="CycleTimeValue"></InputField>
          
        </template>

        <template #footer>
          <div
            style="
              display: flex;
              flex-direction: row;
              align-items: center;
              justify-content: space-between;
            "
          >
            <Button
              variant="secondary"
              label="Cancel"
              buttonSize="small"
              @click="emit('closeModal')"
            ></Button>

            <Button
              variant="primary"
              label="Save"
              buttonSize="small"
              @click="save"
              :disabledstate="disabledstate"
            ></Button>
          </div>
        </template>
  </modal>

  <!--Notification notification="success" description="cycleTime" v-if="notif==true"></Notification--> 

     <div v-if="notifSuccess" >
          <Notification   notification="success"  description="The cycle Time has been successfully added" @closeNotif="notifSuccess=false"  ></Notification>
         </div> 

         <div v-if="notifFailed" >
          <Notification    notification="failed"  description="Failed to add cycle Time" @closeNotif="notifFailed=false"  ></Notification>
         </div>
</template>

<script setup>
import DropdownSelection from "@/shared/dropdown-selection/dropdown-selection.vue";
import InputField from "@/shared/input-field/input-field.vue";
import modal from "@/shared/modal/modal.vue";
import Label from "@/shared/label/label.vue";
import Button from "@/shared/button/button.vue";
import { cycleTimeService } from "@/services/cycleTimeService";
import {onMounted, ref} from 'vue';
import Notification from "@/shared/Notification/Notification.vue";
const lineList = ["test-unob"];
let productList = ["Product1","product2","product3"];
const showLine=ref(false);
const showproducts=ref(false);
const selectedLineValue=ref('select Line');
const selectedproductValue=ref('select Product');
const emit=defineEmits(['closeModal']);
const notifSuccess=ref(false);
const notifFailed=ref(false);
const notif=ref(false);
const disabledstate=ref(true);
const cycleTimeData={
  "lineName":"",
  "productName":"",
  "cycleTime":""
}

function selectedLine(item){
  selectedLineValue.value=item;
  cycleTimeData.lineName=item;
  showLine.value=false;
} 

function selectedProduct(item){
  selectedproductValue.value=item;
  cycleTimeData.productName=item;
  showproducts.value=false;
} 

function CycleTimeValue(item){
  cycleTimeData.cycleTime=item;
  if(cycleTimeData.cycleTime!=''&& cycleTimeData.productName!='' &&cycleTimeData.lineName!='' ){
     disabledstate.value=false
  } 
  else {
    disabledstate.value=true
  }
}

function fetchProducts(){
  cycleTimeService.fetchAllProducts().then((response)=>{
    productList=response.data.data;
  })
  
    .catch((error) => {
      console.error("Erreur lors du fetch des produits:", error);
    });
  
} 
function save(){
  console.log(JSON.stringify(cycleTimeData));
  
  cycleTimeService.postProduct(cycleTimeData).then((response)=>{
    console.log(response)
    notif.value=true;
    notifSuccess.value=true;
     
  emit('closeModal');

  }).catch((error)=>{
     console.error("Erreur lors du fetch des produits:", error);
      notif.value=true;
      notifFailed.value=true;
  })
  
  //emit('closeModal');
  
} 

onMounted(()=>{
  fetchProducts();
})
</script>
