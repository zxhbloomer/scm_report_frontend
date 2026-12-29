var i = require("./module-3.js"), r = i.createHashMap, a = i.each, o = i.isString, s = i.defaults, l = i.extend, c = i.isObject, u = i.clone, A = require("./module-47.js").normalizeToArray, h = require("./module-131.js"), d = h.guessOrdinal, f = h.BE_ORDINAL, p = require("./module-236.js"), g = require("./module-238.js").OTHER_DIMENSIONS, v = require("./module-502.js");
function m(t, e, n) {
    if (n || null != e.get(t)) {
        for(var i = 0; null != e.get(t + i);)i++;
        t += i;
    }
    return e.set(t, !0), t;
}
var y = function(t, e, n) {
    p.isInstance(e) || (e = p.seriesDataToSource(e));
    n = n || {};
    t = (t || []).slice();
    for(var i = (n.dimsDef || []).slice(), h = r(), y = r(), w = [], b = function(t, e, n, i) {
        var r = Math.max(t.dimensionsDetectCount || 1, e.length, n.length, i || 0);
        return a(e, function(t) {
            var e = t.dimsDef;
            e && (r = Math.max(r, e.length));
        }), r;
    }(e, t, i, n.dimCount), x = 0; x < b; x++){
        var B = i[x] = l({}, c(i[x]) ? i[x] : {
            name: i[x]
        }), C = B.name, _ = w[x] = new v;
        null != C && null == h.get(C) && (_.name = _.displayName = C, h.set(C, x));
        null != B.type && (_.type = B.type);
        null != B.displayName && (_.displayName = B.displayName);
    }
    var S = n.encodeDef;
    !S && n.encodeDefaulter && (S = n.encodeDefaulter(e, b));
    (S = r(S)).each(function(t, e) {
        if (1 === (t = A(t).slice()).length && !o(t[0]) && t[0] < 0) S.set(e, !1);
        else {
            var n = S.set(e, []);
            a(t, function(t, i) {
                o(t) && (t = h.get(t));
                null != t && t < b && (n[i] = t, I(w[t], e, i));
            });
        }
    });
    var k = 0;
    function I(t, e, n) {
        null != g.get(e) ? t.otherDims[e] = n : (t.coordDim = e, t.coordDimIndex = n, y.set(e, !0));
    }
    a(t, function(t, e) {
        var n, i, r;
        if (o(t)) n = t, t = {};
        else {
            n = t.name;
            var l = t.ordinalMeta;
            t.ordinalMeta = null;
            (t = u(t)).ordinalMeta = l;
            i = t.dimsDef;
            r = t.otherDims;
            t.name = t.coordDim = t.coordDimIndex = t.dimsDef = t.otherDims = null;
        }
        if (!1 !== (h = S.get(n))) {
            var h;
            if (!(h = A(h)).length) for(var d = 0; d < (i && i.length || 1); d++){
                for(; k < w.length && null != w[k].coordDim;)k++;
                k < w.length && h.push(k++);
            }
            a(h, function(e, a) {
                var o = w[e];
                if (I(s(o, t), n, a), null == o.name && i) {
                    var l = i[a];
                    !c(l) && (l = {
                        name: l
                    });
                    o.name = o.displayName = l.name;
                    o.defaultTooltip = l.defaultTooltip;
                }
                r && s(o.otherDims, r);
            });
        }
    });
    var L = n.generateCoord, M = n.generateCoordCount, T = null != M;
    M = L ? M || 1 : 0;
    for(var D = L || "value", F = 0; F < b; F++){
        null == (_ = w[F] = w[F] || new v).coordDim && (_.coordDim = m(D, y, T), _.coordDimIndex = 0, (!L || M <= 0) && (_.isExtraCoord = !0), M--);
        null == _.name && (_.name = m(_.coordDim, h));
        null != _.type || d(e, F, _.name) !== f.Must && (!_.isExtraCoord || null == _.otherDims.itemName && null == _.otherDims.seriesName) || (_.type = "ordinal");
    }
    return w;
};
module.exports = y;
