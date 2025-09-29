// 售后服务
import request from "@/utils/request";

// 反馈登记-分页查询
export function afterSalesServiceListPage(query) {
  return request({
    url: '/afterSalesService/listPage',
    method: 'get',
    params: query,
  })
}
// 反馈登记-删除
export function afterSalesServiceDelete(query) {
  return request({
    url: '/afterSalesService/delete',
    method: 'delete',
    data: query,
  })
}
// 反馈登记-删除
export function afterSalesServiceAdd(query) {
  return request({
    url: '/afterSalesService/add',
    method: 'post',
    data: query,
  })
}
// 反馈登记-删除
export function afterSalesServiceUpdate(query) {
  return request({
    url: '/afterSalesService/update',
    method: 'post',
    data: query,
  })
}
// 反馈登记-提交处理
export function afterSalesServiceDispose(query) {
  return request({
    url: '/afterSalesService/dispose',
    method: 'post',
    data: query,
  })
}

// 临期售后管理-分页查询
export function expiryAfterSalesListPage(query) {
  return request({
    url: '/expiryAfterSales/listPage',
    method: 'get',
    params: query,
  })
}

// 临期售后管理-新增
export function expiryAfterSalesAdd(query) {
  return request({
    url: '/expiryAfterSales/add',
    method: 'post',
    data: query,
  })
}

// 临期售后管理-更新
export function expiryAfterSalesUpdate(query) {
  return request({
    url: '/expiryAfterSales/update',
    method: 'post',
    data: query,
  })
}

// 临期售后管理-删除
export function expiryAfterSalesDelete(query) {
  return request({
    url: '/expiryAfterSales/delete',
    method: 'delete',
    data: query,
  })
}