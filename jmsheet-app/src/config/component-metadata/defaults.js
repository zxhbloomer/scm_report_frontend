// 原生表单默认配置：工厂每次返回新对象；基础配置保留旧版共享单例。
export function createDefaultFormConfig() {
  return {
    componentFlag: "",
    component: "",
    field: "",
    value: null,
    defaultValue: null,
    placeholder: "",
    required: !1,
    requiredTip: "不能为空~",
    pattern: "",
    patternErrorTip: "",
    precision: 0,
    isLimitMinNum: !1,
    minNum: 0,
    isLimitMaxNum: !1,
    maxNum: 100,
    addon: "append",
    moenyUnit: "元",
    dataSource: "static",
    options: [{
      label: "选项1",
      value: "1"
    }, {
      label: "选项2",
      value: "2"
    }, {
      label: "选项3",
      value: "3"
    }],
    dateFormat: "yyyy-MM-dd",
    dateShowType: "",
    isRangTime: !1,
    timeType: "time",
    multiple: !1,
    switchOpen: "Y",
    switchClose: "N",
    areaType: "region",
    maxUploadNum: 1,
    apiUrl: "",
    dictCode: "",
    dictName: "",
    dbFieldBind: [],
    label: "",
    labelText: "",
    requiredRelevanceCell: ""
  };
}

export const defaultBaseConfig = {
  componentFlag: "",
  component: "",
  field: "",
  value: null,
  defaultValue: null,
  placeholder: "",
  required: !1,
  requiredTip: "不能为空~",
  unique: !1,
  requiredRelevanceCell: "",
  dbFieldBind: [],
  label: "",
  labelText: "",
  disabled: !1,
  readonly: !1,
  hidden: !1
};
