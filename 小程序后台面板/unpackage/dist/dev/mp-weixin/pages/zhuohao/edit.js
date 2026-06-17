"use strict";
const common_vendor = require("../../common/vendor.js");
const js_sdk_validator_zhuohao = require("../../js_sdk/validator/zhuohao.js");
const db = common_vendor._r.database();
const dbCollectionName = "zhuohao";
const zhuohaoObj = common_vendor._r.importObject("zhuohao");
function getValidator(fields) {
  let result = {};
  for (let key in js_sdk_validator_zhuohao.validator) {
    if (fields.includes(key)) {
      result[key] = js_sdk_validator_zhuohao.validator[key];
    }
  }
  return result;
}
const _sfc_main = {
  data() {
    let formData = {
      "table_number": "",
      "qrcode_url": ""
    };
    return {
      formData,
      formOptions: {},
      rules: {
        ...getValidator(Object.keys(formData))
      }
    };
  },
  onLoad(e) {
    if (e.id) {
      const id = e.id;
      this.formDataId = id;
      this.getDetail(id);
    }
  },
  onReady() {
    this.$refs.form.setRules(this.rules);
  },
  methods: {
    /**
     * 验证表单并提交
     */
    submit() {
      this.$refs.form.validate().then((res) => {
        return this.submitForm(res);
      }).catch(() => {
      });
    },
    /**
     * 提交表单 - 调用云对象更新桌号并重新生成小程序码
     */
    async submitForm(value) {
      common_vendor.index.showLoading({
        title: "正在生成小程序码...",
        mask: true
      });
      try {
        const res = await zhuohaoObj.updateTableQrcode(this.formDataId, value.table_number);
        common_vendor.index.hideLoading();
        if (res.errCode === 0) {
          common_vendor.index.showToast({
            title: "修改成功"
          });
          this.getOpenerEventChannel().emit("refreshData");
          setTimeout(() => common_vendor.index.navigateBack(), 500);
        } else {
          common_vendor.index.showModal({
            content: res.errMsg || "修改失败",
            showCancel: false
          });
        }
      } catch (err) {
        common_vendor.index.hideLoading();
        common_vendor.index.showModal({
          content: err.message || "请求服务失败",
          showCancel: false
        });
      }
    },
    /**
     * 获取表单数据
     * @param {Object} id
     */
    getDetail(id) {
      common_vendor.index.showLoading({
        mask: true
      });
      db.collection(dbCollectionName).doc(id).field("table_number,qrcode_url").get().then((res) => {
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
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $data.formData.table_number = $event, "46"),
    b: common_vendor.p({
      placeholder: "餐桌编号",
      modelValue: $data.formData.table_number
    }),
    c: common_vendor.p({
      name: "table_number",
      label: "桌号",
      required: true
    }),
    d: $data.formData.qrcode_url
  }, $data.formData.qrcode_url ? {
    e: $data.formData.qrcode_url
  } : {}, {
    f: common_vendor.p({
      name: "qrcode_url",
      label: "点餐二维码"
    }),
    g: common_vendor.o((...args) => $options.submit && $options.submit(...args), "ed"),
    h: common_vendor.sr("form", "5e710566-0"),
    i: common_vendor.p({
      model: $data.formData,
      validateTrigger: "bind"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/zhuohao/edit.js.map
