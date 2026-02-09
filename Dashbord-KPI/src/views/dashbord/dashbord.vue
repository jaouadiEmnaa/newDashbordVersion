<template>
    <div class="container__header" >
       <DropdownSelection style="position: absolute;" :visible="visibility" :default-text="machineName" :menuList="machineList" width="250px" @toggle="visibility=!visibility" @select="selectItem"  :style="{
    border: '1px solid #d4d4d5',
    boxShadow: '0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5'
  }" ></DropdownSelection>
    </div>
     

    <div class="container_content" >
     <div class="row">
      <Card width='35%' height="300px" title="TRG" name="Current:" value="45%">
       
        <template #content>
          <div style="width:100%">
          <!--div class="content__card__header">
          <p>Current:{{ oee }}% </p>
          </div-->
          <div class="content__card__content" >
          <div style="display: flex;align-items: center;flex-direction: column;justify-content: space-between;width:50%;">
          
          <TextIcon width="35vh" :icon="Time" name="Current Cycle Time" :value="currentCycleTime" iconWidth="25px" iconHeight="25px" color="rgba(237, 147, 107, 1)"></TextIcon>
          <TextIcon width="35vh" :icon="theor" name="Theoretical Cycle Time" :value="idealCycleTime" iconWidth="25px" iconHeight="25px" ></TextIcon></div>
          
          <Doughnt :dataList="datListOee" style="width:50%"></Doughnt>
          
          </div>
          </div>
        </template>
      </Card> 

      <Card width='35%' height="300px" title="Pick up Rate">
        <template #content>
          <div style="width:100%">
          <!--div class="content__card__header">
          <p>Total Count:1405 </p>
          </div-->
          <div style="display: flex;flex-direction: row;align-items: center;justify-content: space-between;">
          <div style="width:50%">
          <div style="display: flex;align-items: center;flex-direction:row;justify-content: space-around;width:150px;margin:10px">
          <p style="color: #878787;font-family:'Lufga';font-size: 20px;font-weight: 600;">Current:</p>
          <p style="color:rgba(23, 155, 174, 1)">{{ currentPick }}%</p>
      
        </div> 


         <div style="display: flex;flex-direction: row;justify-content: space-around;align-items: center;width:150px;margin:10px">
          <p style="color: #878787;font-family:'Lufga';font-size: 20px;font-weight: 600;">lastShift:</p>
          <p style="color:rgba(237, 147, 107, 1)">{{ lastPick}}%</p>
         </div>

         </div>

          <Doughnt :dataList="datListPickUpRate" :backgroundColorList="['rgba(23, 155, 174, 1)', 'rgba(237, 147, 107, 1)']" style="width:50%"></Doughnt>
          </div>
          </div>
          
        </template>
      </Card> 
        <Card width='28%' height="300px" title="Top 5 Defected Feeder">
        <template #content>
          <div width="100%" style="overflow: auto;height:250px" class="list__scroll">
          <List :columnsName="columnsName"   :dataList="dataListFeeder" :sortableColumns="sortableColumns" width="100%" :columnsWidth="['30%', '40%', '']" @sortAsc="sortListAsc" @sortDesc="sortListDesc"></List>
          </div>
        </template>
      </Card>

    </div> 

     <div class="row">
     
      <Card width='35%' height="300px" title="Productivity" name="current:" :value="currentProductivity">

       
        <template #content>
          <div style="display: flex;flex-direction: row;justify-content: space-between;align-items: center;" >
         
           <Pie :labels="labels" :data="plannedList" :shiftName="shiftName"></Pie>
          </div>
        </template>
      </Card> 

       <Card width='35%' height="300px" title="TRG">
        <template #content>
          <div style="display: flex;flex-direction: row;justify-content: space-between;align-items: center;" >
           <Line :labels="labelsOee" :shiftName="shiftName"  :data="oeePerHourdata" ></Line>
          
          </div>
        </template>
      </Card>

       <Card width='28%' height="300px" title="Top 5 Rejects Rate  by Cost ">
        <template #content>
        
           
             <div  style="overflow: auto;height:250px;width:100%" class="list__scroll">
          <List :columnsName="rejectColumnsName"   :dataList="TopRejectedRate" width="100%" :columnsWidth="['30%', '50%', '']":sortableColumns="sortablerejectColumns"  @sortAsc="sortListRejectsRateAsc" @sortDesc="sortListRejectsRateDes"></List>
          </div>
          
        
        </template>
      </Card>

 
  </div>
  </div>
  </template>
