/**
 * 积木报表填报、数据字典及报表查看相关的后端地址构建函数。
 *
 * 本模块只构造请求描述中的 URL 和 POST action，不发送请求，也不读写 Vue 状态。
 * 传输层与业务回调继续由调用方持有；这样可在不改请求时序的前提下集中维护端点。
 */

/** 报表表单后端接口前缀。 */
const FORM_API_PREFIX = '/jmreport/form';

/** 上传接口路径。 */
const UPLOAD_API_PATH = '/jmreport/upload';

/**
 * 将后端提供的主机前缀与报表接口路径拼接。
 * @param {string} domain 宿主配置的后端主机前缀
 * @param {string} path 以斜杠开头的接口路径
 * @returns {string} 可直接用于请求的地址
 */
function resolveReportUrl(domain, path) {
  return `${domain}${path}`;
}

/**
 * 构建表字典查询地址；列顺序是后端约定的 dataOrigin、tableName、valueField、labelField。
 * @param {string} domain 后端主机前缀
 * @param {object} dictionary 表字典配置
 * @param {string} dictionary.dataOrigin 数据源标识
 * @param {string} dictionary.tableName 表名
 * @param {string} dictionary.valueField 值字段
 * @param {string} dictionary.labelField 显示字段
 * @returns {string} 包含 dictCode 与 queryAll 参数的查询地址
 */
export function getTableDictionaryUrl(domain, dictionary) {
  const { dataOrigin, tableName, valueField, labelField } = dictionary;
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/getTableDictList?dictCode=${dataOrigin},${tableName},${valueField},${labelField}&queryAll=true`);
}

/**
 * 构建普通数据字典列表地址。请求的 dictCode 与 queryAll 由调用方放在 data 中。
 * @param {string} domain 后端主机前缀
 * @returns {string} 字典列表地址
 */
export function getDictionaryListUrl(domain) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/getDictList`);
}

/**
 * 构建可见角色列表地址。
 * @param {string} domain 后端主机前缀
 * @returns {string} 角色列表地址
 */
export function getRoleListUrl(domain) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/getRoleList`);
}

/**
 * 构建可见用户列表地址。
 * @param {string} domain 后端主机前缀
 * @returns {string} 用户列表地址
 */
export function getUserListUrl(domain) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/getUserList`);
}

/**
 * 构建可见部门列表地址。
 * @param {string} domain 后端主机前缀
 * @returns {string} 部门列表地址
 */
export function getDepartmentListUrl(domain) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/getDepartmentList`);
}

/**
 * 构建唯一值校验地址前缀。dataId 查询参数由查看业务按当前模式和记录确定。
 * @param {string} domain 后端主机前缀
 * @param {string} configId 报表配置标识
 * @param {string} field 字段配置名
 * @param {unknown} value 待校验的值
 * @returns {string} repeat/check 路径及其后两段拼接后的地址
 */
export function getRepeatCheckBaseUrl(domain, configId, field, value) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/repeat/check/${configId}/${field}/${value}`);
}

/**
 * 构建在线填报提交地址。请求体和提交方式由查看业务提供。
 * @param {string} domain 后端主机前缀
 * @returns {string} 表单提交地址
 */
export function getFormSubmitUrl(domain) {
  return resolveReportUrl(domain, `${FORM_API_PREFIX}/submit`);
}

/**
 * 构建填报附件的上传 action。
 * @param {string} domain 后端主机前缀
 * @returns {string} 上传地址
 */
export function getFormUploadUrl(domain) {
  return resolveReportUrl(domain, UPLOAD_API_PATH);
}
