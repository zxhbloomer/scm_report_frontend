// Compatibility bridge for legacy print helpers (a/b/c are historical names).
const printConfig = require('../config/print.js');
exports.a = printConfig.getHeightPixels;
exports.b = printConfig.getWidthPixels;
exports.c = printConfig.paperSizes;
