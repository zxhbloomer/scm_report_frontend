import { translate } from '../core/i18n.js';

// 第一项保留原始真值，第二项仅在失败时取内置翻译；原实现未插值参数，继续忽略额外参数。
export default function validationResult(value, key, ...args) {
  let message = '';
  if (!value) message = translate(`validation.${key}`, ...args);
  return [value, message];
}
