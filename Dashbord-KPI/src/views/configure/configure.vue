<template>
  <div class="configure__layout">
    <div class="configure__header">
      <div style="padding-left:30px">Cycle Time</div>
      <div style="padding-left:30px">Cycle Time informations</div>
      <div style="display: flex; justify-content: flex-end">
        <Button
          variant="outline"
          label="Cycle Time"
          :icon="Add"
          :withIcon="true"
          iconSize="meduim"
          buttonSize="meduim"
          @click="openModal"
        ></Button>
      </div>
    </div>
    <div
      style="
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(0.1px);
        z-index: 999;
      "
      v-if="openModalAdd"

    >
      <div
        width="350px"
        height="450px"
        modalTitle="Add Cycle Time"
        style="
          z-index: 99999999999999;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        " 
      
      >
        <addCycleTime @closeModal="closeModal">
          
          
        </addCycleTime>
    </div>
    </div>

    <Table height="400px" class="configure__content">
      <template #table_header>
        <div style="height: 15%">
          <!-- Premier dropdown -->

          <DropdownSelection
            style="position: absolute; left: 50px; margin: 5px"
            :menuList="lineList"
            :defaultText="linedefaultValue"
            width="130px"
            :visible="showLineList"
            @toggle="showLineList = !showLineList"
            @select="selectLine"
            :style="{
              border: '1px solid #d4d4d5',
              boxShadow: '0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5',
            }"
          />

          <!-- Deuxième dropdown -->
          <div>
            <DropdownSelection
              style="position: absolute; left: 250px; margin: 5px"
              :menuList="productList"
              :defaultText="productdefaultValue"
              width="130px"
              :visible="showProductList"
              @toggle="showProductList = !showProductList"
              @select="selectProdct"
              :style="{
                border: '1px solid #d4d4d5',
                boxShadow: '0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5',
              }"
            />
          </div>
        </div>
      </template>
      <template #table_content>
        <configureContent :data="paginatedData" @delete="handeDelete"></configureContent>
      </template>
      <template #table_footer>
        <pagination
          :currentPage=currentPage
          :totalPages=totalPages
          :dataList="data"
          @changePage="currentPage = $event"
        ></pagination>
      </template>
    </Table>

    <div>
      <div class="configure__card__footer">
        <p style="padding-left: 30px">Cost Component Information</p>
        <p style="padding-left: 30px">Upload File</p>
      </div>
     <CostInformation></CostInformation>
  </div>
  </div>
</template>
<script setup>
import Button from "@/shared/button/button.vue";
import Add from "../../assets/icons/Add.svg";
import Table from "@/shared/table/table.vue";

import addCycleTime from "@/components/modals/add-cycleTime-modal/add-cycleTime.vue";
import "./configure.scss";
import { ref,computed } from "vue";
import configureContent from "@/components/configure-Content/configure-content.vue";
import pagination from "@/shared/pagination/pagination.vue";
import DropdownSelection from "@/shared/dropdown-selection/dropdown-selection.vue";
import CostInformation from "@/components/cost-Information/cost-information.vue";


let data = ref([
  { Line: "NMP15", Product: "P14785448", CycleTime: "45s" },
  { Line: "NMP15", Product: "P14785447", CycleTime: "45s" },
  { Line: "NMP18", Product: "P14785447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
   { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
    { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
]);

const currentPage = ref(1)
const itemsPerPage = 5

const totalPages = computed(() =>
  Math.ceil(data.value.length / itemsPerPage)
)

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return data.value.slice(start,start + itemsPerPage)
})
const linedefaultValue = ref("Line N°");
const productdefaultValue = ref("Product");
const lineList = ["Line1"];
const productList = ["Product1", "product2","product3"];
const showLineList = ref(false);
const showProductList = ref(false);
const openModalAdd = ref(false);


function openModal() {
  openModalAdd.value = true;
}

function closeModal(){
  openModalAdd.value = false;
}

function handeDelete(item){
   data.value = data.value.filter(el => el !== item)
   console.log(data.value);
} 

 function selectLine(item){
linedefaultValue.value=item;
showLineList.value=false;
} 


 function selectProdct(item){
productdefaultValue.value=item;
showProductList.value=false;
}
</script>
