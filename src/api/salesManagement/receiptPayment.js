// 开票登记页面接口
import request from '@/utils/request'

// 新增/修改
export function receiptPaymentSaveOrUpdate(query) {
    return request({
        url: '/receiptPayment/saveOrUpdate',
        method: 'post',
        data: query
    })
}

// 分页查询
export function receiptPaymentListPage(query) {
    return request({
        url: '/receiptPayment/listPage',
        method: 'get',
        params: query
    })
}

// 详情
export function receiptPaymentInfo(query) {
    return request({
        url: '/receiptPayment/info',
        method: 'get',
        params: query
    })
}

// 删除
export function receiptPaymentDel(query) {
    return request({
        url: '/receiptPayment/del',
        method: 'delete',
        data: query
    })
}
