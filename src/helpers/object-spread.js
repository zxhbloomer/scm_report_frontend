// Babel 对象展开兼容辅助。保留源对象描述符、符号属性与 getter 被读取的时机，不改成普通浅拷贝。
export function ownKeys(value, enumerableOnly = false) {
  const keys = Object.keys(value);
  if (Object.getOwnPropertySymbols) {
    let symbols = Object.getOwnPropertySymbols(value);
    if (enumerableOnly) {
      symbols = symbols.filter((symbol) => Object.getOwnPropertyDescriptor(value, symbol).enumerable);
    }
    keys.push(...symbols);
  }
  return keys;
}

export default function objectSpread(target) {
  for (let index = 1; index < arguments.length; index += 1) {
    const source = arguments[index] != null ? arguments[index] : {};
    if (index % 2) {
      for (const key of ownKeys(Object(source), true)) {
        Object.defineProperty(target, key, {
          value: source[key], writable: true, enumerable: true, configurable: true,
        });
      }
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
      for (const key of ownKeys(Object(source))) {
        Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
      }
    }
  }
  return target;
}
