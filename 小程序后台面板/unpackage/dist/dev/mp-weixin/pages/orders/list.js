"use strict";
const common_vendor = require("../../common/vendor.js");
const js_sdk_validator_orders = require("../../js_sdk/validator/orders.js");
const db = common_vendor._r.database();
const dbOrderBy = "create_time desc";
const dbSearchFields = ["table_number", "order_no"];
const pageSize = 20;
const pageCurrent = 1;
const orderByMapping = {
  "ascending": "asc",
  "descending": "desc"
};
const _sfc_main = {
  data() {
    return {
      collectionList: "orders",
      query: "",
      where: "",
      orderby: dbOrderBy,
      orderByFieldName: "",
      options: {
        pageSize,
        pageCurrent,
        filterData: {},
        ...js_sdk_validator_orders.enumConverter
      },
      filterStatus: [
        { text: "待接单", value: 0 },
        { text: "制作中", value: 1 },
        { text: "已完成", value: 2 },
        { text: "已取消", value: 3 }
      ],
      exportExcelData: []
    };
  },
  onLoad() {
    this._filter = {};
  },
  onReady() {
    this.$refs.udb.loadData();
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
    onqueryload(data) {
      this.exportExcelData = data;
    },
    getWhere() {
      const query = this.query.trim();
      if (!query) {
        return "";
      }
      const queryRe = new RegExp(query, "i");
      return dbSearchFields.map((name) => queryRe + ".test(" + name + ")").join(" || ");
    },
    search() {
      const newWhere = this.getWhere();
      this.where = newWhere;
      this.$nextTick(() => {
        this.loadData();
      });
    },
    loadData(clear = true) {
      this.$refs.udb.loadData({
        clear
      });
    },
    onPageChanged(e) {
      this.$refs.udb.loadData({
        current: e.current
      });
    },
    navigateTo(url, clear) {
      common_vendor.index.navigateTo({
        url,
        events: {
          refreshData: () => {
            this.loadData(clear);
          }
        }
      });
    },
    sortChange(e, name) {
      this.orderByFieldName = name;
      if (e.order) {
        this.orderby = name + " " + orderByMapping[e.order];
      } else {
        this.orderby = "";
      }
      this.$nextTick(() => {
        this.$refs.udb.loadData();
      });
    },
    filterChange(e, name) {
      this._filter[name] = {
        type: e.filterType,
        value: e.filter
      };
      let newWhere = js_sdk_validator_orders.filterToWhere(this._filter, db.command);
      if (Object.keys(newWhere).length) {
        this.where = newWhere;
      } else {
        this.where = "";
      }
      this.$nextTick(() => {
        this.$refs.udb.loadData();
      });
    },
    updateStatus(id, newStatus) {
      const statusMap = { 0: "待接单", 1: "制作中", 2: "已完成", 3: "已取消" };
      common_vendor.index.showModal({
        title: "确认操作",
        content: `确定要将订单状态改为"${statusMap[newStatus]}"吗？`,
        success: (res) => {
          if (res.confirm) {
            db.collection("orders").doc(id).update({
              status: newStatus
            }).then(() => {
              common_vendor.index.showToast({ title: "状态更新成功" });
              this.loadData();
            }).catch((err) => {
              common_vendor.index.showModal({
                content: err.message || "更新失败",
                showCancel: false
              });
            });
          }
        }
      });
    },
    deleteOrder(id) {
      common_vendor.index.showModal({
        title: "确认删除",
        content: "确定要删除该订单吗？删除后不可恢复。",
        success: (res) => {
          if (res.confirm) {
            db.collection("orders").doc(id).remove().then(() => {
              common_vendor.index.showToast({ title: "删除成功" });
              this.loadData();
            }).catch((err) => {
              common_vendor.index.showModal({
                content: err.message || "删除失败",
                showCancel: false
              });
            });
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_th2 = common_vendor.resolveComponent("uni-th");
  const _easycom_uni_tr2 = common_vendor.resolveComponent("uni-tr");
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_td2 = common_vendor.resolveComponent("uni-td");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_table2 = common_vendor.resolveComponent("uni-table");
  const _easycom_uni_pagination2 = common_vendor.resolveComponent("uni-pagination");
  const _easycom_unicloud_db2 = common_vendor.resolveComponent("unicloud-db");
  (_easycom_uni_th2 + _easycom_uni_tr2 + _easycom_uni_dateformat2 + _easycom_uni_td2 + _easycom_uni_tag2 + _easycom_uni_table2 + _easycom_uni_pagination2 + _easycom_unicloud_db2)();
}
const _easycom_uni_th = () => "../../uni_modules/uni-table/components/uni-th/uni-th.js";
const _easycom_uni_tr = () => "../../uni_modules/uni-table/components/uni-tr/uni-tr.js";
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_td = () => "../../uni_modules/uni-table/components/uni-td/uni-td.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_table = () => "../../uni_modules/uni-table/components/uni-table/uni-table.js";
const _easycom_uni_pagination = () => "../../uni_modules/uni-pagination/components/uni-pagination/uni-pagination.js";
const _easycom_unicloud_db = () => "../../node-modules/@dcloudio/uni-components/lib/unicloud-db/unicloud-db.js";
if (!Math) {
  (_easycom_uni_th + _easycom_uni_tr + _easycom_uni_dateformat + _easycom_uni_td + _easycom_uni_tag + _easycom_uni_table + _easycom_uni_pagination + _easycom_unicloud_db)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.search && $options.search(...args), "b6"),
    b: $data.query,
    c: common_vendor.o(($event) => $data.query = $event.detail.value, "a0"),
    d: common_vendor.o((...args) => $options.search && $options.search(...args), "69"),
    e: common_vendor.o(($event) => $options.loadData(), "59"),
    f: common_vendor.w(({
      data,
      pagination,
      loading,
      error,
      options
    }, s0, i0) => {
      return {
        a: "68b4ff9d-3-" + i0 + "," + ("68b4ff9d-2-" + i0),
        b: "68b4ff9d-4-" + i0 + "," + ("68b4ff9d-2-" + i0),
        c: "68b4ff9d-5-" + i0 + "," + ("68b4ff9d-2-" + i0),
        d: "68b4ff9d-6-" + i0 + "," + ("68b4ff9d-2-" + i0),
        e: "68b4ff9d-7-" + i0 + "," + ("68b4ff9d-2-" + i0),
        f: "68b4ff9d-8-" + i0 + "," + ("68b4ff9d-2-" + i0),
        g: "68b4ff9d-9-" + i0 + "," + ("68b4ff9d-2-" + i0),
        h: "68b4ff9d-10-" + i0 + "," + ("68b4ff9d-2-" + i0),
        i: "68b4ff9d-2-" + i0 + "," + ("68b4ff9d-1-" + i0),
        j: common_vendor.f(data, (item, index, i1) => {
          return common_vendor.e({
            a: "68b4ff9d-13-" + i0 + "-" + i1 + "," + ("68b4ff9d-12-" + i0 + "-" + i1),
            b: common_vendor.p({
              threshold: [0, 0],
              date: item.create_time
            }),
            c: "68b4ff9d-12-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            d: common_vendor.t(item.order_no || "-"),
            e: "68b4ff9d-14-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            f: common_vendor.t(item.table_number),
            g: "68b4ff9d-15-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            h: item.products && item.products.length
          }, item.products && item.products.length ? {
            i: common_vendor.f(item.products, (p, pi, i2) => {
              return {
                a: common_vendor.t(p.name),
                b: common_vendor.t(p.quantity),
                c: common_vendor.t(p.price),
                d: pi
              };
            })
          } : {}, {
            j: "68b4ff9d-16-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            k: common_vendor.t(item.total_amount),
            l: "68b4ff9d-17-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            m: "68b4ff9d-19-" + i0 + "-" + i1 + "," + ("68b4ff9d-18-" + i0 + "-" + i1),
            n: common_vendor.p({
              text: $options.statusText(item.status),
              type: $options.statusType(item.status),
              size: "small"
            }),
            o: "68b4ff9d-18-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            p: common_vendor.t(item.remark || "-"),
            q: "68b4ff9d-20-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            r: common_vendor.o(($event) => $options.navigateTo("./detail?id=" + item._id), index),
            s: item.status === 0
          }, item.status === 0 ? {
            t: common_vendor.o(($event) => $options.updateStatus(item._id, 1), index)
          } : {}, {
            v: item.status === 1
          }, item.status === 1 ? {
            w: common_vendor.o(($event) => $options.updateStatus(item._id, 2), index)
          } : {}, {
            x: item.status === 0 || item.status === 1
          }, item.status === 0 || item.status === 1 ? {
            y: common_vendor.o(($event) => $options.updateStatus(item._id, 3), index)
          } : {}, {
            z: common_vendor.o(($event) => $options.deleteOrder(item._id), index),
            A: "68b4ff9d-21-" + i0 + "-" + i1 + "," + ("68b4ff9d-11-" + i0 + "-" + i1),
            B: index,
            C: "68b4ff9d-11-" + i0 + "-" + i1 + "," + ("68b4ff9d-1-" + i0)
          });
        }),
        k: common_vendor.sr("table", "68b4ff9d-1-" + i0 + ",68b4ff9d-0"),
        l: "68b4ff9d-1-" + i0 + ",68b4ff9d-0",
        m: common_vendor.p({
          loading,
          emptyText: error.message || "没有更多数据",
          border: true,
          stripe: true
        }),
        n: "68b4ff9d-22-" + i0 + ",68b4ff9d-0",
        o: common_vendor.o(($event) => pagination.current = $event, "62"),
        p: common_vendor.p({
          ["show-icon"]: true,
          ["page-size"]: pagination.size,
          total: pagination.count,
          modelValue: pagination.current
        }),
        q: i0,
        r: s0
      };
    }, {
      name: "d",
      path: "f",
      vueId: "68b4ff9d-0"
    }),
    g: common_vendor.o(($event) => $options.sortChange($event, "create_time"), "2a"),
    h: common_vendor.p({
      align: "center",
      sortable: true
    }),
    i: common_vendor.o(($event) => $options.filterChange($event, "order_no"), "99"),
    j: common_vendor.p({
      align: "center",
      ["filter-type"]: "search"
    }),
    k: common_vendor.o(($event) => $options.filterChange($event, "table_number"), "e8"),
    l: common_vendor.p({
      align: "center",
      ["filter-type"]: "search"
    }),
    m: common_vendor.p({
      align: "center"
    }),
    n: common_vendor.o(($event) => $options.sortChange($event, "total_amount"), "7c"),
    o: common_vendor.p({
      align: "center",
      sortable: true
    }),
    p: common_vendor.o(($event) => $options.filterChange($event, "status"), "ad"),
    q: common_vendor.p({
      align: "center",
      ["filter-type"]: "select",
      ["filter-data"]: $data.filterStatus
    }),
    r: common_vendor.p({
      align: "center"
    }),
    s: common_vendor.p({
      align: "center"
    }),
    t: common_vendor.p({
      align: "center"
    }),
    v: common_vendor.p({
      align: "center"
    }),
    w: common_vendor.p({
      align: "center"
    }),
    x: common_vendor.p({
      align: "center"
    }),
    y: common_vendor.p({
      align: "center"
    }),
    z: common_vendor.p({
      align: "center"
    }),
    A: common_vendor.p({
      align: "center"
    }),
    B: common_vendor.p({
      align: "center"
    }),
    C: common_vendor.o($options.onPageChanged, "52"),
    D: common_vendor.sr("udb", "68b4ff9d-0"),
    E: common_vendor.o($options.onqueryload, "7c"),
    F: common_vendor.p({
      collection: $data.collectionList,
      field: "order_no,table_number,products,total_amount,status,remark,create_time",
      where: $data.where,
      ["page-data"]: "replace",
      orderby: $data.orderby,
      getcount: true,
      ["page-size"]: $data.options.pageSize,
      ["page-current"]: $data.options.pageCurrent,
      options: $data.options,
      loadtime: "manual"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/orders/list.js.map
