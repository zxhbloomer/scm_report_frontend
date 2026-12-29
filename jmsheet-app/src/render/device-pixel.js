export function getDevicePixelRatio() {
  return window.devicePixelRatio || 1;
}

export function getHalfPixelRatio() {
  return getDevicePixelRatio() - 0.5;
}

export function parseScaledPixels(value) {
  return parseInt(value * getDevicePixelRatio(), 10);
}

export function getPixelOffset(value) {
  const scaled = parseScaledPixels(value);
  return scaled > 0 ? scaled - 0.5 : 0.5;
}

export default {
  getDevicePixelRatio,
  getHalfPixelRatio,
  parseScaledPixels,
  getPixelOffset,
};
