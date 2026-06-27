<template>
  <div class="home">
    <quickTip></quickTip>
    <div class="banner">
      <div class="head">
        <div class="logo"><a href=""><span>Yoren</span><span>'s</span></a></div>
        <p>好好学习，天天敲代码~</p>
      </div>
      <articleEle :dataList="aList" @changeList="changeList"></articleEle>
    </div>
  </div>
</template>

<script>
import {getArticles} from '@/api/article'
import articleEle from '@/components/articleEle.vue'
import quickTip from '@/components/quickTip.vue';
export default {
  data(){
    return{
      aList:[],
      page:1,
      upToBottom:false,
     firstTime:true
    }
  },
 
    methods:{
      async changeList(x){
        this.aList.splice(x,1)
        await this.reload()

      },
        async getArticles(){
          const data=await getArticles(this.page)
          // console.log(data.total)
          // const newArticles = data.list.filter(article => !this.aList.some(existingArticle => existingArticle._id === article._id));
          // this.aList.push(...newArticles);
         

          this.aList.push(...(data.list))
         if(this.aList.length==data.total)
         {
            this.upToBottom=true
         }
          this.page++
           this.firstTime = false
        },
         async ifBottom(){
          const isBottom=window.innerHeight+ document.documentElement.scrollTop >= document.documentElement.scrollHeight
          if(isBottom&&!this.firstTime){
            if(!this.upToBottom) await this.getArticles()
          }
        },
        async reload(){
           this.aList = []
            this.page = 1
            this.firstTime=true
          this.upToBottom = false
          await this.getArticles();
        }
        
    },
      components:{
        articleEle,
        quickTip
      },
      async created(){
        
      // this.aList=[]
        // this.getArticles()
        // console.log(this.aList)
      },
      async mounted(){
        //  await this.getArticles();
        //   window.addEventListener('scroll',this.ifBottom)
      },
      beforeDestroy(){
        window.removeEventListener('scroll', this.ifBottom)
      },
      async activated(){
        if(this.$store.state.article.change.isHomeChange==true||this.firstTime)
        {
          this.$store.commit('article/setHomeIndex', false)
           await this.reload()
        }
         window.addEventListener('scroll', this.ifBottom)

      },
      deactivated(){
        window.removeEventListener('scroll', this.ifBottom)
      }
}
//e3b5d1
</script>

<style lang="less" scoped>
.home{
  width: 100%;
  background-color:#130C25d9;
  margin-top: 80vh;
}
.home .banner{
  width: 1200px;
  // background-color: #fff;
  margin: 0 auto;
}
.head{
  width: 100%;
  text-align: center;
  // background-color: aqua;
  padding-bottom: 20px;
  margin-bottom: 50px;
  border-bottom:2px solid  #e3b5d1;
}
.head p{
  color: #fff;
}
.logo a :nth-child(1){
  color: #E3C420;
  font-weight:900;
  font-size: 50px;
}
.logo a :nth-child(2){
  color: #FF1A89;
  font-weight: 900;
  font-size: 46px;
}


</style>