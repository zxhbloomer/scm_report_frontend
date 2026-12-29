"use strict";
var i, r, a, o, s = require("./module-60.js"), l = require("./module-139.js"), c = require("./module-122.js"), u = require("./module-67.js"), A = require("./module-73.js"), h = require("./module-48.js"), d = require("./module-402.js"), f = require("./module-146.js"), p = require("./module-329.js"), g = require("./module-345.js"), v = require("./module-447.js"), m = require("./module-274.js"), y = s.setImmediate, w = s.clearImmediate, b = s.process, x = s.Dispatch, B = s.Function, C = s.MessageChannel, _ = s.String, S = 0, k = {}, I = "onreadystatechange";
h(function() {
    i = s.location;
});
var L = function(t) {
    if (A(k, t)) {
        var e = k[t];
        delete k[t];
        e();
    }
}, M = function(t) {
    return function() {
        L(t);
    };
}, T = function(t) {
    L(t.data);
}, D = function(t) {
    s.postMessage(_(t), i.protocol + "//" + i.host);
};
y && w || (y = function(t) {
    g(arguments.length, 1);
    var e = u(t) ? t : B(t), n = f(arguments, 1);
    return k[++S] = function() {
        l(e, void 0, n);
    }, r(S), S;
}, w = function(t) {
    delete k[t];
}, m ? r = function(t) {
    b.nextTick(M(t));
} : x && x.now ? r = function(t) {
    x.now(M(t));
} : C && !v ? (o = (a = new C).port2, a.port1.onmessage = T, r = c(o.postMessage, o)) : s.addEventListener && u(s.postMessage) && !s.importScripts && i && "file:" !== i.protocol && !h(D) ? (r = D, s.addEventListener("message", T, !1)) : r = I in p("script") ? function(t) {
    d.appendChild(p("script"))[I] = function() {
        d.removeChild(this);
        L(t);
    };
} : function(t) {
    setTimeout(M(t), 0);
});
module.exports = {
    set: y,
    clear: w
};
