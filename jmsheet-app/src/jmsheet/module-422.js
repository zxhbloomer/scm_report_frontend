"use strict";
var i = require("./module-64.js")("iterator"), r = !1;
try {
    var a = 0, o = {
        next: function() {
            return {
                done: !!a++
            };
        },
        return: function() {
            r = !0;
        }
    };
    o[i] = function() {
        return this;
    };
    Array.from(o, function() {
        throw 2;
    });
} catch (t) {}
module.exports = function(t, e) {
    try {
        if (!e && !r) return !1;
    } catch (t) {
        return !1;
    }
    var n = !1;
    try {
        var a = {};
        a[i] = function() {
            return {
                next: function() {
                    return {
                        done: n = !0
                    };
                }
            };
        };
        t(a);
    } catch (t) {}
    return n;
};
