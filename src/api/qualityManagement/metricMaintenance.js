import request from "@/utils/request";

// 查询指标列表
export function qualityTestStandardListPage(query) {
  return request({
    url: "/qualityTestStandard/listPage",
    method: "get",
    params: query,
  });
}

// 新增指标列表
export function qualityTestStandardAdd(query) {
  return request({
    url: "/qualityTestStandard/add",
    method: "post",
    data: query,
  });
}

// 修改指标列表
export function qualityTestStandardUpdate(query) {
  return request({
    url: "/qualityTestStandard/update",
    method: "post",
    data: query,
  });
}

// 删除指标列表
export function qualityTestStandardDel(query) {
  return request({
    url: "/qualityTestStandard/del",
    method: "delete",
    data: query,
  });
}

// 删除指标列表
export function qualityInspectDetailByProductId(params) {
  return request({
    url: "/qualityTestStandard/getQualityTestStandardByProductId",
    method: "get",
    params: params,
  });
}

// 复制标准参数
export function qualityTestStandardCopyParam(id) {
  return request({
    url: "/qualityTestStandard/copyParam",
    method: "post",
    data: { id },
  });
}

// 批量审核（状态：1=通过/批准，2=撤销）
// 传参：[{ id, state }]
export function qualityTestStandardAudit(data) {
  return request({
    url: "/qualityTestStandard/qualityTestStandardAudit",
    method: "post",
    data,
  });
}

// 标准参数：列表（不分页）
export function qualityTestStandardParamList(query) {
  return request({
    url: "/qualityTestStandardParam/list",
    method: "get",
    params: query,
  });
}

// 标准参数：新增
export function qualityTestStandardParamAdd(data) {
  return request({
    url: "/qualityTestStandardParam/add",
    method: "post",
    data,
  });
}

// 标准参数：修改
export function qualityTestStandardParamUpdate(data) {
  return request({
    url: "/qualityTestStandardParam/update",
    method: "post",
    data,
  });
}

// 标准参数：删除（传 id 数组）
export function qualityTestStandardParamDel(ids) {
  return request({
    url: "/qualityTestStandardParam/del",
    method: "delete",
    data: ids,
  });
}

// 根据标准ID获取标准参数
export function getQualityTestStandardParamByTestStandardId(testStandardId) {
  return request({
    url: "/qualityTestStandard/getQualityTestStandardParamByTestStandardId",
    method: "get",
    params: { testStandardId },
  });
}
