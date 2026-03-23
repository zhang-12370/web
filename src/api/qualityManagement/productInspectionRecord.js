import request from '@/utils/request'

// 巡检记录 分页查询
export function productInspectionRecordListPage(query) {
    return request({
        url: '/productInspectionRecord/listPage',
        method: 'get',
        params: query,
    })
}

// 巡检记录 新增
export function addProductInspectionRecord(data) {
    return request({
        url: '/productInspectionRecord/addProductInspectionRecord',
        method: 'post',
        data: data,
    })
}

// 巡检记录 修改
export function updProductInspectionRecord(data) {
    return request({
        url: '/productInspectionRecord/updProductInspectionRecord',
        method: 'put',
        data: data,
    })
}

// 巡检记录 删除
export function delProductInspectionRecord(ids) {
    return request({
        url: `/productInspectionRecord/${ids}`,
        method: 'delete',
    })
}

// 巡检记录 通知
export function notifyProductInspectionRecord(ids) {
    return request({
        url: '/productInspectionRecord/notify',
        method: 'post',
        data: ids,
    })
}

// 根据工序和检验类型获取检测项目
export function getParameterItemByProcessOrCategory(params) {
    return request({
        url: '/qualityTestStandard/getParameterItemByProcessOrCategory',
        method: 'get',
        params: params,
    })
}
