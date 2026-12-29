// Raw module-12 q checks only the Object.prototype.toString tag, not prototype shape.
export default function isPlainObject(value) {
  return Object.prototype.toString.call(value) === '[object Object]';
}
