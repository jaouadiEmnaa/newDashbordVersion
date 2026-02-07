<template>
  <div class="configure__layout">
    <div class="configure__header">
      <div style="padding-left: 30px; font-weight: 600">Cycle Time</div>
      <div style="padding-left: 30px; color: rgba(164, 164, 164, 1)">
        Cycle Time informations
      </div>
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
        <addCycleTime @closeModal="closeModal"> </addCycleTime>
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
            @select="filtrerByLine"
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
              @select="filtrerByProduct"
              :style="{
                border: '1px solid #d4d4d5',
                boxShadow: '0 1px 3px 0 #d4d4d5, 0 0 0 1px #d4d4d5',
              }"
            />
          </div>
        </div>
      </template>
      <template #table_content>
        <configureContent
          :data="data"
          @delete="handeDelete"
        ></configureContent>
      </template>
      <template #table_footer>
        <pagination
          :currentPage="currentPage"
          :totalPages="totalPages"
          :dataList="data"
          @changePage="getCycleTimeList"
        ></pagination>
      </template>
    </Table>

    <div>
      <div class="configure__card__footer">
        <p style="padding-left: 30px; font-weight: 600">
          Cost Component Information
        </p>
        <p style="padding-left: 30px; color: rgba(164, 164, 164, 1)">
          Upload File
        </p>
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
import { ref, computed } from "vue";
import configureContent from "@/components/configure-Content/configure-content.vue";
import pagination from "@/shared/pagination/pagination.vue";
import DropdownSelection from "@/shared/dropdown-selection/dropdown-selection.vue";
import CostInformation from "@/components/cost-Information/cost-information.vue";
import { cycleTimeService } from "@/services/cycleTimeService";
import { eventBus } from "../../services/eventBus";
import { onMounted, onUnmounted } from 'vue';

let data = ref([
  { Line: "NMP15", Product: "P147854488888", CycleTime: "45s" },
  { Line: "NMP15", Product: "P1478----5447", CycleTime: "45s" },
  { Line: "NMP18", Product: "P14785447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P14785777447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P147858447", CycleTime: "45s" },
  { Line: "NMP14", Product: "P14785447", CycleTime: "45s" },
]);

let currentPage = ref(1);
let itemsPerPage = 5;

let totalPages = ref(1);


const linedefaultValue = ref("Line N°");
const productdefaultValue = ref("Product");
const lineList = ["test-unob"];
let productList = ["Product1", "product2", "product3"];
const showLineList = ref(false);
const showProductList = ref(false);
const openModalAdd = ref(false);

function getProductByName() {
  cycleTimeService
    .fetchProducts()
    .then((response) => {
      console.log(response.data.data);
      productList = response.data.data;
    })
    .catch((error) => {
      console.error("Erreur lors du fetch des produits:", error);
    });
}

function openModal() {
  openModalAdd.value = true;
}

function closeModal() {
  openModalAdd.value = false;
}

function handeDelete(item) {
  //data.value = data.value.filter((el) => el !== item);
   cycleTimeService.deleteCycleTime(item.id).then((response)=>{
    console.log(response)
   }).catch((error)=>{
    console.log(error)
   })
   
}


onMounted(() => {
  getProductByName();
  getCycleTimeList();
   eventBus.on('itemUpdated', () => {
     getCycleTimeList();
  });
}); 




onUnmounted(() => {
  eventBus.off('itemUpdated');
});
function getCycleTimeList(page = 1) {

     console.log('getCycleTimeList')
    
      cycleTimeService
        .fetchCycleTime(page,itemsPerPage)
        .then((response) => {
          console.log(response["data"]["data"]["items"]);
          data.value = response["data"]["data"]["items"];
          console.log(data)
          currentPage.value = response["data"]["data"]["currentPage"];
          totalPages.value = response["data"]["data"]["totalPages"];
          //this.getProduct();
        })
        .catch((error) => {
          console.error("Erreur API :", error);
        });

    } 



     function filtrerByProduct(item) {
      //this.showDropDown = false;
      console.log(item)
  productdefaultValue.value = item;
  showProductList.value = false;
  

        cycleTimeService
          .fetchCycleTime(1,5,item).then((response) => {
            data.value = response["data"]["data"]["items"];
            currentPage.value = response["data"]["data"]["currentPage"];
            totalPages.value = response["data"]["data"]["totalPages"];
            
          }).catch((error) => {
            console.error("Erreur API :", error);
            //this.existElement = false;

          });


      }
  
    ;
  

     function filtrerByLine(item) {
      //this.showDropDown = false;
      //console.log(item)
  linedefaultValue.value = item;
  showLineList.value = false;
    
  
        cycleTimeService.fetchCycleTime(1,5,"",item).then((response) => {
          data.value = response["data"]["data"]["items"];
          currentPage.value = response["data"]["data"]["currentPage"];
          totalPages.value = response["data"]["data"]["totalPages"];
          //this.existElement = true
        }).catch((error) => {
          console.error("Erreur API :", error);
          //this.existElement = false;
          //alert("error")
        });
      }


</script>
