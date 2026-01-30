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

// 左边表格的接口
// salesLedger/productionAccounting/page
export function salesLedgerProductionAccountingList(query) {
  return request({
    url: "/salesLedger/productionAccounting/page",
    method: "get",
    params: query,
  });
}

// 右边表格的接口
//
export function salesLedgerProductionAccountingListProductionDetails(query) {
  return request({
    url: "/salesLedger/productionAccounting/listProductionDetails",
    method: "get",
    params: query,
  });
}
