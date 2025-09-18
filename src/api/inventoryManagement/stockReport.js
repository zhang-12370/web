import request from "@/utils/request";

// 获取库存日报统计
export const getStockDailyReport = (params) => {
    return request({
        url: "/stockreport/daily",
        method: "get",
        params,
    });
};

// 获取库存月报统计
export const getStockMonthlyReport = (params) => {
    return request({
        url: "/stockreport/monthly",
        method: "get",
        params,
    });
};

// 获取作业报表统计
export const getWorkReport = (params) => {
    return request({
        url: "/stockreport/work",
        method: "get",
        params,
    });
};

// 获取库存进出存统计
export const getStockInOutReport = (params) => {
    return request({
        url: "/stockreport/inout",
        method: "get",
        params,
    });
};

// 导出库存报表
export const exportStockReport = (params) => {
    return request({
        url: "/stockreport/export",
        method: "get",
        params,
        responseType: 'blob'
    });
};

// 获取库存趋势数据
export const getStockTrendData = (params) => {
    return request({
        url: "/stockreport/trend",
        method: "get",
        params,
    });
};
