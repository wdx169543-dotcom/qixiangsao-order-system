"use strict";
const common_vendor = require("../vendor.js");
const common_request_promotion = require("./promotion.js");
const common_request_order = require("./order.js");
const menuObj = common_vendor._r.importObject("menu");
async function getMenuFromCloud() {
  const menuData = await menuObj.getMenuData();
  return menuData;
}
const localJson = {
  promotion: common_request_promotion.promotion,
  order: common_request_order.order
};
const api = async (name, loading = true) => {
  if (loading) {
    common_vendor.index.showLoading();
  }
  try {
    if (name === "menu") {
      const data = await getMenuFromCloud();
      common_vendor.index.hideLoading();
      return data;
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        common_vendor.index.hideLoading();
        resolve(localJson[name]);
      }, 500);
    });
  } catch (err) {
    common_vendor.index.hideLoading();
    common_vendor.index.__f__("error", "at common/request/index.js:44", "获取数据失败:", err);
    if (name === "menu") {
      return [];
    }
    return localJson[name] || [];
  }
};
exports.api = api;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/common/request/index.js.map
