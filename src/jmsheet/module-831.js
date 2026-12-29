"use strict";
var i = require("./module-121.js").match(/firefox\/(\d+)/i);
module.exports = !!i && +i[1];
