"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      userinfo: {},
      swiperList: [{
        image: "/static/img/home/banner.jpg"
      }],
      // 扫码桌号相关
      showTableModal: false,
      tableNumber: "",
      selectedDiners: 1,
      dinersOptions: [1, 2, 3, 4, 5, 6, 7, 8]
    };
  },
  onLoad(options) {
    if (options && options.scene) {
      const scene = decodeURIComponent(options.scene);
      const params = {};
      scene.split("&").forEach((item) => {
        const [key, value] = item.split("=");
        if (key && value) {
          params[key] = value;
        }
      });
      if (params.table) {
        this.tableNumber = params.table;
        this.showTableModal = true;
      }
    }
  },
  onShow() {
    const storedTable = common_vendor.index.getStorageSync("tableNumber");
    if (storedTable && !this.showTableModal)
      ;
  },
  methods: {
    handleLogin() {
      common_vendor.index.navigateTo({
        url: `/pages/login/login`
      });
    },
    handlePointSingle(type) {
      this.$store.commit("SET_ORDER_TYPE", type);
      common_vendor.index.navigateTo({
        url: `/subpackageHome/pointSingle/point-single`
      });
    },
    handleMyPromotion() {
      common_vendor.index.navigateTo({
        url: `/subpackageHome/pointsMall/points-mall`
      });
    },
    confirmTable() {
      this.$store.commit("SET_TABLE_NUMBER", this.tableNumber);
      this.$store.commit("SET_DINERS_COUNT", this.selectedDiners);
      common_vendor.index.setStorageSync("tableNumber", this.tableNumber);
      common_vendor.index.setStorageSync("dinersCount", this.selectedDiners);
      this.showTableModal = false;
      this.$store.commit("SET_ORDER_TYPE", "takein");
      common_vendor.index.navigateTo({
        url: `/subpackageHome/pointSingle/point-single`
      });
    }
  }
};
if (!Array) {
  const _easycom_u_swiper2 = common_vendor.resolveComponent("u-swiper");
  const _easycom_u_image2 = common_vendor.resolveComponent("u-image");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _easycom_u_modal2 = common_vendor.resolveComponent("u-modal");
  (_easycom_u_swiper2 + _easycom_u_image2 + _easycom_u_icon2 + _easycom_u_modal2)();
}
const _easycom_u_swiper = () => "../../uni_modules/vk-uview-ui/components/u-swiper/u-swiper.js";
const _easycom_u_image = () => "../../uni_modules/vk-uview-ui/components/u-image/u-image.js";
const _easycom_u_icon = () => "../../uni_modules/vk-uview-ui/components/u-icon/u-icon.js";
const _easycom_u_modal = () => "../../uni_modules/vk-uview-ui/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_u_swiper + _easycom_u_image + _easycom_u_icon + _easycom_u_modal)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.swiperList.length
  }, $data.swiperList.length ? {
    b: common_vendor.p({
      list: $data.swiperList,
      height: "600",
      ["border-radius"]: "0",
      mode: "none"
    })
  } : {}, {
    c: common_vendor.p({
      src: common_assets._imports_0,
      width: "60",
      height: "60",
      ["border-radius"]: "50%",
      ["lazy-load"]: true
    }),
    d: common_vendor.o((...args) => $options.handleLogin && $options.handleLogin(...args), "f4"),
    e: common_vendor.p({
      src: common_assets._imports_1,
      width: "180",
      height: "180",
      ["lazy-load"]: true
    }),
    f: common_vendor.o(($event) => $options.handlePointSingle("takein"), "d7"),
    g: common_vendor.p({
      src: common_assets._imports_2,
      width: "180",
      height: "180",
      ["lazy-load"]: true
    }),
    h: common_vendor.o(($event) => $options.handlePointSingle("takeout"), "51"),
    i: common_vendor.p({
      src: common_assets._imports_3,
      width: "180",
      height: "180",
      ["lazy-load"]: true
    }),
    j: common_vendor.p({
      name: "arrow-right",
      size: "24"
    }),
    k: common_vendor.o((...args) => $options.handleMyPromotion && $options.handleMyPromotion(...args), "0c"),
    l: common_vendor.t($data.tableNumber),
    m: common_vendor.f($data.dinersOptions, (item, k0, i0) => {
      return {
        a: common_vendor.t(item),
        b: item,
        c: $data.selectedDiners === item ? 1 : "",
        d: common_vendor.o(($event) => $data.selectedDiners = item, item)
      };
    }),
    n: common_vendor.o((...args) => $options.confirmTable && $options.confirmTable(...args), "02"),
    o: common_vendor.o(($event) => $data.showTableModal = $event, "07"),
    p: common_vendor.p({
      ["show-cancel-button"]: false,
      ["show-confirm-button"]: false,
      title: "扫码点餐",
      modelValue: $data.showTableModal
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/home/home.js.map
