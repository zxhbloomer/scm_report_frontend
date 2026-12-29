// 原生注册表：保留旧模块 153 的命名导出及共享单例语义。
const components = {};

export function register(name, component) {
  components[name] = component;
}

export function get(name) {
  return components[name];
}
