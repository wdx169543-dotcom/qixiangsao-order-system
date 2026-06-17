<template>
	<view class="wrap">

		<view v-if="swiperList.length">
			<u-swiper :list="swiperList" height="600" border-radius="0" mode="none"></u-swiper>
		</view>

		<view class="wrap__userinfo" @click="handleLogin">
			<view class="wrap__userinfo__left">
				<view>
					<u-image src="/static/logo.jpg" width="60" height="60" border-radius="50%" lazy-load></u-image>
				</view>
				<view class="wrap__userinfo__left__nickname">
					尊敬的用户
				</view>
			</view>
			<view class="wrap__userinfo__right">
				<view>注册/登录</view>
			</view>
		</view>

		<view class="wrap__menu">
			<view class="wrap__menu__box" @click="handlePointSingle('takein')">
				<view>
					<u-image src="/static/img/home/icon-1.jpg" width="180" height="180" lazy-load></u-image>
				</view>
				<view class="wrap__menu__box__name">门店堂食</view>
				<view class="wrap__menu__box__desc">提前点免排队</view>
			</view>

			<view class="wrap__menu__group"></view>

			<view class="wrap__menu__box" @click="handlePointSingle('takeout')">
				<view>
					<u-image src="/static/img/home/icon-2.jpg" width="180" height="180" lazy-load></u-image>
				</view>
				<view class="wrap__menu__box__name">外卖配送</view>
				<view class="wrap__menu__box__desc">外卖及时送达</view>
			</view>
		</view>

		<view class="wrap__pointsmall" @click="handleMyPromotion">
			<view>
				<u-image src="/static/img/home/promotion.png" width="180" height="180" lazy-load></u-image>
			</view>
			<view>
				<view class="wrap__pointsmall__mypoint">我的推广</view>
				<view class="wrap__pointsmall__pointdesc">
					推广奖励实时到账，支持余额提现
					<u-icon name="arrow-right" size="24"></u-icon>
				</view>
			</view>
		</view>

		<!-- 扫码桌号弹窗 -->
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
	const ORDER_TYPE = {
		TAKE_IN: 'takein',
		TAKE_OUT: 'takeout'
	};

	export default {
		data() {
			return {
				userinfo: {},
				swiperList: [{
					image: '/static/img/home/banner.jpg'
				}],
				// 扫码桌号相关
				showTableModal: false,
				tableNumber: '',
				selectedDiners: 1,
				dinersOptions: [1, 2, 3, 4, 5, 6, 7, 8]
			}
		},
		onLoad(options) {
			// 处理扫码进入的场景
			if (options && options.scene) {
				const scene = decodeURIComponent(options.scene)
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
		onShow() {
			// 每次显示页面时，检查是否有通过其他方式传入的桌号（如从login页跳转过来）
			const storedTable = uni.getStorageSync('tableNumber')
			if (storedTable && !this.showTableModal) {
				// 已有桌号，不再弹窗
			}
		},
		methods: {
			handleLogin() {
				uni.navigateTo({
					url: `/pages/login/login`
				});
			},
			handlePointSingle(type) {
				this.$store.commit('SET_ORDER_TYPE', type);
				uni.navigateTo({
					url: `/subpackageHome/pointSingle/point-single`
				});
			},
			handleMyPromotion() {
				uni.navigateTo({
					url: `/subpackageHome/pointsMall/points-mall`
				});
			},
			confirmTable() {
				// 保存桌号和用餐人数到 vuex
				this.$store.commit('SET_TABLE_NUMBER', this.tableNumber)
				this.$store.commit('SET_DINERS_COUNT', this.selectedDiners)

				// 同时保存到本地缓存
				uni.setStorageSync('tableNumber', this.tableNumber)
				uni.setStorageSync('dinersCount', this.selectedDiners)

				this.showTableModal = false

				// 直接跳转到堂食点单页面
				this.$store.commit('SET_ORDER_TYPE', 'takein');
				uni.navigateTo({
					url: `/subpackageHome/pointSingle/point-single`
				});
			}
		}
	}
</script>

<style lang="scss">
	@import '@/common/scss/home/home.scss';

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
