<template>
  <div class="ui__modal" :style="{ width: width, height: height }">
    <ModalHeader :modalTitle="modalTitle" @click="emit('close')" style="height:10%" :borderBottom="borderBottom"></ModalHeader>
    <ModalContent style="height:70%;display: flex;flex-direction: column;justify-content: space-around;">
      <slot name="content"></slot>
    </ModalContent>
    <ModalFooter >
      <slot name="footer"></slot>
    </ModalFooter>
  </div>
</template>

<script setup>
import ModalFooter from "./modal-footer/modal-footer.vue";
import ModalHeader from "./modal-header/modal-header.vue";
import "./modal.scss";
defineProps({
  width: {
    deault: "",
    type: String,
  },
  height: {
    default: "",
    type: String,
  },

  modalTitle: {
    default: "",
    type: String,
  },
   borderBottom:{
    type:String,
    default:'1px solid rgba(204, 204, 204, 1)'
  }
});
const emit = defineEmits(["close"]);
</script>
