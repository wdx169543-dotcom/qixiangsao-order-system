<template>
  <view>
    <view class="uni-header">
      <view class="uni-group">
        <view class="uni-title">订单管理</view>
      </view>
      <view class="uni-group">
        <input class="uni-search" type="text" v-model="query" @confirm="search" placeholder="搜索桌号或订单号" />
        <button class="uni-button" type="default" size="mini" @click="search">搜索</button>
        <button class="uni-button" type="primary" size="mini" @click="loadData()">刷新</button>
      </view>
    </view>
    <view class="uni-container">
      <unicloud-db ref="udb" :collection="collectionList" field="order_no,table_number,products,total_amount,status,remark,create_time" :where="where" page-data="replace"
        :orderby="orderby" :getcount="true" :page-size="options.pageSize" :page-current="options.pageCurrent"
        v-slot:default="{data,pagination,loading,error,options}" :options="options" loadtime="manual" @load="onqueryload">
        <uni-table ref="table" :loading="loading" :emptyText="error.message || '没有更多数据'" border stripe>
          <uni-tr>
            <uni-th align="center" sortable @sort-change="sortChange($event, 'create_time')">下单时间</uni-th>
            <uni-th align="center" filter-type="search" @filter-change="filterChange($event, 'order_no')">订单号</uni-th>
            <uni-th align="center" filter-type="search" @filter-change="filterChange($event, 'table_number')">桌号</uni-th>
            <uni-th align="center">商品详情</uni-th>
            <uni-th align="center" sortable @sort-change="sortChange($event, 'total_amount')">总金额</uni-th>
            <uni-th align="center" filter-type="select" :filter-data="filterStatus" @filter-change="filterChange($event, 'status')">状态</uni-th>
            <uni-th align="center">备注</uni-th>
            <uni-th align="center">操作</uni-th>
          </uni-tr>
          <uni-tr v-for="(item,index) in data" :key="index">
            <uni-td align="center">
              <uni-dateformat :threshold="[0, 0]" :date="item.create_time"></uni-dateformat>
            </uni-td>
            <uni-td align="center">{{item.order_no || '-'}}</uni-td>
            <uni-td align="center">{{item.table_number}}</uni-td>
            <uni-td align="center">
              <view v-if="item.products && item.products.length">
                <view v-for="(p, pi) in item.products" :key="pi" style="font-size: 12px; line-height: 1.6;">
                  {{p.name}} x{{p.quantity}} ￥{{p.price}}
                </view>
              </view>
              <text v-else>-</text>
            </uni-td>
            <uni-td align="center">
              <text style="color: #e43d33; font-weight: bold;">￥{{item.total_amount}}</text>
            </uni-td>
            <uni-td align="center">
              <uni-tag :text="statusText(item.status)" :type="statusType(item.status)" size="small"></uni-tag>
            </uni-td>
            <uni-td align="center">{{item.remark || '-'}}</uni-td>
            <uni-td align="center">
              <view class="uni-group">
                <button @click="navigateTo('./detail?id='+item._id)" class="uni-button" size="mini" type="primary">详情</button>
                <button v-if="item.status === 0" @click="updateStatus(item._id, 1)" class="uni-button" size="mini" type="default">接单</button>
                <button v-if="item.status === 1" @click="updateStatus(item._id, 2)" class="uni-button" size="mini" style="background-color:#09bb07;color:#fff;" type="default">完成</button>
                <button v-if="item.status === 0 || item.status === 1" @click="updateStatus(item._id, 3)" class="uni-button" size="mini" type="warn">取消</button>
                <button @click="deleteOrder(item._id)" class="uni-button" size="mini" style="background-color:#e43d33;color:#fff;" type="default">删除</button>
              </view>
            </uni-td>
          </uni-tr>
        </uni-table>
        <view class="uni-pagination-box">
          <uni-pagination show-icon :page-size="pagination.size" v-model="pagination.current" :total="pagination.count" @change="onPageChanged" />
        </view>
      </unicloud-db>
    </view>
  </view>
</template>

<script>
  import { enumConverter, filterToWhere } from '../../js_sdk/validator/orders.js';

  const db = uniCloud.database()
  const dbOrderBy = 'create_time desc'
  const dbSearchFields = ['table_number', 'order_no']
  const pageSize = 20
  const pageCurrent = 1

  const orderByMapping = {
    "ascending": "asc",
    "descending": "desc"
  }

  export default {
    data() {
      return {
        collectionList: "orders",
        query: '',
        where: '',
        orderby: dbOrderBy,
        orderByFieldName: "",
        options: {
          pageSize,
          pageCurrent,
          filterData: {},
          ...enumConverter
        },
        filterStatus: [
          { text: '待接单', value: 0 },
          { text: '制作中', value: 1 },
          { text: '已完成', value: 2 },
          { text: '已取消', value: 3 }
        ],
        exportExcelData: []
      }
    },
    onLoad() {
      this._filter = {}
    },
    onReady() {
      this.$refs.udb.loadData()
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
      onqueryload(data) {
        this.exportExcelData = data
      },
      getWhere() {
        const query = this.query.trim()
        if (!query) {
          return ''
        }
        const queryRe = new RegExp(query, 'i')
        return dbSearchFields.map(name => queryRe + '.test(' + name + ')').join(' || ')
      },
      search() {
        const newWhere = this.getWhere()
        this.where = newWhere
        this.$nextTick(() => {
          this.loadData()
        })
      },
      loadData(clear = true) {
        this.$refs.udb.loadData({
          clear
        })
      },
      onPageChanged(e) {
        this.$refs.udb.loadData({
          current: e.current
        })
      },
      navigateTo(url, clear) {
        uni.navigateTo({
          url,
          events: {
            refreshData: () => {
              this.loadData(clear)
            }
          }
        })
      },
      sortChange(e, name) {
        this.orderByFieldName = name;
        if (e.order) {
          this.orderby = name + ' ' + orderByMapping[e.order]
        } else {
          this.orderby = ''
        }
        this.$nextTick(() => {
          this.$refs.udb.loadData()
        })
      },
      filterChange(e, name) {
        this._filter[name] = {
          type: e.filterType,
          value: e.filter
        }
        let newWhere = filterToWhere(this._filter, db.command)
        if (Object.keys(newWhere).length) {
          this.where = newWhere
        } else {
          this.where = ''
        }
        this.$nextTick(() => {
          this.$refs.udb.loadData()
        })
      },
      updateStatus(id, newStatus) {
        const statusMap = { 0: '待接单', 1: '制作中', 2: '已完成', 3: '已取消' }
        uni.showModal({
          title: '确认操作',
          content: `确定要将订单状态改为"${statusMap[newStatus]}"吗？`,
          success: (res) => {
            if (res.confirm) {
              db.collection('orders').doc(id).update({
                status: newStatus
              }).then(() => {
                uni.showToast({ title: '状态更新成功' })
                this.loadData()
              }).catch((err) => {
                uni.showModal({
                  content: err.message || '更新失败',
                  showCancel: false
                })
              })
            }
          }
        })
      },
      deleteOrder(id) {
        uni.showModal({
          title: '确认删除',
          content: '确定要删除该订单吗？删除后不可恢复。',
          success: (res) => {
            if (res.confirm) {
              db.collection('orders').doc(id).remove().then(() => {
                uni.showToast({ title: '删除成功' })
                this.loadData()
              }).catch((err) => {
                uni.showModal({
                  content: err.message || '删除失败',
                  showCancel: false
                })
              })
            }
          }
        })
      }
    }
  }
</script>

<style>
</style>
