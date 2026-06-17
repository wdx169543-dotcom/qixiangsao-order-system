import promotion from './promotion.js'
import order from './order.js'

// 使用云对象获取菜单数据（避免 clientDB schema 报错）
const menuObj = uniCloud.importObject('menu')

/**
 * 从云对象获取菜单数据（分类+商品）
 * 返回格式与原有 menu.js 静态数据一致
 */
async function getMenuFromCloud() {
	const menuData = await menuObj.getMenuData()
	return menuData
}

// 本地静态数据（promotion 和 order 暂时保留不变）
const localJson = {
	promotion,
	order
}

export default async (name, loading = true) => {
	if (loading) {
		uni.showLoading()
	}

	try {
		if (name === 'menu') {
			// 菜单数据从云对象获取
			const data = await getMenuFromCloud()
			uni.hideLoading()
			return data
		}
		
		// 其他数据保持原有本地模式
		return new Promise(resolve => {
			setTimeout(() => {
				uni.hideLoading()
				resolve(localJson[name])
			}, 500)
		})
	} catch (err) {
		uni.hideLoading()
		console.error('获取数据失败:', err)
		// 出错时返回空数组，避免页面崩溃
		if (name === 'menu') {
			return []
		}
		return localJson[name] || []
	}
}
