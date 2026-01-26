<template>
  <div class="configure-content" v-for="(item,index) in data">
    <div v-for="(value,key) in item">
      <span class="name">{{ key }}:</span>
      <span class="value" :class="{highlight:key.toUpperCase()=='CYCLETIME'?'red':''}">{{ value }}</span>
    </div>
    
    <Button
      buttonSize="small"
      variant="secondary"
      label="delete"
      :withIcon="true"
      :icon="Delete"
      iconSize="meduim"
      @click="emit('delete')"
    ></Button>
    <Button
      buttonSize="small"
      variant="secondary"
      label="update"
      :withIcon="true"
      :icon="Edit"
      iconSize="meduim"
      @click="emit('update')"
    ></Button>
  </div>
</template>

<script setup>
import Button from "@/shared/button/button.vue";
import Edit from "../../assets/icons/Edit.svg";
import Delete from "../../assets/icons/Delete.svg";
import "./configure-content.scss";
const emit=defineEmits(['update','delete'])


defineProps({
  data: {
    type: Array,
    default: () => [],
  },
 
});
</script>
