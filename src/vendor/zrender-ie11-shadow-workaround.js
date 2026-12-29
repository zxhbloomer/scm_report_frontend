import i from "../vendor/zrender-env.js";
var r = [
    [
        "shadowBlur",
        0
    ],
    [
        "shadowColor",
        "#000"
    ],
    [
        "shadowOffsetX",
        0
    ],
    [
        "shadowOffsetY",
        0
    ]
];
var exported = function(t) {
    return i.browser.ie && i.browser.version >= 11 ? function() {
        var e, n = this.__clipPaths, i = this.style;
        if (n) for(var a = 0; a < n.length; a++){
            var o = n[a], s = o && o.shape, l = o && o.type;
            if (s && ("sector" === l && s.startAngle === s.endAngle || "rect" === l && (!s.width || !s.height))) {
                for(var c = 0; c < r.length; c++)r[c][2] = i[r[c][0]], i[r[c][0]] = r[c][1];
                e = !0;
                break;
            }
        }
        if (t.apply(this, arguments), e) for(c = 0; c < r.length; c++)i[r[c][0]] = r[c][2];
    } : t;
};

export default exported;
