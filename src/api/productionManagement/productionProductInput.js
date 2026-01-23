// 生产投入页面接口
import request from "@/utils/request";

// 分页查询
export function productionProductInputListPage(query) {
    return request({
        url: "/productionProductInput/listPage",
        method: "get",
        params: query,
    });
}
