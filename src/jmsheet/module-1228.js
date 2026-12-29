var i = require("./module-3.js"), r = require("./module-79.js"), a = require("./module-61.js"), o = a.getLayoutParams, s = a.sizeCalculable, l = a.mergeLayoutParam, c = r.extend({
    type: "calendar",
    coordinateSystem: null,
    defaultOption: {
        zlevel: 0,
        z: 2,
        left: 80,
        top: 60,
        cellSize: 20,
        orient: "horizontal",
        splitLine: {
            show: !0,
            lineStyle: {
                color: "#000",
                width: 1,
                type: "solid"
            }
        },
        itemStyle: {
            color: "#fff",
            borderWidth: 1,
            borderColor: "#ccc"
        },
        dayLabel: {
            show: !0,
            firstDay: 0,
            position: "start",
            margin: "50%",
            nameMap: "en",
            color: "#000"
        },
        monthLabel: {
            show: !0,
            position: "start",
            margin: 5,
            align: "center",
            nameMap: "en",
            formatter: null,
            color: "#000"
        },
        yearLabel: {
            show: !0,
            position: null,
            margin: 30,
            formatter: null,
            color: "#ccc",
            fontFamily: "sans-serif",
            fontWeight: "bolder",
            fontSize: 20
        }
    },
    init: function(t, e, n, i) {
        var r = o(t);
        c.superApply(this, "init", arguments);
        u(t, r);
    },
    mergeOption: function(t, e) {
        c.superApply(this, "mergeOption", arguments);
        u(this.option, t);
    }
});
function u(t, e) {
    var n = t.cellSize;
    i.isArray(n) ? 1 === n.length && (n[1] = n[0]) : n = t.cellSize = [
        n,
        n
    ];
    var r = i.map([
        0,
        1
    ], function(t) {
        return s(e, t) && (n[t] = "auto"), null != n[t] && "auto" !== n[t];
    });
    l(t, e, {
        type: "box",
        ignoreSize: r
    });
}
var A = c;
module.exports = A;
