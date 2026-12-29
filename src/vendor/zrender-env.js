var n = "object" == typeof wx && "function" == typeof wx.getSystemInfoSync ? {
    browser: {},
    os: {},
    node: !1,
    wxa: !0,
    canvasSupported: !0,
    svgSupported: !1,
    touchEventsSupported: !0,
    domSupported: !1
} : "undefined" == typeof document && "undefined" != typeof self ? {
    browser: {},
    os: {},
    node: !1,
    worker: !0,
    canvasSupported: !0,
    domSupported: !1
} : "undefined" == typeof navigator ? {
    browser: {},
    os: {},
    node: !0,
    worker: !1,
    canvasSupported: !0,
    svgSupported: !0,
    domSupported: !1
} : function(t) {
    var e = {}, n = {}, i = t.match(/Firefox\/([\d.]+)/), r = t.match(/MSIE\s([\d.]+)/) || t.match(/Trident\/.+?rv:(([\d.]+))/), a = t.match(/Edge\/([\d.]+)/), o = /micromessenger/i.test(t);
    i && (n.firefox = !0, n.version = i[1]);
    r && (n.ie = !0, n.version = r[1]);
    a && (n.edge = !0, n.version = a[1]);
    o && (n.weChat = !0);
    return {
        browser: n,
        os: e,
        node: !1,
        canvasSupported: !!document.createElement("canvas").getContext,
        svgSupported: "undefined" != typeof SVGRect,
        touchEventsSupported: "ontouchstart" in window && !n.ie && !n.edge,
        pointerEventsSupported: "onpointerdown" in window && (n.edge || n.ie && n.version >= 11),
        domSupported: "undefined" != typeof document
    };
}(navigator.userAgent);
export default n;
