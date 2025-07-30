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