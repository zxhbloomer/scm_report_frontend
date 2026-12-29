import * as i from "./echarts-data-normalization.js";
var r = i.makeInner, a = i.normalizeToArray, o = r();
var s = {
    clearColorPalette: function() {
        o(this).colorIdx = 0;
        o(this).colorNameMap = {};
    },
    getColorFromPalette: function(t, e, n) {
        var i = o(e = e || this), r = i.colorIdx || 0, s = i.colorNameMap = i.colorNameMap || {};
        if (s.hasOwnProperty(t)) return s[t];
        var l = a(this.get("color", !0)), c = this.get("colorLayer", !0), u = null != n && c ? function(t, e) {
            for(var n = t.length, i = 0; i < n; i++)if (t[i].length > e) return t[i];
            return t[n - 1];
        }(c, n) : l;
        if ((u = u || l) && u.length) {
            var A = u[r];
            return t && (s[t] = A), i.colorIdx = (r + 1) % u.length, A;
        }
    }
};
export default s;
