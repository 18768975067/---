// 这个文件用于对接口请求拦截
import Mock from "mockjs";
import homeApi from "./mockdata/home";
import userApi from "./mockdata/user";

// 1.拦截的路径（局部匹配即可）
// 2.方法
// 3.制造的假数据

// 拦截首页的表格数据接口
Mock.mock("/api/home/getTableData", "get", homeApi.getTableData);

// 拦截用户界面的表格数据接口
// Mock.mock("/api/user/getUserData", "get", userApi.getUserData);
Mock.mock(RegExp('^/api/user/getUserData(\\?.*)?$'), 'get', userApi.getUserData)
