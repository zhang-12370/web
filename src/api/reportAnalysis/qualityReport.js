import request from '@/utils/request'

// 获取各类型完成数量
export function getInspectStatistics() {
  return request({
    url: '/qualityReport/getInspectStatistics',
    method: 'get'
  })
}

// 获取质检合格率统计
export function getPassRateStatistics() {
  return request({
    url: '/qualityReport/getPassRateStatistics',
    method: 'get'
  })
}

// 获取月度合格率统计数据
export function getMonthlyPassRateStatistics(year) {
  return request({
    url: '/qualityReport/getMonthlyPassRateStatistics',
    method: 'get',
    params: { year }
  })
}

// 获取年度总合格率统计数据
export function getYearlyPassRateStatistics(year) {
  return request({
    url: '/qualityReport/getYearlyPassRateStatistics',
    method: 'get',
    params: { year }
  })
}
// 获取月度完成明细数据
export function getMonthlyCompletionDetails(year) {
  return request({
    url: '/qualityReport/getMonthlyCompletionDetails',
    method: 'get',
    params: { year }
  })
}

// 获取热点检测指标统计
export function getTopParameters(inspectType) {
  return request({
    url: '/qualityReport/getTopParameters',
    method: 'get',
    params: { inspectType }
  })
}
