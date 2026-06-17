<template>
  <view>
    <view class="uni-header">
      <view class="uni-group">
        <view class="uni-title">商品管理</view>
      </view>
      <view class="uni-group">
        <input class="uni-search" type="text" v-model="query" @confirm="search" placeholder="搜索商品名称" />
        <button class="uni-button" type="default" size="mini" @click="search">搜索</button>
        <button class="uni-button" type="default" size="mini" @click="navigateTo('./add')">新增</button>
        <button class="uni-button" type="default" size="mini" :disabled="!selectedIndexs.length" @click="delTable">批量删除</button>
      </view>
    </view>
    <view class="uni-container">
      <unicloud-db ref="udb" :collection="collectionList" field="name,category_name,image_url,price,sold,is_pickup,is_takeout,status,sort,create_time" :where="where" page-data="replace"
        :orderby="orderby" :getcount="true" :page-size="options.pageSize" :page-current="options.pageCurrent"
        v-slot:default="{data,pagination,loading,error,options}" :options="options" loadtime="manual" @load="onqueryload">
        <uni-table ref="table" :loading="loading" :emptyText="error.message || '没有更多数据'" border stripe type="selection" @selection-change="selectionChange">
          <uni-tr>
            <uni-th align="center">图片</uni-th>
            <uni-th align="center" filter-type="search" @filter-change="filterChange($event, 'name')" sortable @sort-change="sortChange($event, 'name')">商品名称</uni-th>
            <uni-th align="center">分类</uni-th>
            <uni-th align="center" sortable @sort-change="sortChange($event, 'price')">价格</uni-th>
            <uni-th align="center">已售</uni-th>
            <uni-th align="center">自取</uni-th>
            <uni-th align="center">外卖</uni-th>
            <uni-th align="center" filter-type="select" :filter-data="filterStatus" @filter-change="filterChange($event, 'status')">状态</uni-th>
            <uni-th align="center" sortable @sort-change="sortChange($event, 'sort')">排序</uni-th>
            <uni-th align="center">操作</uni-th>
          </uni-tr>
          <uni-tr v-for="(item,index) in data" :key="index">
            <uni-td align="center">
              <image v-if="item.image_url" :src="item.image_url" style="width: 50px; height: 50px; border-radius: 4px;" mode="aspectFill"></image>
              <text v-else>-</text>
            </uni-td>
            <uni-td align="center">{{item.name}}</uni-td>
            <uni-td align="center">{{item.category_name || '-'}}</uni-td>
            <uni-td align="center">￥{{item.price}}</uni-td>
            <uni-td align="center">{{item.sold || '0'}}</uni-td>
            <uni-td align="center">
              <uni-tag :text="item.is_pickup === 1 ? '是' : '否'" :type="item.is_pickup === 1 ? 'success' : 'error'" size="small"></uni-tag>
            </uni-td>
            <uni-td align="center">
              <uni-tag :text="item.is_takeout === 1 ? '是' : '否'" :type="item.is_takeout === 1 ? 'success' : 'error'" size="small"></uni-tag>
            </uni-td>
            <uni-td align="center">
              <uni-tag :text="item.status === 1 ? '上架' : '下架'" :type="item.status === 1 ? 'success' : 'error'" size="small"></uni-tag>
            </uni-td>
            <uni-td align="center">{{item.sort || 0}}</uni-td>
            <uni-td align="center">
              <view class="uni-group">
                <button @click="navigateTo('./edit?id='+item._id, false)" class="uni-button" size="mini" type="primary">修改</button>
                <button @click="confirmDelete(item._id)" class="uni-button" size="mini" type="warn">删除</button>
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
  const db = uniCloud.database()
  const dbOrderBy = 'sort asc, create_time desc'
  const dbSearchFields = ['name']
  const pageSize = 20
  const pageCurrent = 1

  const orderByMapping = {
    "ascending": "asc",
    "descending": "desc"
  }

  export default {
    data() {
      return {
        collectionList: "products",
        query: '',
        where: '',
        orderby: dbOrderBy,
        orderByFieldName: "",
        selectedIndexs: [],
        options: {
          pageSize,
          pageCurrent,
          filterData: {}
        },
        filterStatus: [
          { text: '上架', value: 1 },
          { text: '下架', value: 0 }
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
        this.$refs.udb.loadData({ clear })
      },
      onPageChanged(e) {
        this.selectedIndexs.length = 0
        this.$refs.table.clearSelection()
        this.$refs.udb.loadData({ current: e.current })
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
      selectedItems() {
        var dataList = this.$refs.udb.dataList
        return this.selectedIndexs.map(i => dataList[i]._id)
      },
      delTable() {
        this.$refs.udb.remove(this.selectedItems(), {
          success: (res) => {
            this.$refs.table.clearSelection()
          }
        })
      },
      selectionChange(e) {
        this.selectedIndexs = e.detail.index
      },
      confirmDelete(id) {
        this.$refs.udb.remove(id, {
          success: (res) => {
            this.$refs.table.clearSelection()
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
        this.$refs.table.clearSelection()
        this.$nextTick(() => {
          this.$refs.udb.loadData()
        })
      },
      filterChange(e, name) {
        this._filter[name] = {
          type: e.filterType,
          value: e.filter
        }
        let newWhere = {}
        for (let field in this._filter) {
          let { type, value } = this._filter[field]
          if (type === 'search' && typeof value === 'string' && value.length) {
            newWhere[field] = new RegExp(value)
          } else if (type === 'select' && value.length) {
            newWhere[field] = db.command.or(value.map(v => db.command.eq(v)))
          }
        }
        if (Object.keys(newWhere).length) {
          this.where = newWhere
        } else {
          this.where = ''
        }
        this.$nextTick(() => {
          this.$refs.udb.loadData()
        })
      }
    }
  }
</script>

<style>
</style>
