"use strict";
const common_vendor = require("../../common/vendor.js");
const js_sdk_validator_categories = require("../../js_sdk/validator/categories.js");
const db = common_vendor._r.database();
const dbCollectionName = "categories";
function getValidator(fields) {
  let result = {};
  for (let key in js_sdk_validator_categories.validator) {
    if (fields.includes(key)) {
      result[key] = js_sdk_validator_categories.validator[key];
    }
  }
  return result;
}
const _sfc_main = {
  data() {
    let formData = {
      "name": "",
      "sort": 0,
      "status": 1
    };
    return {
      formData,
      rules: {
        ...getValidator(Object.keys(formData))
      },
      statusOptions: [
        { value: 1, text: "启用" },
        { value: 0, text: "禁用" }
      ]
    };
  },
  onLoad(e) {
    if (e.id) {
      this.formDataId = e.id;
      this.getDetail(e.id);
    }
  },
  onReady() {
    this.$refs.form.setRules(this.rules);
  },
  methods: {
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
      value.sort = parseInt(value.sort) || 0;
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
      db.collection(dbCollectionName).doc(id).field("name,sort,status,create_time").get().then((res) => {
        const data = res.result.data[0];
        if (data) {
          this.formData = data;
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
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_data_checkbox2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_data_checkbox + _easycom_uni_forms)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.formData.name = $event, "60"),
    b: common_vendor.p({
      placeholder: "请输入分类名称",
      modelValue: $data.formData.name
    }),
    c: common_vendor.p({
      name: "name",
      label: "分类名称",
      required: true
    }),
    d: common_vendor.o(($event) => $data.formData.sort = $event, "00"),
    e: common_vendor.p({
      placeholder: "数值越小越靠前",
      type: "number",
      modelValue: $data.formData.sort
    }),
    f: common_vendor.p({
      name: "sort",
      label: "排序"
    }),
    g: common_vendor.o(($event) => $data.formData.status = $event, "45"),
    h: common_vendor.p({
      localdata: $data.statusOptions,
      modelValue: $data.formData.status
    }),
    i: common_vendor.p({
      name: "status",
      label: "状态"
    }),
    j: common_vendor.o((...args) => $options.submit && $options.submit(...args), "24"),
    k: common_vendor.sr("form", "f2c0299c-0"),
    l: common_vendor.p({
      model: $data.formData,
      validateTrigger: "bind"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/categories/edit.js.map
