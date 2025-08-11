// 用水管理
import request from "@/utils/request";

// 用水设备-分页查询
export function waterEquipmentListPage(query) {
  return request({
    url: '/waterEquipmentConsumption/listPage',
    method: 'get',
    params: query,
  })
}

// 用水趋势-分页查询
export function listPageByWaterTrend(query) {
  return request({
    url: '/waterEquipmentConsumption/listPageByTrend',
    method: 'get',
    params: query,
  })
}

// 用水设备-删除
export function waterEquipmentDelete(query) {
  return request({
    url: '/waterEquipmentConsumption/delete',
    method: 'delete',
    data: query,
  })
}

// 用水设备-新增
export function waterEquipmentAdd(query) {
  return request({
    url: '/waterEquipmentConsumption/add',
    method: 'post',
    data: query,
  })
}

// 用水设备-修改
export function waterEquipmentUpdate(query) {
  return request({
    url: '/waterEquipmentConsumption/update',
    method: 'post',
    data: query,
  })
}

// 用水设备下拉框查询
export function waterDeviceList(query) {
  return request({
    url: '/waterEquipmentConsumption/deviceList',
    method: 'get',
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
