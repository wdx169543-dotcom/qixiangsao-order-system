<template>
	<view class="wrap">
		<view class="wrap__tabs">
			<u-tabs :list="tabsList" :is-scroll="false" v-model="current" @change="change" active-color="#0A3D28"
				bar-width="100" duration="0" inactive-color="#9A9A9A"></u-tabs>
		</view>

		<!-- 无订单提示 -->
		<view v-if="orderList.length === 0" class="wrap__empty">
			<text style="color: #999; font-size: 28rpx;">暂无订单</text>
		</view>

		<!-- 订单列表 -->
		<view v-for="(item, index) in orderList" :key="item._id || index" class="wrap__list">
			<view class="wrap__list__top">
				<view>七香嫂包子铺</view>
				<view :style="{color: statusColor(item.status)}">{{statusText(item.status)}}</view>
			</view>
			<view class="wrap__list__shopinfo" v-for="(prod, pi) in item.products" :key="pi">
				<view class="wrap__list__shopinfo__left">
					<view class="wrap__list__shopinfo__left__image">
						<u-image src="/static/img/menu/menu-1.jpg" width="180" height="140" border-radius="8"></u-image>
					</view>
					<view class="wrap__list__shopinfo__left__desc">
						<view>
							<view class="wrap__list__shopinfo__left__desc__shopname">{{prod.name}}</view>
						</view>
						<view class="wrap__list__shopinfo__left__desc__price">
							<text>￥</text>
							<text>{{prod.price}}</text>
						</view>
					</view>
				</view>
				<view class="wrap__list__shopinfo__right">x{{prod.quantity || prod.number || 1}}</view>
			</view>
			<view class="wrap__list__prices">
				共{{getTotalNum(item.products)}}件商品，合计：
				<text>￥</text>
				<text>{{item.total_amount}}</text>
			</view>
			<view class="wrap__list__bottom">
				<view style="font-size: 24rpx; color: #999;">
					桌号：{{item.table_number}} | {{formatTime(item.create_time)}}
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue'

	const menuObj = uniCloud.importObject('menu')

	const tabsList = ref([{
			name: '堂食订单'
		},
		{
			name: '外卖订单'
		},
		{
			name: '全部订单'
		}
	])

	const orderList = ref([])
	const current = ref(0)

	const change = (index) => {
		current.value = index
		loadOrders()
	}

	const loadOrders = async () => {
		uni.showLoading({ title: '加载中...' })
		try {
			let type = 'dine_in'
			if (current.value === 1) type = 'takeout'
			if (current.value === 2) type = 'all'

			// 获取当前桌号，只查询本桌的订单
			const tableNumber = uni.getStorageSync('tableNumber') || ''

			const data = await menuObj.getOrders(type, tableNumber)
			orderList.value = data || []
		} catch (err) {
			console.error('获取订单失败:', err)
			orderList.value = []
		} finally {
			uni.hideLoading()
		}
	}

	const statusText = (status) => {
		const map = { 0: '待接单', 1: '制作中', 2: '已完成', 3: '已取消' }
		return map[status] || '未知'
	}

	const statusColor = (status) => {
		const map = { 0: '#ff9900', 1: '#2979ff', 2: '#09bb07', 3: '#999' }
		return map[status] || '#333'
	}

	const getTotalNum = (products) => {
		if (!products) return 0
		return products.reduce((acc, cur) => acc + (cur.quantity || cur.number || 1), 0)
	}

	const formatTime = (timestamp) => {
		if (!timestamp) return ''
		const date = new Date(timestamp)
		const month = (date.getMonth() + 1).toString().padStart(2, '0')
		const day = date.getDate().toString().padStart(2, '0')
		const hours = date.getHours().toString().padStart(2, '0')
		const minutes = date.getMinutes().toString().padStart(2, '0')
		return `${month}-${day} ${hours}:${minutes}`
	}

	// 页面显示时刷新订单（支持从其他页面返回后自动刷新）
	onMounted(() => {
		loadOrders()
	})

	// uni-app 页面生命周期：每次显示页面时刷新
	defineExpose({})
</script>

<style lang="scss" scoped>
	@import '@/common/scss/order/order.scss';

	.wrap__empty {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 200rpx 0;
	}
</style>
