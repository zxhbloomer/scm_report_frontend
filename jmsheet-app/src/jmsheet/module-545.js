var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-75.js"), o = require("./module-47.js").isNameSpecified, s = require("./module-150.js").legend.selector, l = {
    all: {
        type: "all",
        title: r.clone(s.all)
    },
    inverse: {
        type: "inverse",
        title: r.clone(s.inverse)
    }
}, c = i.extendComponentModel({
    type: "legend.plain",
    dependencies: [
        "series"
    ],
    layoutMode: {
        type: "box",
        ignoreSize: !0
    },
    init: function(t, e, n) {
        this.mergeDefaultAndTheme(t, n);
        t.selected = t.selected || {};
        this._updateSelector(t);
    },
    mergeOption: function(t) {
        c.superCall(this, "mergeOption", t);
        this._updateSelector(t);
    },
    _updateSelector: function(t) {
        var e = t.selector;
        !0 === e && (e = t.selector = [
            "all",
            "inverse"
        ]);
        r.isArray(e) && r.each(e, function(t, n) {
            r.isString(t) && (t = {
                type: t
            });
            e[n] = r.merge(t, l[t.type]);
        });
    },
    optionUpdated: function() {
        this._updateData(this.ecModel);
        var t = this._data;
        if (t[0] && "single" === this.get("selectedMode")) {
            for(var e = !1, n = 0; n < t.length; n++){
                var i = t[n].get("name");
                if (this.isSelected(i)) {
                    this.select(i);
                    e = !0;
                    break;
                }
            }
            !e && this.select(t[0].get("name"));
        }
    },
    _updateData: function(t) {
        var e = [], n = [];
        t.eachRawSeries(function(i) {
            var r, a = i.name;
            if (n.push(a), i.legendVisualProvider) {
                var s = i.legendVisualProvider.getAllNames();
                t.isSeriesFiltered(i) || (n = n.concat(s));
                s.length ? e = e.concat(s) : r = !0;
            } else r = !0;
            r && o(i) && e.push(i.name);
        });
        this._availableNames = n;
        var i = this.get("data") || e, s = r.map(i, function(t) {
            return "string" != typeof t && "number" != typeof t || (t = {
                name: t
            }), new a(t, this, this.ecModel);
        }, this);
        this._data = s;
    },
    getData: function() {
        return this._data;
    },
    select: function(t) {
        var e = this.option.selected;
        if ("single" === this.get("selectedMode")) {
            var n = this._data;
            r.each(n, function(t) {
                e[t.get("name")] = !1;
            });
        }
        e[t] = !0;
    },
    unSelect: function(t) {
        "single" !== this.get("selectedMode") && (this.option.selected[t] = !1);
    },
    toggleSelected: function(t) {
        var e = this.option.selected;
        e.hasOwnProperty(t) || (e[t] = !0);
        this[e[t] ? "unSelect" : "select"](t);
    },
    allSelect: function() {
        var t = this._data, e = this.option.selected;
        r.each(t, function(t) {
            e[t.get("name", !0)] = !0;
        });
    },
    inverseSelect: function() {
        var t = this._data, e = this.option.selected;
        r.each(t, function(t) {
            var n = t.get("name", !0);
            e.hasOwnProperty(n) || (e[n] = !0);
            e[n] = !e[n];
        });
    },
    isSelected: function(t) {
        var e = this.option.selected;
        return !(e.hasOwnProperty(t) && !e[t]) && r.indexOf(this._availableNames, t) >= 0;
    },
    getOrient: function() {
        return "vertical" === this.get("orient") ? {
            index: 1,
            name: "vertical"
        } : {
            index: 0,
            name: "horizontal"
        };
    },
    defaultOption: {
        zlevel: 0,
        z: 4,
        show: !0,
        orient: "horizontal",
        left: "center",
        top: 0,
        align: "auto",
        backgroundColor: "rgba(0,0,0,0)",
        borderColor: "#ccc",
        borderRadius: 0,
        borderWidth: 0,
        padding: 5,
        itemGap: 10,
        itemWidth: 25,
        itemHeight: 14,
        inactiveColor: "#ccc",
        inactiveBorderColor: "#ccc",
        itemStyle: {
            borderWidth: 0
        },
        textStyle: {
            color: "#333"
        },
        selectedMode: !0,
        selector: !1,
        selectorLabel: {
            show: !0,
            borderRadius: 10,
            padding: [
                3,
                5,
                3,
                5
            ],
            fontSize: 12,
            fontFamily: " sans-serif",
            color: "#666",
            borderWidth: 1,
            borderColor: "#666"
        },
        emphasis: {
            selectorLabel: {
                show: !0,
                color: "#eee",
                backgroundColor: "#666"
            }
        },
        selectorPosition: "auto",
        selectorItemGap: 7,
        selectorButtonGap: 10,
        tooltip: {
            show: !1
        }
    }
}), u = c;
module.exports = u;
