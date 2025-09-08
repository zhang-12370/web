import request from '@/utils/request'

// 分页查询
export function listPage(query) {
    return request({
        url: '/lavorIssue/listPage',
        method: 'get',
        params: query
    })
}

// 分页查询
export function statistics(params) {
    return request({
        url: '/lavorIssue/statistics',
        method: 'get',
        params
    })
}

export function statisticsList(params) {
    return request({
        url: '/lavorIssue/statisticsList',
        method: 'get',
        params
    })
}

// 添加
export function add(data) {
    return request({
        url: '/lavorIssue/add',
        method: 'post',
        data
    })
}

// 修改
export function update(data) {
    return request({
        url: '/lavorIssue/update',
        method: 'post',
        data
    })
}

// 删除
export function deleteLedger(data) {
    return request({
        url: '/lavorIssue/delete',
        method: 'delete',
        data
    })
}

