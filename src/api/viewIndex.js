// 首页接口
import request from '@/utils/request'

// 本月合同金额
export const getContractAmount = () => {
    return request({
        url: '/sales/ledger/getContractAmount',
        method: 'get'
    })
}
// 本月开票金额
export const getInvoiceAmount = () => {
    return request({
        url: '/invoiceLedger/getInvoiceAmount',
        method: 'get'
    })
}
// 本月回款金额
export const getReceiptAmount = () => {
    return request({
        url: '/receiptPayment/getReceiptAmount',
        method: 'get'
    })
}
// 客户合同金额TOP5统计
export const getTopFiveList = () => {
    return request({
        url: '/sales/ledger/getTopFiveList',
        method: 'get'
    })
}
// 回款饼状图
export const getAmountMouth = () => {
    return request({
        url: '/receiptPayment/getAmountMouth',
        method: 'get'
    })
}
// 付款饼状图
export const paymentMonthList = () => {
    return request({
        url: '/purchase/paymentRegistration/paymentMonthList',
        method: 'get'
    })
}
// 线形图
export const getAmountHalfYear = () => {
    return request({
        url: '/sales/ledger/getAmountHalfYear',
        method: 'get'
    })
}