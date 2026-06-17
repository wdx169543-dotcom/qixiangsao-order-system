# 七香嫂包子铺智能扫码点餐系统 — 程序使用说明文档

---

### 项目开源与安全配置说明（必读）

1. **项目源码开源地址**：
   本项目完整源代码（包含顾客端小程序、商家管理后台、云函数及云数据库 Schema）已托管至 GitHub 开源平台，访问及下载地址为：
   https://github.com/wdx169543-dotcom/qixiangsao-order-system

2. **敏感信息脱敏与本地运行配置**：
   为保护接口安全，GitHub 上开源的项目源码已对微信小程序 `AppID` 和 `AppSecret` 进行了安全脱敏（替换为 `YOUR_APP_ID` 和 `YOUR_APP_SECRET` 占位符）。
   **本地运行前，请务必进行以下两处密钥替换**，否则生成小程序码功能将无法正常使用：
   - **商家后台云对象**：`小程序后台面板/uniCloud-aliyun/cloudfunctions/zhuohao/index.obj.js` 第 6、7 行
   - **小程序端云对象**：`七香嫂包子铺智能点餐系统/uniCloud-aliyun/cloudfunctions/zhuohao/index.obj.js` 第 6、7 行

   将占位符替换为您自己的真实微信小程序 AppID 和 AppSecret 即可。

---

## 1 项目简介

本项目是一个基于微信小程序平台的智能扫码点餐系统，由以下两个子项目组成：

| 子项目 | 目录 | 说明 |
|--------|------|------|
| 顾客端小程序 | `七香嫂包子铺智能点餐系统/` | 用户扫码点餐的微信小程序前端 |
| 商家管理后台 | `小程序后台面板/` | 基于 uni-admin 的 Web 端管理面板 |

两个子项目共享同一个阿里云 uniCloud 服务空间，通过云对象和云数据库实现数据互通。

---

## 2 环境依赖

运行本项目前，请确保已安装以下工具：

| 工具 | 版本要求 | 用途 |
|------|----------|------|
| HBuilderX | 3.6.0+ | uni-app 官方开发工具，用于运行和发布项目 |
| 微信开发者工具 | 最新稳定版 | 预览和调试小程序端 |
| Node.js | 14.0+ | 用于安装依赖（npm install） |

此外，需要拥有：
- 一个**阿里云 uniCloud 服务空间**（免费版即可）。
- 一个**微信小程序 AppID**（用于小程序端运行和小程序码生成）。

---

## 3 运行与部署指南

### 3.1 运行顾客端小程序

1. 使用 HBuilderX 打开 `七香嫂包子铺智能点餐系统/` 目录。
2. 在 `manifest.json` 中填入您的微信小程序 AppID。
3. 右键 `uniCloud-aliyun` 目录 → 关联云服务空间 → 选择您的阿里云服务空间。
4. 右键 `uniCloud-aliyun/database` → 初始化云数据库（上传所有 Schema 文件）。
5. 右键 `uniCloud-aliyun/cloudfunctions` → 上传所有云函数/云对象。
6. 菜单栏 → 运行 → 运行到小程序模拟器 → 微信开发者工具。

### 3.2 运行商家管理后台

1. 使用 HBuilderX 打开 `小程序后台面板/` 目录。
2. 关联与小程序端**相同的**云服务空间（确保数据互通）。
3. 右键 `uniCloud-aliyun/cloudfunctions` → 上传所有云函数/云对象。
4. 右键 `uniCloud-aliyun/database` → 初始化云数据库。
5. 菜单栏 → 运行 → 运行到浏览器 → Chrome。
6. 首次运行时会进入管理员注册页面，注册一个管理员账号即可登录。

### 3.3 云对象部署说明

项目核心业务逻辑封装在以下云对象中，部署时需确保上传成功：

| 云对象 | 路径 | 功能 |
|--------|------|------|
| menu | `七香嫂包子铺智能点餐系统/uniCloud-aliyun/cloudfunctions/menu/` | 菜品查询、订单创建与查询 |
| zhuohao | `小程序后台面板/uniCloud-aliyun/cloudfunctions/zhuohao/` | 桌号管理与小程序码生成 |

---

## 4 功能模块使用说明

### 4.1 扫码入座功能

**使用方式：** 顾客使用微信"扫一扫"功能扫描餐桌上的小程序码，小程序自动打开并弹出桌号确认弹窗。

