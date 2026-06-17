// 表单校验规则 - 订单

const validator = {
  "order_no": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "订单号",
    "label": "订单号"
  },
  "table_number": {
    "rules": [
      {
        "required": true
      },
      {
        "format": "string"
      }
    ],
    "title": "桌号",
    "label": "桌号"
  },
  "total_amount": {
    "rules": [
      {
        "required": true
      },
      {
        "format": "number"
      }
    ],
    "title": "总金额",
    "label": "总金额"
  },
  "status": {
    "rules": [
      {
        "required": true
      },
      {
        "format": "int"
      }
    ],
    "title": "订单状态",
    "label": "订单状态"
  },
  "remark": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "备注",
    "label": "备注"
  },
  "create_time": {
    "rules": [
      {
        "format": "timestamp"
      }
    ],
    "title": "下单时间",
    "label": "下单时间"
  }
}

const enumConverter = {
  "status_valuetotext": {
    "0": "待接单",
    "1": "制作中",
    "2": "已完成",
    "3": "已取消"
  }
}

function filterToWhere(filter, command) {
  let where = {}
  for (let field in filter) {
    let { type, value } = filter[field]
    switch (type) {
      case "search":
        if (typeof value === 'string' && value.length) {
          where[field] = new RegExp(value)
        }
        break;
      case "select":
        if (value.length) {
          let selectValue = []
          for (let s of value) {
            selectValue.push(command.eq(s))
          }
          where[field] = command.or(selectValue)
        }
        break;
      case "range":
        if (value.length) {
          let gt = value[0]
          let lt = value[1]
          where[field] = command.and([command.gte(gt), command.lte(lt)])
        }
        break;
      case "timestamp":
        if (value.length) {
          let [startDate, endDate] = value
          where[field] = command.and([command.gte(startDate), command.lte(endDate)])
        }
        break;
    }
  }
  return where
}

export { validator, enumConverter, filterToWhere }
