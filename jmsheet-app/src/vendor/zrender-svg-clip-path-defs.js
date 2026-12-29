import i from './zrender-svg-defs.js';
import * as r from './zrender-util.js';
import * as a from './zrender-matrix2.js';

// SVG clipPath definitions for shape and text DOM elements.
function o(t, e) {
    i.call(this, t, e, "clipPath", "__clippath_in_use__");
}
r.inherits(o, i);
o.prototype.update = function(t) {
    var e = this.getSvgElement(t);
    e && this.updateDom(e, t.__clipPaths, !1);
    var n = this.getTextSvgElement(t);
    n && this.updateDom(n, t.__clipPaths, !0);
    this.markUsed(t);
};
o.prototype.updateDom = function(t, e, n) {
    if (e && e.length > 0) {
        var i, r, o = this.getDefs(!0), s = e[0], l = n ? "_textDom" : "_dom";
        s[l] ? (r = s[l].getAttribute("id"), i = s[l], o.contains(i) || o.appendChild(i)) : (r = "zr" + this._zrId + "-clip-" + this.nextId, ++this.nextId, (i = this.createElement("clipPath")).setAttribute("id", r), o.appendChild(i), s[l] = i);
        var c = this.getSvgProxy(s);
        if (s.transform && s.parent.invTransform && !n) {
            var u = Array.prototype.slice.call(s.transform);
            a.mul(s.transform, s.parent.invTransform, s.transform);
            c.brush(s);
            s.transform = u;
        } else c.brush(s);
        var A = this.getSvgElement(s);
        i.innerHTML = "";
        i.appendChild(A.cloneNode());
        t.setAttribute("clip-path", "url(#" + r + ")");
        e.length > 1 && this.updateDom(i, e.slice(1), n);
    } else t && t.setAttribute("clip-path", "none");
};
o.prototype.markUsed = function(t) {
    var e = this;
    t.__clipPaths && r.each(t.__clipPaths, function(t) {
        t._dom && i.prototype.markUsed.call(e, t._dom);
        t._textDom && i.prototype.markUsed.call(e, t._textDom);
    });
};
var s = o;
export default s;
