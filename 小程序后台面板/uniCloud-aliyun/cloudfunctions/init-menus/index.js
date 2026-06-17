'use strict';

/**
 * 一次性云函数：清空 opendb-admin-menus 集合，然后重新插入精简版菜单
 * 使用方法：在 HBuilderX 中右键此云函数 -> 上传部署 -> 再右键 -> 运行云函数
 * 运行成功后刷新后台面板页面即可看到精简菜单
 */
exports.main = async (event, context) => {
	const db = uniCloud.database()
	const collection = db.collection('opendb-admin-menus')
	const now = Date.now()

	// 第一步：清空集合中所有现有菜单数据
	try {
		// 先获取所有记录的 _id
		const allRecords = await collection.limit(500).get()
		if (allRecords.data && allRecords.data.length > 0) {
			// 逐条删除（uniCloud 不支持批量删除，需要逐条处理）
			for (const record of allRecords.data) {
				await collection.doc(record._id).remove()
			}
		}
	} catch (e) {
		// 如果集合不存在或为空，忽略错误继续执行
		console.log('清空集合时出错（可能为空）:', e.message)
	}

	// 第二步：插入精简版菜单数据
	const menus = [
		{
			"menu_id": "index",
			"name": "首页",
			"icon": "uni-icons-home",
			"url": "/",
			"sort": 100,
			"parent_id": "",
			"permission": [],
			"enable": true,
			"create_date": now
		},
		{
			"menu_id": "shop_management",
			"name": "店铺管理",
			"icon": "uni-icons-shop",
			"url": "",
			"sort": 200,
			"parent_id": "",
			"permission": [],
			"enable": true,
			"create_date": now
		},
		{
			"menu_id": "shop_categories",
			"name": "商品分类",
			"icon": "",
			"url": "/pages/categories/list",
			"sort": 210,
			"parent_id": "shop_management",
			"permission": [],
			"enable": true,
			"create_date": now
		},
		{
			"menu_id": "shop_products",
			"name": "商品管理",
			"icon": "",
			"url": "/pages/products/list",
			"sort": 215,
			"parent_id": "shop_management",
			"permission": [],
			"enable": true,
			"create_date": now
		},
		{
			"menu_id": "shop_zhuohao",
			"name": "桌号管理",
			"icon": "",
			"url": "/pages/zhuohao/list",
			"sort": 220,
			"parent_id": "shop_management",
			"permission": [],
			"enable": true,
			"create_date": now
		},
		{
			"menu_id": "shop_orders",
			"name": "订单管理",
			"icon": "",
			"url": "/pages/orders/list",
			"sort": 230,
			"parent_id": "shop_management",
			"permission": [],
			"enable": true,
			"create_date": now
		}
	]

	// 批量插入新菜单
	const res = await collection.add(menus)

	return {
		code: 0,
		msg: '菜单重置完成！已清空旧数据并插入 ' + menus.length + ' 条精简菜单',
		data: res
	}
}
