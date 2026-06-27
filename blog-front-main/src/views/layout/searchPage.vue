<template>
    <div class="home">
        <div class="banner">
            <div class="head">
                <div class="logo"><a href=""><span>搜索</span><span>结果</span></a></div>
                <p>好好学习，天天敲代码~</p>
            </div>
            <articleEle :dataList="aList" @changeList="changeList"></articleEle>
        </div>
    </div>
</template>

<script>
import { search } from '@/api/article'
import articleEle from '@/components/articleEle.vue'
export default {
    data() {
        return {
            aList: [],
            page: 1,
            upToBottom: false,
            key:'',
            firstTime:true,
            // keyChange:false,
            actived:false
        }
    },
    methods: {
        async changeList(x) {
            this.aList.splice(x, 1)
            await this.reload()
        },
        async search() {
            const query={
                page:this.page,
                key:this.$route.query.key
            }
            const data = await search(query)
            this.aList.push(...(data.searchList))
            if(this.aList.length==data.total) this.upToBottom=true
            this.page++
             this.firstTime = false
        },
        async ifBottom() {
            const isBottom = window.innerHeight + document.documentElement.scrollTop >= document.documentElement.scrollHeight
            if (isBottom&&!this.firstTime) {
                if (!this.upToBottom) this.search()
            }
        },
         async reload() {
            this.aList = []
            this.page = 1
            this.firstTime=true
            this.upToBottom = false
            
            // this.keyChange=false
            await this.search();
        }
    },
    components: {
        articleEle,
    },
    async created() {
        // this.search()
    },
    async mounted() {
        // await this.search()
        // window.addEventListener('scroll', this.ifBottom)
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.ifBottom)
    },




    async activated() {
        
        if (this.$store.state.article.change.isSearchChange == true||this.firstTime) {
            this.$store.commit('article/setSearchIndex', false)
            await this.reload()
            this.actived = true
        }
        window.addEventListener('scroll', this.ifBottom)

    },
    deactivated() {
        this.actived=false
        window.removeEventListener('scroll', this.ifBottom)
    },

    //在JavaScript中，引用类型（如数组和对象）是通过引用地址来存储的。这意味着，如果你有一个数组aList，然后把一个新元素添加到它，aList的引用地址保持不变。Vue的响应式系统会检测数据变化，但对于数组和对象，它主要依赖引用的变化来决定是否需要更新视图。

    //当你重置aList为一个新的数组（[]），你实际上改变了aList的引用地址。这会触发Vue的响应式系统，通知它视图需要更新。

    //相对而言，如果只是使用push方法添加元素，aList的引用不会改变，因此Vue不会检测到变化，视图不会更新。因此，在需要触发更新的情况下，创建新数组或使用Vue.set等方法来更新对象属性都是有效的。
     watch: {
        
    '$route.query.key': function(){
        // this.page = 1;
        //     this.aList = [];
        //    this.upToBottom= false
        //     this.firstTime= true
        // this.search()
    //    this.keyChange=true
       if(this.$route.path=='/search'&&this.actived){
            this.page = 1;
                    this.aList = [];
                   this.upToBottom= false
                    this.firstTime= true
                this.search()
       }
        
    }
  }


}

</script>

<style lang="less" scoped>
.home {
    min-height: 100vh;
    width: 100%;
    background-color: #130C25d9;
    margin-top: 10vh;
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
}</style>