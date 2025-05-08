// 销售台账页面接口
import request from '@/utils/request'

// 分页查询
export function customerList(query) {
    return request({
        url: '/basic/customer/customerList',
        method: 'get',
        params: query
    })
}