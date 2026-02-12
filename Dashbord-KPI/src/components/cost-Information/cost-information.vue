<template>
  <div style="position: relative">
    <div class="cost__information">
      <div style="display: flex; align-items: center; gap: 5px; width: 470px">
        <img src="../../assets/icons/File.svg" />
        <div>File Name:</div>
        <div style="color: rgba(79, 197, 194, 1); text-decoration: underline">
          {{ fileName }}
        </div>
      </div>

      <div
        style="
          display: flex;
          align-items: center;
          justify-content: space-between;
        "
      >
        <span>Last Updated:</span>
        <span style="color: rgba(165, 161, 161, 1); text-decoration: underline"
          >{{ lastUpdated }}</span
        >
      </div>

      <div
        style="
          display: flex;
          flex-direction: row;
          justify-content: space-between;
        "
      >
       

        <img src="../../assets/icons/Upload.svg" @click="openFileDialog" />

        <div style="display: flex; flex-direction: row">
          <Button
            variant="outline"
            label="save"
            iconSize="small"
            buttonSize="small"
            style="margin: 5px"
            :disabledstate="disabledstate"
            @click="uploadFile"
          ></Button>

          <!-- Input type file caché -->
          <input
            type="file"
            ref="fileInput"
            style="display: none"
            @change="handleFileChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import "./cost-information.scss";
import { ref } from "vue";
import Button from "@/shared/button/button.vue";
import { cycleTimeService } from "@/services/cycleTimeService";

const fileInput = ref(null);
const fileName = ref("CostComponent2017");
const lastUpdated=ref('12/04/2026');
let disabledstate = ref(true);
const selectedFile = ref(null);
const formData = new FormData();

function openFileDialog() {
  fileInput.value.click();
}
function handleFileChange(event) {
  const file = event.target.files[0];
  if (file) {
    console.log("Fichier sélectionné:", file.name);
    fileName.value = file.name;
    disabledstate.value = false;
    selectedFile.value = file;
    formData.append("file", selectedFile.value);
    // ici tu peux faire un upload ou autre
  }
}



function uploadFile() {
  //console.log('Upload File');
  cycleTimeService
    .uploadFile(formData)
    .then((response) => {
      console.log(response);
       const now = new Date();
      lastUpdated.value =now.toLocaleDateString();
    })
    .catch((error) => {
      console.log(error);
      console.log("Status:", error.response.status);
       console.log("Data:", error.response.data);
    });
}
</script>
