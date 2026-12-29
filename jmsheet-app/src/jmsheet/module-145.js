"use strict";
var i, r = require("./module-89.js"), a = require("./module-331.js"), o = require("./module-333.js"), s = require("./module-223.js"), l = require("./module-402.js"), c = require("./module-329.js"), u = require("./module-264.js"), A = "prototype", h = "script", d = u("IE_PROTO"), f = function() {}, p = function(t) {
    return "<" + h + ">" + t + "</" + h + ">";
}, g = function(t) {
    t.write(p(""));
    t.close();
    var e = t.parentWindow.Object;
    return t = null, e;
}, v = function() {
    try {
        i = new ActiveXObject("htmlfile");
    } catch (t) {}
    var t, e, n;
    v = "undefined" != typeof document ? document.domain && i ? g(i) : (e = c("iframe"), n = "java" + h + ":", e.style.display = "none", l.appendChild(e), e.src = String(n), (t = e.contentWindow.document).open(), t.write(p("document.F=Object")), t.close(), t.F) : g(i);
    for(var r = o.length; r--;)delete v[A][o[r]];
    return v();
};
s[d] = !0;
module.exports = Object.create || function(t, e) {
    var n;
    return null !== t ? (f[A] = r(t), n = new f, f[A] = null, n[d] = t) : n = v(), void 0 === e ? n : a.f(n, e);
};
