<template>
  <div class="detail">
    <div class="bkimg"><img src="" alt="" ref="post">
      <div class="cover"></div>
    <div class="head">
        <div class="title">{{ aList.title }}</div>
        <div class="time">{{ transDate(aList.time) }}</div>
      </div>
    </div>
    
    <div class="content">
      <div class="banner">
          <div class="introduce">
            <div class="tit">简介</div>
            <p>{{ aList.introduce }}</p>
          </div>
      
       <div class="text" v-html="aList.text"></div>
      </div>
    </div>
    <div class="author">
      <div class="img"><img :src="aList.avatar" alt=""></div>
      <p>{{ aList.userName}}</p>
    </div>
  </div>
</template>

<script>
import { getDetail } from '@/api/article'
import { getImageOne } from '@/api/images';
export default {
  data(){
    return{
      aList:{},
      imgUrl:''
    }
  },
    methods:{
      async getDetail(){
        const data=await getDetail(this.$route.query.aId)
        this.aList=data.list
      },
       transDate(d) {
      // const date = new Date()
      const date=new Date(d)
      const year = date.getFullYear()
      const month = ('0' + (date.getMonth() + 1)).slice(-2)
      const day = ('0' + (date.getDate())).slice(-2)
      return `${year}-${month}-${day}`
    },
    async getOnePic(){
        const data = await getImageOne()
      this.imgUrl = data.data.src
      this.$refs.post.src = `${this.imgUrl}`
    }
    },
    async created(){
      this.getDetail()
    },
    async mounted(){
      this.getOnePic()
    }
}
</script>
<style src="@/assets/css/sspai.less" lang="less" scoped></style>
<style lang="less" scoped>
.detail{
  
  min-height: 100vh;
 background-color: #241c35f7;
 color: #8b7f8e;
}
.detail .bkimg{
  width: 100%;
  height: 300px;
  overflow: hidden;
  position: relative;
  box-shadow: 1px 3px 15px rgb(25, 25, 25);
}
.bkimg img{
  width: 100%;
}
.cover{
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  z-index: 1;
  background-color: rgba(38, 25, 51, 0.6);
}
.head{
  width: 100%;
  position:absolute ;
  bottom: 10%;
  z-index: 4;
  text-align: center;
  padding:0 10px;
}
.head .title{
  width: 100%;
  color: #efecec;
  font-size: 40px;
  
}
.head .time{
  color: #fff;
  font-size: 16px;
  text-align:right;
}
.content{
  width: 100%;

}
.banner{
   min-height: 100vh;
  width: 60%;
  margin: 0 auto;
  background-color: #241c35;
  /* background-color: #130C25; */
}
.introduce{
  padding: 40px;
}
.introduce .tit{
  text-align: center;
  color: #EC38ED;
  font-size: 20px;
  margin-bottom: 10px;
}
.introduce p{
  min-height: 80px;
  padding: 10px 30px;
  border: 2px solid #2F00FF;
  border-radius: 10px;
  color: #dbdada;
  font-size: 18px;
  line-height: 40px;
  background-color: #130C25;
}
.author{
  position: absolute;
  width: 17vw;
 height: 17vw;
     background-color: #1d172b;
   border-radius: 20px;
  top: 38%;
  left: 1%;
}
.author{
  display: flex;
  flex-direction: column;
align-items: center;
padding-top:50px;
}
.author .img{
  width: 5vw;
  height: 5vw;
background-color:#000;
border-radius: 50%;
overflow: hidden;

}
.author .img img{
  width: 100%;
}
.author p{
  font-size: 20px;
  color: aqua;
  margin-top: 20px;
}

.text{
  padding: 0 20px;
}


</style>