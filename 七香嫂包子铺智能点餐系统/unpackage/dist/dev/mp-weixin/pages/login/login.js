"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      showTableModal: false,
      tableNumber: "",
      selectedDiners: 1,
      dinersOptions: [1, 2, 3, 4, 5, 6, 7, 8]
    };
  },
  onLoad(options) {
    if (options.scene) {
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
  methods: {
    signup() {
    },
    confirmTable() {
      this.$store.commit("SET_TABLE_NUMBER", this.tableNumber);
      this.$store.commit("SET_DINERS_COUNT", this.selectedDiners);
      common_vendor.index.setStorageSync("tableNumber", this.tableNumber);
      common_vendor.index.setStorageSync("dinersCount", this.selectedDiners);
      this.showTableModal = false;
      common_vendor.index.switchTab({
        url: "/pages/home/home"
      });
    }
  }
};
if (!Array) {
  const _easycom_u_image2 = common_vendor.resolveComponent("u-image");
  const _easycom_u_modal2 = common_vendor.resolveComponent("u-modal");
  (_easycom_u_image2 + _easycom_u_modal2)();
}
const _easycom_u_image = () => "../../uni_modules/vk-uview-ui/components/u-image/u-image.js";
const _easycom_u_modal = () => "../../uni_modules/vk-uview-ui/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_u_image + _easycom_u_modal)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      src: common_assets._imports_0,
      width: "150",
      height: "150",
      ["border-radius"]: "500"
    }),
    b: common_vendor.o((...args) => $options.signup && $options.signup(...args), "dc"),
    c: common_vendor.t($data.tableNumber),
    d: common_vendor.f($data.dinersOptions, (item, k0, i0) => {
      return {
        a: common_vendor.t(item),
        b: item,
        c: $data.selectedDiners === item ? 1 : "",
        d: common_vendor.o(($event) => $data.selectedDiners = item, item)
      };
    }),
    e: common_vendor.o((...args) => $options.confirmTable && $options.confirmTable(...args), "14"),
    f: common_vendor.o(($event) => $data.showTableModal = $event, "b3"),
    g: common_vendor.p({
      ["show-cancel-button"]: false,
      ["show-confirm-button"]: false,
      title: "扫码点餐",
      modelValue: $data.showTableModal
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
