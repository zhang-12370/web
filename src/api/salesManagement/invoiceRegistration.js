// 销售台账页面接口
import request from '@/utils/request'

// 分页查询
export function invoiceRegistrationList(query) {
    return request({
        url: '/invoiceRegistration/listPage',
        method: 'get',
        params: query
    })
}
// 开票登记新增
export function invoiceRegistrationSaveOrUpdate(query) {
    return request({
        url: '/invoiceRegistration/saveOrUpdate',
        method: 'post',
        data: query
    })
}
// 开票登记删除
export function invoiceRegistrationDel(query) {
    return request({
        url: '/invoiceRegistration/del',
        method: 'delete',
        data: query
    })
}
// 子表格查询
export function productList(query) {
    return request({
        url: '/invoiceRegistration/productList',
        method: 'get',
        params: query
    })
}

// 开票登记详情
export function invoiceRegistrationDetail(query) {
    return request({
        url: '/invoiceRegistration/detail',
        method: 'get',
        params: query
    })
}

// 导出开票登记
export function invoiceRegistrationExport(query) {
    return request({
        url: '/invoiceRegistration/export',
        method: 'get',
        params: query,
        responseType: 'blob'
    })
}
