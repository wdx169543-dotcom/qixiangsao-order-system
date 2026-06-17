<template>
	<view class="container">


		<view v-if="orderType == 'takeout'" class="container__addressbox">
			<view v-if="addressInfo?.address" class="container__addressbox__addressinfo" @click="addressManage">
				<view class="container__addressbox__addressinfo__info">
					<view class="container__addressbox__addressinfo__info__top">{{addressInfo.address}}
						{{addressInfo.house_number}}
					</view>
					<view class="container__addressbox__addressinfo__info__bottom">
						<view>{{addressInfo.name}}</view>
						<view>{{addressInfo.phone}}</view>
					</view>
				</view>
				<view>
					<u-icon name="arrow-right" color="#909399"></u-icon>
				</view>
			</view>
			<view v-else class="container__addressbox__add-address" @click="addressManage">
				<u-icon name="plus" size="30" class="mr-10"></u-icon>
				请选择收货地址
			</view>

			<view v-if="orderType == 'takeout' && addressInfo?.address" class="delivery-options">
				<view class="delivery-option" :class="{'delivery-option--active': deliveryType === 'immediately'}"
					@click="selectDeliveryType('immediately')">
					<view>立即送</view>
					<view class="delivery-option__right">
						<view>马上配送</view>
					</view>
				</view>

				<view class="delivery-option" :class="{'delivery-option--active': deliveryType === 'reservation'}"
					@click="selectDeliveryType('reservation')">
					<view>预约送</view>
					<view class="delivery-option__right">
						<view v-if="reservationTime">{{reservationTime}}</view>
						<view v-else>选择时间</view>
						<view><u-icon name="arrow-right"
								:color="deliveryType === 'reservation' ? '#FFFFFF' : '#909399'"></u-icon></view>
					</view>
				</view>
			</view>
		</view>

		<view v-if="showReservationPicker">
			<time-picker v-model:isShow="showReservationPicker" :isBtn="false" :isFast="false" :isAutoClose="true"
				title="选择预计送达时间" subTitle="请选择您方便的送达时间" @change="pickerChange" :minHour="6" :maxHour="18"
				dayRange="7"></time-picker>
		</view>

		<view class="bg-white pt-30 mb-20">
			<view class="font-size-medium font-weight-bold pl-30">商品列表</view>
			<view v-for="(item,index) in cart" :key="index" class="container__shopbox">
				<view class="container__shopbox__left">
					<view>
						<u-image :src="item.image" border-radius="18" width="100" height="100"></u-image>
					</view>
					<view class="container__shopbox__left__info">
						<view>{{item.name}}</view>
						<view>{{item.materials_text}}</view>
						<view>x{{item.number}}</view>
					</view>
				</view>
				<view class="container__shopbox__right">
					<text>￥</text>
					<text>{{item.price}}</text>
				</view>
			</view>
			<list-cell arrow last>
				<view class="w-100 d-flex align-items-center justify-content-between overflow-hidden">
					<view class="flex-shrink-0">备注</view>
					<view>
						<u-input placeholder="请填写您的要求" disabled v-model="remark" @click="addRemark"
							input-align="right"></u-input>
					</view>
				</view>
			</list-cell>
			<list-cell last>
				<view class="w-100 d-flex justify-content-end align-items-center">
					<text class="font-size-sm">共{{ cartNum }}件商品，小计</text>
					<view class="price">
						<text>￥</text>
						<text>{{ cartAmount }}</text>
					</view>
				</view>
			</list-cell>
		</view>
		<list-cell last>
			<view class="w-100 d-flex align-items-center justify-content-between">
				<view>支付方式</view>
				<view class="d-flex align-items-center">
					<image src="/static/img/home/weixin-pay.png" class="wx-pay-icon">
					</image>
					<view>微信</view>
				</view>
			</view>
		</list-cell>
		<view class="footer">
			<view class="mr-30 total">
				<text>合计：</text>
				<text>￥</text>
				<text>{{ cartAmount }}</text>
			</view>
			<button type="primary" @click="submitOrder">结算下单</button>
		</view>
	</view>
</template>

