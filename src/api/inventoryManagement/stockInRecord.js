import request from "@/utils/request";

// 查询入库信息列表
export const getStockInRecordListPage = (params) => {
    return request({
        url: "/stockInRecord/listPage",
        method: "get",
        params,
    });
};

// 根据 ID 查询单条入库记录详情
export const getStockInRecordById = (id) => {
    return request({
        url: "/stockInRecord/getById",
        method: "get",
        params: { id },
    });
};

export const updateStockInRecord = (id, data) => {
    return request({
        url: "/stockInRecord/" + id,
        method: "put",
        data: data,
    });
};

// 重新提起审批（更新入库记录）
export const updateStockInRecordForReApprove = (data) => {
    return request({
        url: "/stocklnRecord/updateStocklnRecord",
        method: "post",
        data,
    });
};

export const batchDeleteStockInRecords = (ids) => {
    return request({
        url: "/stockInRecord",
        method: "delete",
        data: ids,
    });
};