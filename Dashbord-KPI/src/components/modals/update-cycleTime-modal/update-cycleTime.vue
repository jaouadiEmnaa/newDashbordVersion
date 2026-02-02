<template>
  <modal
    width="350px"
    height="450px"
    modalTitle="Update Cycle Time"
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
            :defaultText="item['Line']"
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
          style="position: absolute;top:47%"
            :defaultText="item['Product']"
            backgroundColor="rgb(243, 243, 243)"
             :visible="showproducts"
             @toggle="showproducts=!showproducts"
             :menuList="productList"
             menuHeight="32px"
             @select="selectedProduct"
             width="90%"
            
          ></DropdownSelection>
          <Label
              style="position: absolute;top:65%"
            label="Theoretical Cycle Time"
            placeholder="select Line"
            :required="true"
          ></Label>

          <InputField :placeholder="item['CycleTime']" type="text"  style="position: absolute;top:71%;" inputWidth="320px" @keyup="CycleTimeValue"></InputField>
          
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
            ></Button>
          </div> 
          
           
        </template>
  </modal>
</template>

<script setup>
import DropdownSelection from "@/shared/dropdown-selection/dropdown-selection.vue";
import InputField from "@/shared/input-field/input-field.vue";
import modal from "@/shared/modal/modal.vue";
import Label from "@/shared/label/label.vue";
import Button from "@/shared/button/button.vue";
import {computed,watch, ref} from 'vue';
const lineList = ["Line1"];
const productList = ["Product1","product2","product3"];
const showLine=ref(false);
const showproducts=ref(false);
const selectedLineValue=ref('select Line');
const selectedproductValue=ref('select Product');
const emit=defineEmits(['closeModal']);
const disabledstate=ref(true);
const props=defineProps({
    item:{
        type:Object,
        default:()=>({})
    }
})


const cycleTimeData={
  "lineName":'',
  "product":'',
  "cycleTime":''
}


function selectedLine(item){
  selectedLineValue.value=item;
  cycleTimeData.lineName=item;
  showLine.value=false;
} 

function selectedProduct(item){
  selectedproductValue.value=item;
  cycleTimeData.product=item
  showproducts.value=false;
} 

function CycleTimeValue(item){
  cycleTimeData.cycleTime=item;
  if(cycleTimeData.cycleTime!=''&& cycleTimeData.product!='' &&cycleTimeData.lineName!='' ){
     disabledstate.value=false
  } 
  else {
    disabledstate.value=true
  }
}

function save(){

   if(cycleTimeData.lineName==''){
   cycleTimeData.lineName=props.item?.Line
   }
   if(cycleTimeData.product==''){
      cycleTimeData.product=props.item?.Product
   }
   if(cycleTimeData.cycleTime==''){
    cycleTimeData.cycleTime=props.item?.cycleTime
   }
   console.log(cycleTimeData)
  emit('closeModal');
  
}
</script>
