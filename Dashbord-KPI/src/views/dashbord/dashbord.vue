<template>
    <div class="container__header" >
       <DropdownSelection style="position: absolute;" :visible="visibility" :default-text="machineName" :menuList="machineList" width="250px" @toggle="visibility=!visibility" @select="selectItem"  :style="{
  

  }" ></DropdownSelection>
    </div>
     

    <div class="container_content" >
     <div class="row">
      <Card width='35%' height="300px" title="TRG"  color="rgba(237, 147, 107, 1)">
       
        <template #content>
       


          <div style="height:100%; width:100%;display: flex;align-items: center;justify-content: space-around">

            <div style="height:100%;width:50%;">
              <div style="display: flex;align-items: center;flex-direction: column;justify-content: space-around; width:100%;height:100%">
                <div style="display: flex;flex-direction: row;width: 100%;align-items: center;">
                      <p style="color: #878787;font-family:'Lufga';   font-weight:700;
    font-size: 30px;">Current:</p>
          <p style="color:rgba(237, 147, 107, 1);font-weight: 700;font-size: 30px;">{{ oee }}</p>
                </div>
                
                
                           
          <TextIcon  :icon="Time" name="Current Cycle Time" :value="currentCycleTime" iconWidth="25px" iconHeight="25px" color="rgba(237, 147, 107, 1)"  width="100%" ></TextIcon>
          <TextIcon  :icon="theor" name="Theoretical Cycle Time" :value="idealCycleTime" iconWidth="25px" iconHeight="25px" width="100%" ></TextIcon>

          

                

              </div>
        
            </div>
             
              <div style="height:100%;width:40%;">
               
                  <Doughnt :dataList="datListOee" style="width:100%" :backgroundColorList="['rgba(237, 147, 107, 1)', 'rgba(214, 214, 214, 1)']"></Doughnt>
      
        
            </div>
            </div>
        </template>
      </Card> 

      <Card width='35%' height="300px" title="Pick up Rate">
        <template #content> 
         
          <div style="height:100%; width:100%;display: flex;align-items: center;justify-content: space-around;">

            <div style="height:100%;width: 50%;    display: flex;
    flex-direction: column;
    justify-content: space-around;">
              <div style="display: flex;align-items: center;flex-direction: column;justify-content: space-between; width:100%;height:100px;">
                <div style="display: flex;flex-direction: row;gap:5px;width: 100%;align-items: center;">
                      <p style="color: #878787;font-family:'Lufga';   font-weight:700;
    font-size: 30px;">Current:</p>
          <p style="color:rgba(23, 155, 174, 1);font-weight: 700;font-size: 30px;">{{ currentPick }}%</p>
                </div>
                <div style=" display:flex;flex-direction: row;gap:5px;width: 100%;align-items: center;">
                   <p style="color: #878787;  font-weight:500;
  font-size:22px;">Last Shift:</p>
          <p style="color:rgba(237, 147, 107, 1)">{{ lastPick}}%</p>
                </div>

              </div>
        
            </div>
             
              <div style="height:100%;width:40%;">

                <Doughnt :dataList="datListPickUpRate" :backgroundColorList="['rgba(23, 155, 174, 1)','rgba(214, 214, 214, 1)']" style="width:100%"></Doughnt>
        
            </div>
          </div>

 
      
          
        
          
        </template>
      </Card> 
        <Card width='28%' height="300px" title="Top 5 Defected Feeder" >
        <template #content>
          <div width="100%" style="overflow: auto;height:250px" class="list__scroll">
          <List :columnsName="columnsName"   :dataList="dataListFeeder" :sortableColumns="sortableColumns" width="100%" :columnsWidth="['30%', '40%', '']" @sortAsc="sortListAsc" @sortDesc="sortListDesc"></List>
          </div>
        </template>
      </Card>

    </div> 

     <div class="row">
     
      <Card width='35%' height="300px" title="Productivity" name="current:" :value="currentProductivity" color="rgba(23, 155, 174, 1)">

       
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

