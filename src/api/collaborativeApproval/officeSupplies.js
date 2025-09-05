import request from '@/utils/request'

// 查询办公物资列表
export function listPage(query) {
    return request({
        url: '/officeSupplies/listPage',
        method: 'get',
        params: query
    })
}

// 新增办公物资
export function add(data) {
    return request({
        url: '/officeSupplies/add',
        method: 'post',
        data
    })
}

// 修改办公物资
export function update(data) {
    return request({
        url: '/officeSupplies/update',
        method: 'post',
        data
    })
}

// 删除办公物资
export function deleteOff(data) {
    return request({
        url: '/officeSupplies/delete',
        method: 'delete',
        data
    })
}
