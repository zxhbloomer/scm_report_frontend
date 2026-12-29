"use strict";
// Compatibility bridge: legacy consumers still request exports a..e.
var alphabet = require("../core/alphabet.js");
exports.a = alphabet.expr2expr;
exports.b = alphabet.expr2xy;
exports.c = alphabet.indexAt;
exports.d = alphabet.stringAt;
exports.e = alphabet.xy2expr;
