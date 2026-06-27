<template>
  <div class="box">
    <p class="head">欢迎你~ 随便看看吧！</p>
    <div class="img">
      <img :src="src" alt="">
    </div>
    <div class="name">{{ name }}</div>
     <div class="button">
          <div class="loginButton" @click="handleClick">修改资料</div>
          <div class="back" @click="hideDraw">取消</div>
      </div>
  </div>
</template>

<script>
import { getProfile } from '@/api/user';
export default {
  data(){
    return{
      src:'',
      name: ''
    }
  },
    methods:{
      
      handleClick(){
         this.$emit('handleLogin', 3)
      },
      async getProfile(uid){
        const data=await getProfile(uid)
        const profileData={
          userName: data.userName,
          avatar: data.avatar
        }
        this.$store.commit('user/setProfile',profileData)
        this.src = this.$store.state.user.profile.avatar
       this.name = this.$store.state.user.profile.userName
      },
      hideDraw() {
      this.$emit('hideDraw')
    }
      
    },
    async created(){
      
      this.getProfile(this.$store.state.user.userInf.uid)
      
      // this.getProfile(this.$store.state.user.userInf.uid)
    }
}
</script>

<style lang="less" scoped>
.head{
  margin-top: 100px;
  color: #edeaea;
  text-align: center;
}
img{
  width: 150px;
}

.box{
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding-bottom: 40px;
}
.img{
  margin-top: 20%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
}
.name{
  margin-top: 40px;
  color: #EC38ED;
  font-size: 20px;
  font-weight: bold;
}
.button{
  margin-top: 300px;
}










.button{
    width: 80%;
    display: flex;
    justify-content: space-between;
}
.loginButton,
.back{
    width: 40%;
    height: 50px;
    color: black;
    text-align: center;
    line-height: 40px;
    font-size: 18px;
    font-weight: 600;
    transition: 0.5s;
    cursor: pointer;
}
.loginButton{
    background-color: #fe54c3;
    border: 5px solid  #6934aa;
}
.back{
    background-color: #9a56ee;
     border: 5px solid  #6934aa;
    
}
.loginButton:hover,
.back:hover{
    background-color: #56EE8F;
    color: #f3f0f0;
}
</style>