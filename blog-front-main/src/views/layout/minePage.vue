<template>
    <div class="home">
        <div class="banner">
            <div class="head">
                <div class="logo"><a href=""><span>我的</span><span>文章</span></a></div>
                <p>好好学习，天天敲代码~</p>
            </div>
            <articleEle :dataList="aList" @changeList="changeList">
            </articleEle>
        </div>
    </div>
</template>

<script>
import { getMyArticles } from '@/api/article'
import articleEle from '@/components/articleEle.vue'
export default {
    data() {
        return {
            aList: [],
            page: 1,
            upToBottom:false,
        firstTime:true

        }
    },
    methods: {
        async changeList(x) {
            this.aList.splice(x, 1)
             await this.reload()
        },
        async getMyArticles() {
            const query={
                page:this.page,
                uid: this.$store.state.user.userInf.uid
            }
            const data = await getMyArticles(query)
             console.log("1111111")
            const userName = this.$store.state.user.profile.userName
            const avatar = this.$store.state.user.profile.avatar
             const processedList = data.list.map(item => {
                return {
                    ...item,   
                    userName,  
                    avatar     
                }
            })

            // 将处理后的列表添加到 aList
            this.aList.push(...processedList)
            // this.aList.push(...(data.list))
          if(this.aList.length==data.total)  this.upToBottom = true 
            this.page++
             this.firstTime = false
        },
        async ifBottom() {
            const isBottom = window.innerHeight + document.documentElement.scrollTop >= document.documentElement.scrollHeight
            if (isBottom&&!this.firstTime) {
                if(!this.upToBottom) this.getMyArticles()
            }
        },
         async reload() {
            this.aList = []
            this.page = 1
            this.firstTime=true
            this.upToBottom = false
            await this.getMyArticles()
        }
    },
    components: {
        articleEle,
    },
    async created() {
        // this.aList = []
        // this.getMyArticles()
    },
    async mounted() {
       
        //     await this.getMyArticles()

          
        // window.addEventListener('scroll', this.ifBottom)
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.ifBottom)
    },

    async activated() {
        if (this.$store.state.article.change.isMineChange == true||this.firstTime) {
            this.$store.commit('article/setMineIndex', false)
            await this.reload()
        }
        window.addEventListener('scroll', this.ifBottom)

    },
    deactivated() {
        window.removeEventListener('scroll', this.ifBottom)
    }
}
//e3b5d1
</script>

<style lang="less" scoped>
.home {
    width: 100%;
    background-color: #130C25d9;
    margin-top: 80vh;
}

.home .banner {
    width: 1200px;
    // background-color: #fff;
    margin: 0 auto;
}

.head {
    width: 100%;
    text-align: center;
    // background-color: aqua;
    padding-bottom: 20px;
    margin-bottom: 50px;
    border-bottom: 2px solid #e3b5d1;
}

.head p {
    color: #fff;
}

.logo a :nth-child(1) {
    color: #E3C420;
    font-weight: 900;
    font-size: 50px;
}

.logo a :nth-child(2) {
    color: #FF1A89;
    font-weight: 900;
    font-size: 50px;
}


</style>