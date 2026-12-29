// CanvasRenderer 与其依赖的几何/像素/文本模块已迁至 src/render；此处保持旧的 CommonJS 导出契约。
const devicePixel = require('../render/device-pixel.js');
const CellBox = require('../render/cell-box.js').default;
const CanvasRenderer = require('../render/canvas-renderer.js').default;

exports.a = CanvasRenderer;
exports.b = CellBox;
exports.c = devicePixel.getDevicePixelRatio;
exports.d = devicePixel.parseScaledPixels;
exports.e = devicePixel.getPixelOffset;
exports.f = devicePixel.getHalfPixelRatio;
