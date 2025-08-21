import Mock from "mockjs";

// 这个组件用于提供用户页面的假数据

// get请求从config.url获取参数，post从config.body中获取参数
function param2Obj(url) {
  const search = url.split("?")[1];
  if (!search) {
    return {};
  }
  return JSON.parse(
    '{"' +
      decodeURIComponent(search)
        .replace(/"/g, '\\"')
        .replace(/&/g, '","')
        .replace(/=/g, '":"') +
      '"}'
  );
}

// 生成模拟数据，生成200条数据
let List = [];
const count = 200;
for (let i = 0; i < count; i++) {
  List.push(
    Mock.mock({
      id: Mock.Random.integer(0, 1000),
      name: Mock.Random.cname(),
      phone: "1" + Mock.Random.string("3456789", 10),
      addr: Mock.mock("@county(true)"),
      beginDate: Mock.Random.date(),
      beginTime: Mock.Random.time("HH:mm"),
      endDate: Mock.Random.date(),
      endTime: Mock.Random.time("HH:mm"),
      status: Mock.Random.integer(0, 1),
    })
  );
}

export default {
  /**
   * 获取列表
   * 要带参数 name, page, limt; name可以不填, page,limit有默认值。
   * @param name, page, limit
   * @return {{code: number, count: number, data: *[]}}
   */
  getUserData: (config) => {
    // 从url中解析name,page和limit
    const { name, page = 1, limit = 10 } = param2Obj(config.url);

    // 如果有name，筛选该用户，否则返回所有数据
    const mockList = List.filter((user) => {
      if (name && user.name.indexOf(name) === -1) return false;
      return true;
    });

    // 根据 page 和 limit 返回对应的分页数据
    const pageList = mockList.filter(
      (item, index) => index < limit * page && index >= limit * (page - 1)
    );

    // 返回格式
    return {
      code: 200,
      data: {
        list: pageList,
        count: mockList.length, //数据总条数需要返回
      },
    };
  },
};
