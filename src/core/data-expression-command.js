// Be 表达式映射命令：仅转发既有 ExpressionMap，不在此求值或修改映射语义。
export function getExpressionData(data) {
  return data.dbExpression.getMap();
}

export function setExpressionData(data, values) {
  data.dbExpression.setAllValue(values);
}

export function resetExpression(data) {
  data.dbExpression.reset();
}

export function addExpression(data, key) {
  data.dbExpression.add(key);
}

export function getExpRealValue(data, key) {
  return data.dbExpression.getExpValue(key);
}
