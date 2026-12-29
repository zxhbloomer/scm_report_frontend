import a from "./echarts-extend-object.js";
function o(t, e) {
    return e.height + (e.displayValue && t.text.length > 0 ? e.fontSize + e.textMargin : 0) + e.marginTop + e.marginBottom;
}
function s(t, e, n) {
    if (n.displayValue && e < t) {
        if ("center" == n.textAlign) return Math.floor((t - e) / 2);
        if ("left" == n.textAlign) return 0;
        if ("right" == n.textAlign) return Math.floor(t - e);
    }
    return 0;
}
function l(t, e, n) {
    var i;
    if (n) i = n;
    else {
        if ("undefined" == typeof document) return 0;
        i = document.createElement("canvas").getContext("2d");
    }
    i.font = e.fontOptions + " " + e.fontSize + "px " + e.font;
    var r = i.measureText(t);
    return r ? r.width : 0;
}
export const getMaximumHeightOfEncodings = function(t) {
    for(var e = 0, n = 0; n < t.length; n++)t[n].height > e && (e = t[n].height);
    return e;
};
export const getEncodingHeight = o;
export const getBarcodePadding = s;
export const calculateEncodingAttributes = function(t, e, n) {
    for(var i = 0; i < t.length; i++){
        var r, c = t[i], u = (0, a)(e, c.options);
        r = u.displayValue ? l(c.text, u, n) : 0;
        var A = c.data.length * u.width;
        c.width = Math.ceil(Math.max(r, A));
        c.height = o(c, u);
        c.barcodePadding = s(r, A, u);
    }
};
export const getTotalWidthOfEncodings = function(t) {
    for(var e = 0, n = 0; n < t.length; n++)e += t[n].width;
    return e;
};
