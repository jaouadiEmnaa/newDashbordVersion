<template>

  <Modal width="500px" height="220px" borderBottom="none"  @click="emit('closeModal')">

 <template #content>

  <div class="delete-modal" >
    <!--div class="icon">
      <img src=".././../../assets/icons/DeleteTrash.png" />
    </div-->
    <div class="content">
      <p class="title" :style="{color:titleColor}">Confirm your service Deletion</p>
      <p class="description">
        Are you sure you want to delete this cycle Time?
      </p>
    </div>
 </div>

</template>

 <template #footer>

          <div class="action"
            style="
              display: flex;
              flex-direction: row;
              align-items: center;
              justify-content: space-around;
              margin: 10px;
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
              @click="emit('delete')"
              
            ></Button>
          </div>
        

 </template>

  </Modal>
</template>

<script setup>
import "./confirmDelete.scss";
import Button from "@/shared/button/button.vue";
import Modal from "@/shared/modal/modal.vue";

const emit=defineEmits(['closeModal','delete'])


  
 
;
</script>
