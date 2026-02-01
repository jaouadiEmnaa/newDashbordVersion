<template>
  <div class="modal_header">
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
});
</script>
