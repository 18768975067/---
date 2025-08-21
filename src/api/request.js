// 对接口请求进行二次封装拦截
import axios from "axios";
import { ElMessage } from "element-plus";
import config from "@/config";
import { auth } from "@/utils/auth";

const service = axios.create({
  baseURL: config.baseURL,
});

// 添加请求拦截器
service.interceptors.request.use(
  function (config) {
    // 发送前，将token信息放在headers里
    const token = auth.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 在发送请求之前做些什么
    return config;
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 添加响应拦截器
service.interceptors.response.use((res) => {
  // 对响应数据做点什么
  const { code, data, msg } = res.data;
  if (code === 200 || code === 201) {
    return data;
  } else {
    const NETWORK_ERROR = "网络错误";
    ElMessage.error(msg || NETWORK_ERROR);
    return Promise.reject(msg || NETWORK_ERROR);
  }
});

function request(options) {
  options.method = options.method || "get";
  // 将get的请求参数调整从params调整为data
  if (options.method.toLowerCase() === "get") {
    options.params = options.data;
  }

  // 控制mock开发环境或者生产环境的开关
  let isMock = config.mock;
  if (typeof options.mock !== "undefined") {
    isMock = options.mock;
  }

  // 针对环境再做一个处理，保证安全
  if (config.env === "prod") {
    service.defaults.baseURL = config.baseApi;
  } else {
    service.defaults.baseURL = isMock ? config.mockApi : config.baseApi;
  }

  return service(options);
}

export default request;