<script setup>
import DropdownSelection from '@/shared/dropdown-selection/dropdown-selection.vue';
import Doughnt from '@/components/doughnut/doughnt.vue';
import Card from '@/shared/card/card.vue';
import {ref} from 'vue';
import TextIcon from '@/shared/text-icon/text-icon.vue';
import Time from './../../assets/icons/Time.svg';
import theor from '../../assets/icons/theoretical.svg';
import { toRaw } from 'vue'
import Pie from '@/components/Pie/Pie.vue';
import Line from '@/components/line/line.vue';
import List from '@/shared/list/list.vue';
import { metricesService } from '@/services/metrices';
import './dashbord.scss';

import SignalRService from '@/services/signalRService';
//import Doughnt from '@/components/doughnut/doughnt.vue';

const machineName=ref('NPM 1');
let oee=ref('');
let currentPick=ref('');
let lastPick=ref('');
let machineList=ref(['Npm','verificationStation','Aoi','line_SMT']);
const visibility=ref(false);
const datListOee=ref([20,40]);
const datListPickUpRate=ref([20,40]);
const shiftName=ref("");
const labels = ref(["2026-02-03T08:30:00","2026-02-03T09:00:00","2026-02-03T12:00:00"]);
const plannedList=ref([[60, 40, 70],[60, 50, 90]])
const dataList=ref('')
const currentCycleTime=ref('');
const idealCycleTime=ref('');
let defaultMachineData=ref({});
let currentProductivity=ref('0');
const labelsOee=ref(["2026-02-03T08:00:00", "2026-02-03T09:00:00", "2026-02-03T12:00:00"]);
const oeePerHourdata=ref([60, 40, 70,22]);

const columnsName= ["position", "partNumber", "quantity"];
const sortableColumns=["quantity"];
const sortablerejectColumns=["cost"];
const rejectColumnsName=["partNumber","cost"];


const dataListFeeder=ref([
        
             
          ])

          const TopRejectedRate=ref([
           
             
          ]) 


      function getDefects(){
        metricesService.fetchDefects().then((response)=>{
          dataListFeeder.value=response.data.data;
          console.log(dataListFeeder.value);
        }).catch((error)=>
      console.log("Error lors de fetch de defects:"+error))
      } 



       function getRejects(){
        metricesService.fetchRejects().then((response)=>{
          TopRejectedRate.value=response.data.data;
          console.log(TopRejectedRate.value);
        }).catch((error)=>
      console.log("Error lors de fetch de defects:"+error))
      }

      let SignalRServiceSocket = new SignalRService();
  SignalRServiceSocket.socket.on("metrics", (response) => {
     console.log(response);
  //all Data
  //dataList.value=response.data.data;
  //machines Names
  //data of default machine value:
  /*defaultMachineData.value=response.data.data.filter((item)=>item.machineName===machineName.value);
  labels.value= toRaw(defaultMachineData).value[0].productivities.map((item) =>formatDate(convertToDate(item.hour)));
  plannedList.value[0]= toRaw(defaultMachineData).value[0].productivities.map(p => p.idealProductivity);
  plannedList.value[1]= toRaw(defaultMachineData).value[0].productivities.map(p => p.currentProductivity);
  currentProductivity.value=toRaw(defaultMachineData).value[0].productivities
  .map(p => p.currentProductivity)
  .reduce((acc, val) => acc + val, 0);
  oee.value=toRaw(defaultMachineData).value[0].oee;
   shiftName.value=toRaw(defaultMachineData).value[0].shiftName;
  currentCycleTime.value=toRaw(defaultMachineData).value[0].cycleTime;
  idealCycleTime.value=toRaw(defaultMachineData).value[0].idealCycleTime=="00:00:00"?"NA":toRaw(defaultMachineData).value[0].idealCycleTime;
  labelsOee.value=toRaw(defaultMachineData).value[0].oeePerHours.map((item) =>formatDate(convertToDate(item.hour)));
  oeePerHourdata.value=toRaw(defaultMachineData).value[0].oeePerHours.map(p => p.oee);
  datListOee.value[0]=oee.value;
  datListOee.value[1]=100-datListOee.value[0];*/

     
     
     
     


      console.log(data);
      // le nouveau code :
     })
