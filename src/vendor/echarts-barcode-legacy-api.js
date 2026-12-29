import * as i from "./echarts-barcode-exports.js";
import * as r from "./echarts-extend-object.js";
import * as a from "./echarts-flatten-text-items.js";
import * as o from "./echarts-text-margin-fallback.js";
import * as s from "./echarts-barcode-render-facade.js";
import * as l from "./echarts-layout-option-parse.js";
import * as c from "./echarts-barcode-error-wrapper.js";
import * as u from "./echarts-barcode-exceptions.js";
import * as A from "./echarts-text-layout-defaults.js";
var d = function() {}, f = function(t, e, n) {
    var i = new d;
    if (void 0 === t) throw Error("No element to render on was provided.");
    return i._renderProperties = (0, s.default)(t), i._encodings = [], i._options = A.default, i._errorHandler = new c.default(i), void 0 !== e && ((n = n || {}).format || (n.format = m()), i.options(n)[n.format](e, n).render()), i;
};
for(var p in f.getModule = function(t) {
    return i.default[t];
}, i.default)i.default.hasOwnProperty(p) && g(i.default, p);
function g(t, e) {
    d.prototype[e] = d.prototype[e.toUpperCase()] = d.prototype[e.toLowerCase()] = function(n, i) {
        var a = this;
        return a._errorHandler.wrapBarcodeCall(function() {
            i.text = void 0 === i.text ? void 0 : "" + i.text;
            var o = (0, r.default)(a._options, i);
            o = (0, l.default)(o);
            var s = t[e], c = v(n, s, o);
            return a._encodings.push(c), a;
        });
    };
}
function v(t, e, n) {
    var i = new e(t = "" + t, n);
    if (!i.valid()) throw new u.InvalidInputException(i.constructor.name, t);
    var o = i.encode();
    o = (0, a.default)(o);
    for(var s = 0; s < o.length; s++)o[s].options = (0, r.default)(n, o[s].options);
    return o;
}
function m() {
    return i.default.CODE128 ? "CODE128" : Object.keys(i.default)[0];
}
function y(t, e, n) {
    e = (0, a.default)(e);
    for(var i = 0; i < e.length; i++)e[i].options = (0, r.default)(n, e[i].options), (0, o.default)(e[i].options);
    (0, o.default)(n);
    new (0, t.renderer)(t.element, e, n).render();
    t.afterRender && t.afterRender();
}
d.prototype.options = function(t) {
    return this._options = (0, r.default)(this._options, t), this;
};
d.prototype.blank = function(t) {
    var e = new Array(t + 1).join("0");
    return this._encodings.push({
        data: e
    }), this;
};
d.prototype.init = function() {
    var t;
    if (this._renderProperties) for(var e in Array.isArray(this._renderProperties) || (this._renderProperties = [
        this._renderProperties
    ]), this._renderProperties){
        t = this._renderProperties[e];
        var n = (0, r.default)(this._options, t.options);
        "auto" == n.format && (n.format = m());
        this._errorHandler.wrapBarcodeCall(function() {
            var e = v(n.value, i.default[n.format.toUpperCase()], n);
            y(t, e, n);
        });
    }
};
d.prototype.render = function() {
    if (!this._renderProperties) throw new u.NoElementException;
    if (Array.isArray(this._renderProperties)) for(var t = 0; t < this._renderProperties.length; t++)y(this._renderProperties[t], this._encodings, this._options);
    else y(this._renderProperties, this._encodings, this._options);
    return this;
};
d.prototype._defaults = A.default;
"undefined" != typeof window && (window.JsBarcode = f);
"undefined" != typeof jQuery && (jQuery.fn.JsBarcode = function(t, e) {
    var n = [];
    return jQuery(this).each(function() {
        n.push(this);
    }), f(n, t, e);
});
export default f;
