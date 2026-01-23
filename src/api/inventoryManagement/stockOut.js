import request from "@/utils/request";

// 出库台账-采购出库查询出库列表
export const getStockOutPage = (params) => {
    return request({
        url: "/stockOutRecord/listPage",
        method: "get",
        params,
    });
};

//删除出库信息
export const delStockOut = (ids) => {
    return request({
        url: "/stockOutRecord",
        method: "delete",
        data: ids,
    });
}
