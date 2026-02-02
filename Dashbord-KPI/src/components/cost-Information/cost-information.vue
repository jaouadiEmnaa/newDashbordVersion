 
 <template>
   
 
 <div style="position: relative;">  
    
      <div style="position:absolute;z-index:1000000;left:50%;transform:translate(-50%, -50%);top:50%;">
         <img  style="width:40px;height:40px;" src="../../assets/icons/locked-unob.png"/>
</div>
       <div style=" filter: grayscale(0%) blur(1px);opacity:0.4;" class="cost__information">
        <div style="display: flex;align-items: center;justify-content: space-between;width:19%">
          <img src="../../assets/icons/File.svg">
          <span>File Name:</span>
          <span style="color:rgba(79, 197, 194, 1);text-decoration: underline;">CostComponent2017</span>
        </div>

        <div style="display: flex;align-items: center;justify-content: space-between;width:12%">
          <span >Last Updated:</span>
          <span style="color:rgba(165, 161, 161, 1);text-decoration: underline;">27/07/01</span>
        </div>

        <div>
          <Button
            variant="outline"
            label="Upload"
            :withIcon="true"
            iconSize="small"
            buttonSize="small"
            style="margin:5px"
            :icon="upload"
          ></Button>
        </div>

</div>
 

      </div>
    

    </template> 

    <script setup> 
    import './cost-information.scss';
    import Button from '@/shared/button/button.vue';
    import upload from '../../assets/icons/Upload.svg';
</script>