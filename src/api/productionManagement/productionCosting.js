// 生产核算页面接口
import request from "@/utils/request";

// 分页查询
export function productionAccountingListPage(query) {
  return request({
    url: "/salesLedger/productionAccounting/listPage",
    method: "get",
    params: query,
  });
}