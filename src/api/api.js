// 对项目的所有API进行统一管理，该组件实际向后端API发出请求
import request from "./request";

export default {
  // 首页表格接口
  getTableData() {
    return request({
      url: "/home/getTableData",
      method: "get",
    });
  },
  // 所有预约接口
  getUserData(data) {
    return request({
      url: "/user/getUserData",
      method: "get",
      data,
    });
  },
  // 批准预约接口
  approvedUserData(id) {
    return request({
      url: "/user/approvedUserData",
      method: "post",
      data: {
        id: id,
      },
    });
  },
  // 拒绝预约接口
  rejectedUserData(id, reason) {
    return request({
      url: "/user/rejectedUserData",
      method: "post",
      data: {
        id: id,
        reason: reason,
      },
    });
  },
  // 申请预约接口
  addUserData(form) {
    return request({
      url: "/user/addUserData",
      method: "post",
      data: form,
    });
  },
  // 登录接口
  getLogin(form) {
    return request({
      url: "/permission/getLogin",
      method: "post",
      data: form,
    });
  },
  // 个人预约接口
  getMyData(phone, page) {
    return request({
      url: "/my/getMyData",
      method: "post",
      data: {
        phone: phone,
        page: page,
      },
    });
  },
  // 取消预约接口
  cancelAppoint(id) {
    return request({
      url: "/my/cancelAppoint",
      method: "post",
      data: {
        id: id,
      },
    });
  },
};
