<template>
  
  <div class="layoutPage">
    <sliderPage></sliderPage>
    <div class="layout" ref="layout">
      <div class="banner">
        <div class="logo"><a href=""><span>Yoren</span><span>'s</span></a></div>
        <ul class="right">
          <li class="option" @click="$router.push('/')">首页</li>
          <li class="option" @click="$router.push('/mine')"
          v-if="$store.state.user.userInf.admin"
          >我的</li>
          <li class="option" @click="$router.push('/home')">更多内容</li>
         <li class="search" ref="search"><span class="el-icon-search"></span><input placeholder="搜点什么吧"
           type="text"
            @focus="focus"
             @blur="blur" 
             v-model="key"
             @keyup.enter="handleEnter"
             ></li>
         <li class="iconLi" @click="toggleDrawer"><span class="icon el-icon-user-solid"></span></li>
        </ul>
      </div>

    </div>
    <div class="post el-icon-edit-outline" @click="$router.push('/post')"
     v-if="$store.state.user.userInf.admin"
    ></div>

    
    
    <!-- 日历 -->
    <div class="cal-button el-icon-date" @click="clickCalen"></div>
    <calendarEle :isVisible="showCalen"></calendarEle>

    <div class="backTop el-icon-top" ref="spec" @click="scrollFunc"></div>

    <drawerPage 
    :index="index" 
    ref="draw" :class="{showDraw:isVisible}" 
    @handleLogin="handleLogin"
    @hideDraw="handleHide"
    ></drawerPage>

   
     <keep-alive>
      <router-view></router-view>
     </keep-alive>
   
  </div>
</template>

<script>
import drawerPage from './drawerPage.vue';
import sliderPage from '@/views/layout/sliderPage.vue'
import calendarEle from '@/components/calendarEle.vue'
export default {
  name:'layOut',
  data(){
    return{
      index:null,
      isVisible:false,
      draw:null,
      key:'',
      showCalen:false
    }
  },
  components:{
    drawerPage,
    sliderPage,
    calendarEle
  },
  watch:{

  },
    methods:{
      scrollFunc() {
      //实现平滑滚动
      document.documentElement.scrollIntoView({
        behavior: 'smooth',
      });
    },
      clickCalen(){
        this.showCalen=!this.showCalen
      },
      scroll(){
       if (window.scrollY >= 500) {
        this.$refs.spec.style.opacity = '1';
      }
       if (window.scrollY < 300) {
        // this.nav.style.transform = 'translateY(0)';
        this.$refs.spec.style.opacity = '0';
      }
        if(window.scrollY>80){
          this.$refs.layout.classList.add('scroll')
        }
        else{
          this.$refs.layout.classList.remove('scroll')
        }
      },
      focus(){
        this.$refs.search.classList.add('border')
      },
      blur(){
        this.$refs.search.classList.remove('border')
      },
      loginStatus(){
        if(!this.$store.state.user.userInf.uid) this.index=0
        else this.index=2
      },
     toggleDrawer() {
        this.isVisible=!this.isVisible
    },
    handleLogin(x){
      this.index=x
    },
    handleHide(){
      this.isVisible=!this.isVisible
    },
    handleEnter(){
      if(!this.key.trim()) { 
        this.$message({
          message: '搜索内容不能为空哦~',
          type: 'warning',
          duration:1000
        });
        
      }
      //(this.$route.fullPath!==to
      else{
        // const to=`/search?key=${this.key}`
        if(this.$route.query.key!==this.key){
          
          this.$router.push({
            path: '/search',
            query: {
              key: this.key
            }
          })
         }
      }
    },
    },
    created(){
      this.loginStatus()
    },
    mounted(){
      window.addEventListener('scroll',this.scroll)
    },
    beforeDestroy(){
      window.removeEventListener('scroll', this.scroll)
    }
}
</script>

<style lang="less" scoped>
.scroll{
  // position: fixed;
  top: 0px;
  
  // background-color: #36225e !important;
  background-color: #5a3c96 !important;
  z-index: 3;
}
.showDraw{
  left: 0;
}
.hideDraw{
  left: -30%;
}
.layoutPage{
  position: relative;
}
.layout{
  position: sticky;
  transition: 0.5s;
  width: 100%;
  height: 60px;
  padding: 0 40px;
  background-color: #36225ed9;
}
.layout .banner{
  height: 60px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  line-height: 60px;
}
.logo a :nth-child(1){
  color: #E3C420;
  font-weight:900;
  font-size: 34px;
}
.logo a :nth-child(2){
  color: #FF1A89;
  font-weight: 900;
  font-size: 36px;
}
.right{
  display: flex;
}
.right li{
  padding: 0 20px;
  color:#9a56ee;
  font-size: 16px;
  font-weight: 600;
}

.right .search{
  background-color:#9a56ee;
  height: 36px;
  align-self: center;
  display: flex;
  padding: 0 10px;
  border-radius: 5px;
  margin: 0 20px;
}
.border{
  border: 1px solid  #fe54c3;
}
.search span{
  align-self: center;
  font-size: 20px;
  padding-right:10px;
  font-weight: bold;
  color: #d2cece;
  
}

.search input{
  outline:none;
  border: none;
  background-color: #9a56ee;
  font-size: 18px;
  color: #d2cece;
}
.search input::placeholder{
  color: #d2cece;
}
.iconLi{
  cursor: pointer;
  display: flex;
}
.icon{
  padding: 2px;
  color: #9a56ee;
  font-size: 30px;
  align-self: center;
  background-color: #fe54c3;
  border: 3px solid #9a56ee;
}
.right .option{
  cursor: pointer;
  transition: all 0.5s;
}
.right .option:hover{
  background-color:#fe54c3;
}
.right .option:hover {
  color: #fff;
}
.post{
  position: fixed;
  width: 100px;
  height: 100px;
  background-color: #36225ed9;
  border: 2px solid aqua;
  right: 2%;
  bottom: 5%;
  border-radius: 50%;
  text-align: center;
  line-height: 100px;
  color: aqua;
  font-size: 40px;
  // font-weight: bold;
  cursor: pointer;
  transition: 0.5s;
}
.post:hover{
  background-color: #fe54c3;
}

.cal-button{
  z-index: 4;
  position:fixed;
  width: 40px;
  height: 50px;
  background-color:   #fe54c3d9;
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
  top:20vh;
  right: 0;
  text-align: center;
  line-height: 50px;
  font-size: 24px;
  font-weight: 500;
  color: aqua;
}
.backTop{
  position: fixed;
  width: 100px;
  height: 100px;
  text-align: center;
  line-height: 100px;
  background-color: #36225ed9;
  bottom: 20vh;
  right: 2%;
  border-radius: 50%;
  color: aqua;
   border: 2px solid aqua;
   font-size: 40px;
   font-weight: bold;
   transition: 0.5s;
   opacity: 0;
}

.backTop:hover{
  background-color: #fe54c3;
}
</style>