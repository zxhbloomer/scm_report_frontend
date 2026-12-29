var i = require("./module-533.js"), r = require("./module-3.js"), a = require("./module-532.js"), o = require("./module-65.js");
function s(t, e, n) {
    a.call(this, t, e, n);
    this._lastFrame = 0;
    this._lastFramePercent = 0;
}
var l = s.prototype;
l.createLine = function(t, e, n) {
    return new i(t, e, n);
};
l.updateAnimationPoints = function(t, e) {
    this._points = e;
    for(var n = [
        0
    ], i = 0, r = 1; r < e.length; r++){
        var a = e[r - 1], s = e[r];
        i += o.dist(a, s);
        n.push(i);
    }
    if (0 !== i) {
        for(r = 0; r < n.length; r++)n[r] /= i;
        this._offsets = n;
        this._length = i;
    }
};
l.getLineLength = function(t) {
    return this._length;
};
l.updateSymbolPosition = function(t) {
    var e = t.__t, n = this._points, i = this._offsets, r = n.length;
    if (i) {
        var a = this._lastFrame;
        if (e < this._lastFramePercent) {
            for(s = Math.min(a + 1, r - 1); s >= 0 && !(i[s] <= e); s--);
            s = Math.min(s, r - 2);
        } else {
            for(var s = a; s < r && !(i[s] > e); s++);
            s = Math.min(s - 1, r - 2);
        }
        o.lerp(t.position, n[s], n[s + 1], (e - i[s]) / (i[s + 1] - i[s]));
        var l = n[s + 1][0] - n[s][0], c = n[s + 1][1] - n[s][1];
        t.rotation = -Math.atan2(c, l) - Math.PI / 2;
        this._lastFrame = s;
        this._lastFramePercent = e;
        t.ignore = !1;
    }
};
r.inherits(s, a);
var c = s;
module.exports = c;
