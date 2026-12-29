const extendLocale = function() {
    "use strict";
    var t = {
        LTS: "h:mm:ss A",
        LT: "h:mm A",
        L: "MM/DD/YYYY",
        LL: "MMMM D, YYYY",
        LLL: "MMMM D, YYYY h:mm A",
        LLLL: "dddd, MMMM D, YYYY h:mm A"
    }, e = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, n = /\d/, i = /\d\d/, r = /\d\d?/, a = /\d*[^-_:/,()\s\d]+/, o = {}, s = function(t) {
        return (t = +t) + (t > 68 ? 1900 : 2e3);
    }, l = function(t) {
        return function(e) {
            this[t] = +e;
        };
    }, c = [
        /[+-]\d\d:?(\d\d)?|Z/,
        function(t) {
            (this.zone || (this.zone = {})).offset = function(t) {
                if (!t) return 0;
                if ("Z" === t) return 0;
                var e = t.match(/([+-]|\d\d)/g), n = 60 * e[1] + (+e[2] || 0);
                return 0 === n ? 0 : "+" === e[0] ? -n : n;
            }(t);
        }
    ], u = function(t) {
        var e = o[t];
        return e && (e.indexOf ? e : e.s.concat(e.f));
    }, A = function(t, e) {
        var n, i = o.meridiem;
        if (i) {
            for(var r = 1; r <= 24; r += 1)if (t.indexOf(i(r, 0, e)) > -1) {
                n = r > 12;
                break;
            }
        } else n = t === (e ? "pm" : "PM");
        return n;
    }, h = {
        A: [
            a,
            function(t) {
                this.afternoon = A(t, !1);
            }
        ],
        a: [
            a,
            function(t) {
                this.afternoon = A(t, !0);
            }
        ],
        Q: [
            n,
            function(t) {
                this.month = 3 * (t - 1) + 1;
            }
        ],
        S: [
            n,
            function(t) {
                this.milliseconds = 100 * +t;
            }
        ],
        SS: [
            i,
            function(t) {
                this.milliseconds = 10 * +t;
            }
        ],
        SSS: [
            /\d{3}/,
            function(t) {
                this.milliseconds = +t;
            }
        ],
        s: [
            r,
            l("seconds")
        ],
        ss: [
            r,
            l("seconds")
        ],
        m: [
            r,
            l("minutes")
        ],
        mm: [
            r,
            l("minutes")
        ],
        H: [
            r,
            l("hours")
        ],
        h: [
            r,
            l("hours")
        ],
        HH: [
            r,
            l("hours")
        ],
        hh: [
            r,
            l("hours")
        ],
        D: [
            r,
            l("day")
        ],
        DD: [
            i,
            l("day")
        ],
        Do: [
            a,
            function(t) {
                var e = o.ordinal, n = t.match(/\d+/);
                if (this.day = n[0], e) for(var i = 1; i <= 31; i += 1)e(i).replace(/\[|\]/g, "") === t && (this.day = i);
            }
        ],
        w: [
            r,
            l("week")
        ],
        ww: [
            i,
            l("week")
        ],
        M: [
            r,
            l("month")
        ],
        MM: [
            i,
            l("month")
        ],
        MMM: [
            a,
            function(t) {
                var e = u("months"), n = (u("monthsShort") || e.map(function(t) {
                    return t.slice(0, 3);
                })).indexOf(t) + 1;
                if (n < 1) throw new Error;
                this.month = n % 12 || n;
            }
        ],
        MMMM: [
            a,
            function(t) {
                var e = u("months").indexOf(t) + 1;
                if (e < 1) throw new Error;
                this.month = e % 12 || e;
            }
        ],
        Y: [
            /[+-]?\d+/,
            l("year")
        ],
        YY: [
            i,
            function(t) {
                this.year = s(t);
            }
        ],
        YYYY: [
            /\d{4}/,
            l("year")
        ],
        Z: c,
        ZZ: c
    };
    function d(n) {
        var i, r;
        i = n;
        r = o && o.formats;
        for(var a = (n = i.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(e, n, i) {
            var a = i && i.toUpperCase();
            return n || r[i] || t[i] || r[a].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(t, e, n) {
                return e || n.slice(1);
            });
        })).match(e), s = a.length, l = 0; l < s; l += 1){
            var c = a[l], u = h[c], A = u && u[0], d = u && u[1];
            a[l] = d ? {
                regex: A,
                parser: d
            } : c.replace(/^\[|\]$/g, "");
        }
        return function(t) {
            for(var e = {}, n = 0, i = 0; n < s; n += 1){
                var r = a[n];
                if ("string" == typeof r) i += r.length;
                else {
                    var o = r.regex, l = r.parser, c = t.slice(i), u = o.exec(c)[0];
                    l.call(e, u);
                    t = t.replace(u, "");
                }
            }
            return function(t) {
                var e = t.afternoon;
                if (void 0 !== e) {
                    var n = t.hours;
                    e ? n < 12 && (t.hours += 12) : 12 === n && (t.hours = 0);
                    delete t.afternoon;
                }
            }(e), e;
        };
    }
    return function(t, e, n) {
        n.p.customParseFormat = !0;
        t && t.parseTwoDigitYear && (s = t.parseTwoDigitYear);
        var i = e.prototype, r = i.parse;
        i.parse = function(t) {
            var e = t.date, i = t.utc, a = t.args;
            this.$u = i;
            var s = a[1];
            if ("string" == typeof s) {
                var l = !0 === a[2], c = !0 === a[3], u = l || c, A = a[2];
                c && (A = a[2]);
                o = this.$locale();
                !l && A && (o = n.Ls[A]);
                this.$d = function(t, e, n, i) {
                    try {
                        if ([
                            "x",
                            "X"
                        ].indexOf(e) > -1) return new Date(("X" === e ? 1e3 : 1) * t);
                        var r = d(e)(t), a = r.year, o = r.month, s = r.day, l = r.hours, c = r.minutes, u = r.seconds, A = r.milliseconds, h = r.zone, f = r.week, p = new Date, g = s || (a || o ? 1 : p.getDate()), v = a || p.getFullYear(), m = 0;
                        a && !o || (m = o > 0 ? o - 1 : p.getMonth());
                        var y, w = l || 0, b = c || 0, x = u || 0, B = A || 0;
                        return h ? new Date(Date.UTC(v, m, g, w, b, x, B + 60 * h.offset * 1e3)) : n ? new Date(Date.UTC(v, m, g, w, b, x, B)) : (y = new Date(v, m, g, w, b, x, B), f && (y = i(y).week(f).toDate()), y);
                    } catch (t) {
                        return new Date("");
                    }
                }(e, s, i, n);
                this.init();
                A && !0 !== A && (this.$L = this.locale(A).$L);
                u && e != this.format(s) && (this.$d = new Date(""));
                o = {};
            } else if (s instanceof Array) for(var h = s.length, f = 1; f <= h; f += 1){
                a[1] = s[f - 1];
                var p = n.apply(this, a);
                if (p.isValid()) {
                    this.$d = p.$d;
                    this.$L = p.$L;
                    this.init();
                    break;
                }
                f === h && (this.$d = new Date(""));
            }
            else r.call(this, t);
        };
    };
}();

export default extendLocale;
