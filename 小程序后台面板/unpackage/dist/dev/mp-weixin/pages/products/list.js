"use strict";
const common_vendor = require("../../common/vendor.js");
const db = common_vendor._r.database();
const dbOrderBy = "sort asc, create_time desc";
const dbSearchFields = ["name"];
const pageSize = 20;
const pageCurrent = 1;
const orderByMapping = {
  "ascending": "asc",
  "descending": "desc"
};
const _sfc_main = {
  data() {
    return {
      collectionList: "products",
      query: "",
      where: "",
      orderby: dbOrderBy,
      orderByFieldName: "",
      selectedIndexs: [],
      options: {
        pageSize,
        pageCurrent,
        filterData: {}
      },
      filterStatus: [
        { text: "上架", value: 1 },
        { text: "下架", value: 0 }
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
      this.$refs.udb.loadData({ clear });
    },
    onPageChanged(e) {
      this.selectedIndexs.length = 0;
      this.$refs.table.clearSelection();
      this.$refs.udb.loadData({ current: e.current });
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
    selectedItems() {
      var dataList = this.$refs.udb.dataList;
      return this.selectedIndexs.map((i) => dataList[i]._id);
    },
    delTable() {
      this.$refs.udb.remove(this.selectedItems(), {
        success: (res) => {
          this.$refs.table.clearSelection();
        }
      });
    },
    selectionChange(e) {
      this.selectedIndexs = e.detail.index;
    },
    confirmDelete(id) {
      this.$refs.udb.remove(id, {
        success: (res) => {
          this.$refs.table.clearSelection();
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
      this.$refs.table.clearSelection();
      this.$nextTick(() => {
        this.$refs.udb.loadData();
      });
    },
    filterChange(e, name) {
      this._filter[name] = {
        type: e.filterType,
        value: e.filter
      };
      let newWhere = {};
      for (let field in this._filter) {
        let { type, value } = this._filter[field];
        if (type === "search" && typeof value === "string" && value.length) {
          newWhere[field] = new RegExp(value);
        } else if (type === "select" && value.length) {
          newWhere[field] = db.command.or(value.map((v) => db.command.eq(v)));
        }
      }
      if (Object.keys(newWhere).length) {
        this.where = newWhere;
      } else {
        this.where = "";
      }
      this.$nextTick(() => {
        this.$refs.udb.loadData();
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_th2 = common_vendor.resolveComponent("uni-th");
  const _easycom_uni_tr2 = common_vendor.resolveComponent("uni-tr");
  const _easycom_uni_td2 = common_vendor.resolveComponent("uni-td");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_uni_table2 = common_vendor.resolveComponent("uni-table");
  const _easycom_uni_pagination2 = common_vendor.resolveComponent("uni-pagination");
  const _easycom_unicloud_db2 = common_vendor.resolveComponent("unicloud-db");
  (_easycom_uni_th2 + _easycom_uni_tr2 + _easycom_uni_td2 + _easycom_uni_tag2 + _easycom_uni_table2 + _easycom_uni_pagination2 + _easycom_unicloud_db2)();
}
const _easycom_uni_th = () => "../../uni_modules/uni-table/components/uni-th/uni-th.js";
const _easycom_uni_tr = () => "../../uni_modules/uni-table/components/uni-tr/uni-tr.js";
const _easycom_uni_td = () => "../../uni_modules/uni-table/components/uni-td/uni-td.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_table = () => "../../uni_modules/uni-table/components/uni-table/uni-table.js";
const _easycom_uni_pagination = () => "../../uni_modules/uni-pagination/components/uni-pagination/uni-pagination.js";
const _easycom_unicloud_db = () => "../../node-modules/@dcloudio/uni-components/lib/unicloud-db/unicloud-db.js";
if (!Math) {
  (_easycom_uni_th + _easycom_uni_tr + _easycom_uni_td + _easycom_uni_tag + _easycom_uni_table + _easycom_uni_pagination + _easycom_unicloud_db)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.search && $options.search(...args), "b6"),
    b: $data.query,
    c: common_vendor.o(($event) => $data.query = $event.detail.value, "a0"),
    d: common_vendor.o((...args) => $options.search && $options.search(...args), "22"),
    e: common_vendor.o(($event) => $options.navigateTo("./add"), "d9"),
    f: !$data.selectedIndexs.length,
    g: common_vendor.o((...args) => $options.delTable && $options.delTable(...args), "61"),
    h: common_vendor.w(({
      data,
      pagination,
      loading,
      error,
      options
    }, s0, i0) => {
      return {
        a: "3bb684be-3-" + i0 + "," + ("3bb684be-2-" + i0),
        b: "3bb684be-4-" + i0 + "," + ("3bb684be-2-" + i0),
        c: "3bb684be-5-" + i0 + "," + ("3bb684be-2-" + i0),
        d: "3bb684be-6-" + i0 + "," + ("3bb684be-2-" + i0),
        e: "3bb684be-7-" + i0 + "," + ("3bb684be-2-" + i0),
        f: "3bb684be-8-" + i0 + "," + ("3bb684be-2-" + i0),
        g: "3bb684be-9-" + i0 + "," + ("3bb684be-2-" + i0),
        h: "3bb684be-10-" + i0 + "," + ("3bb684be-2-" + i0),
        i: "3bb684be-11-" + i0 + "," + ("3bb684be-2-" + i0),
        j: "3bb684be-12-" + i0 + "," + ("3bb684be-2-" + i0),
        k: "3bb684be-2-" + i0 + "," + ("3bb684be-1-" + i0),
        l: common_vendor.f(data, (item, index, i1) => {
          return common_vendor.e({
            a: item.image_url
          }, item.image_url ? {
            b: item.image_url
          } : {}, {
            c: "3bb684be-14-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            d: common_vendor.t(item.name),
            e: "3bb684be-15-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            f: common_vendor.t(item.category_name || "-"),
            g: "3bb684be-16-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            h: common_vendor.t(item.price),
            i: "3bb684be-17-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            j: common_vendor.t(item.sold || "0"),
            k: "3bb684be-18-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            l: "3bb684be-20-" + i0 + "-" + i1 + "," + ("3bb684be-19-" + i0 + "-" + i1),
            m: common_vendor.p({
              text: item.is_pickup === 1 ? "是" : "否",
              type: item.is_pickup === 1 ? "success" : "error",
              size: "small"
            }),
            n: "3bb684be-19-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            o: "3bb684be-22-" + i0 + "-" + i1 + "," + ("3bb684be-21-" + i0 + "-" + i1),
            p: common_vendor.p({
              text: item.is_takeout === 1 ? "是" : "否",
              type: item.is_takeout === 1 ? "success" : "error",
              size: "small"
            }),
            q: "3bb684be-21-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            r: "3bb684be-24-" + i0 + "-" + i1 + "," + ("3bb684be-23-" + i0 + "-" + i1),
            s: common_vendor.p({
              text: item.status === 1 ? "上架" : "下架",
              type: item.status === 1 ? "success" : "error",
              size: "small"
            }),
            t: "3bb684be-23-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            v: common_vendor.t(item.sort || 0),
            w: "3bb684be-25-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            x: common_vendor.o(($event) => $options.navigateTo("./edit?id=" + item._id, false), index),
            y: common_vendor.o(($event) => $options.confirmDelete(item._id), index),
            z: "3bb684be-26-" + i0 + "-" + i1 + "," + ("3bb684be-13-" + i0 + "-" + i1),
            A: index,
            B: "3bb684be-13-" + i0 + "-" + i1 + "," + ("3bb684be-1-" + i0)
          });
        }),
        m: common_vendor.sr("table", "3bb684be-1-" + i0 + ",3bb684be-0"),
        n: "3bb684be-1-" + i0 + ",3bb684be-0",
        o: common_vendor.p({
          loading,
          emptyText: error.message || "没有更多数据",
          border: true,
          stripe: true,
          type: "selection"
        }),
        p: "3bb684be-27-" + i0 + ",3bb684be-0",
        q: common_vendor.o(($event) => pagination.current = $event, "a7"),
        r: common_vendor.p({
          ["show-icon"]: true,
          ["page-size"]: pagination.size,
          total: pagination.count,
          modelValue: pagination.current
        }),
        s: i0,
        t: s0
      };
    }, {
      name: "d",
      path: "h",
      vueId: "3bb684be-0"
    }),
    i: common_vendor.p({
      align: "center"
    }),
    j: common_vendor.o(($event) => $options.filterChange($event, "name"), "38"),
    k: common_vendor.o(($event) => $options.sortChange($event, "name"), "36"),
    l: common_vendor.p({
      align: "center",
      ["filter-type"]: "search",
      sortable: true
    }),
    m: common_vendor.p({
      align: "center"
    }),
    n: common_vendor.o(($event) => $options.sortChange($event, "price"), "76"),
    o: common_vendor.p({
      align: "center",
      sortable: true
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
    s: common_vendor.o(($event) => $options.filterChange($event, "status"), "08"),
    t: common_vendor.p({
      align: "center",
      ["filter-type"]: "select",
      ["filter-data"]: $data.filterStatus
    }),
    v: common_vendor.o(($event) => $options.sortChange($event, "sort"), "95"),
    w: common_vendor.p({
      align: "center",
      sortable: true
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
    C: common_vendor.p({
      align: "center"
    }),
    D: common_vendor.p({
      align: "center"
    }),
    E: common_vendor.p({
      align: "center"
    }),
    F: common_vendor.p({
      align: "center"
    }),
    G: common_vendor.p({
      align: "center"
    }),
    H: common_vendor.p({
      align: "center"
    }),
    I: common_vendor.o($options.selectionChange, "f8"),
    J: common_vendor.o($options.onPageChanged, "26"),
    K: common_vendor.sr("udb", "3bb684be-0"),
    L: common_vendor.o($options.onqueryload, "4d"),
    M: common_vendor.p({
      collection: $data.collectionList,
      field: "name,category_name,image_url,price,sold,is_pickup,is_takeout,status,sort,create_time",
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
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/products/list.js.map
