"use strict";
var i = require("./module-60.js"), r = require("./module-121.js"), a = require("./module-113.js"), o = function(t) {
    return r.slice(0, t.length) === t;
};
module.exports = o("Bun/") ? "BUN" : o("Cloudflare-Workers") ? "CLOUDFLARE" : o("Deno/") ? "DENO" : o("Node.js/") ? "NODE" : i.Bun && "string" == typeof Bun.version ? "BUN" : i.Deno && "object" == typeof Deno.version ? "DENO" : "process" === a(i.process) ? "NODE" : i.window && i.document ? "BROWSER" : "REST";
