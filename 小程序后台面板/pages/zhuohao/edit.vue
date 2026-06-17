<template>
  <view class="uni-container">
    <uni-forms ref="form" :model="formData" validateTrigger="bind">
      <uni-forms-item name="table_number" label="桌号" required>
        <uni-easyinput placeholder="餐桌编号" v-model="formData.table_number"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="qrcode_url" label="点餐二维码">
        <view v-if="formData.qrcode_url" class="qrcode-preview">
          <image :src="formData.qrcode_url" mode="aspectFit" style="width: 200px; height: 200px;"></image>
        </view>
        <text v-else style="color: #999;">暂无小程序码</text>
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

  const db = uniCloud.database();
  const dbCollectionName = 'zhuohao';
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
        "table_number": "",
        "qrcode_url": ""
      }
      return {
        formData,
        formOptions: {},
        rules: {
          ...getValidator(Object.keys(formData))
        }
      }
    },
    onLoad(e) {
      if (e.id) {
        const id = e.id
        this.formDataId = id
        this.getDetail(id)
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
       * 提交表单 - 调用云对象更新桌号并重新生成小程序码
       */
      async submitForm(value) {
        uni.showLoading({
          title: '正在生成小程序码...',
          mask: true
        })
        try {
          const res = await zhuohaoObj.updateTableQrcode(this.formDataId, value.table_number)
          uni.hideLoading()

          if (res.errCode === 0) {
            uni.showToast({
              title: '修改成功'
            })
            this.getOpenerEventChannel().emit('refreshData')
            setTimeout(() => uni.navigateBack(), 500)
          } else {
            uni.showModal({
              content: res.errMsg || '修改失败',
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
      },

      /**
       * 获取表单数据
       * @param {Object} id
       */
      getDetail(id) {
        uni.showLoading({
          mask: true
        })
        db.collection(dbCollectionName).doc(id).field("table_number,qrcode_url").get().then((res) => {
          const data = res.result.data[0]
          if (data) {
            this.formData = data
          }
        }).catch((err) => {
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        }).finally(() => {
          uni.hideLoading()
        })
      }
    }
  }
</script>
