import request from '@/utils/request'

// 分页查询
export function listPage(data) {
    return request({
        url: '/lavorIssue/listPage',
        method: 'get',
        data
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

