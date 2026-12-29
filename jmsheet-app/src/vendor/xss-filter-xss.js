import cssFilterEntry from "./xss-css-filter-entry.js";
import a from "./xss-array-string-utils.js";
var i = cssFilterEntry.FilterCSS, r = cssFilterEntry.getDefaultWhiteList;
function o() {
    return {
        a: [
            "target",
            "href",
            "title"
        ],
        abbr: [
            "title"
        ],
        address: [],
        area: [
            "shape",
            "coords",
            "href",
            "alt"
        ],
        article: [],
        aside: [],
        audio: [
            "autoplay",
            "controls",
            "crossorigin",
            "loop",
            "muted",
            "preload",
            "src"
        ],
        b: [],
        bdi: [
            "dir"
        ],
        bdo: [
            "dir"
        ],
        big: [],
        blockquote: [
            "cite"
        ],
        br: [],
        caption: [],
        center: [],
        cite: [],
        code: [],
        col: [
            "align",
            "valign",
            "span",
            "width"
        ],
        colgroup: [
            "align",
            "valign",
            "span",
            "width"
        ],
        dd: [],
        del: [
            "datetime"
        ],
        details: [
            "open"
        ],
        div: [],
        dl: [],
        dt: [],
        em: [],
        figcaption: [],
        figure: [],
        font: [
            "color",
            "size",
            "face"
        ],
        footer: [],
        h1: [],
        h2: [],
        h3: [],
        h4: [],
        h5: [],
        h6: [],
        header: [],
        hr: [],
        i: [],
        img: [
            "src",
            "alt",
            "title",
            "width",
            "height",
            "loading"
        ],
        ins: [
            "datetime"
        ],
        kbd: [],
        li: [],
        mark: [],
        nav: [],
        ol: [],
        p: [],
        pre: [],
        s: [],
        section: [],
        small: [],
        span: [],
        sub: [],
        summary: [],
        sup: [],
        strong: [],
        strike: [],
        table: [
            "width",
            "border",
            "align",
            "valign"
        ],
        tbody: [
            "align",
            "valign"
        ],
        td: [
            "width",
            "rowspan",
            "colspan",
            "align",
            "valign"
        ],
        tfoot: [
            "align",
            "valign"
        ],
        th: [
            "width",
            "rowspan",
            "colspan",
            "align",
            "valign"
        ],
        thead: [
            "align",
            "valign"
        ],
        tr: [
            "rowspan",
            "align",
            "valign"
        ],
        tt: [],
        u: [],
        ul: [],
        video: [
            "autoplay",
            "controls",
            "crossorigin",
            "loop",
            "muted",
            "playsinline",
            "poster",
            "preload",
            "src",
            "height",
            "width"
        ]
    };
}
var s = new i;
function l(t) {
    return t.replace(c, "&lt;").replace(u, "&gt;");
}
var c = /</g, u = />/g, A = /"/g, h = /&quot;/g, d = /&#([a-zA-Z0-9]*);?/gim, f = /&colon;?/gim, p = /&newline;?/gim, g = /((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi, v = /e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi, m = /u\s*r\s*l\s*\(.*/gi;
function y(t) {
    return t.replace(A, "&quot;");
}
function w(t) {
    return t.replace(h, '"');
}
function b(t) {
    return t.replace(d, function(t, e) {
        return "x" === e[0] || "X" === e[0] ? String.fromCharCode(parseInt(e.substr(1), 16)) : String.fromCharCode(parseInt(e, 10));
    });
}
function x(t) {
    return t.replace(f, ":").replace(p, " ");
}
function B(t) {
    for(var e = "", n = 0, i = t.length; n < i; n++)e += t.charCodeAt(n) < 32 ? " " : t.charAt(n);
    return a.trim(e);
}
function C(t) {
    return t = B(t = x(t = b(t = w(t))));
}
function _(t) {
    return t = l(t = y(t));
}
export const whiteList = {
    a: [
        "target",
        "href",
        "title"
    ],
    abbr: [
        "title"
    ],
    address: [],
    area: [
        "shape",
        "coords",
        "href",
        "alt"
    ],
    article: [],
    aside: [],
    audio: [
        "autoplay",
        "controls",
        "crossorigin",
        "loop",
        "muted",
        "preload",
        "src"
    ],
    b: [],
    bdi: [
        "dir"
    ],
    bdo: [
        "dir"
    ],
    big: [],
    blockquote: [
        "cite"
    ],
    br: [],
    caption: [],
    center: [],
    cite: [],
    code: [],
    col: [
        "align",
        "valign",
        "span",
        "width"
    ],
    colgroup: [
        "align",
        "valign",
        "span",
        "width"
    ],
    dd: [],
    del: [
        "datetime"
    ],
    details: [
        "open"
    ],
    div: [],
    dl: [],
    dt: [],
    em: [],
    figcaption: [],
    figure: [],
    font: [
        "color",
        "size",
        "face"
    ],
    footer: [],
    h1: [],
    h2: [],
    h3: [],
    h4: [],
    h5: [],
    h6: [],
    header: [],
    hr: [],
    i: [],
    img: [
        "src",
        "alt",
        "title",
        "width",
        "height",
        "loading"
    ],
    ins: [
        "datetime"
    ],
    kbd: [],
    li: [],
    mark: [],
    nav: [],
    ol: [],
    p: [],
    pre: [],
    s: [],
    section: [],
    small: [],
    span: [],
    sub: [],
    summary: [],
    sup: [],
    strong: [],
    strike: [],
    table: [
        "width",
        "border",
        "align",
        "valign"
    ],
    tbody: [
        "align",
        "valign"
    ],
    td: [
        "width",
        "rowspan",
        "colspan",
        "align",
        "valign"
    ],
    tfoot: [
        "align",
        "valign"
    ],
    th: [
        "width",
        "rowspan",
        "colspan",
        "align",
        "valign"
    ],
    thead: [
        "align",
        "valign"
    ],
    tr: [
        "rowspan",
        "align",
        "valign"
    ],
    tt: [],
    u: [],
    ul: [],
    video: [
        "autoplay",
        "controls",
        "crossorigin",
        "loop",
        "muted",
        "playsinline",
        "poster",
        "preload",
        "src",
        "height",
        "width"
    ]
};
export const getDefaultWhiteList = o;
export const onTag = function(t, e, n) {};
export const onIgnoreTag = function(t, e, n) {};
export const onTagAttr = function(t, e, n) {};
export const onIgnoreTagAttr = function(t, e, n) {};
export const safeAttrValue = function(t, e, n, i) {
    if (n = C(n), "href" === e || "src" === e) {
        if ("#" === (n = a.trim(n))) return "#";
        if ("http://" !== n.substr(0, 7) && "https://" !== n.substr(0, 8) && "mailto:" !== n.substr(0, 7) && "tel:" !== n.substr(0, 4) && "data:image/" !== n.substr(0, 11) && "ftp://" !== n.substr(0, 6) && "./" !== n.substr(0, 2) && "../" !== n.substr(0, 3) && "#" !== n[0] && "/" !== n[0]) return "";
    } else if ("background" === e) {
        if (g.lastIndex = 0, g.test(n)) return "";
    } else if ("style" === e) {
        if (v.lastIndex = 0, v.test(n)) return "";
        if (m.lastIndex = 0, m.test(n) && (g.lastIndex = 0, g.test(n))) return "";
        !1 !== i && (n = (i = i || s).process(n));
    }
    return n = _(n);
};
export const escapeHtml = l;
export const escapeQuote = y;
export const unescapeQuote = w;
export const escapeHtmlEntities = b;
export const escapeDangerHtml5Entities = x;
export const clearNonPrintableCharacter = B;
export const friendlyAttrValue = C;
export const escapeAttrValue = _;
export const onIgnoreTagStripAll = function() {
    return "";
};
export const StripTagBody = function(t, e) {
    "function" != typeof e && (e = function() {});
    var n = !Array.isArray(t), i = [], r = !1;
    return {
        onIgnoreTag: function(o, s, l) {
            if (function(e) {
                return !!n || -1 !== a.indexOf(t, e);
            }(o)) {
                if (l.isClosing) {
                    var c = "[/removed]", u = l.position + 10;
                    return i.push([
                        !1 !== r ? r : l.position,
                        u
                    ]), r = !1, c;
                }
                return r || (r = l.position), "[removed]";
            }
            return e(o, s, l);
        },
        remove: function(t) {
            var e = "", n = 0;
            return a.forEach(i, function(i) {
                e += t.slice(n, i[0]);
                n = i[1];
            }), e += t.slice(n);
        }
    };
};
export const stripCommentTag = function(t) {
    for(var e = "", n = 0; n < t.length;){
        var i = t.indexOf("\x3c!--", n);
        if (-1 === i) {
            e += t.slice(n);
            break;
        }
        e += t.slice(n, i);
        var r = t.indexOf("--\x3e", i);
        if (-1 === r) break;
        n = r + 3;
    }
    return e;
};
export const stripBlankChar = function(t) {
    var e = t.split("");
    return (e = e.filter(function(t) {
        var e = t.charCodeAt(0);
        return 127 !== e && (!(e <= 31) || 10 === e || 13 === e);
    })).join("");
};
export const attributeWrapSign = '"';
export const cssFilter = s;
export const getDefaultCSSWhiteList = r;
