<template>
	<view class="wrap">
		<!-- 自定义导航栏 -->
		<u-navbar :background="background" :border-bottom="false" :is-back="false"></u-navbar>

		<!-- 用户信息 -->
		<view class="wrap__userinfo">
			<view class="wrap__userinfo__login" @click="handleUserInfo">
				<view>尊敬的顾客，</view>
				<view>QXS_4vjsk4f</view>
			</view>

			<view @click="handleUserInfo">
				<u-avatar src="/static/logo.jpg" size="77"></u-avatar>
			</view>
		</view>

		<view class="wrap__myasset">
			<view class="wrap__myasset__points" @click="handleMyBalance">
				<view>余额</view>
				<view>
					<text>0</text>
					<text>元</text>
				</view>
			</view>
			<view class="wrap__myasset__group"></view>
			<view class="wrap__myasset__coupon" @click="handleMyCoupon">
				<view>优惠券</view>
				<view>
					<text>0</text>
					<text>元</text>
				</view>
			</view>
		</view>

		<view class="wrap__cell">
			<u-cell-group :border="false">
				<u-cell-item title="骑手中心" hover-class="none" :title-style="titleStyle" :border-bottom="false"
					@click="handleRiderCenter"></u-cell-item>
				<u-cell-item title="收货地址" hover-class="none" :title-style="titleStyle" :border-bottom="false"
					@click="handleAddress"></u-cell-item>
				<u-cell-item title="问题反馈" hover-class="none" :title-style="titleStyle" :border-bottom="false">
				</u-cell-item>
				<u-cell-item title="我的客服" hover-class="none" :title-style="titleStyle" :border-bottom="false">
				</u-cell-item>
				<u-cell-item title="我的推广" hover-class="none" :title-style="titleStyle" :border-bottom="false"
					@click="handlePromotion"></u-cell-item>
			</u-cell-group>
		</view>

		<!-- 桌号弹窗 -->
		<u-modal v-model="showTableModal" :show-cancel-button="false" :show-confirm-button="false" title="扫码点餐">
			<view class="table-modal">
				<view class="table-modal__info">
					<text class="table-modal__label">当前桌号：</text>
					<text class="table-modal__value">{{ currentTable }}</text>
				</view>
				<view class="table-modal__people">
					<text class="table-modal__label">用餐人数：</text>
					<view class="table-modal__stepper">
						<view class="stepper-btn" @click="decreasePeople">-</view>
						<text class="stepper-value">{{ peopleCount }}</text>
						<view class="stepper-btn" @click="increasePeople">+</view>
					</view>
				</view>
				<view class="table-modal__btn" @click="confirmTable">确认点餐</view>
			</view>
		</u-modal>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				background: {
					backgroundColor: '#F5F5F5'
				},
				titleStyle: {
					fontSize: '29rpx',
					color: '#333333'
				},
				// 桌号相关
				showTableModal: false,
				currentTable: '',
				peopleCount: 1
			}
		},
		onLoad(options) {
			// 处理扫码进入的scene参数
			if (options.scene) {
				const scene = decodeURIComponent(options.scene)
				// 解析 scene 参数，格式为 table=桌号
				const params = {}
				scene.split('&').forEach(item => {
					const [key, value] = item.split('=')
					if (key && value) {
						params[key] = value
					}
				})
				if (params.table) {
					this.currentTable = params.table
					this.showTableModal = true
				}
			}
		},
		methods: {
			// 减少人数
			decreasePeople() {
				if (this.peopleCount > 1) {
					this.peopleCount--
				}
			},
			// 增加人数
			increasePeople() {
				if (this.peopleCount < 20) {
					this.peopleCount++
				}
			},
			// 确认点餐
			confirmTable() {
				// 保存桌号和人数信息到本地缓存
				uni.setStorageSync('tableInfo', {
					tableNumber: this.currentTable,
					peopleCount: this.peopleCount
				})
				this.showTableModal = false
				// 跳转到点餐首页
				uni.switchTab({
					url: '/pages/home/home'
				})
			},

			handleAddress() {
				uni.navigateTo({
					url: `/subpackageMy/myAddress/address-manage?methods=my`
				});
			},

			handleUserInfo() {
				uni.navigateTo({
					url: `/subpackageMy/infoSet/set`
				});
			},

			handleMyBalance() {
				uni.navigateTo({
					url: `/subpackageMy/myBalance/balance-topup`
				});
			},

			handleMyCoupon() {
				uni.navigateTo({
					url: `/subpackageMy/myCoupon/coupon-topup`
				});
			},

			handlePromotion() {
				uni.navigateTo({
					url: `/subpackageHome/pointsMall/points-mall`
				});
			},

			handleRiderCenter() {
				uni.navigateTo({
					url: `/subpackageMy/riderCenter/rider-center`
				});
			},

			handleMyOrder(status) {
				uni.navigateTo({
					url: `/subpackageMy/myOrder/my-order?status=${status}`
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/my/my.scss';

	.table-modal {
		padding: 30rpx;

		&__info {
			display: flex;
			align-items: center;
			margin-bottom: 30rpx;
		}

		&__people {
			display: flex;
			align-items: center;
			margin-bottom: 40rpx;
		}

		&__label {
			font-size: 30rpx;
			color: #333;
		}

		&__value {
			font-size: 34rpx;
			font-weight: bold;
			color: #e64340;
		}

		&__stepper {
			display: flex;
			align-items: center;

			.stepper-btn {
				width: 56rpx;
				height: 56rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background-color: #f5f5f5;
				border-radius: 8rpx;
				font-size: 36rpx;
				color: #333;
			}

			.stepper-value {
				min-width: 60rpx;
				text-align: center;
				font-size: 32rpx;
				margin: 0 20rpx;
			}
		}

		&__btn {
			width: 100%;
			height: 80rpx;
			background-color: #e64340;
			color: #fff;
			font-size: 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 40rpx;
		}
	}
</style>
