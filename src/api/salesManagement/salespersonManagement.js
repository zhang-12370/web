// 销售台账页面接口
import request from "@/utils/request";

// 分页查询
export function listPage(query) {
    return request({
        url: "/salespersonManagement/listPage",
        method: "get",
        params: query,
    });
}
// 新增
export function add(data) {
    return request({
        url: "/salespersonManagement/add",
        method: "post",
        data
    });
}
// 修改
export function update(data) {
    return request({
        url: "/salespersonManagement/update",
        method: "post",
        data
    });
}
// 删除销售台账
export function deleteSalespersonManagement(data) {
    return request({
        url: "/salespersonManagement/delete",
        method: "delete",
        data
    });
}