"use strict";
var i = require("./module-48.js"), r = require("./module-64.js"), a = require("./module-68.js"), o = require("./module-91.js"), s = r("iterator");
module.exports = !i(function() {
    var t = new URL("b?a=1&b=2&c=3", "https://a"), e = t.searchParams, n = new URLSearchParams("a=1&a=2&b=3"), i = "";
    return t.pathname = "c%20d", e.forEach(function(t, n) {
        e.delete("b");
        i += n + t;
    }), n.delete("a", 2), n.delete("b", void 0), o && (!t.toJSON || !n.has("a", 1) || n.has("a", 2) || !n.has("a", void 0) || n.has("b")) || !e.size && (o || !a) || !e.sort || "https://a/c%20d?a=1&c=3" !== t.href || "3" !== e.get("c") || "a=1" !== String(new URLSearchParams("?a=1")) || !e[s] || "a" !== new URL("https://a@b").username || "b" !== new URLSearchParams(new URLSearchParams("a=b")).get("a") || "xn--e1aybc" !== new URL("https://тест").host || "#%D0%B1" !== new URL("https://a#б").hash || "a1c3" !== i || "x" !== new URL("https://x", void 0).host;
});
