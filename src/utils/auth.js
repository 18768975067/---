// src/utils/auth.js
export const auth = {
  // 保存token到sessionStorage
  setToken(token) {
    sessionStorage.setItem("jwt_token", token);
  },

  // 从sessionStorage获取token
  getToken() {
    return sessionStorage.getItem("jwt_token");
  },

  // 清除token
  clearToken() {
    sessionStorage.removeItem("jwt_token");
  },

  // 检查是否已认证
  isAuthenticated() {
    return !!this.getToken();
  },

  // 设置登录的电话信息
  setPhone(phone) {
    sessionStorage.setItem("phone", phone);
  },

  getPhone() {
    return sessionStorage.getItem("phone");
  },

  clearPhone() {
    sessionStorage.removeItem("phone");
  },
};
