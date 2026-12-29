var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-104.js"), o = require("./module-47.js"), s = r.extend({
    type: "timeline",
    layoutMode: "box",
    defaultOption: {
        zlevel: 0,
        z: 4,
        show: !0,
        axisType: "time",
        realtime: !0,
        left: "20%",
        top: null,
        right: "20%",
        bottom: 0,
        width: null,
        height: 40,
        padding: 5,
        controlPosition: "left",
        autoPlay: !1,
        rewind: !1,
        loop: !0,
        playInterval: 2e3,
        currentIndex: 0,
        itemStyle: {},
        label: {
            color: "#000"
        },
        data: []
    },
    init: function(t, e, n) {
        this._data;
        this._names;
        this.mergeDefaultAndTheme(t, n);
        this._initData();
    },
    mergeOption: function(t) {
        s.superApply(this, "mergeOption", arguments);
        this._initData();
    },
    setCurrentIndex: function(t) {
        null == t && (t = this.option.currentIndex);
        var e = this._data.count();
        this.option.loop ? t = (t % e + e) % e : (t >= e && (t = e - 1), t < 0 && (t = 0));
        this.option.currentIndex = t;
    },
    getCurrentIndex: function() {
        return this.option.currentIndex;
    },
    isIndexMax: function() {
        return this.getCurrentIndex() >= this._data.count() - 1;
    },
    setPlayState: function(t) {
        this.option.autoPlay = !!t;
    },
    getPlayState: function() {
        return !!this.option.autoPlay;
    },
    _initData: function() {
        var t = this.option, e = t.data || [], n = t.axisType, r = this._names = [];
        if ("category" === n) {
            var s = [];
            i.each(e, function(t, e) {
                var n, a = o.getDataItemValue(t);
                i.isObject(t) ? (n = i.clone(t)).value = e : n = e;
                s.push(n);
                i.isString(a) || null != a && !isNaN(a) || (a = "");
                r.push(a + "");
            });
            e = s;
        }
        var l = {
            category: "ordinal",
            time: "time"
        }[n] || "number";
        (this._data = new a([
            {
                name: "value",
                type: l
            }
        ], this)).initData(e, r);
    },
    getData: function() {
        return this._data;
    },
    getCategories: function() {
        if ("category" === this.get("axisType")) return this._names.slice();
    }
}), l = s;
module.exports = l;
