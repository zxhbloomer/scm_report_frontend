import i from './zrender-svg-defs.js';
import * as r from './zrender-util.js';
import a from './zrender-debug-logger.js';
import * as o from './zrender-color-util.js';

// SVG gradient definitions: register, update and mark linear/radial paint references.
function s(t, e) {
    i.call(this, t, e, [
        "linearGradient",
        "radialGradient"
    ], "__gradient_in_use__");
}
r.inherits(s, i);
s.prototype.addWithoutUpdate = function(t, e) {
    if (e && e.style) {
        var n = this;
        r.each([
            "fill",
            "stroke"
        ], function(i) {
            if (e.style[i] && ("linear" === e.style[i].type || "radial" === e.style[i].type)) {
                var r, a = e.style[i], o = n.getDefs(!0);
                a._dom ? (r = a._dom, o.contains(a._dom) || n.addDom(r)) : r = n.add(a);
                n.markUsed(e);
                var s = r.getAttribute("id");
                t.setAttribute(i, "url(#" + s + ")");
            }
        });
    }
};
s.prototype.add = function(t) {
    var e;
    if ("linear" === t.type) e = this.createElement("linearGradient");
    else {
        if ("radial" !== t.type) return a("Illegal gradient type."), null;
        e = this.createElement("radialGradient");
    }
    return t.id = t.id || this.nextId++, e.setAttribute("id", "zr" + this._zrId + "-gradient-" + t.id), this.updateDom(t, e), this.addDom(e), e;
};
s.prototype.update = function(t) {
    var e = this;
    i.prototype.update.call(this, t, function() {
        var n = t.type, i = t._dom.tagName;
        "linear" === n && "linearGradient" === i || "radial" === n && "radialGradient" === i ? e.updateDom(t, t._dom) : (e.removeDom(t), e.add(t));
    });
};
s.prototype.updateDom = function(t, e) {
    if ("linear" === t.type) e.setAttribute("x1", t.x), e.setAttribute("y1", t.y), e.setAttribute("x2", t.x2), e.setAttribute("y2", t.y2);
    else {
        if ("radial" !== t.type) return void a("Illegal gradient type.");
        e.setAttribute("cx", t.x);
        e.setAttribute("cy", t.y);
        e.setAttribute("r", t.r);
    }
    t.global ? e.setAttribute("gradientUnits", "userSpaceOnUse") : e.setAttribute("gradientUnits", "objectBoundingBox");
    e.innerHTML = "";
    for(var n = t.colorStops, i = 0, r = n.length; i < r; ++i){
        var s = this.createElement("stop");
        s.setAttribute("offset", 100 * n[i].offset + "%");
        var l = n[i].color;
        if (l.indexOf("rgba") > -1) {
            var c = o.parse(l)[3], u = o.toHex(l);
            s.setAttribute("stop-color", "#" + u);
            s.setAttribute("stop-opacity", c);
        } else s.setAttribute("stop-color", n[i].color);
        e.appendChild(s);
    }
    t._dom = e;
};
s.prototype.markUsed = function(t) {
    if (t.style) {
        var e = t.style.fill;
        e && e._dom && i.prototype.markUsed.call(this, e._dom);
        (e = t.style.stroke) && e._dom && i.prototype.markUsed.call(this, e._dom);
    }
};
var l = s;
export default l;
