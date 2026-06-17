"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_image2 = common_vendor.resolveComponent("u-image");
  (_easycom_u_tabs2 + _easycom_u_image2)();
}
const _easycom_u_tabs = () => "../../uni_modules/vk-uview-ui/components/u-tabs/u-tabs.js";
const _easycom_u_image = () => "../../uni_modules/vk-uview-ui/components/u-image/u-image.js";
if (!Math) {
  (_easycom_u_tabs + _easycom_u_image)();
}
const _sfc_main = {
  __name: "order",
  setup(__props, { expose: __expose }) {
    const menuObj = common_vendor._r.importObject("menu");
    const tabsList = common_vendor.ref([
      {
        name: "堂食订单"
      },
      {
        name: "外卖订单"
      },
      {
        name: "全部订单"
      }
    ]);
    const orderList = common_vendor.ref([]);
    const current = common_vendor.ref(0);
    const change = (index) => {
      current.value = index;
      loadOrders();
    };
    const loadOrders = async () => {
      common_vendor.index.showLoading({ title: "加载中..." });
      try {
        let type = "dine_in";
        if (current.value === 1)
          type = "takeout";
        if (current.value === 2)
          type = "all";
        const tableNumber = common_vendor.index.getStorageSync("tableNumber") || "";
        const data = await menuObj.getOrders(type, tableNumber);
        orderList.value = data || [];
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/order/order.vue:90", "获取订单失败:", err);
        orderList.value = [];
      } finally {
        common_vendor.index.hideLoading();
      }
    };
    const statusText = (status) => {
      const map = { 0: "待接单", 1: "制作中", 2: "已完成", 3: "已取消" };
      return map[status] || "未知";
    };
    const statusColor = (status) => {
      const map = { 0: "#ff9900", 1: "#2979ff", 2: "#09bb07", 3: "#999" };
      return map[status] || "#333";
    };
    const getTotalNum = (products) => {
      if (!products)
        return 0;
      return products.reduce((acc, cur) => acc + (cur.quantity || cur.number || 1), 0);
    };
    const formatTime = (timestamp) => {
      if (!timestamp)
        return "";
      const date = new Date(timestamp);
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      return `${month}-${day} ${hours}:${minutes}`;
    };
    common_vendor.onMounted(() => {
      loadOrders();
    });
    __expose({});
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(change, "62"),
        b: common_vendor.o(($event) => current.value = $event, "ab"),
        c: common_vendor.p({
          list: tabsList.value,
          ["is-scroll"]: false,
          ["active-color"]: "#0A3D28",
          ["bar-width"]: "100",
          duration: "0",
          ["inactive-color"]: "#9A9A9A",
          modelValue: current.value
        }),
        d: orderList.value.length === 0
      }, orderList.value.length === 0 ? {} : {}, {
        e: common_vendor.f(orderList.value, (item, index, i0) => {
          return {
            a: common_vendor.t(statusText(item.status)),
            b: statusColor(item.status),
            c: common_vendor.f(item.products, (prod, pi, i1) => {
              return {
                a: "93207a4f-1-" + i0 + "-" + i1,
                b: common_vendor.t(prod.name),
                c: common_vendor.t(prod.price),
                d: common_vendor.t(prod.quantity || prod.number || 1),
                e: pi
              };
            }),
            d: common_vendor.t(getTotalNum(item.products)),
            e: common_vendor.t(item.total_amount),
            f: common_vendor.t(item.table_number),
            g: common_vendor.t(formatTime(item.create_time)),
            h: item._id || index
          };
        }),
        f: common_vendor.p({
          src: common_assets._imports_0$1,
          width: "180",
          height: "140",
          ["border-radius"]: "8"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-93207a4f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/order.js.map
