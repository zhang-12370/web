import request from "@/utils/request";

// 分页查询采购计划列表
export function listPage(query) {
  return request({
    url: "/procurementPlan/listPage",
    method: "get",
    params: query,
  });
}

// 新增采购计划
export function add(data) {
  return request({
    url: "/procurementPlan/add",
    method: "post",
    data,
  });
}

// 修改采购计划
export function update(data) {
  return request({
    url: "/procurementPlan/update",
    method: "post",
    data,
  });
}

// 删除采购计划
export function del(data) {
  return request({
    url: "/procurementPlan/del",
    method: "delete",
    data,
  });
}

// 删除采购计划
export function listPageCopy(query) {
  return request({
    url: "/stockin/listPageCopy",
    method: "get",
    params: query,
  });
}

