"use strict";
var i, r, a = require("./module-60.js"), o = require("./module-121.js"), s = a.process, l = a.Deno, c = s && s.versions || l && l.version, u = c && c.v8;
u && (r = (i = u.split("."))[0] > 0 && i[0] < 4 ? 1 : +(i[0] + i[1]));
!r && o && (!(i = o.match(/Edge\/(\d+)/)) || i[1] >= 74) && (i = o.match(/Chrome\/(\d+)/)) && (r = +i[1]);
module.exports = r;
