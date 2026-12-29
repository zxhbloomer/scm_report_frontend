var i = require("./module-3.js"), r = require("./module-150.js"), a = require("./module-174.js").retrieveRawValue;
module.exports = function(t, e) {
    var n = e.getModel("aria");
    if (n.get("show")) if (n.get("description")) t.setAttribute("aria-label", n.get("description"));
    else {
        var o = 0;
        e.eachSeries(function(t, e) {
            ++o;
        }, this);
        var s, l = n.get("data.maxCount") || 10, c = n.get("series.maxCount") || 10, u = Math.min(o, c);
        if (!(o < 1)) {
            var A = function() {
                var t = e.getModel("title").option;
                t && t.length && (t = t[0]);
                return t && t.text;
            }();
            s = A ? d(f("general.withTitle"), {
                title: A
            }) : f("general.withoutTitle");
            var h = [];
            s += d(f(o > 1 ? "series.multiple.prefix" : "series.single.prefix"), {
                seriesCount: o
            });
            e.eachSeries(function(t, e) {
                if (e < u) {
                    var n, i = t.get("name"), s = "series." + (o > 1 ? "multiple" : "single") + ".";
                    n = d(n = f(i ? s + "withName" : s + "withoutName"), {
                        seriesId: t.seriesIndex,
                        seriesName: t.get("name"),
                        seriesType: (m = t.subType, r.series.typeNames[m] || "自定义图")
                    });
                    var c = t.getData();
                    window.data = c;
                    c.count() > l ? n += d(f("data.partialData"), {
                        displayCnt: l
                    }) : n += f("data.allData");
                    for(var A = [], p = 0; p < c.count(); p++)if (p < l) {
                        var g = c.getName(p), v = a(c, p);
                        A.push(d(f(g ? "data.withName" : "data.withoutName"), {
                            name: g,
                            value: v
                        }));
                    }
                    n += A.join(f("data.separator.middle")) + f("data.separator.end");
                    h.push(n);
                }
                var m;
            });
            s += h.join(f("series.multiple.separator.middle")) + f("series.multiple.separator.end");
            t.setAttribute("aria-label", s);
        }
    }
    function d(t, e) {
        if ("string" != typeof t) return t;
        var n = t;
        return i.each(e, function(t, e) {
            n = n.replace(new RegExp("\\{\\s*" + e + "\\s*\\}", "g"), t);
        }), n;
    }
    function f(t) {
        var e = n.get(t);
        if (null == e) {
            for(var i = t.split("."), a = r.aria, o = 0; o < i.length; ++o)a = a[i[o]];
            return a;
        }
        return e;
    }
};
