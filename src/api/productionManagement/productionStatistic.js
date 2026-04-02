import request from "@/utils/request.js";

// 获取生产工单数量统计数据
export function findProductWorkOrderCountStatistics() {
    return request({
        url: "/productStatistics/workOrderCount",
        method: "get",
    });
}

// 获取生产质量统计数据
export function findProductQualityStatistics() {
    return request({
        url: "/productStatistics/qualityStatistics",
        method: "get",
    });
}

// 获取生产数量统计数据
export function findProductProductionStatistics() {
    return request({
        url: "/productStatistics/productionStatistics",
        method: "get",
    });
}

// 获取产品产出分析数据
export function findProductOutputCategoryPieData() {
    return request({
        url: "/productStatistics/productOutputCategoryPieData",
        method: "get",
    });
}

// 获取不良原因分析统计数据
export function findProductDefectReasonAnalysis() {
    return request({
        url: "/productStatistics/defectReasonAnalysis",
        method: "get",
    });
}

// 获取工序不良率分析
export function findProductProcessDefectRateAnalysis(params) {
    return request({
        url: "/productStatistics/processDefectRateAnalysis",
        method: "get",
        params
    });
}