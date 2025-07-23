// 工序排产页面接口
import request from "@/utils/request";

// 分页查询
export function listPageProcess(query) {
  return request({
    url: "/salesLedger/scheduling/listPageProcess",
    method: "get",
    params: query,
  });
}
// 取消排产
export function productionDispatchDelete(query) {
  return request({
    url: "/salesLedger/scheduling/productionDispatchDelete",
    method: "delete",
    data: query,
  });
}
// 取消排产
export function processScheduling(query) {
  return request({
    url: "/salesLedger/scheduling/processScheduling",
    method: "post",
    data: query,
  });
}