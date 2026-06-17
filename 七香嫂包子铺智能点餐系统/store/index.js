let store = null

import {
	createStore
} from 'vuex'
store = createStore({
	state: {
		orderType: 'takein',
		addressInfo: {
			address:'北京市东城区王府井大街',
			house_number:'88号',
			name:'Kaiyuan_Q',
			phone:'18888888888'
		},
		remark: '',
		tableNumber: '', // 桌号
		dinersCount: 1   // 用餐人数
	},
	mutations: {
		SET_ORDER_TYPE(state, orderType) {
			state.orderType = orderType
		},
		SET_ADDRESS(state, addressInfo) {
			state.addressInfo = addressInfo
		},
		SET_REMARK(state, remark) {
			state.remark = remark
		},
		SET_TABLE_NUMBER(state, tableNumber) {
			state.tableNumber = tableNumber
		},
		SET_DINERS_COUNT(state, count) {
			state.dinersCount = count
		}
	}
})

// 必须保证这行存在！！！
export default store