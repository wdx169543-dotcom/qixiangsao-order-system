"use strict";
const common_vendor = require("../../common/vendor.js");
const db = common_vendor._r.database();
const dbCollectionName = "products";
const _sfc_main = {
  data() {
    return {
      formData: {
        name: "",
        category_id: "",
        category_name: "",
        description: "",
        image_url: "",
        price: "",
        sold: "0",
        is_single: true,
        is_pickup: 1,
        is_takeout: 1,
        labels: [],
        sort: 0,
        status: 1
      },
      formDataId: "",
      categoryList: [],
      imageFileList: [],
      rules: {
        name: { rules: [{ required: true, errorMessage: "请输入商品名称" }] },
        category_id: { rules: [{ required: true, errorMessage: "请选择所属分类" }] },
        price: { rules: [{ required: true, errorMessage: "请输入价格" }] }
      }
    };
  },
  onLoad(e) {
    if (e.id) {
      this.formDataId = e.id;
      this.getDetail(e.id);
    }
    this.loadCategories();
  },
  onReady() {
    this.$refs.form.setRules(this.rules);
  },
  methods: {
    async loadCategories() {
      const res = await db.collection("categories").where("status == 1").orderBy("sort", "asc").get();
      this.categoryList = res.result.data.map((item) => ({
        value: item._id,
        text: item.name
      }));
    },
    onCategoryChange(value) {
      const selected = this.categoryList.find((item) => item.value === value);
      if (selected) {
        this.formData.category_name = selected.text;
      }
    },
    async onImageSelect(e) {
      const file = e.tempFiles[0];
      if (file) {
        common_vendor.index.showLoading({ title: "上传中..." });
        try {
          const uploadRes = await common_vendor._r.uploadFile({
            filePath: file.path || file.url,
            cloudPath: `products/${Date.now()}_${file.name}`
          });
          this.formData.image_url = uploadRes.fileID;
          this.imageFileList = [{ url: uploadRes.fileID }];
        } catch (err) {
          common_vendor.index.showToast({ title: "上传失败", icon: "none" });
        } finally {
          common_vendor.index.hideLoading();
        }
      }
    },
    onImageDelete() {
      this.formData.image_url = "";
      this.imageFileList = [];
    },
    submit() {
      common_vendor.index.showLoading({ mask: true });
      this.$refs.form.validate().then((res) => {
        return this.submitForm(res);
      }).catch(() => {
      }).finally(() => {
        common_vendor.index.hideLoading();
      });
    },
    submitForm(value) {
      value.price = parseFloat(value.price) || 0;
      value.sort = parseInt(value.sort) || 0;
      value.is_single = true;
      value.labels = this.formData.labels || [];
      value.category_name = this.formData.category_name;
      value.image_url = this.formData.image_url;
      return db.collection(dbCollectionName).doc(this.formDataId).update(value).then((res) => {
        common_vendor.index.showToast({ title: "修改成功" });
        this.getOpenerEventChannel().emit("refreshData");
        setTimeout(() => common_vendor.index.navigateBack(), 500);
      }).catch((err) => {
        common_vendor.index.showModal({
          content: err.message || "请求服务失败",
          showCancel: false
        });
      });
    },
    getDetail(id) {
      common_vendor.index.showLoading({ mask: true });
      db.collection(dbCollectionName).doc(id).get().then((res) => {
        const data = res.result.data[0];
        if (data) {
          data.price = String(data.price || "");
          data.sort = data.sort || 0;
          this.formData = data;
          if (data.image_url) {
            this.imageFileList = [{ url: data.image_url }];
          }
        }
      }).catch((err) => {
        common_vendor.index.showModal({
          content: err.message || "请求服务失败",
          showCancel: false
        });
      }).finally(() => {
        common_vendor.index.hideLoading();
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_file_picker2 = common_vendor.resolveComponent("uni-file-picker");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_data_select2 + _easycom_uni_file_picker2 + _easycom_uni_data_checkbox2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_data_select = () => "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_file_picker = () => "../../uni_modules/uni-file-picker/components/uni-file-picker/uni-file-picker.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_data_select + _easycom_uni_file_picker + _easycom_uni_data_checkbox + _easycom_uni_forms)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.formData.name = $event, "60"),
    b: common_vendor.p({
      placeholder: "请输入商品名称",
      modelValue: $data.formData.name
    }),
    c: common_vendor.p({
      name: "name",
      label: "商品名称",
      required: true
    }),
    d: common_vendor.o($options.onCategoryChange, "d4"),
    e: common_vendor.o(($event) => $data.formData.category_id = $event, "06"),
    f: common_vendor.p({
      localdata: $data.categoryList,
      placeholder: "请选择分类",
      modelValue: $data.formData.category_id
    }),
    g: common_vendor.p({
      name: "category_id",
      label: "所属分类",
      required: true
    }),
    h: common_vendor.o(($event) => $data.formData.description = $event, "55"),
    i: common_vendor.p({
      type: "textarea",
      placeholder: "请输入商品描述",
      modelValue: $data.formData.description
    }),
    j: common_vendor.p({
      name: "description",
      label: "商品描述"
    }),
    k: common_vendor.o($options.onImageSelect, "df"),
    l: common_vendor.o($options.onImageDelete, "c1"),
    m: common_vendor.p({
      limit: "1",
      mode: "grid",
      ["file-mediatype"]: "image",
      value: $data.imageFileList
    }),
    n: common_vendor.p({
      name: "image_url",
      label: "商品图片"
    }),
    o: common_vendor.o(($event) => $data.formData.price = $event, "88"),
    p: common_vendor.p({
      placeholder: "请输入价格",
      type: "digit",
      modelValue: $data.formData.price
    }),
    q: common_vendor.p({
      name: "price",
      label: "价格（元）",
      required: true
    }),
    r: common_vendor.o(($event) => $data.formData.sold = $event, "ea"),
    s: common_vendor.p({
      placeholder: "如：300+",
      modelValue: $data.formData.sold
    }),
    t: common_vendor.p({
      name: "sold",
      label: "已售数量"
    }),
    v: common_vendor.o(($event) => $data.formData.is_pickup = $event, "9f"),
    w: common_vendor.p({
      localdata: [{
        value: 1,
        text: "支持"
      }, {
        value: 0,
        text: "不支持"
      }],
      modelValue: $data.formData.is_pickup
    }),
    x: common_vendor.p({
      name: "is_pickup",
      label: "支持自取"
    }),
    y: common_vendor.o(($event) => $data.formData.is_takeout = $event, "31"),
    z: common_vendor.p({
      localdata: [{
        value: 1,
        text: "支持"
      }, {
        value: 0,
        text: "不支持"
      }],
      modelValue: $data.formData.is_takeout
    }),
    A: common_vendor.p({
      name: "is_takeout",
      label: "支持外卖"
    }),
    B: common_vendor.o(($event) => $data.formData.sort = $event, "62"),
    C: common_vendor.p({
      placeholder: "数值越小越靠前",
      type: "number",
      modelValue: $data.formData.sort
    }),
    D: common_vendor.p({
      name: "sort",
      label: "排序"
    }),
    E: common_vendor.o(($event) => $data.formData.status = $event, "61"),
    F: common_vendor.p({
      localdata: [{
        value: 1,
        text: "上架"
      }, {
        value: 0,
        text: "下架"
      }],
      modelValue: $data.formData.status
    }),
    G: common_vendor.p({
      name: "status",
      label: "状态"
    }),
    H: common_vendor.o((...args) => $options.submit && $options.submit(...args), "96"),
    I: common_vendor.sr("form", "4afeac2a-0"),
    J: common_vendor.p({
      model: $data.formData,
      validateTrigger: "bind"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/products/edit.js.map
