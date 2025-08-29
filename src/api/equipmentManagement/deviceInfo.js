import request from "@/utils/request";

// 获取设备基本信息
export function getDeviceInfo(params) {
  return request({
    url: "/device/ledger/scanDevice",
    method: "get",
    params,
  });
}
