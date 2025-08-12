import request from '@/utils/request'

// 查询原材料检验列表
export function qualityInspectListPage(query) {
    return request({
        url: '/quality/qualityInspect/listPage',
        method: 'get',
        params: query,
    })
}

// 新增原材料检验
export function qualityInspectAdd(query) {
    return request({
        url: '/quality/qualityInspect/add',
        method: 'post',
        data: query,
    })
}

// 修改原材料检验
export function qualityInspectUpdate(query) {
    return request({
        url: '/quality/qualityInspect/update',
        method: 'post',
        data: query,
    })
}

// 删除原材料检验
export function qualityInspectDel(query) {
    return request({
        url: '/quality/qualityInspect/del',
        method: 'delete',
        data: query,
    })
}

// 提交原材料检验
export function submitQualityInspect(data) {
    return request({
        url: '/quality/qualityInspect/submit',
        method: 'post',
        data: data,
    })
}

// 提交原材料检验
export function downloadQualityInspect(data) {
    return request({
        url: '/quality/qualityInspect/down',
        method: 'post',
        data: data,
        responseType: "blob",
    })
}