<script setup>
	import {
		computed,
		ref,
		watchEffect,
		getCurrentInstance,
		onUnmounted,
		onMounted
	} from 'vue'
	import {
		useStore
	} from 'vuex'
	import TimePicker from '@/uni_modules/hbxw-timepicker/components/hbxw-timepicker/hbxw-timepicker.vue'

	const store = useStore()

	const cart = ref([])

	const appointmentSet = ref({})
	const deliveryType = ref('immediately')
	const reservationTime = ref('')
	const showReservationPicker = ref(false)

	const addressInfo = computed(() => store.state.addressInfo)
	const orderType = computed(() => store.state.orderType)
	const remark = computed(() => store.state.remark)

	const instance = getCurrentInstance()
	const {
		$api
	} = instance.appContext.config.globalProperties

	const remarkValue = computed({
		get: () => store.state.remark,
		set: (value) => store.commit('setRemark', value)
	})

	onUnmounted(() => {
		store.commit('SET_REMARK', '')
	})

	const cartNum = computed(() => {
		return cart.value.reduce((acc, cur) => acc + cur.number, 0)
	})

	const cartAmount = computed(() => {
		const originalTotal = cart.value.reduce((acc, cur) => acc + cur.number * cur.price, 0)
		const fixedTotal = Math.floor(originalTotal * 100) / 100
		return fixedTotal
	})

	watchEffect(() => {
		const cartKey = 'cart';
		const cartData = (uni.getStorageSync(cartKey) || []).map(item => ({
			...item,
			is_refund: 0
		}))
		cart.value = cartData
		uni.setStorageSync(cartKey, cartData)
	})

	const selectDeliveryType = (type) => {
		if (type === 'immediately') {
			deliveryType.value = 'immediately'
			reservationTime.value = ''
		} else {
			showReservationPicker.value = true
		}
	}

	const pickerChange = (event) => {
		const {
			result,
			form
		} = event

		if (form === 'hour' || form === 'sure') {
			if (result) {
				if (result.displayText) {
					reservationTime.value = `${result.displayText} ${result.hoursStr}`
				} else {
					const date = new Date(result.year, result.month - 1, result.day)
					const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
					const weekDay = weekDays[date.getDay()]
					reservationTime.value = `${result.month}月${result.day}日（${weekDay}） ${result.hoursStr}`
				}

				deliveryType.value = 'reservation'
				showReservationPicker.value = false
			}
		}

		if (form === 'close') {
			showReservationPicker.value = false
		}
	}

	const addRemark = () => {
		uni.navigateTo({
			url: `/subpackageHome/setTlement/remark`
		})
	}

	const addressManage = () => {
		uni.navigateTo({
			url: `/subpackageMy/myAddress/address-manage?methods=pay`
		})
	}

	// 结算下单（无需支付，直接提交订单到云端）
	const menuObj = uniCloud.importObject('menu')

	const submitOrder = async () => {
		if (cart.value.length === 0) {
			uni.showToast({ title: '购物车为空', icon: 'none' })
			return
		}

		// 外卖模式需要地址
		if (orderType.value === 'takeout' && !addressInfo.value?.address) {
			uni.showToast({ title: '请选择收货地址', icon: 'none' })
			return
		}

		uni.showLoading({ title: '提交订单中...' })

		try {
			// 获取桌号（从缓存中读取，扫码进入时会存储）
			const tableNumber = uni.getStorageSync('tableNumber') || '未知'

			const orderData = {
				table_number: tableNumber,
				products: cart.value,
				total_amount: cartAmount.value,
				remark: remark.value || '',
				order_type: orderType.value === 'takeout' ? 'takeout' : 'dine_in',
				address_info: orderType.value === 'takeout' ? addressInfo.value : null,
				delivery_type: deliveryType.value,
				reservation_time: reservationTime.value
			}

			const res = await menuObj.createOrder(orderData)

			uni.hideLoading()

			if (res.errCode === 0) {
				// 清空购物车
				uni.setStorageSync('cart', [])
				store.commit('SET_REMARK', '')

				uni.showToast({
					title: '下单成功！',
					icon: 'success',
					duration: 2000
				})

				// 延迟跳转回首页
				setTimeout(() => {
					uni.switchTab({
						url: '/pages/home/home'
					})
				}, 1500)
			} else {
				uni.showToast({ title: res.errMsg || '下单失败', icon: 'none' })
			}
		} catch (err) {
			uni.hideLoading()
			console.error('下单失败:', err)
			uni.showToast({ title: '下单失败，请重试', icon: 'none' })
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/home/pay.scss';
</style>