// 生产产出页面接口
import request from "@/utils/request";

// 分页查询
export function productionProductOutputListPage(query) {
    return request({
        url: "/productionProductOutput/listPage",
        method: "get",
        params: query,
    });
}
