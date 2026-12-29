import * as r from "./echarts-barcode-dom-options.js";
import * as a from "./echarts-barcode-layout-dispatcher.js";
import * as o from "./echarts-barcode-exceptions.js";
var i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
    return typeof t;
} : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
};
function l(t) {
    if ("string" == typeof t) return function(t) {
        var e = document.querySelectorAll(t);
        if (0 === e.length) return;
        for(var n = [], i = 0; i < e.length; i++)n.push(l(e[i]));
        return n;
    }(t);
    if (Array.isArray(t)) {
        for(var e = [], n = 0; n < t.length; n++)e.push(l(t[n]));
        return e;
    }
    if ("undefined" != typeof HTMLCanvasElement && t instanceof HTMLImageElement) return s = t, {
        element: c = document.createElement("canvas"),
        options: (0, r.default)(s),
        renderer: a.default.CanvasRenderer,
        afterRender: function() {
            s.setAttribute("src", c.toDataURL());
        }
    };
    if (t && t.nodeName && "svg" === t.nodeName.toLowerCase() || "undefined" != typeof SVGElement && t instanceof SVGElement) return {
        element: t,
        options: (0, r.default)(t),
        renderer: a.default.SVGRenderer
    };
    if ("undefined" != typeof HTMLCanvasElement && t instanceof HTMLCanvasElement) return {
        element: t,
        options: (0, r.default)(t),
        renderer: a.default.CanvasRenderer
    };
    if (t && t.getContext) return {
        element: t,
        renderer: a.default.CanvasRenderer
    };
    if (t && "object" === (void 0 === t ? "undefined" : i(t)) && !t.nodeName) return {
        element: t,
        renderer: a.default.ObjectRenderer
    };
    throw new o.InvalidElementException;
    var s, c;
}
export default l;
