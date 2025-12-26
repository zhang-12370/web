// 供应商档案页面接口
import request from '@/utils/request'

// 分页查询
export function listSupplier(query) {
    return request({
        url: '/system/supplier/listPage',
        method: 'get',
        params: query
    })
}
// 查询供应商信息详细
export function getSupplier(id) {
    return request({
        url: '/system/supplier/' + id,
        method: 'get'
    })
}
// 新增供应商信息
export function addSupplier(data) {
    return request({
        url: '/system/supplier/add',
        method: 'post',
        data: data
    })
}
// 修改供应商信息
export function updateSupplier(data) {
    return request({
        url: '/system/supplier/update',
        method: 'post',
        data: data
    })
}
// 导出供应商信息
export function exportSupplier(query) {
    return request({
        url: '/system/supplier/export',
        method: 'get',
        params: query,
        responseType: 'blob'
    })
}
// 删除供应商信息
export function delSupplier(ids) {
    return request({
        url: '/system/supplier/del',
        method: 'delete',
        data: ids
    })
}
// 查询附件列表
export function fileListPage(query) {
    return request({
        url: "/basic/supplierManageFile/listPage",
        method: "get",
        params: query,
    });
}
// 保存附件列表
export function fileAdd(query) {
    return request({
        url: "/basic/supplierManageFile/add",
        method: "post",
        data: query,
    });
}
// 删除附件列表
export function fileDel(query) {
    return request({
        url: "/basic/supplierManageFile/del",
        method: "delete",
        data: query,
    });
}
