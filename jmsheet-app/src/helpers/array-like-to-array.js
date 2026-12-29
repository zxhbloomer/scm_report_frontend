// 对应 Babel 解构辅助：按 UTF-16 单元或类数组索引逐项取值，长度取到上界，不保留稀疏空洞。
export default function arrayLikeToArray(arrayLike, length) {
  if (length == null || length > arrayLike.length) length = arrayLike.length;
  const result = Array(length);
  for (let index = 0; index < length; index += 1) result[index] = arrayLike[index];
  return result;
}
