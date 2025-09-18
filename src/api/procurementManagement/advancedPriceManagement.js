// 高级采购价格管理API接口
import request from "@/utils/request";

// 分页查询价格列表
export function listPage(query) {
  return request({
    url: "/procurementPriceManagement/listPage",
    method: "get",
    params: query,
  });
}

// 新增价格
export function add(data) {
  return request({
    url: "/procurementPriceManagement/add",
    method: "post",
    data: data,
  });
}

// 更新价格
export function update(data) {
  return request({
    url: "/procurementPriceManagement/update",
    method: "post",
    data: data,
  });
}

// 删除价格
export function del(data) {
  return request({
    url: `/procurementPriceManagement/del`,
    method: "delete",
    data
  });
}
