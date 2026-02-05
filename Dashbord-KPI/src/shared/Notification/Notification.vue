<template>
    <div class="Notification__card" :style="{boxShadow:notification==='success'?'0 0 9px #4FC5C2':'0 0 5px red',backgroundColor:backgroundColor}">
         <div class="card__header" >
            <img src="../../../src/assets/icons/close.svg"  @click="close()">
         </div> 
         <div class="card__content">
               <div class="card__image">
                 <img :src="notification==='success'?successIcon:failIcon"/>
                 <p  class="notification" :style="{color:textColor}" >{{ notification }}</p>

               </div>
               <div class="card__description"> 
                 <p class="description">{{ description }} </p>
               </div>

         </div>
         
    </div>
 
</template> 

<script setup> 

import './Notification.scss'
import successIcon from '../../../src/assets/icons/Notification.svg';

import failIcon from '../../../src/assets/icons/Fail.svg';

defineProps({
   img:{
     type:String,
     default:''
   },
   notification:{
      type:String,
      default:''
   },
   description:{
    type:String,
    default:''
   }
})




function close(){ 
  this.$emit('closeNotif')

}




</script>