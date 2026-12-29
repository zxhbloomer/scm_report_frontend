var i = require("./module-3.js"), r = require("./module-47.js"), a = require("./module-79.js"), o = i.each, s = i.clone, l = i.map, c = i.merge, u = /^(min|max)?(.+)$/;
function A(t) {
    this._api = t;
    this._timelineOptions = [];
    this._mediaList = [];
    this._mediaDefault;
    this._currentMediaIndices = [];
    this._optionBackup;
    this._newBaseOption;
}
function h(t, e, n) {
    var r, a, s = [], l = [], c = t.timeline;
    if (t.baseOption && (a = t.baseOption), (c || t.options) && (a = a || {}, s = (t.options || []).slice()), t.media) {
        a = a || {};
        var u = t.media;
        o(u, function(t) {
            t && t.option && (t.query ? l.push(t) : r || (r = t));
        });
    }
    return a || (a = t), a.timeline || (a.timeline = c), o([
        a
    ].concat(s).concat(i.map(l, function(t) {
        return t.option;
    })), function(t) {
        o(e, function(e) {
            e(t, n);
        });
    }), {
        baseOption: a,
        timelineOptions: s,
        mediaDefault: r,
        mediaList: l
    };
}
function d(t, e, n) {
    var r = {
        width: e,
        height: n,
        aspectratio: e / n
    }, a = !0;
    return i.each(t, function(t, e) {
        var n = e.match(u);
        if (n && n[1] && n[2]) {
            var i = n[1], o = n[2].toLowerCase();
            (function(t, e, n) {
                return "min" === n ? t >= e : "max" === n ? t <= e : t === e;
            })(r[o], t, i) || (a = !1);
        }
    }), a;
}
A.prototype = {
    constructor: A,
    setOption: function(t, e) {
        t && i.each(r.normalizeToArray(t.series), function(t) {
            t && t.data && i.isTypedArray(t.data) && i.setAsPrimitive(t.data);
        });
        t = s(t);
        var n, u, A = this._optionBackup, d = h.call(this, t, e, !A);
        this._newBaseOption = d.baseOption;
        A ? (n = A.baseOption, u = d.baseOption, o(u = u || {}, function(t, e) {
            if (null != t) {
                var i = n[e];
                if (a.hasClass(e)) {
                    t = r.normalizeToArray(t);
                    i = r.normalizeToArray(i);
                    var o = r.mappingToExists(i, t);
                    n[e] = l(o, function(t) {
                        return t.option && t.exist ? c(t.exist, t.option, !0) : t.exist || t.option;
                    });
                } else n[e] = c(i, t, !0);
            }
        }), d.timelineOptions.length && (A.timelineOptions = d.timelineOptions), d.mediaList.length && (A.mediaList = d.mediaList), d.mediaDefault && (A.mediaDefault = d.mediaDefault)) : this._optionBackup = d;
    },
    mountOption: function(t) {
        var e = this._optionBackup;
        return this._timelineOptions = l(e.timelineOptions, s), this._mediaList = l(e.mediaList, s), this._mediaDefault = s(e.mediaDefault), this._currentMediaIndices = [], s(t ? e.baseOption : this._newBaseOption);
    },
    getTimelineOption: function(t) {
        var e, n = this._timelineOptions;
        if (n.length) {
            var i = t.getComponent("timeline");
            i && (e = s(n[i.getCurrentIndex()], !0));
        }
        return e;
    },
    getMediaOption: function(t) {
        var e, n, i = this._api.getWidth(), r = this._api.getHeight(), a = this._mediaList, o = this._mediaDefault, c = [], u = [];
        if (!a.length && !o) return u;
        for(var A = 0, h = a.length; A < h; A++)d(a[A].query, i, r) && c.push(A);
        return !c.length && o && (c = [
            -1
        ]), c.length && (e = c, n = this._currentMediaIndices, e.join(",") !== n.join(",")) && (u = l(c, function(t) {
            return s(-1 === t ? o.option : a[t].option);
        })), this._currentMediaIndices = c, u;
    }
};
var f = A;
module.exports = f;