**技术实现：** 小程序码中编码了 `scene=table=桌号` 参数。小程序首页 `pages/home/home.vue` 在 `onLoad` 生命周期中解析该参数：

```javascript
// pages/home/home.vue
onLoad(options) {
    if (options.scene) {
        // 微信会对scene进行URL编码，需先解码
        const scene = decodeURIComponent(options.scene)
        const params = scene.split('=')
        if (params[0] === 'table' && params[1]) {
            this.tableNumber = params[1]
            // 桌号持久化存入本地缓存，供后续下单使用
            uni.setStorageSync('tableNumber', this.tableNumber)
            this.showTableModal = true // 弹出桌号确认弹窗
        }
    }
}
```

弹窗中用户可以查看当前桌号并选择用餐人数，确认后进入点餐页面。

### 4.2 菜品浏览与下单功能

**使用方式：** 用户在小程序首页左侧点击菜品分类，右侧展示该分类下的商品列表。点击"+"按钮将菜品加入购物车，点击底部购物栏提交订单。

**核心代码 — 创建订单（云对象）：**

```javascript
// 云对象: menu/index.obj.js
async createOrder(orderData) {
    const db = uniCloud.database()
    // 参数校验
    if (!orderData || !orderData.products || orderData.products.length === 0) {
        return { errCode: 'PARAM_ERROR', errMsg: '订单商品不能为空' }
    }
    // 生成唯一订单号
    const orderNo = 'ORD' + Date.now() + Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    const order = {
        order_no: orderNo,
        table_number: orderData.table_number || '未知',
        products: orderData.products.map(p => ({
            name: p.name,
            price: p.price,
            quantity: p.number || p.quantity || 1
        })),
        total_amount: orderData.total_amount || 0,
        status: 0, // 0=待接单
        order_type: orderData.order_type || 'dine_in',
        create_time: Date.now()
    }
    const res = await db.collection('orders').add(order)
    return { errCode: 0, errMsg: '下单成功', data: { id: res.id, order_no: orderNo } }
}
```

### 4.3 订单查看功能（按桌隔离）

**使用方式：** 用户在小程序"订单"页面可查看本桌提交的所有订单及其实时状态。

**技术说明：** 前端从本地缓存读取桌号，传递给云对象查询接口，云端仅返回该桌号的订单数据，实现不同桌之间的数据隔离：

```javascript
// 云对象: menu/index.obj.js
async getOrders(orderType, tableNumber) {
    const db = uniCloud.database()
    let whereCondition = {}
    if (orderType && orderType !== 'all') {
        whereCondition.order_type = orderType
    }
    // 按桌号过滤 — 这是实现分桌隔离的核心
    if (tableNumber && tableNumber !== 'all') {
        whereCondition.table_number = tableNumber
    }
    let query = db.collection('orders')
    if (Object.keys(whereCondition).length > 0) {
        query = query.where(whereCondition)
    }
    const res = await query.orderBy('create_time', 'desc').limit(50).get()
    return res.data || []
}
```

### 4.4 桌号管理与小程序码生成（管理后台）

**使用方式：** 商家登录管理后台 → 左侧菜单点击"桌号管理" → 点击"新增桌号" → 输入桌号后系统自动生成对应的小程序码。

**核心代码 — 生成小程序码（云对象）：**