const columnsName= [ "partNumber","position", "quantity"];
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
     console.log(JSON.parse(response));
  //all Data
  //dataList.value=response;
  //machines Names
  //data of default machine value:
 
  defaultMachineData.value=JSON.parse(response).filter((item)=>item.machineName==machineName.value);
  console.log(defaultMachineData.value)
  labels.value= toRaw(defaultMachineData).value[0].productivities.map((item) =>formatDate(convertToDate(item.hour)));
  //console.log(toRaw(defaultMachineData).value[0]["MachineName"]);
  plannedList.value[0]= toRaw(defaultMachineData).value[0].productivities.map(p => p.idealProductivity);
  plannedList.value[1]= toRaw(defaultMachineData).value[0].productivities.map(p => p.currentProductivity);
  currentProductivity.value=toRaw(defaultMachineData).value[0].productivities
  .map(p => p.currentProductivity)
  .reduce((acc, val) => acc + val, 0);
  oee.value=toRaw(defaultMachineData).value[0].oee+'%';
  shiftName.value=toRaw(defaultMachineData).value[0].shiftName;
  currentCycleTime.value=toRaw(defaultMachineData).value[0].cycleTime;
  idealCycleTime.value=toRaw(defaultMachineData).value[0].idealCycleTime==null?"NA":toRaw(defaultMachineData).value[0].idealCycleTime;
  labelsOee.value=toRaw(defaultMachineData).value[0].oeePerHours.map((item) =>formatDate(convertToDate(item.hour)));
  oeePerHourdata.value=toRaw(defaultMachineData).value[0].oeePerHours.map(p => p.oee);
  datListOee.value[0]=toRaw(defaultMachineData).value[0].oee;
  datListOee.value[1]=100-datListOee.value[0];
  currentCycleTime.value=toRaw(defaultMachineData).value[0].cycleTime

     
     
     
     


      // le nouveau code :
     }) 


    


  function selectItem(item){

    
  machineName.value=item;
  visibility.value=false;

  getMetrices();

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

function getMachinesList(){
  metricesService.getMachines().then((response)=>{
    //console.log(response)
    machineList.value=response.data.data
  }) 
  .catch((error)=>{
    console.log("error lors du fetch de machines List:"+error)
  })
}

function getMetrices(){
  console.log(machineName.value)
 metricesService.fetchMetrices(machineName.value).then((response)=>{
  
  console.log("getMetrices",response.data.data[0]);
  //console.log(response.data.data.map(item=>item.machineName))
  //all Data
  //dataList.value=response.data.data;
  //machines Names
  //machineList.value=response.data.data.map(item=>item.machineName);
  //data of default machine value:
  defaultMachineData.value=response.data.data[0];
  labels.value= response.data.data[0].productivities.map((item) =>formatDate(convertToDate(item.hour)));
  plannedList.value[0]= response.data.data[0].productivities.map(p => p.idealProductivity);
  plannedList.value[1]= response.data.data[0].productivities.map(p => p.currentProductivity);
  currentProductivity.value=response.data.data[0].productivities
  .map(p => p.currentProductivity)
  .reduce((acc, val) => acc + val, 0);
   oee.value=response.data.data[0].oee+'%';
   shiftName.value=response.data.data[0].shiftName;
  currentCycleTime.value=response.data.data[0].cycleTime;
  idealCycleTime.value=response.data.data[0].idealCycleTime==null?"NA":response.data.data[0].idealCycleTime;
  labelsOee.value=response.data.data[0].oeePerHours.map((item) =>formatDate(convertToDate(item.hour)));
  oeePerHourdata.value=response.data.data[0].oeePerHours.map(p => p.oee);
  datListOee.value[0]=response.data.data[0].oee;
   datListOee.value[1]=100-datListOee.value[0];

  
 
 

 })

.catch((error)=>{
     console.error("Erreur lors du fetch des machines:", error);
     
  })
}  

function fetchPickandRate(){
  metricesService.fetchPickRate().then((response)=>{
    console.log(response);
    //console.log(response.data.data["current"]["pickupRate"]==null)
    currentPick.value=response.data.data["current"]["pickupRate"]==null?0:response.data.data["current"]["pickupRate"];
    //console.log(currentPick.value);
    lastPick.value=response.data.data["previous"]["pickupRate"]==null?0:response.data.data["previous"]["pickupRate"];
    datListPickUpRate.value[0]=response.data.data["current"]["pickupRate"]==null?0:response.data.data["current"]["pickupRate"];
    console.log(datListPickUpRate.value[0]);
    datListPickUpRate.value[1]=(100-(response.data.data["current"]["pickupRate"])).toFixed(2);
    console.log(datListPickUpRate.value[1]);
  }) 
  .catch((error)=>{
      console.log("Error lors du fetch de pich and rate :",error)
  })
} 

  SignalRServiceSocket.socket.on("pickup", (response) => {
     let data=JSON.parse(response);
      currentPick.value=data["current"]["pickupRate"]==null?0:data["current"]["pickupRate"];
    //console.log(currentPick.value);
    lastPick.value=data["previous"]["pickupRate"]==null?0:data["previous"]["pickupRate"];
    datListPickUpRate.value[0]=data["current"]["pickupRate"]==null?0:data["current"]["pickupRate"];
    console.log(datListPickUpRate.value[0]);
    datListPickUpRate.value[1]=(100-(data["current"]["pickupRate"])).toFixed(2);
    
    })
 

     SignalRServiceSocket.socket.on("rejected", (response) => {
      console.log(response);
     TopRejectedRate.value=JSON.parse(response);
    
    }) 
    
       SignalRServiceSocket.socket.on("defects", (response) => {
      console.log(response);
      dataListFeeder.value=JSON.parse(response);
    
    }) 

     /*SignalRServiceSocket.socket.on("pickup", (response) => {
     let data=JSON.parse(response);
      currentPick.value=data["current"]["pickupRate"]==null?0:data["current"]["pickupRate"];
    //console.log(currentPick.value);
    lastPick.value=data["previous"]["pickupRate"]==null?0:data["previous"]["pickupRate"];
    datListPickUpRate.value[0]=data["current"]["pickupRate"]==null?0:data["current"]["pickupRate"];
    console.log(datListPickUpRate.value[0]);
    datListPickUpRate.value[1]=(100-(data["current"]["pickupRate"])).toFixed(2);
    
    })*/

getMetrices();
getDefects();
getRejects();
fetchPickandRate();
getMachinesList();
</script>
