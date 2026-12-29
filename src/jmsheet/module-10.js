// Compatibility bridge: preserve the original minified export aliases.
const endpoints = require("../config/endpoints.js");

exports.a = endpoints.JM_SHEET_ID;
exports.b = endpoints.IMPORT_EXCEL_PATH;
exports.c = endpoints.UPLOAD_PATH;
exports.d = endpoints.IMAGE_PATH;
