<template>
  <view class="uni-container">
    <uni-forms ref="form" :model="formData" validateTrigger="bind">
      <uni-forms-item name="name" label="商品名称" required>
        <uni-easyinput placeholder="请输入商品名称" v-model="formData.name"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="category_id" label="所属分类" required>
        <uni-data-select v-model="formData.category_id" :localdata="categoryList" placeholder="请选择分类" @change="onCategoryChange"></uni-data-select>
      </uni-forms-item>
      <uni-forms-item name="description" label="商品描述">
        <uni-easyinput type="textarea" placeholder="请输入商品描述" v-model="formData.description"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="image_url" label="商品图片">
        <uni-file-picker limit="1" mode="grid" file-mediatype="image" @select="onImageSelect" @delete="onImageDelete" :value="imageFileList"></uni-file-picker>
      </uni-forms-item>
      <uni-forms-item name="price" label="价格（元）" required>
        <uni-easyinput placeholder="请输入价格" type="digit" v-model="formData.price"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="sold" label="已售数量">
        <uni-easyinput placeholder="如：300+" v-model="formData.sold"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="is_pickup" label="支持自取">
        <uni-data-checkbox v-model="formData.is_pickup" :localdata="[{value:1,text:'支持'},{value:0,text:'不支持'}]"></uni-data-checkbox>
      </uni-forms-item>
      <uni-forms-item name="is_takeout" label="支持外卖">
        <uni-data-checkbox v-model="formData.is_takeout" :localdata="[{value:1,text:'支持'},{value:0,text:'不支持'}]"></uni-data-checkbox>
      </uni-forms-item>
      <uni-forms-item name="sort" label="排序">
        <uni-easyinput placeholder="数值越小越靠前" type="number" v-model="formData.sort"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="status" label="状态">
        <uni-data-checkbox v-model="formData.status" :localdata="[{value:1,text:'上架'},{value:0,text:'下架'}]"></uni-data-checkbox>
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
  const db = uniCloud.database();
  const dbCollectionName = 'products';

  export default {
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
        formDataId: '',
        categoryList: [],
        imageFileList: [],
        rules: {
          name: { rules: [{ required: true, errorMessage: '请输入商品名称' }] },
          category_id: { rules: [{ required: true, errorMessage: '请选择所属分类' }] },
          price: { rules: [{ required: true, errorMessage: '请输入价格' }] }
        }
      }
    },
    onLoad(e) {
      if (e.id) {
        this.formDataId = e.id
        this.getDetail(e.id)
      }
      this.loadCategories()
    },
    onReady() {
      this.$refs.form.setRules(this.rules)
    },
    methods: {
      async loadCategories() {
        const res = await db.collection('categories').where('status == 1').orderBy('sort', 'asc').get()
        this.categoryList = res.result.data.map(item => ({
          value: item._id,
          text: item.name
        }))
      },
      onCategoryChange(value) {
        const selected = this.categoryList.find(item => item.value === value)
        if (selected) {
          this.formData.category_name = selected.text
        }
      },
      async onImageSelect(e) {
        const file = e.tempFiles[0]
        if (file) {
          uni.showLoading({ title: '上传中...' })
          try {
            const uploadRes = await uniCloud.uploadFile({
              filePath: file.path || file.url,
              cloudPath: `products/${Date.now()}_${file.name}`
            })
            this.formData.image_url = uploadRes.fileID
            this.imageFileList = [{ url: uploadRes.fileID }]
          } catch (err) {
            uni.showToast({ title: '上传失败', icon: 'none' })
          } finally {
            uni.hideLoading()
          }
        }
      },
      onImageDelete() {
        this.formData.image_url = ""
        this.imageFileList = []
      },
      submit() {
        uni.showLoading({ mask: true })
        this.$refs.form.validate().then((res) => {
          return this.submitForm(res)
        }).catch(() => {}).finally(() => {
          uni.hideLoading()
        })
      },
      submitForm(value) {
        value.price = parseFloat(value.price) || 0
        value.sort = parseInt(value.sort) || 0
        value.is_single = true
        value.labels = this.formData.labels || []
        value.category_name = this.formData.category_name
        value.image_url = this.formData.image_url

        return db.collection(dbCollectionName).doc(this.formDataId).update(value).then((res) => {
          uni.showToast({ title: '修改成功' })
          this.getOpenerEventChannel().emit('refreshData')
          setTimeout(() => uni.navigateBack(), 500)
        }).catch((err) => {
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        })
      },
      getDetail(id) {
        uni.showLoading({ mask: true })
        db.collection(dbCollectionName).doc(id).get().then((res) => {
          const data = res.result.data[0]
          if (data) {
            data.price = String(data.price || '')
            data.sort = data.sort || 0
            this.formData = data
            if (data.image_url) {
              this.imageFileList = [{ url: data.image_url }]
            }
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
