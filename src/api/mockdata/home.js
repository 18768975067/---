// 这个文件用于提供首页的假数据
export default {
  getTableData: () => {
    return {
      code: 200,
      data: {
        tableData: [
          {
            name: "电子大厅",
            todayBuy: 2,
            monthBuy: 4,
            totalBuy: 50,
          },
          {
            name: "大厅椅子",
            todayBuy: 12,
            monthBuy: 65,
            totalBuy: 560,
          },
          {
            name: "大厅桌子",
            todayBuy: 6,
            monthBuy: 20,
            totalBuy: 120,
          },
          {
            name: "大厅话筒",
            todayBuy: 8,
            monthBuy: 32,
            totalBuy: 210,
          },
        ],
      },
    };
  },
};
