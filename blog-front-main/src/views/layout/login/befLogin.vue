
<template>
  <div class="box">
    <div class="img"><img src="@/assets/loginBk.avif" alt=""></div>
    <div class="head">登录</div>
    <div class="account"><div class="text">账号</div><input type="text" v-model="account"></div>
    <div class="password"><div class="text">密码</div><input type="password" v-model="password"></div>
    <div class="skip">没有账号？ <span class="reg" @click="handleClick">点击注册</span></div>
    <div class="button">
        <div class="loginButton" @click="login({ account: account, password: password })">登录</div>
        <div class="back" @click="hideDraw">取消</div>
    </div>
  </div>
</template>

<script>
import {login} from '@/api/user'
export default {
    data(){
        return{
            account: '',
            password: ''
        }
    },
    methods:{
        isLogin(){
            this.$emit('handleLogin',2)
        },
        handleClick(){
            this.$emit('handleLogin', 1)
        },
        async login(obj){
            const resData=await login(obj)
            const data={
                uid:resData._id,
                admin:resData.admin
            }
            this.$store.commit('user/setUserInf',data)
            this.isLogin()
             
        },
        hideDraw(){
            this.$emit('hideDraw')
        }
    },
    
}
</script>

<style lang="less" scoped>
.box{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 40px;
}
.img{
    width: 100%;
    
}
img{
    width: 100%;
}
.head{
    width: 90%;
    text-align: center;
    font-size: 24px;
    font-weight: 900;
    color:  #E3C420;
    padding-bottom: 20px;
   border:2px solid  #e3b5d1;
   border-radius: 10px;
   margin-top: 20px;
   padding-top: 10px;
}
.text{
    height: 100%;
    line-height: 50px;
    font-size: 16px;
    font-weight: bold;
    color: #EC38ED;
}
.account,
.password{
    width: 80%;
    height: 50px;
    
    display: flex;
    margin-top: 30px;
    border-bottom: 2px solid #2F00FF;
    
}
input{
    flex: 1;
    outline: none;
    border: none;
    text-indent: 20px;
    color: #EC38ED;
    background-color: #220F4B;
    font-size: 20px;
    
}
.skip{
    color: #EC38ED;
    text-align: right;
    width: 80%;
    margin-top: 18px;
}
.reg{
    color:  #E3C420;
    cursor: pointer;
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