function selectItem(item){

  let machine=dataList.value.filter(ele=>ele.machineName==item).map(ele => ({...ele }));
  const productivitiesRaw = machine[0]["productivities"].map(p => toRaw(p));
   labels.value=productivitiesRaw.map((item) =>formatDate(convertToDate(item.hour)));
   plannedList.value[0]=productivitiesRaw.map(p => p.idealProductivity);
   plannedList.value[1]=productivitiesRaw.map(p => p.currentProductivity);
   oee.value=machine[0].oee;
   shiftName.value=machine[0]["shiftName"]
   
   //console.log(machine);
   const oeePerHourRaw = machine[0]["oeePerHours"].map(p => toRaw(p));
   labelsOee.value=oeePerHourRaw.map((item) =>
                formatDate(convertToDate(item.hour))
              );

     /*currentProductivity.value=toRaw(defaultMachineData).value[0].productivities
  .map(p => p.currentProductivity)
  .reduce((acc, val) => acc + val, 0);*/

  currentProductivity.value=productivitiesRaw.map(p => p.currentProductivity).reduce((acc, val) => acc + val, 0);
   oeePerHourdata.value=oeePerHourRaw.map(p => p.oee);
   currentCycleTime.value=machine[0].cycleTime;
   idealCycleTime.value=machine[0].idealCycleTime=="00:00:00"?"NA":machine[0].idealCycleTime;
   datListOee.value[0]=oee.value;
   datListOee.value[1]=100-datListOee.value[0];
 
  machineName.value=item;
  visibility.value=false;

}

function sortListRejectsRateDes(){ 

   TopRejectedRate.value.sort((a, b) => {
    return a.cost - b.cost; // croissant
 
}) }


function sortListRejectsRateAsc(){ 

   TopRejectedRate.value.sort((a, b) => {
  
    return b.cost-a.cost; // croissant
  });} 



function sortListAsc(){ 

dataListFeeder.value.sort((a, b) => {
    
    return a.quantity - b.quantity; // croissant
  }); 


} 



function sortListDesc(){
dataListFeeder.value.sort((a, b) => {
    return b.quantity - a.quantity; // croissant
  }); 


}  

    function formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      return `${year}-${month}-${day}T${hours}:${minutes}:00`; // Format ISO
    }

    function convertToDate(hourString) {
      const [hours, minutes] = hourString.split(":"); // Diviser l'heure en heures et minutes
      const currentDate = new Date(); // Créer un objet Date avec la date et l'heure actuelles
      currentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0); // Définir l'heure et les minutes
      return currentDate; // Retourner l'objet Date avec l'heure définie
    }

function getMetrices(){
 metricesService.fetchMetrices().then((response)=>{
  
  console.log(response.data.data.map(item=>item.machineName))
  //all Data
  dataList.value=response.data.data;
  //machines Names
  machineList.value=response.data.data.map(item=>item.machineName);
  //data of default machine value:
  defaultMachineData.value=response.data.data.filter((item)=>item.machineName===machineName.value);
  labels.value= toRaw(defaultMachineData).value[0].productivities.map((item) =>formatDate(convertToDate(item.hour)));
  plannedList.value[0]= toRaw(defaultMachineData).value[0].productivities.map(p => p.idealProductivity);
  plannedList.value[1]= toRaw(defaultMachineData).value[0].productivities.map(p => p.currentProductivity);
  currentProductivity.value=toRaw(defaultMachineData).value[0].productivities
  .map(p => p.currentProductivity)
  .reduce((acc, val) => acc + val, 0);
  oee.value=toRaw(defaultMachineData).value[0].oee;
   shiftName.value=toRaw(defaultMachineData).value[0].shiftName;
  currentCycleTime.value=toRaw(defaultMachineData).value[0].cycleTime;
  idealCycleTime.value=toRaw(defaultMachineData).value[0].idealCycleTime=="00:00:00"?"NA":toRaw(defaultMachineData).value[0].idealCycleTime;
  labelsOee.value=toRaw(defaultMachineData).value[0].oeePerHours.map((item) =>formatDate(convertToDate(item.hour)));
  oeePerHourdata.value=toRaw(defaultMachineData).value[0].oeePerHours.map(p => p.oee);
 
      datListOee.value[0]=oee.value;
   datListOee.value[1]=100-datListOee.value[0];

  
 
 

 })

.catch((error)=>{
     console.error("Erreur lors du fetch des machines:", error);
     
  })
}  

function fetchPickandRate(){
  metricesService.fetchPickRate().then((response)=>{
    currentPick.value=response.data.data["current"]["pickupRate"];
    lastPick.value=response.data.data["previous"]["pickupRate"];
    datListPickUpRate.value[0]=response.data.data["current"]["pickupRate"];
    datListPickUpRate.value[1]=response.data.data["previous"]["pickupRate"];
  }) 
  .catch((error)=>{
      console.log("Error lors du fetch de pich and rate :",error)
  })
} 



getMetrices();
getDefects();
getRejects();
fetchPickandRate();
</script>
