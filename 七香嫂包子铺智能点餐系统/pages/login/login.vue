<template>
	<view class="wrap">
		<view class="wrap__image">
			<u-image src="/static/logo.jpg" width="150" height="150" border-radius="500"></u-image>
		</view>
		<view class="wrap__title">成为会员，立享更多优惠福利</view>
		<view class="wrap__desc">授权绑定账号 为您提供更好的服务</view>
		<view class="wrap__btn" @click="signup">一键登录</view>

		<!-- 桌号弹窗 -->
		<u-modal v-model="showTableModal" :show-cancel-button="false" :show-confirm-button="false" title="扫码点餐">
			<view class="table-modal">
				<view class="table-modal__info">
					<view class="table-modal__info__row">
						<text class="table-modal__info__label">当前桌号：</text>
						<text class="table-modal__info__value">{{ tableNumber }}号桌</text>
					</view>
				</view>
				<view class="table-modal__diners">
					<text class="table-modal__diners__label">用餐人数：</text>
					<view class="table-modal__diners__options">
						<view
							v-for="item in dinersOptions"
							:key="item"
							class="table-modal__diners__options__item"
							:class="{ active: selectedDiners === item }"
							@click="selectedDiners = item"
						>
							{{ item }}人
						</view>
					</view>
				</view>
				<view class="table-modal__btn" @click="confirmTable">确认开始点餐</view>
			</view>
		</u-modal>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showTableModal: false,
				tableNumber: '',
				selectedDiners: 1,
				dinersOptions: [1, 2, 3, 4, 5, 6, 7, 8]
			}
		},
		onLoad(options) {
			// 处理扫码进入的场景
			if (options.scene) {
				// scene 需要 decodeURIComponent 解码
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
					this.tableNumber = params.table
					this.showTableModal = true
				}
			}
		},
		methods: {
			signup() {
				// 登录逻辑
			},
			confirmTable() {
				// 保存桌号和用餐人数到 vuex
				this.$store.commit('SET_TABLE_NUMBER', this.tableNumber)
				this.$store.commit('SET_DINERS_COUNT', this.selectedDiners)

				// 同时保存到本地缓存
				uni.setStorageSync('tableNumber', this.tableNumber)
				uni.setStorageSync('dinersCount', this.selectedDiners)

				this.showTableModal = false

				// 跳转到点单页面
				uni.switchTab({
					url: '/pages/home/home'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/common/scss/login/login.scss';

	.table-modal {
		padding: 20rpx 30rpx;

		&__info {
			margin-bottom: 30rpx;
			text-align: center;

			&__row {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-bottom: 10rpx;
			}

			&__label {
				font-size: 28rpx;
				color: #666;
			}

			&__value {
				font-size: 36rpx;
				font-weight: bold;
				color: #333;
			}
		}

		&__diners {
			margin-bottom: 30rpx;

			&__label {
				font-size: 28rpx;
				color: #666;
				margin-bottom: 20rpx;
				display: block;
			}

			&__options {
				display: flex;
				flex-wrap: wrap;
				gap: 16rpx;

				&__item {
					width: 100rpx;
					height: 70rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					border: 2rpx solid #ddd;
					border-radius: 10rpx;
					font-size: 26rpx;
					color: #333;
					background-color: #f8f8f8;

					&.active {
						border-color: #0A3D28;
						background-color: #0A3D28;
						color: #fff;
					}
				}
			}
		}

		&__btn {
			width: 100%;
			height: 80rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			background-color: #0A3D28;
			color: #fff;
			border-radius: 40rpx;
			font-size: 30rpx;
			margin-top: 20rpx;
		}
	}
</style>
