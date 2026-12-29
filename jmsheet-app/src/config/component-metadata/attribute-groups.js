// 原生组件元数据，保留旧版返回新对象和数组的工厂契约。

export default function getAttributeGroups() {
  return [{
  title: "当前组件",
  componentName: "ChooseComponent"
}, {
  title: "占位内容",
  componentName: "Placeholder"
}, {
  title: "默认值",
  componentName: "DefaultVal",
  exclude: ["JRadio"]
}, {
  title: "开启时的值",
  componentName: "SwitchOpen"
}, {
  title: "关闭时的值",
  componentName: "SwitchClose"
}, {
  title: "选项",
  componentName: "Options",
  include: ["JRadio"]
}, {
  title: "格式",
  componentName: "DateFormat",
  include: ["DatePicker"]
}, {
  title: "显示类型",
  componentName: "DateShowType",
  include: ["DatePicker"]
}, {
  title: "单位",
  componentName: "Unit",
  include: ["JMoney", "InputNumber"]
}, {
  title: "精度",
  componentName: "Precision",
  include: ["JMoney", "InputNumber"]
}, {
  title: "最小值",
  componentName: "MinValue",
  include: ["InputNumber"]
}, {
  title: "最大值",
  componentName: "MaxValue",
  include: ["InputNumber"]
}, {
  title: "数据绑定Key",
  componentName: "BindKey"
}, {
  title: "校验",
  componentName: "Verify"
}];
}
