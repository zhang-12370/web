import request from "@/utils/request";

// 工序绑定生产记录分页查询
export function listPage(query) {
  return request({
    url: "/productProcessParameter/listPage",
    method: "get",
    params: query,
  });
}

// 新增工序生产记录关联（支持批量）
// processId 放在路径里，body 直接传选中的生产记录数组
export function addProductProcessParameter(processId, data) {
  return request({
    url: `/productProcessParameter/addProductProcessParameter/${processId}`,
    method: "post",
    data,
  });
}

// 删除（支持批量 ids 数组）
export function del(ids) {
  const idStr = Array.isArray(ids) ? ids.join(",") : ids;
  return request({
    url: `/productProcessParameter/${idStr}`,
    method: "delete",
  });
}