```javascript
// 云对象: zhuohao/index.obj.js
async generateQrcode(tableNumber) {
    const db = uniCloud.database()
    
    // 第一步：获取微信 access_token
    const tokenRes = await uniCloud.httpclient.request(
        'https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=APP_ID&secret=APP_SECRET',
        { dataType: 'json' }
    )
    const accessToken = tokenRes.data.access_token

    // 第二步：调用微信接口生成不限量小程序码
    const qrcodeRes = await uniCloud.httpclient.request(
        `https://api.weixin.qq.com/wxa/getwxacodeunlimit?access_token=${accessToken}`,
        {
            method: 'POST',
            data: {
                scene: `table=${tableNumber}`,  // 桌号编码进二维码
                page: 'pages/home/home'         // 扫码后打开的页面
            },
            dataType: 'buffer'  // 返回PNG图片的二进制流
        }
    )

    // 第三步：上传图片到云存储
    const uploadRes = await uniCloud.uploadFile({
        cloudPath: `qrcode/table_${tableNumber}_${Date.now()}.png`,
        fileContent: qrcodeRes.data
    })

    // 第四步：桌号信息写入数据库
    await db.collection('zhuohao').add({
        table_number: tableNumber,
        qrcode_url: uploadRes.fileID,
        create_time: Date.now()
    })

    return { errCode: 0, errMsg: '生成成功', data: { qrcode_url: uploadRes.fileID } }
}
```

### 4.5 商品分类管理（管理后台）

**使用方式：** 商家登录管理后台 → 左侧菜单点击"分类管理" → 可进行增、删、改、查操作。每个分类包含名称、排序权重、启用状态和图片。

操作说明：
- **新增分类**：点击"新增"按钮，填写分类名称、排序值、上传图片后提交。
- **编辑分类**：在列表中点击对应分类的"编辑"按钮进行修改。
- **禁用/启用**：通过修改状态字段控制该分类是否在小程序端显示。

### 4.6 订单管理（管理后台）

**使用方式：** 商家登录管理后台 → 左侧菜单点击"订单管理" → 查看所有桌号的全部订单。

操作说明：
- **修改订单状态**：点击订单行的"修改状态"按钮，可将订单在"待接单→制作中→已完成→已取消"之间流转。
- **删除订单**：点击"删除"按钮可移除已完成或已取消的历史订单。
- **查看详情**：点击订单行可展开查看该订单包含的所有商品明细。

订单状态定义：

| status值 | 含义 | 场景 |
|-----------|------|------|
| 0 | 待接单 | 用户刚下单，商家尚未确认 |
| 1 | 制作中 | 商家已接单，正在制作 |
| 2 | 已完成 | 菜品制作完毕已出餐 |
| 3 | 已取消 | 订单因故被取消 |

---

## 5 数据库集合说明

系统使用阿里云 uniCloud Database（MongoDB）存储数据，核心集合如下：

| 集合名 | 用途 | Schema文件 |
|--------|------|-----------|
| orders | 存储订单信息 | `orders.schema.json` |
| zhuohao | 存储桌号及对应小程序码 | `zhuohao.schema.json` |
| categories | 存储商品分类 | `categories.schema.json` |
| products | 存储商品信息 | `products.schema.json` |
| uni-id-users | 存储管理员账号 | 系统内置 |

初始化数据库：在 HBuilderX 中右键 `uniCloud-aliyun/database` → "初始化云数据库"，即可自动创建所有集合并应用 Schema 约束。

---

## 6 项目目录结构

```
d:\xiaochengxu\
├── 七香嫂包子铺智能点餐系统/          # 顾客端微信小程序
│   ├── pages/                         # 页面目录
│   │   ├── home/home.vue              # 首页（菜品浏览 + 扫码桌号弹窗）
│   │   ├── login/login.vue            # 登录页
│   │   ├── order/order.vue            # 订单列表页（按桌号过滤）
│   │   └── my/my.vue                  # 个人中心页
│   ├── components/                    # 公共组件（购物车、弹窗等）
│   ├── store/                         # Vuex 状态管理
│   ├── uniCloud-aliyun/               # 云开发资源
│   │   ├── cloudfunctions/menu/       # 菜品与订单云对象
│   │   └── database/                  # 数据库Schema
│   └── static/                        # 静态资源（图片等）
│
├── 小程序后台面板/                     # 商家管理后台（uni-admin）
│   ├── pages/                         # 管理页面
│   │   ├── categories/                # 分类管理（增删改查）
│   │   ├── orders/                    # 订单管理（状态修改/删除）
│   │   ├── zhuohao/                   # 桌号管理（生成小程序码）
│   │   └── products/                  # 商品管理
│   ├── uniCloud-aliyun/               # 云开发资源
│   │   ├── cloudfunctions/zhuohao/    # 桌号与二维码生成云对象
│   │   └── database/                  # 数据库Schema
│   └── windows/                       # 后台布局组件（顶栏/侧栏）
│
├── 结课报告.md                         # 结课报告文档
└── 程序使用说明文档.md                  # 本文档
```

---

## 7 注意事项

1. **两个子项目必须关联同一个 uniCloud 服务空间**，否则数据无法互通。
2. 小程序码生成功能需要小程序已上线发布至少一个版本（体验版或正式版），否则微信接口会返回错误。
3. `APP_ID` 和 `APP_SECRET` 需要替换为您自己的微信小程序凭证（在云对象代码中）。
4. 管理后台首次使用需注册管理员账号，注册后即可使用该账号登录。
5. 如需重置数据库，可在 uniCloud 控制台手动清空集合数据后重新初始化。

---

*东北大学秦皇岛分校 计算机与通信工程学院*
