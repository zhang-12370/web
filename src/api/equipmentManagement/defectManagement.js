import request from '@/utils/request';

// 登记缺陷
export function registerDefect(data) {
  return request({
    url: '/defect/add',
    method: 'post',
    data
  });
}

// 获取缺陷列表
export function getDefectList() {
  return request({
    url: '/defect/page',
    method: 'get'
  });
}

// 消除缺陷-修改状态
export function eliminateDefect(data) {
  return request({
    url: '/defect/update',
    method: 'post',
    data
  });
}
//删除
export function deleteDefect(id) {
  return request({
    url: '/defect/delete',
    method: 'delete',
    id
  });
}


// 获取缺陷设备台账
export function getDefectLedger(deviceLedgerId) {
  return request({
    url: '/defect//find/' + deviceLedgerId,
    method: 'get'
  });
}