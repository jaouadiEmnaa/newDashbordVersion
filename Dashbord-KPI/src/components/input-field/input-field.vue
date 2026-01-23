<template>
    <div class="field">
        <Label :label="label" :required="required"></Label>
        <div class="input" :style="{height:inputHeight,width:inputWidth}">
        <input :type="type" :placeholder="placeholder"></input>
        </div>
    </div>
</template>

<script setup>
    import Label from '../label/label.vue';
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
        }
    })
</script>
