<template>
  <view class="uni-container">
    <uni-forms ref="form" :model="formData" validateTrigger="bind">
      <uni-forms-item name="table_number" label="桌号" required>
        <uni-easyinput placeholder="餐桌编号" v-model="formData.table_number"></uni-easyinput>
      </uni-forms-item>
      <view class="uni-button-group">
        <button type="primary" class="uni-button" style="width: 100px;" @click="submit">提交</button>
        <navigator open-type="navigateBack" style="margin-left: 15px;">
          <button class="uni-button" style="width: 100px;">返回</button>
        </navigator>
      </view>
    </uni-forms>
  </view>
</template>

<script>
  import { validator } from '../../js_sdk/validator/zhuohao.js';

  const zhuohaoObj = uniCloud.importObject('zhuohao')

  function getValidator(fields) {
    let result = {}
    for (let key in validator) {
      if (fields.includes(key)) {
        result[key] = validator[key]
      }
    }
    return result
  }

  export default {
    data() {
      let formData = {
        "table_number": ""
      }
      return {
        formData,
        formOptions: {},
        rules: {
          ...getValidator(Object.keys(formData))
        }
      }
    },
    onReady() {
      this.$refs.form.setRules(this.rules)
    },
    methods: {

      /**
       * 验证表单并提交
       */
      submit() {
        this.$refs.form.validate().then((res) => {
          return this.submitForm(res)
        }).catch(() => {})
      },

      /**
       * 提交表单 - 调用云对象生成小程序码并创建桌号记录
       */
      async submitForm(value) {
        uni.showLoading({
          title: '正在生成小程序码...',
          mask: true
        })
        try {
          const res = await zhuohaoObj.generateTableQrcode(value.table_number)
          uni.hideLoading()

          if (res.errCode === 0) {
            uni.showToast({
              title: '新增成功'
            })
            this.getOpenerEventChannel().emit('refreshData')
            setTimeout(() => uni.navigateBack(), 500)
          } else {
            uni.showModal({
              content: res.errMsg || '新增失败',
              showCancel: false
            })
          }
        } catch (err) {
          uni.hideLoading()
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        }
      }
    }
  }
</script>
