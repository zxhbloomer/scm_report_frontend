import i from './zrender-svg-defs.js';
import * as util from './zrender-util.js';

// SVG shadow filter definitions and reuse marking.
function r(t, e) {
    i.call(this, t, e, [
        "filter"
    ], "__filter_in_use__", "_shadowDom");
}
function a(t) {
    return t && (t.shadowBlur || t.shadowOffsetX || t.shadowOffsetY || t.textShadowBlur || t.textShadowOffsetX || t.textShadowOffsetY);
}
util.inherits(r, i);
r.prototype.addWithoutUpdate = function(t, e) {
    if (e && a(e.style)) {
        var n;
        if (e._shadowDom) n = e._shadowDom, this.getDefs(!0).contains(e._shadowDom) || this.addDom(n);
        else n = this.add(e);
        this.markUsed(e);
        var i = n.getAttribute("id");
        t.style.filter = "url(#" + i + ")";
    }
};
r.prototype.add = function(t) {
    var e = this.createElement("filter");
    return t._shadowDomId = t._shadowDomId || this.nextId++, e.setAttribute("id", "zr" + this._zrId + "-shadow-" + t._shadowDomId), this.updateDom(t, e), this.addDom(e), e;
};
r.prototype.update = function(t, e) {
    if (a(e.style)) {
        var n = this;
        i.prototype.update.call(this, e, function() {
            n.updateDom(e, e._shadowDom);
        });
    } else this.remove(t, e);
};
r.prototype.remove = function(t, e) {
    null != e._shadowDomId && (this.removeDom(t), t.style.filter = "");
};
r.prototype.updateDom = function(t, e) {
    var n = e.getElementsByTagName("feDropShadow");
    n = 0 === n.length ? this.createElement("feDropShadow") : n[0];
    var i, r, a, o, s = t.style, l = t.scale && t.scale[0] || 1, c = t.scale && t.scale[1] || 1;
    if (s.shadowBlur || s.shadowOffsetX || s.shadowOffsetY) i = s.shadowOffsetX || 0, r = s.shadowOffsetY || 0, a = s.shadowBlur, o = s.shadowColor;
    else {
        if (!s.textShadowBlur) return void this.removeDom(e, s);
        i = s.textShadowOffsetX || 0;
        r = s.textShadowOffsetY || 0;
        a = s.textShadowBlur;
        o = s.textShadowColor;
    }
    n.setAttribute("dx", i / l);
    n.setAttribute("dy", r / c);
    n.setAttribute("flood-color", o);
    var u = a / 2 / l + " " + a / 2 / c;
    n.setAttribute("stdDeviation", u);
    e.setAttribute("x", "-100%");
    e.setAttribute("y", "-100%");
    e.setAttribute("width", Math.ceil(a / 2 * 200) + "%");
    e.setAttribute("height", Math.ceil(a / 2 * 200) + "%");
    e.appendChild(n);
    t._shadowDom = e;
};
r.prototype.markUsed = function(t) {
    t._shadowDom && i.prototype.markUsed.call(this, t._shadowDom);
};
var o = r;
export default o;
