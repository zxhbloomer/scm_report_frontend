var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-114.js"), o = require("./module-150.js"), s = require("./module-153.js"), l = o.toolbox.dataView, c = new Array(60).join("-"), u = "\t";
function A(t) {
    return r.map(t, function(t) {
        var e = t.getRawData(), n = [
            t.name
        ], i = [];
        return e.each(e.dimensions, function() {
            for(var t = arguments.length, r = arguments[t - 1], a = e.getName(r), o = 0; o < t - 1; o++)i[o] = arguments[o];
            n.push((a ? a + u : "") + i.join(u));
        }), n.join("\n");
    }).join("\n\n" + c + "\n\n");
}
function h(t) {
    return t.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
}
var d = new RegExp("[" + u + "]+", "g");
function f(t, e) {
    var n = t.split(new RegExp("\n*" + c + "\n*", "g")), i = {
        series: []
    };
    return r.each(n, function(t, n) {
        if (function(t) {
            if (t.slice(0, t.indexOf("\n")).indexOf(u) >= 0) return !0;
        }(t)) {
            var a = function(t) {
                for(var e = t.split(/\n+/g), n = h(e.shift()).split(d), i = [], a = r.map(n, function(t) {
                    return {
                        name: t,
                        data: []
                    };
                }), o = 0; o < e.length; o++){
                    var s = h(e[o]).split(d);
                    i.push(s.shift());
                    for(var l = 0; l < s.length; l++)a[l] && (a[l].data[o] = s[l]);
                }
                return {
                    series: a,
                    categories: i
                };
            }(t), o = e[n], s = o.axisDim + "Axis";
            o && (i[s] = i[s] || [], i[s][o.axisIndex] = {
                data: a.categories
            }, i.series = i.series.concat(a.series));
        } else {
            a = function(t) {
                for(var e = t.split(/\n+/g), n = h(e.shift()), i = [], r = 0; r < e.length; r++){
                    var a = h(e[r]);
                    if (a) {
                        var o, s = a.split(d), l = "", c = !1;
                        isNaN(s[0]) ? (c = !0, l = s[0], s = s.slice(1), i[r] = {
                            name: l,
                            value: []
                        }, o = i[r].value) : o = i[r] = [];
                        for(var u = 0; u < s.length; u++)o.push(+s[u]);
                        1 === o.length && (c ? i[r].value = o[0] : i[r] = o[0]);
                    }
                }
                return {
                    name: n,
                    data: i
                };
            }(t);
            i.series.push(a);
        }
    }), i;
}
function p(t) {
    this._dom = null;
    this.model = t;
}
function g(t, e) {
    return r.map(t, function(t, n) {
        var i = e && e[n];
        if (r.isObject(i) && !r.isArray(i)) {
            r.isObject(t) && !r.isArray(t) || (t = {
                value: t
            });
            var a = null != i.name && null == t.name;
            return t = r.defaults(t, i), a && delete t.name, t;
        }
        return t;
    });
}
p.defaultOption = {
    show: !0,
    readOnly: !1,
    optionToContent: null,
    contentToOption: null,
    icon: "M17.5,17.3H33 M17.5,17.3H33 M45.4,29.5h-28 M11.5,2v56H51V14.8L38.4,2H11.5z M38.4,2.2v12.7H51 M45.4,41.7h-28",
    title: r.clone(l.title),
    lang: r.clone(l.lang),
    backgroundColor: "#fff",
    textColor: "#000",
    textareaColor: "#fff",
    textareaBorderColor: "#333",
    buttonColor: "#c23531",
    buttonTextColor: "#fff"
};
p.prototype.onclick = function(t, e) {
    var n = e.getDom(), i = this.model;
    this._dom && n.removeChild(this._dom);
    var o = document.createElement("div");
    o.style.cssText = "position:absolute;left:5px;top:5px;bottom:5px;right:5px;";
    o.style.backgroundColor = i.get("backgroundColor") || "#fff";
    var s = document.createElement("h4"), l = i.get("lang") || [];
    s.innerHTML = l[0] || i.get("title");
    s.style.cssText = "margin: 10px 20px;";
    s.style.color = i.get("textColor");
    var h = document.createElement("div"), d = document.createElement("textarea");
    h.style.cssText = "display:block;width:100%;overflow:auto;";
    var p = i.get("optionToContent"), g = i.get("contentToOption"), v = function(t) {
        var e, n, i = function(t) {
            var e = {}, n = [], i = [];
            return t.eachRawSeries(function(t) {
                var r = t.coordinateSystem;
                if (!r || "cartesian2d" !== r.type && "polar" !== r.type) n.push(t);
                else {
                    var a = r.getBaseAxis();
                    if ("category" === a.type) {
                        var o = a.dim + "_" + a.index;
                        e[o] || (e[o] = {
                            categoryAxis: a,
                            valueAxis: r.getOtherAxis(a),
                            series: []
                        }, i.push({
                            axisDim: a.dim,
                            axisIndex: a.index
                        }));
                        e[o].series.push(t);
                    } else n.push(t);
                }
            }), {
                seriesGroupByCategoryAxis: e,
                other: n,
                meta: i
            };
        }(t);
        return {
            value: r.filter([
                (e = i.seriesGroupByCategoryAxis, n = [], r.each(e, function(t, e) {
                    var i = t.categoryAxis, a = t.valueAxis.dim, o = [
                        " "
                    ].concat(r.map(t.series, function(t) {
                        return t.name;
                    })), s = [
                        i.model.getCategories()
                    ];
                    r.each(t.series, function(t) {
                        var e = t.getRawData();
                        s.push(t.getRawData().mapArray(e.mapDimension(a), function(t) {
                            return t;
                        }));
                    });
                    for(var l = [
                        o.join(u)
                    ], c = 0; c < s[0].length; c++){
                        for(var A = [], h = 0; h < s.length; h++)A.push(s[h][c]);
                        l.push(A.join(u));
                    }
                    n.push(l.join("\n"));
                }), n.join("\n\n" + c + "\n\n")),
                A(i.other)
            ], function(t) {
                return t.replace(/[\n\t\s]/g, "");
            }).join("\n\n" + c + "\n\n"),
            meta: i.meta
        };
    }(t);
    if ("function" == typeof p) {
        var m = p(e.getOption());
        "string" == typeof m ? h.innerHTML = m : r.isDom(m) && h.appendChild(m);
    } else h.appendChild(d), d.readOnly = i.get("readOnly"), d.style.cssText = "width:100%;height:100%;font-family:monospace;font-size:14px;line-height:1.6rem;", d.style.color = i.get("textColor"), d.style.borderColor = i.get("textareaBorderColor"), d.style.backgroundColor = i.get("textareaColor"), d.value = v.value;
    var y = v.meta, w = document.createElement("div");
    w.style.cssText = "position:absolute;bottom:0;left:0;right:0;";
    var b = "float:right;margin-right:20px;border:none;cursor:pointer;padding:2px 5px;font-size:12px;border-radius:3px", x = document.createElement("div"), B = document.createElement("div");
    b += ";background-color:" + i.get("buttonColor");
    b += ";color:" + i.get("buttonTextColor");
    var C = this;
    function _() {
        n.removeChild(o);
        C._dom = null;
    }
    a.addEventListener(x, "click", _);
    a.addEventListener(B, "click", function() {
        var t;
        try {
            t = "function" == typeof g ? g(h, e.getOption()) : f(d.value, y);
        } catch (t) {
            throw _(), new Error("Data view format error " + t);
        }
        t && e.dispatchAction({
            type: "changeDataView",
            newOption: t
        });
        _();
    });
    x.innerHTML = l[1];
    B.innerHTML = l[2];
    B.style.cssText = b;
    x.style.cssText = b;
    !i.get("readOnly") && w.appendChild(B);
    w.appendChild(x);
    o.appendChild(s);
    o.appendChild(h);
    o.appendChild(w);
    h.style.height = n.clientHeight - 80 + "px";
    n.appendChild(o);
    this._dom = o;
};
p.prototype.remove = function(t, e) {
    this._dom && e.getDom().removeChild(this._dom);
};
p.prototype.dispose = function(t, e) {
    this.remove(t, e);
};
s.register("dataView", p);
i.registerAction({
    type: "changeDataView",
    event: "dataViewChanged",
    update: "prepareAndUpdate"
}, function(t, e) {
    var n = [];
    r.each(t.newOption.series, function(t) {
        var i = e.getSeriesByName(t.name)[0];
        if (i) {
            var a = i.get("data");
            n.push({
                name: t.name,
                data: g(t.data, a)
            });
        } else n.push(r.extend({
            type: "scatter"
        }, t));
    });
    e.mergeOption(r.defaults({
        series: n
    }, t.newOption));
});
var v = p;
module.exports = v;
