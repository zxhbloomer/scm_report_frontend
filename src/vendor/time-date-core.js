var exported = function() {
    "use strict";
    var t = 1e3, e = 6e4, n = 36e5, i = "millisecond", r = "second", a = "minute", o = "hour", s = "day", l = "week", c = "month", u = "quarter", A = "year", h = "date", d = "Invalid Date", f = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, p = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, g = {
        name: "en",
        weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
        months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
        ordinal: function(t) {
            var e = [
                "th",
                "st",
                "nd",
                "rd"
            ], n = t % 100;
            return "[" + t + (e[(n - 20) % 10] || e[n] || e[0]) + "]";
        }
    }, v = function(t, e, n) {
        var i = String(t);
        return !i || i.length >= e ? t : "" + Array(e + 1 - i.length).join(n) + t;
    }, m = {
        s: v,
        z: function(t) {
            var e = -t.utcOffset(), n = Math.abs(e), i = Math.floor(n / 60), r = n % 60;
            return (e <= 0 ? "+" : "-") + v(i, 2, "0") + ":" + v(r, 2, "0");
        },
        m: function t(e, n) {
            if (e.date() < n.date()) return -t(n, e);
            var i = 12 * (n.year() - e.year()) + (n.month() - e.month()), r = e.clone().add(i, c), a = n - r < 0, o = e.clone().add(i + (a ? -1 : 1), c);
            return +(-(i + (n - r) / (a ? r - o : o - r)) || 0);
        },
        a: function(t) {
            return t < 0 ? Math.ceil(t) || 0 : Math.floor(t);
        },
        p: function(t) {
            return ({
                M: c,
                y: A,
                w: l,
                d: s,
                D: h,
                h: o,
                m: a,
                s: r,
                ms: i,
                Q: u
            })[t] || String(t || "").toLowerCase().replace(/s$/, "");
        },
        u: function(t) {
            return void 0 === t;
        }
    }, y = "en", w = {};
    w[y] = g;
    var b = "$isDayjsObject", x = function(t) {
        return t instanceof S || !(!t || !t[b]);
    }, B = function t(e, n, i) {
        var r;
        if (!e) return y;
        if ("string" == typeof e) {
            var a = e.toLowerCase();
            w[a] && (r = a);
            n && (w[a] = n, r = a);
            var o = e.split("-");
            if (!r && o.length > 1) return t(o[0]);
        } else {
            var s = e.name;
            w[s] = e;
            r = s;
        }
        return !i && r && (y = r), r || !i && y;
    }, C = function(t, e) {
        if (x(t)) return t.clone();
        var n = "object" == typeof e ? e : {};
        return n.date = t, n.args = arguments, new S(n);
    }, _ = m;
    _.l = B;
    _.i = x;
    _.w = function(t, e) {
        return C(t, {
            locale: e.$L,
            utc: e.$u,
            x: e.$x,
            $offset: e.$offset
        });
    };
    var S = function() {
        function g(t) {
            this.$L = B(t.locale, null, !0);
            this.parse(t);
            this.$x = this.$x || t.x || {};
            this[b] = !0;
        }
        var v = g.prototype;
        return v.parse = function(t) {
            this.$d = function(t) {
                var e = t.date, n = t.utc;
                if (null === e) return new Date(NaN);
                if (_.u(e)) return new Date;
                if (e instanceof Date) return new Date(e);
                if ("string" == typeof e && !/Z$/i.test(e)) {
                    var i = e.match(f);
                    if (i) {
                        var r = i[2] - 1 || 0, a = (i[7] || "0").substring(0, 3);
                        return n ? new Date(Date.UTC(i[1], r, i[3] || 1, i[4] || 0, i[5] || 0, i[6] || 0, a)) : new Date(i[1], r, i[3] || 1, i[4] || 0, i[5] || 0, i[6] || 0, a);
                    }
                }
                return new Date(e);
            }(t);
            this.init();
        }, v.init = function() {
            var t = this.$d;
            this.$y = t.getFullYear();
            this.$M = t.getMonth();
            this.$D = t.getDate();
            this.$W = t.getDay();
            this.$H = t.getHours();
            this.$m = t.getMinutes();
            this.$s = t.getSeconds();
            this.$ms = t.getMilliseconds();
        }, v.$utils = function() {
            return _;
        }, v.isValid = function() {
            return !(this.$d.toString() === d);
        }, v.isSame = function(t, e) {
            var n = C(t);
            return this.startOf(e) <= n && n <= this.endOf(e);
        }, v.isAfter = function(t, e) {
            return C(t) < this.startOf(e);
        }, v.isBefore = function(t, e) {
            return this.endOf(e) < C(t);
        }, v.$g = function(t, e, n) {
            return _.u(t) ? this[e] : this.set(n, t);
        }, v.unix = function() {
            return Math.floor(this.valueOf() / 1e3);
        }, v.valueOf = function() {
            return this.$d.getTime();
        }, v.startOf = function(t, e) {
            var n = this, i = !!_.u(e) || e, u = _.p(t), d = function(t, e) {
                var r = _.w(n.$u ? Date.UTC(n.$y, e, t) : new Date(n.$y, e, t), n);
                return i ? r : r.endOf(s);
            }, f = function(t, e) {
                return _.w(n.toDate()[t].apply(n.toDate("s"), (i ? [
                    0,
                    0,
                    0,
                    0
                ] : [
                    23,
                    59,
                    59,
                    999
                ]).slice(e)), n);
            }, p = this.$W, g = this.$M, v = this.$D, m = "set" + (this.$u ? "UTC" : "");
            switch(u){
                case A:
                    return i ? d(1, 0) : d(31, 11);
                case c:
                    return i ? d(1, g) : d(0, g + 1);
                case l:
                    var y = this.$locale().weekStart || 0, w = (p < y ? p + 7 : p) - y;
                    return d(i ? v - w : v + (6 - w), g);
                case s:
                case h:
                    return f(m + "Hours", 0);
                case o:
                    return f(m + "Minutes", 1);
                case a:
                    return f(m + "Seconds", 2);
                case r:
                    return f(m + "Milliseconds", 3);
                default:
                    return this.clone();
            }
        }, v.endOf = function(t) {
            return this.startOf(t, !1);
        }, v.$set = function(t, e) {
            var n, l = _.p(t), u = "set" + (this.$u ? "UTC" : ""), d = (n = {}, n[s] = u + "Date", n[h] = u + "Date", n[c] = u + "Month", n[A] = u + "FullYear", n[o] = u + "Hours", n[a] = u + "Minutes", n[r] = u + "Seconds", n[i] = u + "Milliseconds", n)[l], f = l === s ? this.$D + (e - this.$W) : e;
            if (l === c || l === A) {
                var p = this.clone().set(h, 1);
                p.$d[d](f);
                p.init();
                this.$d = p.set(h, Math.min(this.$D, p.daysInMonth())).$d;
            } else d && this.$d[d](f);
            return this.init(), this;
        }, v.set = function(t, e) {
            return this.clone().$set(t, e);
        }, v.get = function(t) {
            return this[_.p(t)]();
        }, v.add = function(i, u) {
            var h, d = this;
            i = Number(i);
            var f = _.p(u), p = function(t) {
                var e = C(d);
                return _.w(e.date(e.date() + Math.round(t * i)), d);
            };
            if (f === c) return this.set(c, this.$M + i);
            if (f === A) return this.set(A, this.$y + i);
            if (f === s) return p(1);
            if (f === l) return p(7);
            var g = (h = {}, h[a] = e, h[o] = n, h[r] = t, h)[f] || 1, v = this.$d.getTime() + i * g;
            return _.w(v, this);
        }, v.subtract = function(t, e) {
            return this.add(-1 * t, e);
        }, v.format = function(t) {
            var e = this, n = this.$locale();
            if (!this.isValid()) return n.invalidDate || d;
            var i = t || "YYYY-MM-DDTHH:mm:ssZ", r = _.z(this), a = this.$H, o = this.$m, s = this.$M, l = n.weekdays, c = n.months, u = n.meridiem, A = function(t, n, r, a) {
                return t && (t[n] || t(e, i)) || r[n].slice(0, a);
            }, h = function(t) {
                return _.s(a % 12 || 12, t, "0");
            }, f = u || function(t, e, n) {
                var i = t < 12 ? "AM" : "PM";
                return n ? i.toLowerCase() : i;
            };
            return i.replace(p, function(t, i) {
                return i || function(t) {
                    switch(t){
                        case "YY":
                            return String(e.$y).slice(-2);
                        case "YYYY":
                            return _.s(e.$y, 4, "0");
                        case "M":
                            return s + 1;
                        case "MM":
                            return _.s(s + 1, 2, "0");
                        case "MMM":
                            return A(n.monthsShort, s, c, 3);
                        case "MMMM":
                            return A(c, s);
                        case "D":
                            return e.$D;
                        case "DD":
                            return _.s(e.$D, 2, "0");
                        case "d":
                            return String(e.$W);
                        case "dd":
                            return A(n.weekdaysMin, e.$W, l, 2);
                        case "ddd":
                            return A(n.weekdaysShort, e.$W, l, 3);
                        case "dddd":
                            return l[e.$W];
                        case "H":
                            return String(a);
                        case "HH":
                            return _.s(a, 2, "0");
                        case "h":
                            return h(1);
                        case "hh":
                            return h(2);
                        case "a":
                            return f(a, o, !0);
                        case "A":
                            return f(a, o, !1);
                        case "m":
                            return String(o);
                        case "mm":
                            return _.s(o, 2, "0");
                        case "s":
                            return String(e.$s);
                        case "ss":
                            return _.s(e.$s, 2, "0");
                        case "SSS":
                            return _.s(e.$ms, 3, "0");
                        case "Z":
                            return r;
                    }
                    return null;
                }(t) || r.replace(":", "");
            });
        }, v.utcOffset = function() {
            return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
        }, v.diff = function(i, h, d) {
            var f, p = this, g = _.p(h), v = C(i), m = (v.utcOffset() - this.utcOffset()) * e, y = this - v, w = function() {
                return _.m(p, v);
            };
            switch(g){
                case A:
                    f = w() / 12;
                    break;
                case c:
                    f = w();
                    break;
                case u:
                    f = w() / 3;
                    break;
                case l:
                    f = (y - m) / 6048e5;
                    break;
                case s:
                    f = (y - m) / 864e5;
                    break;
                case o:
                    f = y / n;
                    break;
                case a:
                    f = y / e;
                    break;
                case r:
                    f = y / t;
                    break;
                default:
                    f = y;
            }
            return d ? f : _.a(f);
        }, v.daysInMonth = function() {
            return this.endOf(c).$D;
        }, v.$locale = function() {
            return w[this.$L];
        }, v.locale = function(t, e) {
            if (!t) return this.$L;
            var n = this.clone(), i = B(t, e, !0);
            return i && (n.$L = i), n;
        }, v.clone = function() {
            return _.w(this.$d, this);
        }, v.toDate = function() {
            return new Date(this.valueOf());
        }, v.toJSON = function() {
            return this.isValid() ? this.toISOString() : null;
        }, v.toISOString = function() {
            return this.$d.toISOString();
        }, v.toString = function() {
            return this.$d.toUTCString();
        }, g;
    }(), k = S.prototype;
    return C.prototype = k, [
        [
            "$ms",
            i
        ],
        [
            "$s",
            r
        ],
        [
            "$m",
            a
        ],
        [
            "$H",
            o
        ],
        [
            "$W",
            s
        ],
        [
            "$M",
            c
        ],
        [
            "$y",
            A
        ],
        [
            "$D",
            h
        ]
    ].forEach(function(t) {
        k[t[1]] = function(e) {
            return this.$g(e, t[0], t[1]);
        };
    }), C.extend = function(t, e) {
        return t.$i || (t(e, S, C), t.$i = !0), C;
    }, C.locale = B, C.isDayjs = x, C.unix = function(t) {
        return C(1e3 * t);
    }, C.en = w[y], C.Ls = w, C.p = {}, C;
}();

export default exported;
