// 云对象: menu - 提供菜单数据查询接口
// 云对象教程: https://uniapp.dcloud.net.cn/uniCloud/cloud-obj
module.exports = {
	_before: function () {
		// 通用预处理器
	},

	/**
	 * 获取菜单数据（分类+商品）
	 * 返回格式与前端需要的结构一致
	 * @returns {Array} 菜单数据数组
	 */
	/**
	 * 创建订单（无需支付，直接写入数据库）
	 * @param {object} orderData 订单数据
	 * @returns {object} 创建结果
	 */
	/**
	 * 获取订单列表
	 * @param {string} orderType 订单类型：all/dine_in/takeout
	 * @returns {Array} 订单列表
	 */
	async getOrders(orderType, tableNumber) {
		const db = uniCloud.database()
		
		// 构建查询条件
		let whereCondition = {}
		
		// 按订单类型过滤
		if (orderType && orderType !== 'all') {
			whereCondition.order_type = orderType
		}
		
		// 按桌号过滤（前端用户只能看到自己桌号的订单）
		if (tableNumber && tableNumber !== 'all') {
			whereCondition.table_number = tableNumber
		}
		
		let query
		if (Object.keys(whereCondition).length > 0) {
			query = db.collection('orders').where(whereCondition).orderBy('create_time', 'desc').limit(50)
		} else {
			query = db.collection('orders').orderBy('create_time', 'desc').limit(50)
		}

		const res = await query.get()
		return res.data || []
	},

	async createOrder(orderData) {
		const db = uniCloud.database()

		if (!orderData || !orderData.products || orderData.products.length === 0) {
			return {
				errCode: 'PARAM_ERROR',
				errMsg: '订单商品不能为空'
			}
		}

		// 生成订单号：时间戳 + 随机数
		const now = Date.now()
		const orderNo = 'ORD' + now + Math.floor(Math.random() * 1000).toString().padStart(3, '0')

		const order = {
			order_no: orderNo,
			table_number: orderData.table_number || '未知',
			products: orderData.products.map(p => ({
				name: p.name,
				price: p.price,
				quantity: p.number || p.quantity || 1,
				category: p.category || ''
			})),
			total_amount: orderData.total_amount || 0,
			status: 0, // 待接单
			remark: orderData.remark || '',
			order_type: orderData.order_type || 'dine_in', // dine_in堂食 / takeout外卖
			address_info: orderData.address_info || null,
			delivery_type: orderData.delivery_type || '',
			reservation_time: orderData.reservation_time || '',
			create_time: now
		}

		const res = await db.collection('orders').add(order)

		return {
			errCode: 0,
			errMsg: '下单成功',
			data: {
				id: res.id,
				order_no: orderNo
			}
		}
	},

	async getMenuData() {
		const db = uniCloud.database()

		// 1. 获取所有启用的分类
		const categoryRes = await db.collection('categories')
			.where({ status: 1 })
			.orderBy('sort', 'asc')
			.get()

		const categories = categoryRes.data

		// 2. 获取所有上架的商品
		const productRes = await db.collection('products')
			.where({ status: 1 })
			.orderBy('sort', 'asc')
			.limit(500)
			.get()

		const products = productRes.data

		// 3. 将商品按分类组织成前端需要的格式
		const menuData = categories.map((category) => {
			const categoryProducts = products
				.filter(p => p.category_id === category._id)
				.map(p => ({
					id: p._id,
					name: p.name,
					description: p.description || '',
					images: [{
						url: p.image_url || '/static/img/menu/menu-1.jpg'
					}],
					labels: p.labels || [],
					price: p.price,
					is_single: p.is_single !== false,
					sold: p.sold || '0',
					is_pickup: p.is_pickup !== undefined ? p.is_pickup : 1,
					is_takeout: p.is_takeout !== undefined ? p.is_takeout : 1,
					materials: [],
					category_id: category._id
				}))

			return {
				id: category._id,
				name: category.name,
				category_image_url: category.image_url || '',
				products: categoryProducts
			}
		})

		return menuData
	}
}
