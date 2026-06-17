<template>
  <view class="uni-container">
    <view v-if="orderData">
      <uni-card title="订单信息" :isFull="true">
        <view class="order-info">
          <view class="info-row">
            <text class="info-label">订单号：</text>
            <text class="info-value">{{orderData.order_no || '-'}}</text>
          </view>
          <view class="info-row">
            <text class="info-label">桌号：</text>
            <text class="info-value">{{orderData.table_number}}</text>
          </view>
          <view class="info-row">
            <text class="info-label">下单时间：</text>
            <text class="info-value">
              <uni-dateformat :threshold="[0, 0]" :date="orderData.create_time"></uni-dateformat>
            </text>
          </view>
          <view class="info-row">
            <text class="info-label">总金额：</text>
            <text class="info-value" style="color: #e43d33; font-weight: bold;">￥{{orderData.total_amount}}</text>
          </view>
          <view class="info-row">
            <text class="info-label">备注：</text>
            <text class="info-value">{{orderData.remark || '无'}}</text>
          </view>
          <view class="info-row">
            <text class="info-label">当前状态：</text>
            <uni-tag :text="statusText(orderData.status)" :type="statusType(orderData.status)" size="small"></uni-tag>
          </view>
        </view>
      </uni-card>

      <uni-card title="商品明细" :isFull="true" style="margin-top: 15px;">
        <uni-table border stripe>
          <uni-tr>
            <uni-th align="center">商品名称</uni-th>
            <uni-th align="center">分类</uni-th>
            <uni-th align="center">单价</uni-th>
            <uni-th align="center">数量</uni-th>
            <uni-th align="center">小计</uni-th>
          </uni-tr>
          <uni-tr v-for="(item, index) in orderData.products" :key="index">
            <uni-td align="center">{{item.name}}</uni-td>
            <uni-td align="center">{{item.category || '-'}}</uni-td>
            <uni-td align="center">￥{{item.price}}</uni-td>
            <uni-td align="center">{{item.quantity}}</uni-td>
            <uni-td align="center">￥{{(item.price * item.quantity).toFixed(2)}}</uni-td>
          </uni-tr>
        </uni-table>
      </uni-card>

      <uni-card title="修改订单状态" :isFull="true" style="margin-top: 15px;">
        <view class="status-actions">
          <button v-if="orderData.status === 0" type="primary" size="mini" @click="updateStatus(1)">接单（制作中）</button>
          <button v-if="orderData.status === 1" type="primary" size="mini" @click="updateStatus(2)">完成</button>
          <button v-if="orderData.status === 0 || orderData.status === 1" type="warn" size="mini" @click="updateStatus(3)">取消订单</button>
          <text v-if="orderData.status === 2" style="color: #09bb07;">该订单已完成</text>
          <text v-if="orderData.status === 3" style="color: #999;">该订单已取消</text>
        </view>
      </uni-card>

      <view class="uni-button-group" style="margin-top: 20px;">
        <navigator open-type="navigateBack">
          <button class="uni-button" style="width: 100px;">返回</button>
        </navigator>
      </view>
    </view>
  </view>
</template>

<script>
  const db = uniCloud.database();
  const dbCollectionName = 'orders';

  export default {
    data() {
      return {
        orderId: '',
        orderData: null
      }
    },
    onLoad(e) {
      if (e.id) {
        this.orderId = e.id
        this.getDetail(e.id)
      }
    },
    methods: {
      statusText(status) {
        const map = { 0: '待接单', 1: '制作中', 2: '已完成', 3: '已取消' }
        return map[status] || '未知'
      },
      statusType(status) {
        const map = { 0: 'warning', 1: 'primary', 2: 'success', 3: 'error' }
        return map[status] || 'default'
      },
      getDetail(id) {
        uni.showLoading({ mask: true })
        db.collection(dbCollectionName).doc(id).get().then((res) => {
          const data = res.result.data[0]
          if (data) {
            this.orderData = data
          }
        }).catch((err) => {
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        }).finally(() => {
          uni.hideLoading()
        })
      },
      updateStatus(newStatus) {
        const statusMap = { 1: '接单', 2: '完成', 3: '取消' }
        uni.showModal({
          title: '确认操作',
          content: `确定要将订单状态改为"${this.statusText(newStatus)}"吗？`,
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({ mask: true })
              db.collection(dbCollectionName).doc(this.orderId).update({
                status: newStatus
              }).then(() => {
                uni.showToast({ title: '状态更新成功' })
                this.orderData.status = newStatus
                // 通知列表页刷新
                this.getOpenerEventChannel().emit('refreshData')
              }).catch((err) => {
                uni.showModal({
                  content: err.message || '更新失败',
                  showCancel: false
                })
              }).finally(() => {
                uni.hideLoading()
              })
            }
          }
        })
      }
    }
  }
</script>

<style>
  .order-info {
    padding: 10px 0;
  }
  .info-row {
    display: flex;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid #f5f5f5;
  }
  .info-label {
    width: 100px;
    color: #666;
    font-size: 14px;
  }
  .info-value {
    flex: 1;
    font-size: 14px;
    color: #333;
  }
  .status-actions {
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 10px 0;
  }
</style>
