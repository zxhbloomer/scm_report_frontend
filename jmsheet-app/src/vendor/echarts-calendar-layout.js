import * as i from './zrender-util.js';
import * as r from './echarts-layout.js';
import * as a from './echarts-number-util.js';
import o from './echarts-coordinate-system-registry.js';
var s = 864e5;
function l(t, e, n) {
    this._model = t;
}
function c(t, e, n, i) {
    var r = n.calendarModel, a = n.seriesModel, o = r ? r.coordinateSystem : a ? a.coordinateSystem : null;
    return o === this ? o[t](i) : null;
}
l.prototype = {
    constructor: l,
    type: "calendar",
    dimensions: [
        "time",
        "value"
    ],
    getDimensionsInfo: function() {
        return [
            {
                name: "time",
                type: "time"
            },
            "value"
        ];
    },
    getRangeInfo: function() {
        return this._rangeInfo;
    },
    getModel: function() {
        return this._model;
    },
    getRect: function() {
        return this._rect;
    },
    getCellWidth: function() {
        return this._sw;
    },
    getCellHeight: function() {
        return this._sh;
    },
    getOrient: function() {
        return this._orient;
    },
    getFirstDayOfWeek: function() {
        return this._firstDayOfWeek;
    },
    getDateInfo: function(t) {
        var e = (t = a.parseDate(t)).getFullYear(), n = t.getMonth() + 1;
        n = n < 10 ? "0" + n : n;
        var i = t.getDate();
        i = i < 10 ? "0" + i : i;
        var r = t.getDay();
        return {
            y: e,
            m: n,
            d: i,
            day: r = Math.abs((r + 7 - this.getFirstDayOfWeek()) % 7),
            time: t.getTime(),
            formatedDate: e + "-" + n + "-" + i,
            date: t
        };
    },
    getNextNDay: function(t, e) {
        return 0 === (e = e || 0) || (t = new Date(this.getDateInfo(t).time)).setDate(t.getDate() + e), this.getDateInfo(t);
    },
    update: function(t, e) {
        this._firstDayOfWeek = +this._model.getModel("dayLabel").get("firstDay");
        this._orient = this._model.get("orient");
        this._lineWidth = this._model.getModel("itemStyle").getItemStyle().lineWidth || 0;
        this._rangeInfo = this._getRangeInfo(this._initRangeOption());
        var n = this._rangeInfo.weeks || 1, a = [
            "width",
            "height"
        ], o = this._model.get("cellSize").slice(), s = this._model.getBoxLayoutParams(), l = "horizontal" === this._orient ? [
            n,
            7
        ] : [
            7,
            n
        ];
        i.each([
            0,
            1
        ], function(t) {
            A(o, t) && (s[a[t]] = o[t] * l[t]);
        });
        var c = {
            width: e.getWidth(),
            height: e.getHeight()
        }, u = this._rect = r.getLayoutRect(s, c);
        function A(t, e) {
            return null != t[e] && "auto" !== t[e];
        }
        i.each([
            0,
            1
        ], function(t) {
            A(o, t) || (o[t] = u[a[t]] / l[t]);
        });
        this._sw = o[0];
        this._sh = o[1];
    },
    dataToPoint: function(t, e) {
        i.isArray(t) && (t = t[0]);
        null == e && (e = !0);
        var n = this.getDateInfo(t), r = this._rangeInfo, a = n.formatedDate;
        if (e && !(n.time >= r.start.time && n.time < r.end.time + s)) return [
            NaN,
            NaN
        ];
        var o = n.day, l = this._getRangeInfo([
            r.start.time,
            a
        ]).nthWeek;
        return "vertical" === this._orient ? [
            this._rect.x + o * this._sw + this._sw / 2,
            this._rect.y + l * this._sh + this._sh / 2
        ] : [
            this._rect.x + l * this._sw + this._sw / 2,
            this._rect.y + o * this._sh + this._sh / 2
        ];
    },
    pointToData: function(t) {
        var e = this.pointToDate(t);
        return e && e.time;
    },
    dataToRect: function(t, e) {
        var n = this.dataToPoint(t, e);
        return {
            contentShape: {
                x: n[0] - (this._sw - this._lineWidth) / 2,
                y: n[1] - (this._sh - this._lineWidth) / 2,
                width: this._sw - this._lineWidth,
                height: this._sh - this._lineWidth
            },
            center: n,
            tl: [
                n[0] - this._sw / 2,
                n[1] - this._sh / 2
            ],
            tr: [
                n[0] + this._sw / 2,
                n[1] - this._sh / 2
            ],
            br: [
                n[0] + this._sw / 2,
                n[1] + this._sh / 2
            ],
            bl: [
                n[0] - this._sw / 2,
                n[1] + this._sh / 2
            ]
        };
    },
    pointToDate: function(t) {
        var e = Math.floor((t[0] - this._rect.x) / this._sw) + 1, n = Math.floor((t[1] - this._rect.y) / this._sh) + 1, i = this._rangeInfo.range;
        return "vertical" === this._orient ? this._getDateByWeeksAndDay(n, e - 1, i) : this._getDateByWeeksAndDay(e, n - 1, i);
    },
    convertToPixel: i.curry(c, "dataToPoint"),
    convertFromPixel: i.curry(c, "pointToData"),
    _initRangeOption: function() {
        var t = this._model.get("range"), e = t;
        if (i.isArray(e) && 1 === e.length && (e = e[0]), /^\d{4}$/.test(e) && (t = [
            e + "-01-01",
            e + "-12-31"
        ]), /^\d{4}[\/|-]\d{1,2}$/.test(e)) {
            var n = this.getDateInfo(e), r = n.date;
            r.setMonth(r.getMonth() + 1);
            var a = this.getNextNDay(r, -1);
            t = [
                n.formatedDate,
                a.formatedDate
            ];
        }
        /^\d{4}[\/|-]\d{1,2}[\/|-]\d{1,2}$/.test(e) && (t = [
            e,
            e
        ]);
        var o = this._getRangeInfo(t);
        return o.start.time > o.end.time && t.reverse(), t;
    },
    _getRangeInfo: function(t) {
        var e;
        (t = [
            this.getDateInfo(t[0]),
            this.getDateInfo(t[1])
        ])[0].time > t[1].time && (e = !0, t.reverse());
        var n = Math.floor(t[1].time / s) - Math.floor(t[0].time / s) + 1, i = new Date(t[0].time), r = i.getDate(), a = t[1].date.getDate();
        i.setDate(r + n - 1);
        var o = i.getDate();
        if (o !== a) for(var l = i.getTime() - t[1].time > 0 ? 1 : -1; (o = i.getDate()) !== a && (i.getTime() - t[1].time) * l > 0;)n -= l, i.setDate(o - l);
        var c = Math.floor((n + t[0].day + 6) / 7), u = e ? 1 - c : c - 1;
        return e && t.reverse(), {
            range: [
                t[0].formatedDate,
                t[1].formatedDate
            ],
            start: t[0],
            end: t[1],
            allDay: n,
            weeks: c,
            nthWeek: u,
            fweek: t[0].day,
            lweek: t[1].day
        };
    },
    _getDateByWeeksAndDay: function(t, e, n) {
        var i = this._getRangeInfo(n);
        if (t > i.weeks || 0 === t && e < i.fweek || t === i.weeks && e > i.lweek) return !1;
        var r = 7 * (t - 1) - i.fweek + e, a = new Date(i.start.time);
        return a.setDate(i.start.d + r), this.getDateInfo(a);
    }
};
l.dimensions = l.prototype.dimensions;
l.getDimensionsInfo = l.prototype.getDimensionsInfo;
l.create = function(t, e) {
    var n = [];
    return t.eachComponent("calendar", function(i) {
        var r = new l(i, t, e);
        n.push(r);
        i.coordinateSystem = r;
    }), t.eachSeries(function(t) {
        "calendar" === t.get("coordinateSystem") && (t.coordinateSystem = n[t.get("calendarIndex") || 0]);
    }), n;
};
o.register("calendar", l);
var u = l;
export default u;