// 用水管理
import request from "@/utils/request";

// 用水设备-分页查询
export function waterEquipmentListPage(query) {
  return request({
    url: '/waterRecord/listPage',
    method: 'get',
    params: query,
  })
}

// 用水趋势-分页查询
export function listPageByWaterTrend(query) {
  return request({
    url: '/waterRecord/listPageByTrend',
    method: 'get',
    params: query,
  })
}

// 用水设备-删除
export function waterEquipmentDelete(query) {
  return request({
    url: '/waterRecord/delete',
    method: 'delete',
    data: query,
  })
}

// 用水设备-新增
export function waterEquipmentAdd(query) {
  return request({
    url: '/waterRecord/add',
    method: 'post',
    data: query,
  })
}

// 用水设备-修改
export function waterEquipmentUpdate(query) {
  return request({
    url: '/waterRecord/update',
    method: 'post',
    data: query,
  })
}

// 用水设备下拉框查询
export function waterDeviceList(query) {
  return request({
    url: '/device/ledger/page',
    method: 'get',
    params: query,
  })
}

// 水费管理-分页查询
export function waterBillListPage(query) {
  return request({
    url: '/waterBill/listPage',
    method: 'get',
    params: query,
  })
}

// 水费管理-新增
export function waterBillAdd(query) {
  return request({
    url: '/waterBill/add',
    method: 'post',
    data: query,
  })
}

// 水费管理-修改
export function waterBillUpdate(query) {
  return request({
    url: '/waterBill/update',
    method: 'post',
    data: query,
  })
}

// 水费管理-删除
export function waterBillDelete(query) {
  return request({
    url: '/waterBill/delete',
    method: 'delete',
    data: query,
  })
}

