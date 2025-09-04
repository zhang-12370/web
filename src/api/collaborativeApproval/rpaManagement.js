import request from "@/utils/request";

// 查询RPA列表
export function listRpa(query) {
  return request({
    url: "/rpaProcessAutomation/getList",
    method: "get",
    params: query,
  });
}

// 查询RPA详细
export function getRpa(rpaId) {
  return request({
    url: "/collaborativeApproval/rpa/" + rpaId,
    method: "get",
  });
}

// 新增RPA
export function addRpa(data) {
  return request({
    url: "/rpaProcessAutomation/add",
    method: "post",
    data: data,
  });
}

// 修改RPA
export function updateRpa(data) {
  return request({
    url: "/rpaProcessAutomation/update",
    method: "post",
    data: data,
  });
}

// 删除RPA
export function delRpa(query) {
  return request({
    url: "/rpaProcessAutomation/delete",
    method: "delete",
    data: query,
  });
}

// 批量删除RPA
export function delRpaBatch(rpaIds) {
  return request({
    url: "/collaborativeApproval/rpa/batch",
    method: "delete",
    data: rpaIds,
  });
}

// 启动RPA
export function startRpa(rpaId) {
  return request({
    url: "/collaborativeApproval/rpa/start/" + rpaId,
    method: "post",
  });
}

// 停止RPA
export function stopRpa(rpaId) {
  return request({
    url: "/collaborativeApproval/rpa/stop/" + rpaId,
    method: "post",
  });
}

// 获取RPA状态
export function getRpaStatus(rpaId) {
  return request({
    url: "/collaborativeApproval/rpa/status/" + rpaId,
    method: "get",
  });
}
