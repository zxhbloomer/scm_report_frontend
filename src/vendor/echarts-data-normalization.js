import * as i from "./zrender-util.js";
import r from "./zrender-env.js";
var a = i.each, o = i.isObject, s = i.isArray, l = "series\0";
function c(t) {
    return t instanceof Array ? t : null == t ? [] : [
        t
    ];
}
function u(t) {
    return o(t) && t.id && 0 === (t.id + "").indexOf("\0_ec_\0");
}
var A = 0;
function h(t, e) {
    return t && t.hasOwnProperty(e);
}
export const normalizeToArray = c;
export const defaultEmphasis = function(t, e, n) {
    if (t) {
        t[e] = t[e] || {};
        t.emphasis = t.emphasis || {};
        t.emphasis[e] = t.emphasis[e] || {};
        for(var i = 0, r = n.length; i < r; i++){
            var a = n[i];
            !t.emphasis[e].hasOwnProperty(a) && t[e].hasOwnProperty(a) && (t.emphasis[e][a] = t[e][a]);
        }
    }
};
export const TEXT_STYLE_OPTIONS = [
    "fontStyle",
    "fontWeight",
    "fontSize",
    "fontFamily",
    "rich",
    "tag",
    "color",
    "textBorderColor",
    "textBorderWidth",
    "width",
    "height",
    "lineHeight",
    "align",
    "verticalAlign",
    "baseline",
    "shadowColor",
    "shadowBlur",
    "shadowOffsetX",
    "shadowOffsetY",
    "textShadowColor",
    "textShadowBlur",
    "textShadowOffsetX",
    "textShadowOffsetY",
    "backgroundColor",
    "borderColor",
    "borderWidth",
    "borderRadius",
    "padding"
];
export const getDataItemValue = function(t) {
    return !o(t) || s(t) || t instanceof Date ? t : t.value;
};
export const isDataItemOption = function(t) {
    return o(t) && !(t instanceof Array);
};
export const mappingToExists = function(t, e) {
    e = (e || []).slice();
    var n = i.map(t || [], function(t, e) {
        return {
            exist: t
        };
    });
    return a(e, function(t, i) {
        if (o(t)) {
            for(var r = 0; r < n.length; r++)if (!n[r].option && null != t.id && n[r].exist.id === t.id + "") return n[r].option = t, void (e[i] = null);
            for(r = 0; r < n.length; r++){
                var a = n[r].exist;
                if (!(n[r].option || null != a.id && null != t.id || null == t.name || u(t) || u(a) || a.name !== t.name + "")) return n[r].option = t, void (e[i] = null);
            }
        }
    }), a(e, function(t, e) {
        if (o(t)) {
            for(var i = 0; i < n.length; i++){
                var r = n[i].exist;
                if (!n[i].option && !u(r) && null == t.id) {
                    n[i].option = t;
                    break;
                }
            }
            i >= n.length && n.push({
                option: t
            });
        }
    }), n;
};
export const makeIdAndName = function(t) {
    var e = i.createHashMap();
    a(t, function(t, n) {
        var i = t.exist;
        i && e.set(i.id, t);
    });
    a(t, function(t, n) {
        var r = t.option;
        i.assert(!r || null == r.id || !e.get(r.id) || e.get(r.id) === t, "id duplicates: " + (r && r.id));
        r && null != r.id && e.set(r.id, t);
        !t.keyInfo && (t.keyInfo = {});
    });
    a(t, function(t, n) {
        var i = t.exist, r = t.option, a = t.keyInfo;
        if (o(r)) {
            if (a.name = null != r.name ? r.name + "" : i ? i.name : l + n, i) a.id = i.id;
            else if (null != r.id) a.id = r.id + "";
            else {
                var s = 0;
                do {
                    a.id = "\0" + a.name + "\0" + s++;
                }while (e.get(a.id))
            }
            e.set(a.id, t);
        }
    });
};
export const isNameSpecified = function(t) {
    var e = t.name;
    return !(!e || !e.indexOf(l));
};
export const isIdInner = u;
export const compressBatches = function(t, e) {
    var n = {}, i = {};
    return r(t || [], n), r(e || [], i, n), [
        a(n),
        a(i)
    ];
    function r(t, e, n) {
        for(var i = 0, r = t.length; i < r; i++)for(var a = t[i].seriesId, o = c(t[i].dataIndex), s = n && n[a], l = 0, u = o.length; l < u; l++){
            var A = o[l];
            s && s[A] ? s[A] = null : (e[a] || (e[a] = {}))[A] = 1;
        }
    }
    function a(t, e) {
        var n = [];
        for(var i in t)if (t.hasOwnProperty(i) && null != t[i]) if (e) n.push(+i);
        else {
            var r = a(t[i], !0);
            r.length && n.push({
                seriesId: i,
                dataIndex: r
            });
        }
        return n;
    }
};
export const queryDataIndex = function(t, e) {
    return null != e.dataIndexInside ? e.dataIndexInside : null != e.dataIndex ? i.isArray(e.dataIndex) ? i.map(e.dataIndex, function(e) {
        return t.indexOfRawIndex(e);
    }) : t.indexOfRawIndex(e.dataIndex) : null != e.name ? i.isArray(e.name) ? i.map(e.name, function(e) {
        return t.indexOfName(e);
    }) : t.indexOfName(e.name) : void 0;
};
export const makeInner = function() {
    var t = "__\0ec_inner_" + A++ + "_" + Math.random().toFixed(5);
    return function(e) {
        return e[t] || (e[t] = {});
    };
};
export const parseFinder = function(t, e, n) {
    if (i.isString(e)) {
        var r = {};
        r[e + "Index"] = 0;
        e = r;
    }
    var o = n && n.defaultMainType;
    !o || h(e, o + "Index") || h(e, o + "Id") || h(e, o + "Name") || (e[o + "Index"] = 0);
    var s = {};
    return a(e, function(r, a) {
        r = e[a];
        if ("dataIndex" !== a && "dataIndexInside" !== a) {
            var o = a.match(/^(\w+)(Index|Id|Name)$/) || [], l = o[1], c = (o[2] || "").toLowerCase();
            if (!(!l || !c || null == r || "index" === c && "none" === r || n && n.includeMainTypes && i.indexOf(n.includeMainTypes, l) < 0)) {
                var u = {
                    mainType: l
                };
                "index" === c && "all" === r || (u[c] = r);
                var A = t.queryComponents(u);
                s[l + "Models"] = A;
                s[l + "Model"] = A[0];
            }
        } else s[a] = r;
    }), s;
};
export const setAttribute = function(t, e, n) {
    t.setAttribute ? t.setAttribute(e, n) : t[e] = n;
};
export const getAttribute = function(t, e) {
    return t.getAttribute ? t.getAttribute(e) : t[e];
};
export const getTooltipRenderMode = function(t) {
    return "auto" === t ? r.domSupported ? "html" : "richText" : t || "html";
};
export const groupData = function(t, e) {
    var n = i.createHashMap(), r = [];
    return i.each(t, function(t) {
        var i = e(t);
        (n.get(i) || (r.push(i), n.set(i, []))).push(t);
    }), {
        keys: r,
        buckets: n
    };
};
