<template>
  <div class="slider">
    <ul class="imgUl" ref="imgLi">
        <li  v-for="item in imgList" :key="item.id"><img :src="item.src" alt=""></li>
        
    </ul>
  </div>
</template>

<script>
import { getImages } from '@/api/images';

export default {
    data (){
        return{
            nowIndex: 0,
            imgLi: null,
            li:null,
            imgList:[],


        }
    },
    methods: {
        move(target) {
            this.imgLi.style.transform = 'translateX(' + (target) + 'px)';
        },

      
        autoChange() {
            setInterval(function () {

                if (this.nowIndex >= this.li.length) {
                    this.nowIndex = 0;
                }
                this.move(-this.nowIndex * this.li[0].offsetWidth)
                this.nowIndex++;
                //确保this指向正确
            }.bind(this), 3000);
        },

        async getImages(){
           const data=await getImages()
           this.imgList=data.picList
        }
    },
    async created(){
        this.getImages()
    },
    watch: {
        imgList(newVal) {
            //mounted钩子的理解
            // 当 imgList 被更新时，检查是否有子元素
            if (newVal.length > 0) {
                this.$nextTick(() => {
                    this.imgLi = this.$refs.imgLi;
                    if (this.imgLi && this.imgLi.children.length > 0) {
                        this.li = this.imgLi.children;
                        this.imgLi.style.width = (this.li.length) * this.li[0].offsetWidth + 'px';
                        this.autoChange();
                    } else {
                        console.warn("子元素未正确加载");
                    }
                });
            }
        }
    },
}
</script>

<style lang="less" scoped>
.slider{
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    z-index: -1;
    overflow: hidden;
}
.slider .imgUl{
    display: flex;
    position: absolute;
    left: 0;
    height: 100%;
    transition: 0.5s;
}
.slider .imgUl li{
    width: 100%;
}
img{
    width: 100vw;
}
</style>