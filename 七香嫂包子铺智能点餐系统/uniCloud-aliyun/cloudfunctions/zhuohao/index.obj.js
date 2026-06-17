// 云对象 - 桌号管理
const db = uniCloud.database()
const collection = db.collection('zhuohao')

// 微信小程序配置
const APPID = 'YOUR_APP_ID' // 请替换为您的微信小程序AppID
const APPSECRET = 'YOUR_APP_SECRET' // 请替换为您的微信小程序AppSecret

module.exports = {
	_before: function() {
		// 通用预处理器
	},

	/**
	 * 获取微信 access_token
	 * @returns {string} access_token
	 */
	async _getAccessToken() {
		const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${APPID}&secret=${APPSECRET}`
		const res = await uniCloud.httpclient.request(url, {
			method: 'GET',
			dataType: 'json'
		})
		if (res.data && res.data.access_token) {
			return res.data.access_token
		}
		throw new Error('获取access_token失败: ' + JSON.stringify(res.data))
	},

	/**
	 * 生成桌号小程序码并保存到数据库
	 * @param {string} tableNumber 桌号编号
	 * @returns {object} 返回生成结果
	 */
	async generateTableQrcode(tableNumber) {
		// 参数校验
		if (!tableNumber) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '桌号不能为空'
			}
		}

		// 检查桌号是否已存在
		const existRecord = await collection.where({
			table_number: tableNumber
		}).get()

		if (existRecord.data && existRecord.data.length > 0) {
			return {
				errCode: 'TABLE_EXIST',
				errMsg: '该桌号已存在',
				data: existRecord.data[0]
			}
		}

		// 1. 获取 access_token
		const accessToken = await this._getAccessToken()

		// 2. 调用微信接口生成小程序码
		const qrcodeUrl = `https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`
		const qrcodeRes = await uniCloud.httpclient.request(qrcodeUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			data: JSON.stringify({
				scene: `table=${tableNumber}`,
				page: 'pages/my/my',
				width: 430,
				auto_color: false,
				line_color: {
					r: 0,
					g: 0,
					b: 0
				},
				is_hyaline: false
			}),
			// 返回buffer类型，因为小程序码是图片二进制流
			dataType: 'buffer'
		})

		// 检查返回是否为图片（正常返回为buffer，错误返回为json）
		if (!Buffer.isBuffer(qrcodeRes.data)) {
			// 如果不是buffer，可能是错误信息
			const errInfo = JSON.parse(qrcodeRes.data.toString())
			return {
				errCode: 'QRCODE_GENERATE_FAILED',
				errMsg: '生成小程序码失败: ' + JSON.stringify(errInfo)
			}
		}

		// 3. 将图片上传到云存储
		const fileName = `qrcode/table_${tableNumber}_${Date.now()}.png`
		const uploadRes = await uniCloud.uploadFile({
			cloudPath: fileName,
			fileContent: qrcodeRes.data
		})

		if (!uploadRes.fileID) {
			return {
				errCode: 'UPLOAD_FAILED',
				errMsg: '上传小程序码到云存储失败'
			}
		}

		// 4. 将桌号信息写入数据库
		const addRes = await collection.add({
			table_number: tableNumber,
			qrcode_url: uploadRes.fileID,
			create_time: Date.now()
		})

		return {
			errCode: 0,
			errMsg: '桌号创建成功',
			data: {
				_id: addRes.id,
				table_number: tableNumber,
				qrcode_url: uploadRes.fileID,
				create_time: Date.now()
			}
		}
	},

	/**
	 * 获取所有桌号列表
	 * @returns {object} 桌号列表
	 */
	async getTableList() {
		const res = await collection.orderBy('create_time', 'desc').get()
		return {
			errCode: 0,
			data: res.data
		}
	},

	/**
	 * 删除桌号
	 * @param {string} tableId 桌号记录ID
	 * @returns {object} 删除结果
	 */
	async deleteTable(tableId) {
		if (!tableId) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '参数不能为空'
			}
		}

		// 获取记录，用于删除云存储文件
		const record = await collection.doc(tableId).get()
		if (record.data && record.data.length > 0 && record.data[0].qrcode_url) {
			// 删除云存储中的小程序码图片
			await uniCloud.deleteFile({
				fileList: [record.data[0].qrcode_url]
			})
		}

		// 删除数据库记录
		await collection.doc(tableId).remove()

		return {
			errCode: 0,
			errMsg: '删除成功'
		}
	}
}
