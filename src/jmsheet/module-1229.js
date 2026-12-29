var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-62.js"), s = require("./module-38.js"), l = {
    EN: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ],
    CN: [
        "一月",
        "二月",
        "三月",
        "四月",
        "五月",
        "六月",
        "七月",
        "八月",
        "九月",
        "十月",
        "十一月",
        "十二月"
    ]
}, c = {
    EN: [
        "S",
        "M",
        "T",
        "W",
        "T",
        "F",
        "S"
    ],
    CN: [
        "日",
        "一",
        "二",
        "三",
        "四",
        "五",
        "六"
    ]
}, u = i.extendComponentView({
    type: "calendar",
    _tlpoints: null,
    _blpoints: null,
    _firstDayOfMonth: null,
    _firstDayPoints: null,
    render: function(t, e, n) {
        var i = this.group;
        i.removeAll();
        var r = t.coordinateSystem, a = r.getRangeInfo(), o = r.getOrient();
        this._renderDayRect(t, a, i);
        this._renderLines(t, a, o, i);
        this._renderYearText(t, a, o, i);
        this._renderMonthText(t, o, i);
        this._renderWeekText(t, a, o, i);
    },
    _renderDayRect: function(t, e, n) {
        for(var i = t.coordinateSystem, r = t.getModel("itemStyle").getItemStyle(), o = i.getCellWidth(), s = i.getCellHeight(), l = e.start.time; l <= e.end.time; l = i.getNextNDay(l, 1).time){
            var c = i.dataToRect([
                l
            ], !1).tl, u = new a.Rect({
                shape: {
                    x: c[0],
                    y: c[1],
                    width: o,
                    height: s
                },
                cursor: "default",
                style: r
            });
            n.add(u);
        }
    },
    _renderLines: function(t, e, n, i) {
        var r = this, a = t.coordinateSystem, o = t.getModel("splitLine.lineStyle").getLineStyle(), s = t.get("splitLine.show"), l = o.lineWidth;
        this._tlpoints = [];
        this._blpoints = [];
        this._firstDayOfMonth = [];
        this._firstDayPoints = [];
        for(var c = e.start, u = 0; c.time <= e.end.time; u++){
            h(c.formatedDate);
            0 === u && (c = a.getDateInfo(e.start.y + "-" + e.start.m));
            var A = c.date;
            A.setMonth(A.getMonth() + 1);
            c = a.getDateInfo(A);
        }
        function h(e) {
            r._firstDayOfMonth.push(a.getDateInfo(e));
            r._firstDayPoints.push(a.dataToRect([
                e
            ], !1).tl);
            var l = r._getLinePointsOfOneWeek(t, e, n);
            r._tlpoints.push(l[0]);
            r._blpoints.push(l[l.length - 1]);
            s && r._drawSplitline(l, o, i);
        }
        h(a.getNextNDay(e.end.time, 1).formatedDate);
        s && this._drawSplitline(r._getEdgesPoints(r._tlpoints, l, n), o, i);
        s && this._drawSplitline(r._getEdgesPoints(r._blpoints, l, n), o, i);
    },
    _getEdgesPoints: function(t, e, n) {
        var i = [
            t[0].slice(),
            t[t.length - 1].slice()
        ], r = "horizontal" === n ? 0 : 1;
        return i[0][r] = i[0][r] - e / 2, i[1][r] = i[1][r] + e / 2, i;
    },
    _drawSplitline: function(t, e, n) {
        var i = new a.Polyline({
            z2: 20,
            shape: {
                points: t
            },
            style: e
        });
        n.add(i);
    },
    _getLinePointsOfOneWeek: function(t, e, n) {
        var i = t.coordinateSystem;
        e = i.getDateInfo(e);
        for(var r = [], a = 0; a < 7; a++){
            var o = i.getNextNDay(e.time, a), s = i.dataToRect([
                o.time
            ], !1);
            r[2 * o.day] = s.tl;
            r[2 * o.day + 1] = s["horizontal" === n ? "bl" : "tr"];
        }
        return r;
    },
    _formatterLabel: function(t, e) {
        return "string" == typeof t && t ? o.formatTplSimple(t, e) : "function" == typeof t ? t(e) : e.nameMap;
    },
    _yearTextPositionControl: function(t, e, n, i, r) {
        e = e.slice();
        var a = [
            "center",
            "bottom"
        ];
        "bottom" === i ? (e[1] += r, a = [
            "center",
            "top"
        ]) : "left" === i ? e[0] -= r : "right" === i ? (e[0] += r, a = [
            "center",
            "top"
        ]) : e[1] -= r;
        var o = 0;
        return "left" !== i && "right" !== i || (o = Math.PI / 2), {
            rotation: o,
            position: e,
            style: {
                textAlign: a[0],
                textVerticalAlign: a[1]
            }
        };
    },
    _renderYearText: function(t, e, n, i) {
        var r = t.getModel("yearLabel");
        if (r.get("show")) {
            var o = r.get("margin"), s = r.get("position");
            s || (s = "horizontal" !== n ? "top" : "left");
            var l = [
                this._tlpoints[this._tlpoints.length - 1],
                this._blpoints[0]
            ], c = (l[0][0] + l[1][0]) / 2, u = (l[0][1] + l[1][1]) / 2, A = "horizontal" === n ? 0 : 1, h = {
                top: [
                    c,
                    l[A][1]
                ],
                bottom: [
                    c,
                    l[1 - A][1]
                ],
                left: [
                    l[1 - A][0],
                    u
                ],
                right: [
                    l[A][0],
                    u
                ]
            }, d = e.start.y;
            +e.end.y > +e.start.y && (d = d + "-" + e.end.y);
            var f = r.get("formatter"), p = {
                start: e.start.y,
                end: e.end.y,
                nameMap: d
            }, g = this._formatterLabel(f, p), v = new a.Text({
                z2: 30
            });
            a.setTextStyle(v.style, r, {
                text: g
            });
            v.attr(this._yearTextPositionControl(v, h[s], n, s, o));
            i.add(v);
        }
    },
    _monthTextPositionControl: function(t, e, n, i, r) {
        var a = "left", o = "top", s = t[0], l = t[1];
        return "horizontal" === n ? (l += r, e && (a = "center"), "start" === i && (o = "bottom")) : (s += r, e && (o = "middle"), "start" === i && (a = "right")), {
            x: s,
            y: l,
            textAlign: a,
            textVerticalAlign: o
        };
    },
    _renderMonthText: function(t, e, n) {
        var i = t.getModel("monthLabel");
        if (i.get("show")) {
            var o = i.get("nameMap"), s = i.get("margin"), c = i.get("position"), u = i.get("align"), A = [
                this._tlpoints,
                this._blpoints
            ];
            r.isString(o) && (o = l[o.toUpperCase()] || []);
            var h = "start" === c ? 0 : 1, d = "horizontal" === e ? 0 : 1;
            s = "start" === c ? -s : s;
            for(var f = "center" === u, p = 0; p < A[h].length - 1; p++){
                var g = A[h][p].slice(), v = this._firstDayOfMonth[p];
                if (f) {
                    var m = this._firstDayPoints[p];
                    g[d] = (m[d] + A[0][p + 1][d]) / 2;
                }
                var y = i.get("formatter"), w = o[+v.m - 1], b = {
                    yyyy: v.y,
                    yy: (v.y + "").slice(2),
                    MM: v.m,
                    M: +v.m,
                    nameMap: w
                }, x = this._formatterLabel(y, b), B = new a.Text({
                    z2: 30
                });
                r.extend(a.setTextStyle(B.style, i, {
                    text: x
                }), this._monthTextPositionControl(g, f, e, c, s));
                n.add(B);
            }
        }
    },
    _weekTextPositionControl: function(t, e, n, i, r) {
        var a = "center", o = "middle", s = t[0], l = t[1], c = "start" === n;
        return "horizontal" === e ? (s = s + i + (c ? 1 : -1) * r[0] / 2, a = c ? "right" : "left") : (l = l + i + (c ? 1 : -1) * r[1] / 2, o = c ? "bottom" : "top"), {
            x: s,
            y: l,
            textAlign: a,
            textVerticalAlign: o
        };
    },
    _renderWeekText: function(t, e, n, i) {
        var o = t.getModel("dayLabel");
        if (o.get("show")) {
            var l = t.coordinateSystem, u = o.get("position"), A = o.get("nameMap"), h = o.get("margin"), d = l.getFirstDayOfWeek();
            r.isString(A) && (A = c[A.toUpperCase()] || []);
            var f = l.getNextNDay(e.end.time, 7 - e.lweek).time, p = [
                l.getCellWidth(),
                l.getCellHeight()
            ];
            h = s.parsePercent(h, p["horizontal" === n ? 0 : 1]);
            "start" === u && (f = l.getNextNDay(e.start.time, -(7 + e.fweek)).time, h = -h);
            for(var g = 0; g < 7; g++){
                var v, m = l.getNextNDay(f, g), y = l.dataToRect([
                    m.time
                ], !1).center;
                v = Math.abs((g + d) % 7);
                var w = new a.Text({
                    z2: 30
                });
                r.extend(a.setTextStyle(w.style, o, {
                    text: A[v]
                }), this._weekTextPositionControl(y, n, u, h, p));
                i.add(w);
            }
        }
    }
});
module.exports = u;
