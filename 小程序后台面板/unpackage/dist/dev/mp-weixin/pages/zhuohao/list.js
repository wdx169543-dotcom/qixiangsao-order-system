"use strict";
const common_vendor = require("../../common/vendor.js");
const js_sdk_validator_zhuohao = require("../../js_sdk/validator/zhuohao.js");
const db = common_vendor._r.database();
const dbOrderBy = "";
const dbSearchFields = [];
const pageSize = 20;
const pageCurrent = 1;
const orderByMapping = {
  "ascending": "asc",
  "descending": "desc"
};
const _sfc_main = {
  data() {
    return {
      collectionList: "zhuohao",
      query: "",
      where: "",
      orderby: dbOrderBy,
      orderByFieldName: "",
      selectedIndexs: [],
      options: {
        pageSize,
        pageCurrent,
        filterData: {},
        ...js_sdk_validator_zhuohao.enumConverter
      },
      imageStyles: {
        width: 64,
        height: 64
      },
      exportExcel: {
        "filename": "zhuohao.xls",
        "type": "xls",
        "fields": {
          "创建时间": "create_time",
          "桌号": "table_number",
          "点餐二维码": "qrcode_url"
        }
      },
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
    // 多选处理
    selectedItems() {
      var dataList = this.$refs.udb.dataList;
      return this.selectedIndexs.map((i) => dataList[i]._id);
    },
    // 批量删除
    delTable() {
      this.$refs.udb.remove(this.selectedItems(), {
        success: (res) => {
          this.$refs.table.clearSelection();
        }
      });
    },
    // 多选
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
      let newWhere = js_sdk_validator_zhuohao.filterToWhere(this._filter, db.command);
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
  const _easycom_download_excel2 = common_vendor.resolveComponent("download-excel");
  const _easycom_uni_th2 = common_vendor.resolveComponent("uni-th");
  const _easycom_uni_tr2 = common_vendor.resolveComponent("uni-tr");
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_td2 = common_vendor.resolveComponent("uni-td");
  const _easycom_uni_table2 = common_vendor.resolveComponent("uni-table");
  const _easycom_uni_pagination2 = common_vendor.resolveComponent("uni-pagination");
  const _easycom_unicloud_db2 = common_vendor.resolveComponent("unicloud-db");
  (_easycom_download_excel2 + _easycom_uni_th2 + _easycom_uni_tr2 + _easycom_uni_dateformat2 + _easycom_uni_td2 + _easycom_uni_table2 + _easycom_uni_pagination2 + _easycom_unicloud_db2)();
}
const _easycom_download_excel = () => "../../components/download-excel/download-excel.js";
const _easycom_uni_th = () => "../../uni_modules/uni-table/components/uni-th/uni-th.js";
const _easycom_uni_tr = () => "../../uni_modules/uni-table/components/uni-tr/uni-tr.js";
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_td = () => "../../uni_modules/uni-table/components/uni-td/uni-td.js";
const _easycom_uni_table = () => "../../uni_modules/uni-table/components/uni-table/uni-table.js";
const _easycom_uni_pagination = () => "../../uni_modules/uni-pagination/components/uni-pagination/uni-pagination.js";
const _easycom_unicloud_db = () => "../../node-modules/@dcloudio/uni-components/lib/unicloud-db/unicloud-db.js";
if (!Math) {
  (_easycom_download_excel + _easycom_uni_th + _easycom_uni_tr + _easycom_uni_dateformat + _easycom_uni_td + _easycom_uni_table + _easycom_uni_pagination + _easycom_unicloud_db)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.search && $options.search(...args), "df"),
    b: $data.query,
    c: common_vendor.o(($event) => $data.query = $event.detail.value, "e5"),
    d: common_vendor.o((...args) => $options.search && $options.search(...args), "98"),
    e: common_vendor.o(($event) => $options.navigateTo("./add"), "92"),
    f: !$data.selectedIndexs.length,
    g: common_vendor.o((...args) => $options.delTable && $options.delTable(...args), "e3"),
    h: common_vendor.p({
      fields: $data.exportExcel.fields,
      data: $data.exportExcelData,
      type: $data.exportExcel.type,
      name: $data.exportExcel.filename
    }),
    i: common_vendor.w(({
      data,
      pagination,
      loading,
      error,
      options
    }, s0, i0) => {
      return {
        a: "4f28ddfa-4-" + i0 + "," + ("4f28ddfa-3-" + i0),
        b: "4f28ddfa-5-" + i0 + "," + ("4f28ddfa-3-" + i0),
        c: "4f28ddfa-6-" + i0 + "," + ("4f28ddfa-3-" + i0),
        d: "4f28ddfa-7-" + i0 + "," + ("4f28ddfa-3-" + i0),
        e: "4f28ddfa-3-" + i0 + "," + ("4f28ddfa-2-" + i0),
        f: common_vendor.f(data, (item, index, i1) => {
          return {
            a: "4f28ddfa-10-" + i0 + "-" + i1 + "," + ("4f28ddfa-9-" + i0 + "-" + i1),
            b: common_vendor.p({
              threshold: [0, 0],
              date: item.create_time
            }),
            c: "4f28ddfa-9-" + i0 + "-" + i1 + "," + ("4f28ddfa-8-" + i0 + "-" + i1),
            d: common_vendor.t(item.table_number),
            e: "4f28ddfa-11-" + i0 + "-" + i1 + "," + ("4f28ddfa-8-" + i0 + "-" + i1),
            f: common_vendor.t(item.qrcode_url),
            g: "4f28ddfa-12-" + i0 + "-" + i1 + "," + ("4f28ddfa-8-" + i0 + "-" + i1),
            h: common_vendor.o(($event) => $options.navigateTo("./edit?id=" + item._id, false), index),
            i: common_vendor.o(($event) => $options.confirmDelete(item._id), index),
            j: "4f28ddfa-13-" + i0 + "-" + i1 + "," + ("4f28ddfa-8-" + i0 + "-" + i1),
            k: index,
            l: "4f28ddfa-8-" + i0 + "-" + i1 + "," + ("4f28ddfa-2-" + i0)
          };
        }),
        g: common_vendor.sr("table", "4f28ddfa-2-" + i0 + ",4f28ddfa-1"),
        h: "4f28ddfa-2-" + i0 + ",4f28ddfa-1",
        i: common_vendor.p({
          loading,
          emptyText: error.message || "没有更多数据",
          border: true,
          stripe: true,
          type: "selection"
        }),
        j: "4f28ddfa-14-" + i0 + ",4f28ddfa-1",
        k: common_vendor.o(($event) => pagination.current = $event, "55"),
        l: common_vendor.p({
          ["show-icon"]: true,
          ["page-size"]: pagination.size,
          total: pagination.count,
          modelValue: pagination.current
        }),
        m: i0,
        n: s0
      };
    }, {
      name: "d",
      path: "i",
      vueId: "4f28ddfa-1"
    }),
    j: common_vendor.o(($event) => $options.filterChange($event, "create_time"), "c6"),
    k: common_vendor.o(($event) => $options.sortChange($event, "create_time"), "b6"),
    l: common_vendor.p({
      align: "center",
      ["filter-type"]: "timestamp",
      sortable: true
    }),
    m: common_vendor.o(($event) => $options.filterChange($event, "table_number"), "f7"),
    n: common_vendor.o(($event) => $options.sortChange($event, "table_number"), "80"),
    o: common_vendor.p({
      align: "center",
      ["filter-type"]: "search",
      sortable: true
    }),
    p: common_vendor.o(($event) => $options.filterChange($event, "qrcode_url"), "d2"),
    q: common_vendor.o(($event) => $options.sortChange($event, "qrcode_url"), "48"),
    r: common_vendor.p({
      align: "center",
      ["filter-type"]: "search",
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
    y: common_vendor.o($options.selectionChange, "db"),
    z: common_vendor.o($options.onPageChanged, "88"),
    A: common_vendor.sr("udb", "4f28ddfa-1"),
    B: common_vendor.o($options.onqueryload, "eb"),
    C: common_vendor.p({
      collection: $data.collectionList,
      field: "create_time,table_number,qrcode_url",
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
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/zhuohao/list.js.map
