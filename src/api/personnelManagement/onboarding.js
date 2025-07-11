import request from "@/utils/request";

// 查询人员入职列表
export function staffJoinListPage(query) {
  return request({
    url: "/staff/staffJoinLeaveRecord/listPage",
    method: "get",
    params: query,
  });
}
// 新增人员入职
export function staffJoinAdd(query) {
  return request({
    url: "/staff/staffJoinLeaveRecord/add",
    method: "post",
    data: query,
  });
}
// 修改人员入职
export function staffJoinUpdate(query) {
  return request({
    url: "/staff/staffJoinLeaveRecord/update",
    method: "post",
    data: query,
  });
}
// 查询员工入职信息
export function getStaffJoinInfo(query) {
  return request({
    url: "/staff/staffJoinLeaveRecord/" + query,
    method: "get",
    data: query,
  });
}
// 删除员工
export function staffJoinDel(query) {
  return request({
    url: "/staff/staffJoinLeaveRecord/del",
    method: "delete",
    data: query,
  });
}

export function getStaffOnJob() {
  return request({
    url: "/staff/staffOnJob/list",
    method: "get",
  });
}
