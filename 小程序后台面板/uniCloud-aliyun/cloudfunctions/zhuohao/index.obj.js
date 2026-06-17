// 云对象 - 桌号管理
const db = uniCloud.database()
const collection = db.collection('zhuohao')

// 微信小程序配置
const APPID = 'YOUR_APP_ID' // 请替换为您的微信小程序AppID
const APPSECRET = 'YOUR_APP_SECRET' // 请替换为您的微信小程序AppSecret

/**
 * 获取微信 access_token（模块内部函数，非云对象方法）
 * @returns {string} access_token
 */
async function getAccessToken() {
	const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${APPID}&secret=${APPSECRET}`
	const res = await uniCloud.httpclient.request(url, {
		method: 'GET',
		dataType: 'json'
	})
	if (res.data && res.data.access_token) {
		return res.data.access_token
	}
	throw new Error('获取access_token失败: ' + JSON.stringify(res.data))
}

/**
 * 调用微信接口生成小程序码并上传到云存储（模块内部函数，非云对象方法）
 * @param {string} tableNumber 桌号编号
 * @returns {string} 云存储fileID
 */
async function generateAndUploadQrcode(tableNumber) {
	// 1. 获取 access_token
	const accessToken = await getAccessToken()

	// 2. 调用微信接口生成小程序码
	const qrcodeUrl = `https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`
	const requestData = {
		scene: `table=${tableNumber}`,
		page: 'pages/login/login',
		check_path: false,
		env_version: 'trial',
		width: 430,
		auto_color: false,
		line_color: {
			r: 0,
			g: 0,
			b: 0
		},
		is_hyaline: false
	}

	const qrcodeRes = await uniCloud.httpclient.request(qrcodeUrl, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		content: JSON.stringify(requestData),
		// 不指定 dataType，默认返回 Buffer
		timeout: 30000
	})

	// 检查返回的 content-type 判断是否为图片
	const contentType = qrcodeRes.headers['content-type'] || ''
	if (contentType.indexOf('image') === -1) {
		// 不是图片，说明返回了错误信息（JSON）
		let errMsg = ''
		try {
			const errInfo = JSON.parse(qrcodeRes.data.toString())
			errMsg = JSON.stringify(errInfo)
		} catch (e) {
			errMsg = qrcodeRes.data ? qrcodeRes.data.toString().substring(0, 200) : '未知错误'
		}
		throw new Error('生成小程序码失败: ' + errMsg)
	}

	// 确保数据是 Buffer
	const imgBuffer = Buffer.isBuffer(qrcodeRes.data) ? qrcodeRes.data : Buffer.from(qrcodeRes.data)

	// 3. 将图片上传到云存储
	const fileName = `qrcode/table_${tableNumber}_${Date.now()}.png`
	const uploadRes = await uniCloud.uploadFile({
		cloudPath: fileName,
		fileContent: imgBuffer
	})

	if (!uploadRes.fileID) {
		throw new Error('上传小程序码到云存储失败')
	}

	return uploadRes.fileID
}

module.exports = {
	_before: function() {
		// 通用预处理器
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

		try {
			// 生成小程序码并上传
			const fileID = await generateAndUploadQrcode(tableNumber)

			// 将桌号信息写入数据库
			const addRes = await collection.add({
				table_number: tableNumber,
				qrcode_url: fileID,
				create_time: Date.now()
			})

			return {
				errCode: 0,
				errMsg: '桌号创建成功',
				data: {
					_id: addRes.id,
					table_number: tableNumber,
					qrcode_url: fileID,
					create_time: Date.now()
				}
			}
		} catch (e) {
			return {
				errCode: 'QRCODE_GENERATE_FAILED',
				errMsg: e.message || '生成小程序码失败'
			}
		}
	},

	/**
	 * 更新桌号并重新生成小程序码
	 * @param {string} tableId 桌号记录ID
	 * @param {string} tableNumber 新的桌号编号
	 * @returns {object} 返回更新结果
	 */
	async updateTableQrcode(tableId, tableNumber) {
		// 参数校验
		if (!tableId || !tableNumber) {
			return {
				errCode: 'PARAM_IS_NULL',
				errMsg: '参数不能为空'
			}
		}

		// 获取当前记录
		const currentRecord = await collection.doc(tableId).get()
		if (!currentRecord.data || currentRecord.data.length === 0) {
			return {
				errCode: 'RECORD_NOT_FOUND',
				errMsg: '桌号记录不存在'
			}
		}

		const oldData = currentRecord.data[0]

		// 检查新桌号是否与其他记录冲突（排除自身）
		const existRecord = await collection.where({
			table_number: tableNumber,
			_id: db.command.neq(tableId)
		}).get()

		if (existRecord.data && existRecord.data.length > 0) {
			return {
				errCode: 'TABLE_EXIST',
				errMsg: '该桌号已被其他记录使用'
			}
		}

		try {
			// 生成新的小程序码并上传
			const fileID = await generateAndUploadQrcode(tableNumber)

			// 更新数据库记录
			await collection.doc(tableId).update({
				table_number: tableNumber,
				qrcode_url: fileID
			})

			// 删除旧的小程序码文件（如果存在）
			if (oldData.qrcode_url) {
				try {
					await uniCloud.deleteFile({
						fileList: [oldData.qrcode_url]
					})
				} catch (e) {
					// 删除旧文件失败不影响主流程
					console.warn('删除旧小程序码文件失败:', e.message)
				}
			}

			return {
				errCode: 0,
				errMsg: '桌号更新成功',
				data: {
					_id: tableId,
					table_number: tableNumber,
					qrcode_url: fileID
				}
			}
		} catch (e) {
			return {
				errCode: 'QRCODE_GENERATE_FAILED',
				errMsg: e.message || '生成小程序码失败'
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
