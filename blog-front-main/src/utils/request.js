import axios from 'axios'
import { Loading } from 'element-ui';
const request = axios.create({

    baseURL: 'http://38.6.217.53:80',

    timeout: 5000
})
let loadingInstance 
// 添加请求拦截器
request.interceptors.request.use(function (config) {
    loadingInstance = Loading.service({fullscreen:true,text:'loading......',background:'transparent'});


    // 在发送请求之前做些什么
    return config
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
})

// 添加响应拦截器
request.interceptors.response.use(function (response) {
    const res=response.data
    if(res.code==='000'){
        loadingInstance.close()
    }

    // 对响应数据做点什么
    return response.data
}, function (error) {
    // 对响应错误做点什么
    return Promise.reject(error)
})

export default request