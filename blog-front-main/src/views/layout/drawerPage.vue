<template>
  <div class="drawer">
    <div class="logout el-icon-s-unfold" @click="logout" v-if="index>=2"></div>
    <befLogin v-if="index==0" @handleLogin="handleLogin" @hideDraw="hideDraw"></befLogin>
    <regPage v-else-if="index==1" @handleLogin="handleLogin"  @hideDraw="hideDraw"></regPage>
    <aftLogin v-else-if="index==2" @handleLogin="handleLogin"  @hideDraw="hideDraw"></aftLogin>
    <edifyPage v-else @handleLogin="handleLogin"  @hideDraw="hideDraw"></edifyPage>
  </div>
</template>

<script>
import befLogin from './login/befLogin.vue'
import aftLogin from './login/aftLogin.vue'
import regPage from './login/regPage.vue'
import edifyPage from './login/edifyPage.vue'
import { removeInfo } from '@/utils/Storage'
export default {
    data(){
        return{
            
        }
    },
    props:['index'],
    components:{
        befLogin,
        aftLogin,
        regPage,
        edifyPage
    },
    methods:{
      logout(){

        this.$confirm('确定要注销吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then( () => {
         this.$message({
          message: '注销成功啦~',
          type: 'success',
          duration: 1000
        });
        removeInfo()
        this.handleLogin(0)
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        });
      });


      },
      handleLogin(x){
        this.$emit('handleLogin',x)
      },
      hideDraw(){
        this.$emit('hideDraw')
      }
    }
}
</script>

<style lang="less" scoped>
.drawer{
    width: 30%;
    height: 100%;
    position: fixed;
    z-index: 9999;
    top: 0;
    left: -30%;
    background-color:  #220F4B;
    transition: 0.5s;
    border-bottom-right-radius:20px ;
    border-top-right-radius:20px ;
    overflow: hidden;
    box-shadow: 2px 2px 10px rgb(69, 68, 68);
}
.logout{
  position: absolute;
  width: 50px;
  height: 50px;
  top: 20px;
  right: 20px;
  line-height: 50px;
  text-align: center;
  font-size: 40px;
  color:#fe54c3;
  cursor: pointer;
}
</style>