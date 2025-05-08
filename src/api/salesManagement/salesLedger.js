// 销售台账页面接口
import request from '@/utils/request'

// 分页查询
export function ledgerList(query) {
    return request({
        url: '/sales/ledger/list',
        method: 'get',
        params: query
    })
}