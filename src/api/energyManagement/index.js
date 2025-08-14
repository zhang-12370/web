// 能源管理
import request from "@/utils/request";

// 设备能耗-分页查询
export function equipmentEnergyListPage(query) {
  return request({
    url: "/equipmentEnergyConsumption/listPage",
    method: "get",
    params: query,
  });
}
// -能源趋势-分页查询
export function listPageByTrend(query) {
  return request({
    url: "/equipmentEnergyConsumption/listPageByTrend",
    method: "get",
    params: query,
  });
}
// 区域-分页查询
export function areaListPage(query) {
  return request({
    url: "/electricityConsumptionArea/listPage",
    method: "get",
    params: query,
  });
}

// 区域-树
export function areaListTree(query) {
  return request({
    url: "/electricityConsumptionArea/list",
    method: "get",
    params: query,
  });
}
// 时间周期-分页查询
export function periodListPage(query) {
  return request({
    url: "/energyPeriod/listPage",
    method: "get",
    params: query,
  });
}

// 设备能耗-删除
export function equipmentEnergyDelete(query) {
  return request({
    url: "/equipmentEnergyConsumption/delete",
    method: "delete",
    data: query,
  });
}
// 区域-删除
export function areaDelete(query) {
  return request({
    url: "/electricityConsumptionArea/delete",
    method: "delete",
    data: query,
  });
}
// 时间周期-删除
export function periodDelete(query) {
  return request({
    url: "/energyPeriod/delete",
    method: "delete",
    data: query,
  });
}

// 设备能耗-新增
export function equipmentEnergyAdd(query) {
  return request({
    url: "/equipmentEnergyConsumption/add",
    method: "post",
    data: query,
  });
}
// 区域-新增
export function areaAdd(query) {
  return request({
    url: "/electricityConsumptionArea/add",
    method: "post",
    data: query,
  });
}

// 时间周期-新增
export function periodAdd(query) {
  return request({
    url: "/energyPeriod/add",
    method: "post",
    data: query,
  });
}
// 设备能耗-修改
export function equipmentEnergyUpdate(query) {
  return request({
    url: "/equipmentEnergyConsumption/update",
    method: "post",
    data: query,
  });
}
//区域-修改
export function areaUpdate(query) {
  return request({
    url: "/electricityConsumptionArea/update",
    method: "post",
    data: query,
  });
}
// 时间周期-修改
export function periodUpdate(query) {
  return request({
    url: "/energyPeriod/update",
    method: "post",
    data: query,
  });
}

// 设备下拉框查询
export function deviceList(query) {
  return request({
    url: "/equipmentEnergyConsumption/deviceList",
    method: "get",
  });
}
