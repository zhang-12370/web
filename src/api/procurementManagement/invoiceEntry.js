// 采购-来票登记接口
import request from '@/utils/request'

// 查询采购合同号
export function getProduct(query) {
    return request({
        url: '/purchase/ledger/getProduct',
        method: 'get',
        params: query
    })
}

// 查询id采购合同号
export function getPurchaseNoById(query) {
    return request({
        url: '/purchase/ledger/getPurchaseNoById',
        method: 'get',
        params: query
    })
}
// 根据采购合同号查询详细信息
export function getInfo(query) {
    return request({
        url: '/purchase/ledger/getInfo',
        method: 'get',
        params: query
    })
}
// 主列表查询
export function gePurchaseList(query) {
    return request({
        url: '/purchase/ledger/list',
        method: 'get',
        params: query
    })
}
// 主列表查询
export function getRegistrationById(query) {
    return request({
        url: '/purchase/registration/getRegistrationById',
        method: 'get',
        params: query
    })
}
// 新增编辑来票登记
export function addOrUpdateRegistration(query) {
    return request({
        url: '/purchase/registration/addOrUpdateRegistration',
        method: 'post',
        data: query
    })
}
// 删除来票登记
export function delRegistration(query) {
    return request({
        url: '/purchase/registration/delRegistration',
        method: 'delete',
        data: query
    })
}

// 主列表查询
export function gePurchaseListPage(query) {
    return request({
        url: '/purchase/ledger/listPage',
        method: 'get',
        params: query
    })
}
