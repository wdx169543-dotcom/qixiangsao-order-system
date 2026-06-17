"use strict";
const common_vendor = require("../../common/vendor.js");
const js_sdk_validator_categories = require("../../js_sdk/validator/categories.js");
const db = common_vendor._r.database();
const dbOrderBy = "sort asc";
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
      collectionList: "categories",
      query: "",
      where: "",
      orderby: dbOrderBy,
      orderByFieldName: "",
      selectedIndexs: [],
      options: {
        pageSize,
        pageCurrent,
        filterData: {},
        ...js_sdk_validator_categories.enumConverter
      },
      filterStatus: [
        { text: "启用", value: 1 },
        { text: "禁用", value: 0 }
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
      this.$refs.udb.loadData({
        clear
      });
    },
    onPageChanged(e) {
      this.selectedIndexs.length = 0;
      this.$refs.table.clearSelection();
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
      let newWhere = js_sdk_validator_categories.filterToWhere(this._filter, db.command);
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
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_table2 = common_vendor.resolveComponent("uni-table");
  const _easycom_uni_pagination2 = common_vendor.resolveComponent("uni-pagination");
  const _easycom_unicloud_db2 = common_vendor.resolveComponent("unicloud-db");
  (_easycom_uni_th2 + _easycom_uni_tr2 + _easycom_uni_td2 + _easycom_uni_tag2 + _easycom_uni_dateformat2 + _easycom_uni_table2 + _easycom_uni_pagination2 + _easycom_unicloud_db2)();
}
const _easycom_uni_th = () => "../../uni_modules/uni-table/components/uni-th/uni-th.js";
const _easycom_uni_tr = () => "../../uni_modules/uni-table/components/uni-tr/uni-tr.js";
const _easycom_uni_td = () => "../../uni_modules/uni-table/components/uni-td/uni-td.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_table = () => "../../uni_modules/uni-table/components/uni-table/uni-table.js";
const _easycom_uni_pagination = () => "../../uni_modules/uni-pagination/components/uni-pagination/uni-pagination.js";
const _easycom_unicloud_db = () => "../../node-modules/@dcloudio/uni-components/lib/unicloud-db/unicloud-db.js";
if (!Math) {
  (_easycom_uni_th + _easycom_uni_tr + _easycom_uni_td + _easycom_uni_tag + _easycom_uni_dateformat + _easycom_uni_table + _easycom_uni_pagination + _easycom_unicloud_db)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.search && $options.search(...args), "4b"),
    b: $data.query,
    c: common_vendor.o(($event) => $data.query = $event.detail.value, "92"),
    d: common_vendor.o((...args) => $options.search && $options.search(...args), "69"),
    e: common_vendor.o(($event) => $options.navigateTo("./add"), "8c"),
    f: !$data.selectedIndexs.length,
    g: common_vendor.o((...args) => $options.delTable && $options.delTable(...args), "08"),
    h: common_vendor.w(({
      data,
      pagination,
      loading,
      error,
      options
    }, s0, i0) => {
      return {
        a: "7757c3c6-3-" + i0 + "," + ("7757c3c6-2-" + i0),
        b: "7757c3c6-4-" + i0 + "," + ("7757c3c6-2-" + i0),
        c: "7757c3c6-5-" + i0 + "," + ("7757c3c6-2-" + i0),
        d: "7757c3c6-6-" + i0 + "," + ("7757c3c6-2-" + i0),
        e: "7757c3c6-7-" + i0 + "," + ("7757c3c6-2-" + i0),
        f: "7757c3c6-2-" + i0 + "," + ("7757c3c6-1-" + i0),
        g: common_vendor.f(data, (item, index, i1) => {
          return {
            a: common_vendor.t(item.name),
            b: "7757c3c6-9-" + i0 + "-" + i1 + "," + ("7757c3c6-8-" + i0 + "-" + i1),
            c: common_vendor.t(item.sort || "-"),
            d: "7757c3c6-10-" + i0 + "-" + i1 + "," + ("7757c3c6-8-" + i0 + "-" + i1),
            e: "7757c3c6-12-" + i0 + "-" + i1 + "," + ("7757c3c6-11-" + i0 + "-" + i1),
            f: common_vendor.p({
              text: item.status === 1 ? "启用" : "禁用",
              type: item.status === 1 ? "success" : "error",
              size: "small"
            }),
            g: "7757c3c6-11-" + i0 + "-" + i1 + "," + ("7757c3c6-8-" + i0 + "-" + i1),
            h: "7757c3c6-14-" + i0 + "-" + i1 + "," + ("7757c3c6-13-" + i0 + "-" + i1),
            i: common_vendor.p({
              threshold: [0, 0],
              date: item.create_time
            }),
            j: "7757c3c6-13-" + i0 + "-" + i1 + "," + ("7757c3c6-8-" + i0 + "-" + i1),
            k: common_vendor.o(($event) => $options.navigateTo("./edit?id=" + item._id, false), index),
            l: common_vendor.o(($event) => $options.confirmDelete(item._id), index),
            m: "7757c3c6-15-" + i0 + "-" + i1 + "," + ("7757c3c6-8-" + i0 + "-" + i1),
            n: index,
            o: "7757c3c6-8-" + i0 + "-" + i1 + "," + ("7757c3c6-1-" + i0)
          };
        }),
        h: common_vendor.sr("table", "7757c3c6-1-" + i0 + ",7757c3c6-0"),
        i: "7757c3c6-1-" + i0 + ",7757c3c6-0",
        j: common_vendor.p({
          loading,
          emptyText: error.message || "没有更多数据",
          border: true,
          stripe: true,
          type: "selection"
        }),
        k: "7757c3c6-16-" + i0 + ",7757c3c6-0",
        l: common_vendor.o(($event) => pagination.current = $event, "da"),
        m: common_vendor.p({
          ["show-icon"]: true,
          ["page-size"]: pagination.size,
          total: pagination.count,
          modelValue: pagination.current
        }),
        n: i0,
        o: s0
      };
    }, {
      name: "d",
      path: "h",
      vueId: "7757c3c6-0"
    }),
    i: common_vendor.o(($event) => $options.filterChange($event, "name"), "85"),
    j: common_vendor.o(($event) => $options.sortChange($event, "name"), "5a"),
    k: common_vendor.p({
      align: "center",
      ["filter-type"]: "search",
      sortable: true
    }),
    l: common_vendor.o(($event) => $options.sortChange($event, "sort"), "69"),
    m: common_vendor.p({
      align: "center",
      sortable: true
    }),
    n: common_vendor.o(($event) => $options.filterChange($event, "status"), "0b"),
    o: common_vendor.p({
      align: "center",
      ["filter-type"]: "select",
      ["filter-data"]: $data.filterStatus
    }),
    p: common_vendor.o(($event) => $options.filterChange($event, "create_time"), "80"),
    q: common_vendor.o(($event) => $options.sortChange($event, "create_time"), "6f"),
    r: common_vendor.p({
      align: "center",
      ["filter-type"]: "timestamp",
      sortable: true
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
    z: common_vendor.o($options.selectionChange, "39"),
    A: common_vendor.o($options.onPageChanged, "9e"),
    B: common_vendor.sr("udb", "7757c3c6-0"),
    C: common_vendor.o($options.onqueryload, "b1"),
    D: common_vendor.p({
      collection: $data.collectionList,
      field: "name,sort,status,create_time",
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
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/categories/list.js.map
