<template>
  <div class="modal_header" :style="{borderBottom:borderBottom}">
    <p class="modal-title">{{ modalTitle }}</p>
    <img
      class="close-icon"
      src="../../../assets/icons/close.svg"
      @click="emit('close')"
    />
  </div>
</template>
<script setup>
import "./modal-header.scss";
const emit = defineEmits(["close"]);
defineProps({
  modalTitle: {
    type: String,
    default: "",
  },

  borderBottom:{
    type:String,
    default:'1px solid rgba(204, 204, 204, 1)'
  }
});
</script>
