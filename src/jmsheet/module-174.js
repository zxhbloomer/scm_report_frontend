require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = (i.isTypedArray, i.extend), a = (i.assert, i.each), o = i.isObject, s = require("./module-47.js"), l = s.getDataItemValue, c = s.isDataItemOption, u = require("./module-38.js").parseDate, A = require("./module-236.js"), h = require("./module-237.js"), d = h.SOURCE_FORMAT_TYPED_ARRAY, f = h.SOURCE_FORMAT_ARRAY_ROWS, p = h.SOURCE_FORMAT_ORIGINAL, g = h.SOURCE_FORMAT_OBJECT_ROWS;
function v(t, e) {
    A.isInstance(t) || (t = A.seriesDataToSource(t));
    this._source = t;
    var n = this._data = t.data, i = t.sourceFormat;
    i === d && (this._offset = 0, this._dimSize = e, this._data = n);
    var a = y[i === f ? i + "_" + t.seriesLayoutBy : i];
    r(this, a);
}
var m = v.prototype;
m.pure = !1;
m.persistent = !0;
m.getSource = function() {
    return this._source;
};
var y = {
    arrayRows_column: {
        pure: !0,
        count: function() {
            return Math.max(0, this._data.length - this._source.startIndex);
        },
        getItem: function(t) {
            return this._data[t + this._source.startIndex];
        },
        appendData: x
    },
    arrayRows_row: {
        pure: !0,
        count: function() {
            var t = this._data[0];
            return t ? Math.max(0, t.length - this._source.startIndex) : 0;
        },
        getItem: function(t) {
            t += this._source.startIndex;
            for(var e = [], n = this._data, i = 0; i < n.length; i++){
                var r = n[i];
                e.push(r ? r[t] : null);
            }
            return e;
        },
        appendData: function() {
            throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
        }
    },
    objectRows: {
        pure: !0,
        count: w,
        getItem: b,
        appendData: x
    },
    keyedColumns: {
        pure: !0,
        count: function() {
            var t = this._source.dimensionsDefine[0].name, e = this._data[t];
            return e ? e.length : 0;
        },
        getItem: function(t) {
            for(var e = [], n = this._source.dimensionsDefine, i = 0; i < n.length; i++){
                var r = this._data[n[i].name];
                e.push(r ? r[t] : null);
            }
            return e;
        },
        appendData: function(t) {
            var e = this._data;
            a(t, function(t, n) {
                for(var i = e[n] || (e[n] = []), r = 0; r < (t || []).length; r++)i.push(t[r]);
            });
        }
    },
    original: {
        count: w,
        getItem: b,
        appendData: x
    },
    typedArray: {
        persistent: !1,
        pure: !0,
        count: function() {
            return this._data ? this._data.length / this._dimSize : 0;
        },
        getItem: function(t, e) {
            t -= this._offset;
            e = e || [];
            for(var n = this._dimSize * t, i = 0; i < this._dimSize; i++)e[i] = this._data[n + i];
            return e;
        },
        appendData: function(t) {
            this._data = t;
        },
        clean: function() {
            this._offset += this.count();
            this._data = null;
        }
    }
};
function w() {
    return this._data.length;
}
function b(t) {
    return this._data[t];
}
function x(t) {
    for(var e = 0; e < t.length; e++)this._data.push(t[e]);
}
var B = {
    arrayRows: C,
    objectRows: function(t, e, n, i) {
        return null != n ? t[i] : t;
    },
    keyedColumns: C,
    original: function(t, e, n, i) {
        var r = l(t);
        return null != n && r instanceof Array ? r[n] : r;
    },
    typedArray: C
};
function C(t, e, n, i) {
    return null != n ? t[n] : t;
}
var _ = {
    arrayRows: S,
    objectRows: function(t, e, n, i) {
        return k(t[e], this._dimensionInfos[e]);
    },
    keyedColumns: S,
    original: function(t, e, n, i) {
        var r = t && (null == t.value ? t : t.value);
        return !this._rawData.pure && c(t) && (this.hasItemOption = !0), k(r instanceof Array ? r[i] : r, this._dimensionInfos[e]);
    },
    typedArray: function(t, e, n, i) {
        return t[i];
    }
};
function S(t, e, n, i) {
    return k(t[i], this._dimensionInfos[e]);
}
function k(t, e) {
    var n = e && e.type;
    if ("ordinal" === n) {
        var i = e && e.ordinalMeta;
        return i ? i.parseAndCollect(t) : t;
    }
    return "time" === n && "number" != typeof t && null != t && "-" !== t && (t = +u(t)), null == t || "" === t ? NaN : +t;
}
exports.DefaultDataProvider = v;
exports.defaultDimValueGetters = _;
exports.retrieveRawValue = function(t, e, n) {
    if (t) {
        var i = t.getRawDataItem(e);
        if (null != i) {
            var r, a, o = t.getProvider().getSource().sourceFormat, s = t.getDimensionInfo(n);
            return s && (r = s.name, a = s.index), B[o](i, e, a, r);
        }
    }
};
exports.retrieveRawAttr = function(t, e, n) {
    if (t) {
        var i = t.getProvider().getSource().sourceFormat;
        if (i === p || i === g) {
            var r = t.getRawDataItem(e);
            return i !== p || o(r) || (r = null), r ? r[n] : void 0;
        }
    }
};
