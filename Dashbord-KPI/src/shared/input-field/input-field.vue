<template>
    <div class="field">
        <div class="label" :class="['label--'+size]">
    <p :class="{ 'label-required': required }">{{ label }}</p>
  </div>
        <div class="input" :style="{height:inputHeight,width:inputWidth}">
        <input :type="type" :placeholder="placeholder" :style="{width:inputWidth}" @keyup="emit('keyup',$event.target.value)"></input>
        </div>
    </div>
</template>

<script setup>
    import './input-field.scss';

    defineProps({
        type:{
            type:String,
            default:'text'
        },
        placeholder:{
            type:String,
            default:''
        },
        label:{
            type:String,
            default:''
        },
        required:{
            type:Boolean,
            default:false
        },
        inputWidth:{
            type:String,
            default:''
        },
        inputHeight:{
            type:String,
            default:''
        },

        size:{
          type:String,
          default:"meduim"
        }
    })

    const emit=defineEmits(['keyup'])
</script>
