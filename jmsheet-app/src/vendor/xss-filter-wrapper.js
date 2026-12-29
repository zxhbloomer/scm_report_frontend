import cssEntry from "./xss-css-filter-entry.js";
import * as r from "./xss-filter-xss.js";
import * as a from "./xss-html-tag-parser.js";
import l from "./xss-array-string-utils.js";
var i = cssEntry.FilterCSS, o = a.parseTag, s = a.parseAttr;
function c(t) {
    return null == t;
}
function u(t) {
    (t = function(t) {
        var e = {};
        for(var n in t)e[n] = t[n];
        return e;
    }(t || {})).stripIgnoreTag && (t.onIgnoreTag && console.error('Notes: cannot use these two options "stripIgnoreTag" and "onIgnoreTag" at the same time'), t.onIgnoreTag = r.onIgnoreTagStripAll);
    t.whiteList || t.allowList ? t.whiteList = function(t) {
        var e = {};
        for(var n in t)Array.isArray(t[n]) ? e[n.toLowerCase()] = t[n].map(function(t) {
            return t.toLowerCase();
        }) : e[n.toLowerCase()] = t[n];
        return e;
    }(t.whiteList || t.allowList) : t.whiteList = r.whiteList;
    this.attributeWrapSign = !0 === t.singleQuotedAttributeValue ? "'" : r.attributeWrapSign;
    t.onTag = t.onTag || r.onTag;
    t.onTagAttr = t.onTagAttr || r.onTagAttr;
    t.onIgnoreTag = t.onIgnoreTag || r.onIgnoreTag;
    t.onIgnoreTagAttr = t.onIgnoreTagAttr || r.onIgnoreTagAttr;
    t.safeAttrValue = t.safeAttrValue || r.safeAttrValue;
    t.escapeHtml = t.escapeHtml || r.escapeHtml;
    this.options = t;
    !1 === t.css ? this.cssFilter = !1 : (t.css = t.css || {}, this.cssFilter = new i(t.css));
}
u.prototype.process = function(t) {
    if (!(t = (t = t || "").toString())) return "";
    var e = this, n = e.options, i = n.whiteList, a = n.onTag, u = n.onIgnoreTag, A = n.onTagAttr, h = n.onIgnoreTagAttr, d = n.safeAttrValue, f = n.escapeHtml, p = e.attributeWrapSign, g = e.cssFilter;
    n.stripBlankChar && (t = r.stripBlankChar(t));
    n.allowCommentTag || (t = r.stripCommentTag(t));
    var v = !1;
    n.stripIgnoreTagBody && (v = r.StripTagBody(n.stripIgnoreTagBody, u), u = v.onIgnoreTag);
    var m = o(t, function(t, e, n, r, o) {
        var v = {
            sourcePosition: t,
            position: e,
            isClosing: o,
            isWhite: Object.prototype.hasOwnProperty.call(i, n)
        }, m = a(n, r, v);
        if (!c(m)) return m;
        if (v.isWhite) {
            if (v.isClosing) return "</" + n + ">";
            var y = function(t) {
                var e = l.spaceIndex(t);
                if (-1 === e) return {
                    html: "",
                    closing: "/" === t[t.length - 2]
                };
                var n = "/" === (t = l.trim(t.slice(e + 1, -1)))[t.length - 1];
                return n && (t = l.trim(t.slice(0, -1))), {
                    html: t,
                    closing: n
                };
            }(r), w = i[n], b = s(y.html, function(t, e) {
                var i = -1 !== l.indexOf(w, t), r = A(n, t, e, i);
                return c(r) ? i ? (e = d(n, t, e, g)) ? t + "=" + p + e + p : t : c(r = h(n, t, e, i)) ? void 0 : r : r;
            });
            return r = "<" + n, b && (r += " " + b), y.closing && (r += " /"), r += ">";
        }
        return c(m = u(n, r, v)) ? f(r) : m;
    }, f);
    return v && (m = v.remove(m)), m;
};
export default u;
