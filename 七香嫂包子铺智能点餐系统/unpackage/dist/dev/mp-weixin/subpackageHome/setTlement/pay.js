"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  const _easycom_u_image2 = common_vendor.resolveComponent("u-image");
  const _easycom_u_input2 = common_vendor.resolveComponent("u-input");
  const _easycom_list_cell2 = common_vendor.resolveComponent("list-cell");
  (_easycom_u_icon2 + _easycom_u_image2 + _easycom_u_input2 + _easycom_list_cell2)();
}
const _easycom_u_icon = () => "../../uni_modules/vk-uview-ui/components/u-icon/u-icon.js";
const _easycom_u_image = () => "../../uni_modules/vk-uview-ui/components/u-image/u-image.js";
const _easycom_u_input = () => "../../uni_modules/vk-uview-ui/components/u-input/u-input.js";
const _easycom_list_cell = () => "../../components/list-cell/list-cell.js";
if (!Math) {
  (_easycom_u_icon + TimePicker + _easycom_u_image + _easycom_u_input + _easycom_list_cell)();
}
const TimePicker = () => "../../uni_modules/hbxw-timepicker/components/hbxw-timepicker/hbxw-timepicker.js";
const _sfc_main = {
  __name: "pay",
  setup(__props) {
    const store = common_vendor.useStore();
    const cart = common_vendor.ref([]);
    common_vendor.ref({});
    const deliveryType = common_vendor.ref("immediately");
    const reservationTime = common_vendor.ref("");
    const showReservationPicker = common_vendor.ref(false);
    const addressInfo = common_vendor.computed(() => store.state.addressInfo);
    const orderType = common_vendor.computed(() => store.state.orderType);
    const remark = common_vendor.computed(() => store.state.remark);
    const instance = common_vendor.getCurrentInstance();
    instance.appContext.config.globalProperties;
    common_vendor.computed({
      get: () => store.state.remark,
      set: (value) => store.commit("setRemark", value)
    });
    common_vendor.onUnmounted(() => {
      store.commit("SET_REMARK", "");
    });
    const cartNum = common_vendor.computed(() => {
      return cart.value.reduce((acc, cur) => acc + cur.number, 0);
    });
    const cartAmount = common_vendor.computed(() => {
      const originalTotal = cart.value.reduce((acc, cur) => acc + cur.number * cur.price, 0);
      const fixedTotal = Math.floor(originalTotal * 100) / 100;
      return fixedTotal;
    });
    common_vendor.watchEffect(() => {
      const cartKey = "cart";
      const cartData = (common_vendor.index.getStorageSync(cartKey) || []).map((item) => ({
        ...item,
        is_refund: 0
      }));
      cart.value = cartData;
      common_vendor.index.setStorageSync(cartKey, cartData);
    });
    const selectDeliveryType = (type) => {
      if (type === "immediately") {
        deliveryType.value = "immediately";
        reservationTime.value = "";
      } else {
        showReservationPicker.value = true;
      }
    };
    const pickerChange = (event) => {
      const {
        result,
        form
      } = event;
      if (form === "hour" || form === "sure") {
        if (result) {
          if (result.displayText) {
            reservationTime.value = `${result.displayText} ${result.hoursStr}`;
          } else {
            const date = new Date(result.year, result.month - 1, result.day);
            const weekDays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
            const weekDay = weekDays[date.getDay()];
            reservationTime.value = `${result.month}月${result.day}日（${weekDay}） ${result.hoursStr}`;
          }
          deliveryType.value = "reservation";
          showReservationPicker.value = false;
        }
      }
      if (form === "close") {
        showReservationPicker.value = false;
      }
    };
    const addRemark = () => {
      common_vendor.index.navigateTo({
        url: `/subpackageHome/setTlement/remark`
      });
    };
    const addressManage = () => {
      common_vendor.index.navigateTo({
        url: `/subpackageMy/myAddress/address-manage?methods=pay`
      });
    };
    const menuObj = common_vendor._r.importObject("menu");
    const submitOrder = async () => {
      var _a;
      if (cart.value.length === 0) {
        common_vendor.index.showToast({ title: "购物车为空", icon: "none" });
        return;
      }
      if (orderType.value === "takeout" && !((_a = addressInfo.value) == null ? void 0 : _a.address)) {
        common_vendor.index.showToast({ title: "请选择收货地址", icon: "none" });
        return;
      }
      common_vendor.index.showLoading({ title: "提交订单中..." });
      try {
        const tableNumber = common_vendor.index.getStorageSync("tableNumber") || "未知";
        const orderData = {
          table_number: tableNumber,
          products: cart.value,
          total_amount: cartAmount.value,
          remark: remark.value || "",
          order_type: orderType.value === "takeout" ? "takeout" : "dine_in",
          address_info: orderType.value === "takeout" ? addressInfo.value : null,
          delivery_type: deliveryType.value,
          reservation_time: reservationTime.value
        };
        const res = await menuObj.createOrder(orderData);
        common_vendor.index.hideLoading();
        if (res.errCode === 0) {
          common_vendor.index.setStorageSync("cart", []);
          store.commit("SET_REMARK", "");
          common_vendor.index.showToast({
            title: "下单成功！",
            icon: "success",
            duration: 2e3
          });
          setTimeout(() => {
            common_vendor.index.switchTab({
              url: "/pages/home/home"
            });
          }, 1500);
        } else {
          common_vendor.index.showToast({ title: res.errMsg || "下单失败", icon: "none" });
        }
      } catch (err) {
        common_vendor.index.hideLoading();
        common_vendor.index.__f__("error", "at subpackageHome/setTlement/pay.vue:278", "下单失败:", err);
        common_vendor.index.showToast({ title: "下单失败，请重试", icon: "none" });
      }
    };
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return common_vendor.e({
        a: orderType.value == "takeout"
      }, orderType.value == "takeout" ? common_vendor.e({
        b: (_a = addressInfo.value) == null ? void 0 : _a.address
      }, ((_b = addressInfo.value) == null ? void 0 : _b.address) ? {
        c: common_vendor.t(addressInfo.value.address),
        d: common_vendor.t(addressInfo.value.house_number),
        e: common_vendor.t(addressInfo.value.name),
        f: common_vendor.t(addressInfo.value.phone),
        g: common_vendor.p({
          name: "arrow-right",
          color: "#909399"
        }),
        h: common_vendor.o(addressManage, "a9")
      } : {
        i: common_vendor.p({
          name: "plus",
          size: "30"
        }),
        j: common_vendor.o(addressManage, "1c")
      }, {
        k: orderType.value == "takeout" && ((_c = addressInfo.value) == null ? void 0 : _c.address)
      }, orderType.value == "takeout" && ((_d = addressInfo.value) == null ? void 0 : _d.address) ? common_vendor.e({
        l: deliveryType.value === "immediately" ? 1 : "",
        m: common_vendor.o(($event) => selectDeliveryType("immediately"), "32"),
        n: reservationTime.value
      }, reservationTime.value ? {
        o: common_vendor.t(reservationTime.value)
      } : {}, {
        p: common_vendor.p({
          name: "arrow-right",
          color: deliveryType.value === "reservation" ? "#FFFFFF" : "#909399"
        }),
        q: deliveryType.value === "reservation" ? 1 : "",
        r: common_vendor.o(($event) => selectDeliveryType("reservation"), "22")
      }) : {}) : {}, {
        s: showReservationPicker.value
      }, showReservationPicker.value ? {
        t: common_vendor.o(pickerChange, "0b"),
        v: common_vendor.o(($event) => showReservationPicker.value = $event, "eb"),
        w: common_vendor.p({
          isBtn: false,
          isFast: false,
          isAutoClose: true,
          title: "选择预计送达时间",
          subTitle: "请选择您方便的送达时间",
          minHour: 6,
          maxHour: 18,
          dayRange: "7",
          isShow: showReservationPicker.value
        })
      } : {}, {
        x: common_vendor.f(cart.value, (item, index, i0) => {
          return {
            a: "a8628b61-4-" + i0,
            b: common_vendor.p({
              src: item.image,
              ["border-radius"]: "18",
              width: "100",
              height: "100"
            }),
            c: common_vendor.t(item.name),
            d: common_vendor.t(item.materials_text),
            e: common_vendor.t(item.number),
            f: common_vendor.t(item.price),
            g: index
          };
        }),
        y: common_vendor.o(addRemark, "dc"),
        z: common_vendor.o(($event) => remark.value = $event, "38"),
        A: common_vendor.p({
          placeholder: "请填写您的要求",
          disabled: true,
          ["input-align"]: "right",
          modelValue: remark.value
        }),
        B: common_vendor.p({
          arrow: true,
          last: true
        }),
        C: common_vendor.t(cartNum.value),
        D: common_vendor.t(cartAmount.value),
        E: common_vendor.p({
          last: true
        }),
        F: common_assets._imports_0$3,
        G: common_vendor.p({
          last: true
        }),
        H: common_vendor.t(cartAmount.value),
        I: common_vendor.o(submitOrder, "65")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a8628b61"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/subpackageHome/setTlement/pay.js.map
