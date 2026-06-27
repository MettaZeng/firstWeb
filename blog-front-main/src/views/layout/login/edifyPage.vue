<template>
  <div class="box">
    <label for="avatarInput">
        <div class="img">
          <img :src="file" alt="">
        </div>
    </label>
    <input class="file" type="file" id="avatarInput" @change="handleChange">
    <!-- <input type="text" v-model="name"> -->
    <div class="account"><div class="text">昵称</div><input 
    type="text" 
    v-model="name"
    ></div>
     <div class="button">
            <div class="loginButton" @click="submit">确定</div>
            <div class="back" @click="hideDraw">取消</div>
        </div>
  </div>
</template>

<script>
import { edify } from '@/api/user';
export default {
    data(){
        return{
            file:'',
            name:'',
            
        }
    },
    methods:{
        isEdify() {
            this.$emit('handleLogin', 2)
        },
        handleChange(e){
            //this指向问题，箭头函数
            var reader = new FileReader();
            reader.onload =  (el)=> {
                this.file = el.target.result;
                 console.log(this.file)
            };
            reader.readAsDataURL(e.target.files[0]);
            // this.file=e.target.files[0]
           
           
        },
        async edify(obj){
            await edify(obj)
            this.isEdify()
        },
        async submit(){
            const data={
                uid:this.$store.state.user.userInf.uid,
                userName:this.name,
                avatar:this.file
            }
            
            this.edify(data)
        },
         hideDraw() {
            this.$emit('hideDraw')
            this.$emit('handleLogin', 2)
        }
    },
    created(){
        this.file=this.$store.state.user.profile.avatar
        this.name=this.$store.state.user.profile.userName
    }
}
</script>

<style lang="less" scoped>
.box{
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding-bottom: 40px;
}
img{
  width: 150px;
}
.img{
  margin-top: 100%;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
}

.text{
    height: 100%;
    line-height: 50px;
    font-size: 18px;
    font-weight: bold;
    color: #EC38ED;
}
.account{
    width: 60%;
    height: 50px;
    
    display: flex;
    margin-top: 30px;
    border-bottom: 2px solid #2F00FF;
    
}
.file{
    display: none;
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
.button{
    width: 80%;
    display: flex;
    justify-content: space-between;
    margin-top: 400px;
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