// 产品维护页面接口
import request from '@/utils/request'

// 产品树查询
export function productTreeList(query) {
    return request({
        url: '/basic/product/list',
        method: 'get',
        params: query
    })
}