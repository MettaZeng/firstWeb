<template>
  <div id="app">
    <!-- <sliderPage></sliderPage> -->
      
        
        
        <musicPlayer></musicPlayer>
           <keep-alive include="layOut">
             <router-view></router-view>
           </keep-alive>
    
       
        
      
  </div>
</template>

<script>

// import sliderPage from '@/views/layout/sliderPage.vue'
import musicPlayer from './components/musicPlayer.vue';
export default {
  //  created(){
  //   Message({}).close()
  //  }
    components:{
     musicPlayer,
    }
}
</script>

<style lang="less">

</style>