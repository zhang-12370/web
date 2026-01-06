import request from "@/utils/request";

// 查询消息通知列表
export function listMessage(query) {
  return request({
    url: "/system/message/list",
    method: "get",
    params: query,
  });
}

// 查询未读消息数量
export function getUnreadCount() {
  return request({
    url: "/system/message/unreadCount",
    method: "get",
  });
}

// 标记消息为已读
export function markAsRead(messageId) {
  return request({
    url: "/system/message/markAsRead",
    method: "post",
    data: { messageId },
  });
}

// 一键标记所有消息为已读
export function markAllAsRead() {
  return request({
    url: "/system/message/markAllAsRead",
    method: "post",
  });
}

// 确认消息
export function confirmMessage(messageId) {
  return request({
    url: "/system/message/confirm",
    method: "post",
    data: { messageId },
  });
}
