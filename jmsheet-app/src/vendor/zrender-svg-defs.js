import { createElement } from './zrender-create-svg-element.js';
import * as zrUtil from './zrender-util.js';
import Path from './zrender-path.js';
import Image from './zrender-image.js';
import Text from './zrender-text.js';
import { path as svgPath, image as svgImage, text as svgText } from './zrender-svg-displayables.js';

// SVG definition manager shared by ECharts SVG painter plugins.
const r = zrUtil;
const i = createElement;
const a = Path;
const o = Image;
const s = Text;
const c = svgPath;
const u = svgImage;
const A = svgText;

function SVGDefs(t, e, n, i, r) {
    this._zrId = t;
    this._svgRoot = e;
    this._tagNames = "string" == typeof n ? [
        n
    ] : n;
    this._markLabel = i;
    this._domName = r || "_dom";
    this.nextId = 0;
}
SVGDefs.prototype.createElement = i;
SVGDefs.prototype.getDefs = function(t) {
    var e = this._svgRoot, n = this._svgRoot.getElementsByTagName("defs");
    return 0 === n.length ? t ? ((n = e.insertBefore(this.createElement("defs"), e.firstChild)).contains || (n.contains = function(t) {
        var e = n.children;
        if (!e) return !1;
        for(var i = e.length - 1; i >= 0; --i)if (e[i] === t) return !0;
        return !1;
    }), n) : null : n[0];
};
SVGDefs.prototype.update = function(t, e) {
    if (t) {
        var n = this.getDefs(!1);
        if (t[this._domName] && n.contains(t[this._domName])) "function" == typeof e && e(t);
        else {
            var i = this.add(t);
            i && (t[this._domName] = i);
        }
    }
};
SVGDefs.prototype.addDom = function(t) {
    this.getDefs(!0).appendChild(t);
};
SVGDefs.prototype.removeDom = function(t) {
    var e = this.getDefs(!1);
    e && t[this._domName] && (e.removeChild(t[this._domName]), t[this._domName] = null);
};
SVGDefs.prototype.getDoms = function() {
    var t = this.getDefs(!1);
    if (!t) return [];
    var e = [];
    return r.each(this._tagNames, function(n) {
        var i = t.getElementsByTagName(n);
        e = e.concat([].slice.call(i));
    }), e;
};
SVGDefs.prototype.markAllUnused = function() {
    var t = this.getDoms(), e = this;
    r.each(t, function(t) {
        t[e._markLabel] = "0";
    });
};
SVGDefs.prototype.markUsed = function(t) {
    t && (t[this._markLabel] = "1");
};
SVGDefs.prototype.removeUnused = function() {
    var t = this.getDefs(!1);
    if (t) {
        var e = this.getDoms(), n = this;
        r.each(e, function(e) {
            "1" !== e[n._markLabel] && t.removeChild(e);
        });
    }
};
SVGDefs.prototype.getSvgProxy = function(t) {
    return t instanceof a ? c : t instanceof o ? u : t instanceof s ? A : c;
};
SVGDefs.prototype.getTextSvgElement = function(t) {
    return t.__textSvgEl;
};
SVGDefs.prototype.getSvgElement = function(t) {
    return t.__svgEl;
};
var d = SVGDefs;
export default SVGDefs;
