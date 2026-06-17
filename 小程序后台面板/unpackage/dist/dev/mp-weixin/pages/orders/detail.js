"use strict";
const common_vendor = require("../../common/vendor.js");
const db = common_vendor._r.database();
const dbCollectionName = "orders";
const _sfc_main = {
  data() {
    return {
      orderId: "",
      orderData: null
    };
  },
  onLoad(e) {
    if (e.id) {
      this.orderId = e.id;
      this.getDetail(e.id);
    }
  },
  methods: {
    statusText(status) {
      const map = { 0: "待接单", 1: "制作中", 2: "已完成", 3: "已取消" };
      return map[status] || "未知";
    },
    statusType(status) {
      const map = { 0: "warning", 1: "primary", 2: "success", 3: "error" };
      return map[status] || "default";
    },
    getDetail(id) {
      common_vendor.index.showLoading({ mask: true });
      db.collection(dbCollectionName).doc(id).get().then((res) => {
        const data = res.result.data[0];
        if (data) {
          this.orderData = data;
        }
      }).catch((err) => {
        common_vendor.index.showModal({
          content: err.message || "请求服务失败",
          showCancel: false
        });
      }).finally(() => {
        common_vendor.index.hideLoading();
      });
    },
    updateStatus(newStatus) {
      common_vendor.index.showModal({
        title: "确认操作",
        content: `确定要将订单状态改为"${this.statusText(newStatus)}"吗？`,
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.showLoading({ mask: true });
            db.collection(dbCollectionName).doc(this.orderId).update({
              status: newStatus
            }).then(() => {
              common_vendor.index.showToast({ title: "状态更新成功" });
              this.orderData.status = newStatus;
              this.getOpenerEventChannel().emit("refreshData");
            }).catch((err) => {
              common_vendor.index.showModal({
                content: err.message || "更新失败",
                showCancel: false
              });
            }).finally(() => {
              common_vendor.index.hideLoading();
            });
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  const _easycom_uni_th2 = common_vendor.resolveComponent("uni-th");
  const _easycom_uni_tr2 = common_vendor.resolveComponent("uni-tr");
  const _easycom_uni_td2 = common_vendor.resolveComponent("uni-td");
  const _easycom_uni_table2 = common_vendor.resolveComponent("uni-table");
  (_easycom_uni_dateformat2 + _easycom_uni_tag2 + _easycom_uni_card2 + _easycom_uni_th2 + _easycom_uni_tr2 + _easycom_uni_td2 + _easycom_uni_table2)();
}
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
const _easycom_uni_th = () => "../../uni_modules/uni-table/components/uni-th/uni-th.js";
const _easycom_uni_tr = () => "../../uni_modules/uni-table/components/uni-tr/uni-tr.js";
const _easycom_uni_td = () => "../../uni_modules/uni-table/components/uni-td/uni-td.js";
const _easycom_uni_table = () => "../../uni_modules/uni-table/components/uni-table/uni-table.js";
if (!Math) {
  (_easycom_uni_dateformat + _easycom_uni_tag + _easycom_uni_card + _easycom_uni_th + _easycom_uni_tr + _easycom_uni_td + _easycom_uni_table)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.orderData
  }, $data.orderData ? common_vendor.e({
    b: common_vendor.t($data.orderData.order_no || "-"),
    c: common_vendor.t($data.orderData.table_number),
    d: common_vendor.p({
      threshold: [0, 0],
      date: $data.orderData.create_time
    }),
    e: common_vendor.t($data.orderData.total_amount),
    f: common_vendor.t($data.orderData.remark || "无"),
    g: common_vendor.p({
      text: $options.statusText($data.orderData.status),
      type: $options.statusType($data.orderData.status),
      size: "small"
    }),
    h: common_vendor.p({
      title: "订单信息",
      isFull: true
    }),
    i: common_vendor.p({
      align: "center"
    }),
    j: common_vendor.p({
      align: "center"
    }),
    k: common_vendor.p({
      align: "center"
    }),
    l: common_vendor.p({
      align: "center"
    }),
    m: common_vendor.p({
      align: "center"
    }),
    n: common_vendor.f($data.orderData.products, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: "0a3bcfe0-12-" + i0 + "," + ("0a3bcfe0-11-" + i0),
        c: common_vendor.t(item.category || "-"),
        d: "0a3bcfe0-13-" + i0 + "," + ("0a3bcfe0-11-" + i0),
        e: common_vendor.t(item.price),
        f: "0a3bcfe0-14-" + i0 + "," + ("0a3bcfe0-11-" + i0),
        g: common_vendor.t(item.quantity),
        h: "0a3bcfe0-15-" + i0 + "," + ("0a3bcfe0-11-" + i0),
        i: common_vendor.t((item.price * item.quantity).toFixed(2)),
        j: "0a3bcfe0-16-" + i0 + "," + ("0a3bcfe0-11-" + i0),
        k: index,
        l: "0a3bcfe0-11-" + i0 + ",0a3bcfe0-4"
      };
    }),
    o: common_vendor.p({
      align: "center"
    }),
    p: common_vendor.p({
      align: "center"
    }),
    q: common_vendor.p({
      align: "center"
    }),
    r: common_vendor.p({
      align: "center"
    }),
    s: common_vendor.p({
      align: "center"
    }),
    t: common_vendor.p({
      border: true,
      stripe: true
    }),
    v: common_vendor.p({
      title: "商品明细",
      isFull: true
    }),
    w: $data.orderData.status === 0
  }, $data.orderData.status === 0 ? {
    x: common_vendor.o(($event) => $options.updateStatus(1), "5a")
  } : {}, {
    y: $data.orderData.status === 1
  }, $data.orderData.status === 1 ? {
    z: common_vendor.o(($event) => $options.updateStatus(2), "ae")
  } : {}, {
    A: $data.orderData.status === 0 || $data.orderData.status === 1
  }, $data.orderData.status === 0 || $data.orderData.status === 1 ? {
    B: common_vendor.o(($event) => $options.updateStatus(3), "71")
  } : {}, {
    C: $data.orderData.status === 2
  }, $data.orderData.status === 2 ? {} : {}, {
    D: $data.orderData.status === 3
  }, $data.orderData.status === 3 ? {} : {}, {
    E: common_vendor.p({
      title: "修改订单状态",
      isFull: true
    })
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/orders/detail.js.map
