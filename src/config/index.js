const env = import.meta.env.MODE || "prod";

const EnvConfig = {
  development: {
    baseApi: "/api",
    mockApi: "http://localhost:8000/api",
  },
  test: {
    baseApi: "/api",
    mockApi: "http://localhost:8000/api",
  },
  prod: {
    baseApi: "/api",
    mockApi: "http://localhost:8000/api",
  },
};

export default {
  env,
  ...EnvConfig[env],
  // false时用于测试，true时真实请求后端
  mock: true,
};
