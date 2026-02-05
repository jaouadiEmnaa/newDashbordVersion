<template>
    <div class="container__header">
       <DropdownSelection style="position: absolute;" :visible="visibility" :default-text="machineName" :menuList="machineList" width="250px" @toggle="visibility=!visibility" @select="selectItem"  :style="{
    border: '1px solid #d4d4d5',
    boxShadow: '0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5'
  }" ></DropdownSelection>
    </div>
     

    <div class="container_content" >
     <div class="row">
      <Card width='35%' height="300px" title="TRG">
        <template #content>
          <div style="width:100%">
          <div class="content__card__header">
          <p>Current:45% </p>
          </div>
          <div class="content__card__content" >
          <div style="display: flex;align-items: center;flex-direction: column;justify-content: space-between;width:70%">
          
          <TextIcon width="95%" :icon="Time" name="Current Cyle Time" value="00:05:96" iconWidth="25px" iconHeight="25px" color="rgba(237, 147, 107, 1)"></TextIcon>
          <TextIcon width="95%" :icon="Time" name="Theoretical Cyle Time" value="00:05:96" iconWidth="25px" iconHeight="25px" ></TextIcon></div>
          <Doughnt :dataList="datListOee"></Doughnt>
          
          </div>
          </div>
        </template>
      </Card> 

      <Card width='35%' height="300px" title="Pick up Rate">
        <template #content>
          <div style="width:100%">
          <div class="content__card__header">
          <p>Total Count:1405 </p>
          </div>
          <div class="content__card__content" >
          <div style="display: flex;align-items: center;flex-direction:row;justify-content: space-between;width:27%;border:1px solid blue">
          <p style="color: #878787;font-family:'Lufga';font-size: 20px;">Current:</p>
          <p>99.95%</p>
        
        
        </div> 


         
          <Doughnt :dataList="datListOee" :backgroundColorList="['rgba(23, 155, 174, 1)', 'rgba(237, 147, 107, 1)']"></Doughnt>
          
          </div>
          </div>
        </template>
      </Card> 
        <Card width='28%' height="300px" title="Top Defected Feeder">
        <template #content>
          <div width="100%" style="overflow: auto;height:250px" class="list__scroll">
          <List :columnsName="columnsName"   :dataList="dataListFeeder" :sortableColumns="sortableColumns" width="100%" :columnsWidth="['30%', '40%', '']" @sortAsc="sortListAsc" @sortDesc="sortListDesc"></List>
          </div>
        </template>
      </Card>

    </div> 

     <div class="row">
     
      <Card width='35%' height="300px" title="Productivity" name="current:" value="100">

       
        <template #content>
          <div style="display: flex;flex-direction: row;justify-content: space-between;align-items: center;" >
         
           <Pie :labels="labels" :data="plannedList" :shiftName="shiftName"></Pie>
          </div>
        </template>
      </Card> 

       <Card width='35%' height="300px" title="OEE">
        <template #content>
          <div style="display: flex;flex-direction: row;justify-content: space-between;align-items: center;" >
           <Line :labels="labelsOee" :shiftName="shiftName"  :data="oeePerHourdata" ></Line>
          
          </div>
        </template>
      </Card>

       <Card width='28%' height="300px" title="Top Rejects by Cost and Quantity">
        <template #content>
        
           
             <div width="100%" style="overflow: auto;height:250px" class="list__scroll">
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
import passIcon from '../../assets/icons/Pass.svg';
import failIcon from '../../assets/icons/Fail.svg';
import Pie from '@/components/Pie/Pie.vue';
import Line from '@/components/line/line.vue';
import List from '@/shared/list/list.vue';
import './dashbord.scss';
//import Doughnt from '@/components/doughnut/doughnt.vue';

const machineName=ref('AOI');

const machineList=['Npm','verificationStation','Aoi','line_SMT'];
const visibility=ref(false);
const datListOee=ref([20,40]);
const shiftName=ref("Morning");
const labels = ref(["2026-02-03T08:00:00","2026-02-03T09:00:00","2026-02-03T12:00:00"]);
const plannedList=ref([[60, 40, 70],[60, 50, 90]])


const labelsOee=ref(["2026-02-03T08:00:00", "2026-02-03T09:00:00", "2026-02-03T12:00:00"]);
const oeePerHourdata=ref([60, 40, 70,22]);

const columnsName= ["PartName", "FeederPosition", "Quantity"];
const sortableColumns=["Quantity"];
const sortablerejectColumns=["Quantity","Cost"];
const rejectColumnsName=["PartName","Cost"]

const dataListFeeder=ref([
            {
              PartName: "component1",
              FeederPosition:"Reference x",
              Quantity: "5",
            
            }, 
              {
              PartName: "component2",
              FeederPosition:"Reference y",
              Quantity: "6",
            
            },
              {
              PartName: "component3",
              FeederPosition:"Reference z",
              Quantity: "7",
            
            },
              {
              PartName: "component4",
              FeederPosition:"Reference x",
              Quantity: "50",
            
            },
              {
              PartName: "component5",
              FeederPosition:"Reference x",
              Quantity: "10",
            
            },
              {
              PartName: "component",
              FeederPosition:"Reference x",
              Quantity: "30",
            
            },
             
          ])

          const TopRejectedRate=ref([
            {
              PartName: "component1",
              Cost: "7$",
            
            }, 
            
               {
              PartName: "component2",
              Cost: "50$",
            
            }, 
              {
              PartName: "component3",

              Cost: "5$",
            
            }, 
             
          ])
function selectItem(item){

  machineName.value=item;
  visibility.value=false;

}

function sortListRejectsRateDes(){ 

   TopRejectedRate.value.sort((a, b) => {
    const costA = parseFloat(a.Cost.replace("$",""));
    const costB = parseFloat(b.Cost.replace("$",""));
    return costA - costB; // croissant
 
}) }


function sortListRejectsRateAsc(){ 

   TopRejectedRate.value.sort((a, b) => {
    const costA = parseFloat(a.Cost.replace("$", ""));
    const costB = parseFloat(b.Cost.replace("$", ""));
    return costB- costA; // croissant
  });} 



function sortListAsc(){
dataListFeeder.value.sort((a, b) => {
    return a.Quantity - b.Quantity; // croissant
  }); 


} 



function sortListDesc(){
dataListFeeder.value.sort((a, b) => {
    return b.Quantity - a.Quantity; // croissant
  }); 


}
</script>
