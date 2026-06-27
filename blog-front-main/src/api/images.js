import request from '@/utils/request'

export const getImages=()=>{
    return request.get('/pic')
}

export const getImageOne = () => {
    return request.get('/picOne')
}