import * as i from "./zrender-util.js";
function r() {
    var t = i.createCanvas();
    this.canvas = t;
    this.blurSize = 30;
    this.pointSize = 20;
    this.maxOpacity = 1;
    this.minOpacity = 0;
    this._gradientPixels = {};
}
r.prototype = {
    update: function(t, e, n, i, r, a) {
        var o = this._getBrush(), s = this._getGradient(t, r, "inRange"), l = this._getGradient(t, r, "outOfRange"), c = this.pointSize + this.blurSize, u = this.canvas, A = u.getContext("2d"), h = t.length;
        u.width = e;
        u.height = n;
        for(var d = 0; d < h; ++d){
            var f = t[d], p = f[0], g = f[1], v = i(f[2]);
            A.globalAlpha = v;
            A.drawImage(o, p - c, g - c);
        }
        if (!u.width || !u.height) return u;
        for(var m = A.getImageData(0, 0, u.width, u.height), y = m.data, w = 0, b = y.length, x = this.minOpacity, B = this.maxOpacity - x; w < b;){
            v = y[w + 3] / 256;
            var C = 4 * Math.floor(255 * v);
            if (v > 0) {
                var _ = a(v) ? s : l;
                v > 0 && (v = v * B + x);
                y[w++] = _[C];
                y[w++] = _[C + 1];
                y[w++] = _[C + 2];
                y[w++] = _[C + 3] * v * 256;
            } else w += 4;
        }
        return A.putImageData(m, 0, 0), u;
    },
    _getBrush: function() {
        var t = this._brushCanvas || (this._brushCanvas = i.createCanvas()), e = this.pointSize + this.blurSize, n = 2 * e;
        t.width = n;
        t.height = n;
        var r = t.getContext("2d");
        return r.clearRect(0, 0, n, n), r.shadowOffsetX = n, r.shadowBlur = this.blurSize, r.shadowColor = "#000", r.beginPath(), r.arc(-e, e, this.pointSize, 0, 2 * Math.PI, !0), r.closePath(), r.fill(), t;
    },
    _getGradient: function(t, e, n) {
        for(var i = this._gradientPixels, r = i[n] || (i[n] = new Uint8ClampedArray(1024)), a = [
            0,
            0,
            0,
            0
        ], o = 0, s = 0; s < 256; s++)e[n](s / 255, !0, a), r[o++] = a[0], r[o++] = a[1], r[o++] = a[2], r[o++] = a[3];
        return r;
    }
};
var a = r;
export default a;
