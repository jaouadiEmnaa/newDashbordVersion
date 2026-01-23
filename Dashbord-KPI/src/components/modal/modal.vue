<template>
  <div class="ui__modal" :style="{ width: width, height: height }">
    <ModalHeader :modal-title="modalTitle" @click="emit('close')"></ModalHeader>
    <ModalContent>
      <slot name="content"></slot>
    </ModalContent>
    <ModalFooter>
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
});
const emit = defineEmits(["close"]);
</script>
