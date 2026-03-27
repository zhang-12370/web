import request from "@/utils/request";

// 查询不合格管理列表
export function qualityUnqualifiedListPage(query) {
  return request({
    url: "/quality/qualityUnqualified/listPage",
    method: "get",
    params: query,
  });
}
// 新增不合格管理列表
export function qualityUnqualifiedAdd(query) {
  return request({
    url: "/quality/qualityUnqualified/add",
    method: "post",
    data: query,
  });
}
// 修改不合格管理列表
export function qualityUnqualifiedUpdate(query) {
  return request({
    url: "/quality/qualityUnqualified/update",
    method: "post",
    data: query,
  });
}
// 不合格处理
export function qualityUnqualifiedDeal(query) {
  return request({
    url: "/quality/qualityUnqualified/deal",
    method: "post",
    data: query,
  });
}
// 删除不合格管理列表
export function qualityUnqualifiedDel(query) {
  return request({
    url: "/quality/qualityUnqualified/del",
    method: "delete",
    data: query,
  });
}
// 查询不合格管理信息
export function getQualityUnqualifiedInfo(query) {
  return request({
    url: "/quality/qualityUnqualified/" + query,
    method: "get",
    data: query,
  });
}

// 取消隔离
export function liftTheQuarantineQualityUnqualified(query) {
  return request({
    url: "/quality/qualityUnqualified/liftTheQuarantine",
    method: "post",
    data: query,
  });
}

export function findQualityUnqualifiedWithProductionOrder() {
  return request({
    url: "/quality/qualityUnqualified/withProductionOrder",
    method: "get"
  });
}

