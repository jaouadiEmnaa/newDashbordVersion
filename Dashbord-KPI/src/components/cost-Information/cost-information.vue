 
 <template>
   
 
 <div style="position: relative;">  
    
 
       <div  class="cost__information" >
        <div style="display:flex;align-items: center;gap:5px;width:470px;">
          <img src="../../assets/icons/File.svg">
          <div>File Name:</div>
          <div style="color:rgba(79, 197, 194, 1);text-decoration: underline;">{{ fileName }}</div>
        </div>

        <div style="display: flex;align-items: center;justify-content: space-between;">
          <span >Last Updated:</span>
          <span style="color:rgba(165, 161, 161, 1);text-decoration: underline;">27/07/01</span>
        </div>

        <div style="display: flex;flex-direction: row;justify-content: space-between;">
          <!--Button
            variant="outline"
            label="Upload"
            :withIcon="true"
            iconSize="small"
            buttonSize="small"
            style="margin:5px"
            :icon="upload"
          ></Button--> 
          
        <!--InputField type="file" inputWidth="250px"></InputField>
             <Button
            variant="outline"
            label="Upload"
            :withIcon="true"
            iconSize="small"
            buttonSize="small"
            style="margin:5px"
            :icon="upload"
          ></Button-->  
           <!--button @click="openFileDialog">Upload</button-->
           
            <img src="../../assets/icons/Upload.svg" @click="openFileDialog">

            <div style="display: flex;flex-direction: row;">
             <Button
            variant="outline"
            label="save"
            iconSize="small"
            buttonSize="small"
            style="margin:5px;"
            :disabledstate="disabledstate"
             
           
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
    import './cost-information.scss';
    import {ref} from 'vue';
    import Button from '@/shared/button/button.vue';
    //import upload from '../../assets/icons/Upload.svg';
    //import InputField from '@/shared/input-field/input-field.vue'; 

const fileInput = ref(null);
const fileName=ref('CostComponent2017');
let disabledstate=ref(true)

function openFileDialog() {
  fileInput.value.click();
}
function handleFileChange(event) {
  const file = event.target.files[0];
  if (file) {
    console.log('Fichier sélectionné:', file.name);
    fileName.value=file.name;
    disabledstate.value=false
    // ici tu peux faire un upload ou autre
  }
}
</script>