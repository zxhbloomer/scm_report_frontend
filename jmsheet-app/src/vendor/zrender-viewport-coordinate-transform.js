import i from "./zrender-env.js";
import * as dep1008 from "./zrender-pointer-transformer.js";
var r = dep1008.buildTransformer, a = "___zrEVENTSAVED", o = [];
function s(t, e, n, o, s) {
    if (e.getBoundingClientRect && i.domSupported && !l(e)) {
        var c = e[a] || (e[a] = {}), u = function(t, e) {
            var n = e.markers;
            if (n) return n;
            n = e.markers = [];
            for(var i = [
                "left",
                "right"
            ], r = [
                "top",
                "bottom"
            ], a = 0; a < 4; a++){
                var o = document.createElement("div"), s = a % 2, l = (a >> 1) % 2;
                o.style.cssText = [
                    "position: absolute",
                    "visibility: hidden",
                    "padding: 0",
                    "margin: 0",
                    "border-width: 0",
                    "user-select: none",
                    "width:0",
                    "height:0",
                    i[s] + ":0",
                    r[l] + ":0",
                    i[1 - s] + ":auto",
                    r[1 - l] + ":auto",
                    ""
                ].join("!important;");
                t.appendChild(o);
                n.push(o);
            }
            return n;
        }(e, c), A = function(t, e, n) {
            for(var i = n ? "invTrans" : "trans", a = e[i], o = e.srcCoords, s = !0, l = [], c = [], u = 0; u < 4; u++){
                var A = t[u].getBoundingClientRect(), h = 2 * u, d = A.left, f = A.top;
                l.push(d, f);
                s = s && o && d === o[h] && f === o[h + 1];
                c.push(t[u].offsetLeft, t[u].offsetTop);
            }
            return s && a ? a : (e.srcCoords = l, e[i] = n ? r(c, l) : r(l, c));
        }(u, c, s);
        if (A) return A(t, n, o), !0;
    }
    return !1;
}
function l(t) {
    return "CANVAS" === t.nodeName.toUpperCase();
}
export const transformLocalCoord = function(t, e, n, i, r) {
    return s(o, e, i, r, !0) && s(t, n, o[0], o[1]);
};
export const transformCoordWithViewport = s;
export const isCanvasEl = l;
