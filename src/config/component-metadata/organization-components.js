// 原生组件元数据，保留旧版返回新对象和数组的工厂契约。
import iconOther from '../../jmsheet/module-112.js';

export default function getOrganizationComponents() {
  return [{
  name: "组织角色",
  value: "JRole",
  tag: "JRole",
  category: "3",
  icon: iconOther,
  props: {},
  attrConfig: [{
    title: "当前组件",
    componentName: "ChooseComponent"
  }, {
    title: "占位内容",
    componentName: "Placeholder"
  }, {
    title: "是否多选",
    componentName: "IsMultiple"
  }, {
    title: "获取组织角色api地址",
    componentName: "InputText",
    componentProps: {
      dynamicKey: "apiUrl"
    }
  }, {
    title: "默认值",
    componentName: "RoleDefaultVal"
  }, {
    title: "数据绑定Key",
    componentName: "BindKey"
  }, {
    title: "绑定数据库",
    componentName: "BindDb"
  }, {
    title: "操作属性",
    componentName: "OperationAttr"
  }, {
    title: "校验",
    componentName: "Verify"
  }],
  dataConfig: {
    multiple: !1,
    apiUrl: ""
  }
}, {
  name: "部门组件",
  value: "JDepartment",
  tag: "JDepartment",
  category: "3",
  icon: iconOther,
  props: {},
  attrConfig: [{
    title: "当前组件",
    componentName: "ChooseComponent"
  }, {
    title: "占位内容",
    componentName: "Placeholder"
  }, {
    title: "是否多选",
    componentName: "IsMultiple"
  }, {
    title: "默认值",
    componentName: "DefaultVal"
  }, {
    title: "获取部门api地址",
    componentName: "InputText",
    componentProps: {
      dynamicKey: "apiUrl"
    }
  }, {
    title: "数据绑定Key",
    componentName: "BindKey"
  }, {
    title: "绑定数据库",
    componentName: "BindDb"
  }, {
    title: "操作属性",
    componentName: "OperationAttr"
  }, {
    title: "校验",
    componentName: "Verify"
  }],
  dataConfig: {
    multiple: !1,
    apiUrl: ""
  }
}, {
  name: "用户组件",
  value: "JUser",
  tag: "JUser",
  category: "3",
  icon: iconOther,
  props: {},
  attrConfig: [{
    title: "当前组件",
    componentName: "ChooseComponent"
  }, {
    title: "占位内容",
    componentName: "Placeholder"
  }, {
    title: "是否多选",
    componentName: "IsMultiple"
  }, {
    title: "获取用户api地址",
    componentName: "InputText",
    componentProps: {
      dynamicKey: "apiUrl"
    }
  }, {
    title: "默认值",
    componentName: "UserDefaultVal"
  }, {
    title: "数据绑定Key",
    componentName: "BindKey"
  }, {
    title: "绑定数据库",
    componentName: "BindDb"
  }, {
    title: "操作属性",
    componentName: "OperationAttr"
  }, {
    title: "校验",
    componentName: "Verify"
  }],
  dataConfig: {
    multiple: !1,
    apiUrl: ""
  }
}, {
  name: "下拉树",
  value: "JSelectTree",
  tag: "JSelectTree",
  icon: iconOther,
  props: {},
  attrConfig: [{
    title: "当前组件",
    componentName: "ChooseComponent"
  }, {
    title: "默认值",
    componentName: "DefaultVal"
  }, {
    title: "占位内容",
    componentName: "Placeholder"
  }, {
    title: "是否多选",
    componentName: "IsMultiple"
  }, {
    title: "设置api地址",
    componentName: "InputText",
    componentProps: {
      dynamicKey: "apiUrl"
    }
  }, {
    title: "数据绑定Key",
    componentName: "BindKey"
  }, {
    title: "绑定数据库",
    componentName: "BindDb"
  }, {
    title: "操作属性",
    componentName: "OperationAttr"
  }, {
    title: "校验",
    componentName: "Verify"
  }],
  dataConfig: {
    multiple: !1,
    apiUrl: ""
  }
}];
}
