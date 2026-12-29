"use strict";

import r from "../jmsheet/module-37.js";
import o from "../jmsheet/module-42.js";
import l from "../jmsheet/module-49.js";
import u from "../jmsheet/module-50.js";
import h from "../jmsheet/module-24.js";
import f from "../jmsheet/module-11.js";
import g from "../jmsheet/module-29.js";
import m from "../jmsheet/module-25.js";
import w from "../jmsheet/module-30.js";
import B from "../jmsheet/module-31.js";
import _ from "../jmsheet/module-39.js";
import k from "../jmsheet/module-40.js";
import L from "../jmsheet/module-1.js";
import T from "../jmsheet/module-2.js";
import F from "../jmsheet/module-35.js";
import O from "../jmsheet/module-19.js";
import N from "../jmsheet/module-22.js";
import Q from "../jmsheet/module-7.js";
import H from "../jmsheet/module-4.js";
import z from "../jmsheet/module-34.js";
import G from "../jmsheet/module-43.js";
import K from "../jmsheet/module-100.js";
import X from "../jmsheet/module-33.js";
import J from "../jmsheet/module-41.js";
import $ from "../jmsheet/module-96.js";
import et from "../jmsheet/module-26.js";
import it from "../jmsheet/module-8.js";
import at from "../jmsheet/module-77.js";
import st from "../jmsheet/module-46.js";
import ct from "../jmsheet/module-36.js";
import At from "../jmsheet/module-28.js";
import dt from "../jmsheet/module-107.js";
import pt from "../jmsheet/module-52.js";
import * as gt from "../jmsheet/module-45.js";
import * as vt from "../jmsheet/module-83.js";
import * as mt from "../jmsheet/module-249.js";
import * as yt from "../jmsheet/module-134.js";
import * as wt from "../jmsheet/module-56.js";
import * as bt from "../jmsheet/module-10.js";
import * as xt from "../jmsheet/module-81.js";
import * as Bt from "../jmsheet/module-59.js";
import * as Ct from "../jmsheet/module-55.js";
import * as _t from "../jmsheet/module-159.js";
function St(t, e) {
  var n = f(t);
  if (g()) {
    var i = g(t);
    e && (i = m(i).call(i, function (e) {
      return w(t, e).enumerable;
    }));
    n.push.apply(n, i);
  }
  return n;
}
function kt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n,
      i,
      r = null != arguments[e] ? arguments[e] : {};
    e % 2 ? Q(n = St(Object(r), !0)).call(n, function (e) {
      F(t, e, r[e]);
    }) : B() ? _(t, B(r)) : Q(i = St(Object(r))).call(i, function (e) {
      k(t, e, w(r, e));
    });
  }
  return t;
}
function It(t, e) {
  var n = void 0 !== l() && u(t) || t["@@iterator"];
  if (!n) {
    if (h(t) || (n = function (t, e) {
      if (t) {
        var n;
        if ("string" == typeof t) return Lt(t, e);
        var i = r(n = {}.toString.call(t)).call(n, 8, -1);
        return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? o(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? Lt(t, e) : void 0;
      }
    }(t)) || e && t && "number" == typeof t.length) {
      n && (t = n);
      var i = 0,
        a = function () {};
      return {
        s: a,
        n: function () {
          return i >= t.length ? {
            done: !0
          } : {
            done: !1,
            value: t[i++]
          };
        },
        e: function (t) {
          throw t;
        },
        f: a
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var s,
    c = !0,
    A = !1;
  return {
    s: function () {
      n = n.call(t);
    },
    n: function () {
      var t = n.next();
      return c = t.done, t;
    },
    e: function (t) {
      A = !0;
      s = t;
    },
    f: function () {
      try {
        c || null == n.return || n.return();
      } finally {
        if (A) throw s;
      }
    }
  };
}
function Lt(t, e) {
  (null == e || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
var Mt = 5,
  Tt = {
    fillStyle: "#f4f5f8"
  },
  Dt = {
    fillStyle: "#fff",
    lineWidth: Bt.f,
    strokeStyle: "#e6e6e6"
  },
  Ft = {
    fillStyle: "red",
    lineWidth: 1.5,
    strokeStyle: "#4b89ff"
  };
var Et = ["img", "qrcode", "barcode", "richText", "base64Img"];
function Ot(t, e) {
  var n = this.data.cellRect(t, e),
    i = n.left,
    r = n.top,
    a = n.width,
    o = n.height,
    s = n.cell,
    l = new Bt.b(i, r, a, o, Mt);
  return s.lineStart && s.lineStart.length > 0 && l.setLineStart(s.lineStart), s.merge && l.isMergeCell(), l;
}
function Pt(t, e, n, i, r) {
  var a = this.data,
    o = a.scroll,
    s = (o.x, o.y, a.cellRect(t, e, r)),
    l = s.left,
    c = s.top,
    u = s.width,
    A = s.height,
    h = s.cell,
    d = new Bt.b(l - i, c - n, u, A, Mt);
  return h.lineStart && h.lineStart.length > 0 && d.setLineStart(h.lineStart), h.merge && d.isMergeCell(), d;
}
var Nt = function (t, e, n) {
  var i,
    r,
    a,
    o,
    s,
    l,
    c = n.hidden,
    u = [],
    A = [];
  null !== (i = c.rows) && void 0 !== i && i.length && Q(s = c.rows).call(s, function (t) {
    var e = t.split(":"),
      i = O(e, 2),
      r = i[0],
      a = i[1];
    A.push({
      sri: +r,
      eri: +a,
      sci: 0,
      eci: n.cols.len - 1
    });
  });
  null !== (r = c.cols) && void 0 !== r && r.length && Q(l = c.cols).call(l, function (t) {
    var e = t.split(":"),
      i = O(e, 2),
      r = i[0],
      a = i[1];
    u.push({
      sci: +r,
      eci: +a,
      sri: 0,
      eri: n.rows.len - 1
    });
  });
  return o = H(a = []).call(a, u, A), !!z(o).call(o, function (n) {
    var i = n.sri,
      r = n.eri,
      a = n.sci,
      o = n.eci;
    return t >= i && t <= r && e >= a && e <= o;
  });
};
function Ut(t, e, n) {
  var i = this,
    r = this.draw,
    a = this.data,
    o = a.sortedRowMap,
    s = t;
  o.has(t) && (s = o.get(t));
  var l = a.getCell(s, e);
  if (null !== l && "{}" != G(l)) {
    var c = !1;
    "editable" in l && 0 == l.editable && (c = !0);
    var u = a.getCellStyleOrDefault(s, e),
      A = Ot.call(this, t, e);
    "#ffffff" === u.bgcolor && Nt(s, e, a) ? A.bgcolor = "transparent" : A.bgcolor = u.bgcolor;
    void 0 !== u.border && (A.setBorders(u.border), r.strokeBorders(A));
    " " == l.text && (A.spaceCell = !0, !0 === a.settings.readOnly && (A.readOnly = !0));
    r.rect(A, function () {
      var o,
        h,
        d = l.text || "";
      if (o = d, "[object Object]" == Object.prototype.toString.call(o) && (d = G(d)), 1 == a.settings.readOnly) {
        if (d = N(h = d.toString()).call(h, "=DB") >= 0 ? a.getExpRealValue(d) : mt.a.render(d, yt.b, function (t, e) {
          return a.getCellTextOrDefault(e, t);
        }), 1 == a.settings.expReplace && (l.text = d), d && u.format && 1 != (null == l ? void 0 : l.hidden)) if ("number" == u.format) d = l.decimalPlaces || 0 === l.decimalPlaces || "0" === l.decimalPlaces ? Object(wt.c)(d, l.decimalPlaces) : wt.b[u.format].render(d);else {
          var f;
          if (l.decimalPlaces || 0 === l.decimalPlaces) {
            if (!K(Number(d)) && "" != X(f = String(d)).call(f)) {
              var p = l.decimalPlaces;
              "percent" == u.format && (p = +l.decimalPlaces + 2);
              d = Object(wt.c)(d, p);
            }
          }
          d = wt.b[u.format].render(d);
        }
      } else (N(d).call(d, "=DB") >= 0 || N(d).call(d, "=db") >= 0) && a.addExpression(d), r.groupArrow(A, l), r.drawMark(t, e, l, A);
      if (function (t, e) {
        return !(!t || !t.text) && (1 == e ? N(Et).call(Et, t.display) >= 0 : N(n = t.text).call(n, "$") >= 0 || N(i = t.text).call(i, "#") >= 0 ? "qrcode" == t.display || "barcode" == t.display : N(Et).call(Et, t.display) >= 0);
        var n, i;
      }(l, a.settings.readOnly)) {
        console.log(s, e);
        var g = {
          ri: s,
          ci: e,
          config: l.config,
          left: A.x,
          top: A.y,
          width: A.width,
          height: A.height,
          display: l.display,
          text: l.text,
          rendered: l.rendered
        };
        i.cellRenderEvent(g);
      } else {
        var v,
          m = J({}, u.font);
        m.size = Object(vt.c)(m.size);
        var y = {
          align: u.align,
          valign: u.valign,
          font: m,
          color: u.color,
          strike: u.strike,
          underline: u.underline
        };
        "link" == l.display && (d || 0 == d) && X(v = d + "").call(v).length > 0 && (y.color = a.getLinkCellColor(l), y.underline = !0);
        r.text(d, A, y, u.textwrap, function (t) {
          if (t && 1 == a.settings.readOnly) {
            var e = t,
              i = a.rows.getHeight(s);
            if (l.merge) {
              var r = l.merge;
              if (r[0] > 0) {
                var o = a.rows.sumHeight(s, Number(s) + r[0] + 1);
                if (o < t) {
                  var c = t - o;
                  e = Number(i) + Number(c);
                } else e = i;
              }
            }
            if (n) n(t - i);
            a.rows.setAutoLineHeight(s, e);
          }
        }, l);
        a.validations.getError(t, e) && r.error(A);
        c && r.frozen(A);
      }
    });
  }
}
function Qt(t, e) {
  var n = this.draw,
    i = this.data,
    r = i.sortedRowMap,
    a = t;
  r.has(t) && (a = r.get(t));
  var o = i.getCell(a, e);
  if (null !== o && "{}" != G(o)) {
    var s = !1;
    "editable" in o && 0 == o.editable && (s = !0);
    var l = i.getCellStyleOrDefault(a, e),
      c = Ot.call(this, t, e);
    c.bgcolor = l.bgcolor;
    void 0 !== l.border && (c.setBorders(l.border), n.strokeBorders(c));
    var u,
      A = o.text || "";
    if (1 == i.settings.readOnly) N(u = A.toString()).call(u, "=DB") >= 0 ? A = i.getExpRealValue(A) : (A = mt.a.render(A, yt.b, function (t, e) {
      return i.getCellTextOrDefault(e, t);
    }), l.format && A && (A = wt.b[l.format].render(A)));
    !A || N(Et).call(Et, o.display) >= 0 || n.rectPrint(c, function () {
      l.format && (A = wt.b[l.format].render(A));
      var r = J({}, l.font);
      r.size = Object(vt.c)(r.size);
      n.text(A, c, {
        align: l.align,
        valign: l.valign,
        font: r,
        color: l.color,
        strike: l.strike,
        underline: l.underline,
        isDrawText: !1
      }, l.textwrap, function (t) {
        t && 1 == i.settings.readOnly && i.rows.setAutoLineHeight(a, t);
      });
      i.validations.getError(t, e) && n.error(c);
      s && n.frozen(c);
    });
  }
}
function Rt(t) {
  var e = this,
    n = this.data,
    i = this.draw;
  if (t) {
    var r = n.autoFilter;
    if (!r.active()) return;
    var a = r.hrange();
    t.intersects(a) && a.each(function (t, n) {
      var r = Ot.call(e, t, n);
      i.dropdown(r);
    });
  }
}
function Ht(t, e, n, i, r) {
  var a = this,
    o = this.draw,
    s = this.data;
  o.save();
  o.translate(e, n).translate(i, r);
  var l = s.exceptRowSet,
    c = s.exceptRowTotalHeight(t.sri, t.eri);
  o.save();
  o.translate(0, -c);
  t.each(function (t, e) {
    Ut.call(a, t, e, function (e) {
      a.addRowHeight(t, e);
    });
  }, function (t) {
    return function (t) {
      var e = l.has(t);
      if (e) {
        var n = s.rows.getHeight(t);
        o.translate(0, -n);
      }
      return !e;
    }(t);
  });
  o.restore();
  var u = new $();
  o.save();
  o.translate(0, -c);
  s.eachMergesInView(t, function (t) {
    var e = t.sri,
      n = t.sci,
      i = t.eri;
    if (l.has(e)) {
      if (!u.has(e)) {
        u.add(e);
        var r = s.rows.sumHeight(e, i + 1);
        o.translate(0, -r);
      }
    } else Ut.call(a, e, n, function (t) {
      a.addRowHeight(e, t);
    });
  });
  o.restore();
  Rt.call(this, t);
  o.restore();
  _t.a.clear();
}
function jt(t, e, n, i) {
  var r = this.draw;
  r.save();
  r.attr({
    fillStyle: "rgba(75, 137, 255, 0.08)"
  }).fillRect(t, e, n, i);
  r.restore();
}
function zt(t, e, n, i, r, a) {
  var o = this,
    s = this.draw,
    l = this.data,
    c = e.h,
    u = e.w,
    A = a + i,
    h = r + n;
  s.save();
  s.attr(Tt);
  "all" !== t && "left" !== t || s.fillRect(0, A, n, c);
  "all" !== t && "top" !== t || s.fillRect(h, 0, u, i);
  var d = l.selector.range,
    f = d.sri,
    p = d.sci,
    g = d.eri,
    v = d.eci;
  s.attr({
    textAlign: "center",
    textBaseline: "middle",
    font: "500 ".concat(Object(Bt.d)(12), "px Source Sans Pro"),
    fillStyle: "#585757",
    lineWidth: Object(Bt.f)(),
    strokeStyle: "#e6e6e6"
  });
  "all" !== t && "left" !== t || (l.rowEach(e.sri, e.eri, function (t, e, i) {
    var r = A + e,
      a = t;
    s.line([0, r], [n, r]);
    f <= a && a < g + 1 && jt.call(o, 0, r, n, i);
    s.fillText(a + 1, n / 2, r + i / 2);
  }), s.line([0, c + A], [n, c + A]), s.line([n, A], [n, c + A]));
  "all" !== t && "top" !== t || (l.colEach(e.sci, e.eci, function (t, e, n) {
    var r = h + e,
      a = t;
    s.line([r, 0], [r, i]);
    p <= a && a < v + 1 && jt.call(o, r, 0, n, i);
    s.fillText(Object(gt.d)(a), r + n / 2, i / 2);
  }), s.line([u + h, 0], [u + h, i]), s.line([0, i], [u + h, i]));
  s.restore();
}
function Vt(t, e) {
  var n = this.draw;
  n.save();
  n.attr({
    fillStyle: "#f4f5f8"
  }).fillRect(0, 0, t, e);
  n.restore();
}
function Gt(t, e, n, i, r) {
  var a = t.sri,
    o = t.sci,
    s = t.eri,
    l = t.eci,
    c = t.w,
    u = t.h,
    A = this.draw,
    h = this.data,
    d = h.settings;
  A.save();
  A.attr(Dt).translate(e + i, n + r);
  A.clearRect(0, 0, c, u);
  d.showGrid ? (h.rowEach(a, s, function (t, e, n) {
    t !== a && A.line([0, e], [c, e]);
    t === s && A.line([0, e + n], [c, e + n]);
  }), h.colEach(o, l, function (t, e, n) {
    t !== o && A.line([e, 0], [e, u]);
    t === l && A.line([e + n, 0], [e + n, u]);
  }), A.restore(), Wt.call(this, e, n, i, r)) : A.restore();
}
function Wt(t, e, n, i) {
  this.draw;
  var r = this.data,
    a = r.hidden;
  if (a.rows.length) {
    var o,
      s = [];
    Q(o = a.rows).call(o, function (t) {
      var e = t.split(":"),
        n = O(e, 2),
        i = n[0],
        a = n[1];
      s.push({
        sri: +i,
        eri: +a,
        sci: 0,
        eci: r.cols.len - 1
      });
    });
    Kt.call(this, s, "隐藏行", t, e, n, i);
  }
  if (a.cols.length) {
    var l,
      c = [];
    Q(l = a.cols).call(l, function (t) {
      var e = t.split(":"),
        n = O(e, 2),
        i = n[0],
        a = n[1];
      c.push({
        sci: +i,
        eci: +a,
        sri: 0,
        eri: r.rows.len - 1
      });
    });
    Kt.call(this, c, "隐藏列", t, e, n, i);
  }
}
function Kt(t, e, n, i, r, a) {
  var o = this.draw,
    s = this.data;
  s.cols;
  s.rows;
  Q(t).call(t, function (t) {
    o.save();
    o.translate(n + r, i + a);
    var e = t.sci,
      l = t.eci,
      c = t.sri,
      u = t.eri,
      A = new Ct.a(c, e, u, l),
      h = s.getRect(A),
      d = h.width,
      f = h.height,
      p = h.top,
      g = h.left;
    !function (t) {
      var e = t.gridSize,
        n = void 0 === e ? 10 : e,
        i = (t.diagonalSpacing, t.lineWidth),
        r = void 0 === i ? 1 : i,
        a = t.color,
        o = void 0 === a ? "#dedddd" : a,
        s = t.ctx,
        l = t.boxW,
        c = t.boxH,
        u = t.left,
        A = void 0 === u ? 0 : u,
        h = t.top,
        d = void 0 === h ? 0 : h;
      console.log("left:", A);
      n = Object(Bt.d)(n);
      r = Object(Bt.d)(r);
      l = Object(Bt.d)(l);
      c = Object(Bt.d)(c);
      A = Object(Bt.d)(A);
      d = Object(Bt.d)(d);
      s.lineWidth = r;
      var f = document.createElement("canvas"),
        p = f.getContext("2d");
      f.width = n;
      f.height = n;
      p.beginPath();
      p.moveTo(0, n);
      p.lineTo(n, 0);
      p.strokeStyle = o;
      p.lineWidth = r;
      p.stroke();
      s.fillStyle = s.createPattern(f, "repeat");
      s.fillRect(A, d, l, c);
    }({
      ctx: o.ctx,
      boxW: d,
      boxH: f,
      left: g,
      top: p
    });
    o.restore();
  });
}
function qt(t, e, n, i) {
  var r = this.draw,
    a = this.data,
    o = a.viewWidth() - t,
    s = a.viewHeight() - e;
  r.save().translate(t, e).attr({
    strokeStyle: a.freezeLineColor
  });
  r.line([0, i], [o, i]);
  r.line([n, 0], [n, s]);
  r.restore();
}
function Xt(t) {
  this.draw.img(t);
}
function Yt(t, e, n, i, r) {
  var a = t.sri,
    o = t.sci,
    s = t.eri,
    l = t.eci,
    c = t.w,
    u = t.h,
    A = this.draw,
    h = this.data,
    d = h.settings;
  A.save();
  A.attr(Dt).translate(e + i, n + r);
  A.clearRect(0, 0, c, u);
  d.showGrid ? (A.line([0, 0], [c, 0]), A.line([x, 0], [x, u]), console.log("划线开始-------------"), h.rowEach(a, s, function (t, e, n) {
    t !== a && A.line([0, e], [c, e]);
    t === s && A.line([0, e + n], [c, e + n]);
  }), h.colEach(o, l, function (t, e, n) {
    t !== o && A.line([e, 0], [e, u]);
    t === l && A.line([e + n, 0], [e + n, u]);
  }), console.log("划线结束-------------"), A.restore()) : A.restore();
}
function Jt(t, e, n, i, r) {
  var a = this.draw,
    o = this.data,
    s = o.sortedRowMap,
    l = t;
  s.has(t) && (l = s.get(t));
  var c = o.getCell(l, e);
  if (null !== c && "{}" != G(c)) {
    var u = !1;
    "editable" in c && 0 == c.editable && (u = !0);
    var A = o.getCellStyleOrDefault(l, e),
      h = Pt.call(this, t, e, n, i, r);
    h.bgcolor = A.bgcolor;
    void 0 !== A.border && (h.setBorders(A.border), a.strokeBorders(h));
    var d,
      f = c.text || "";
    if (1 == o.settings.readOnly) {
      if ((f = N(d = f.toString()).call(d, "=DB") >= 0 ? o.getExpRealValue(f) : mt.a.render(f, yt.b, function (t, e) {
        return o.getCellTextOrDefault(e, t);
      })) && A.format) if ("number" == A.format) f = c.decimalPlaces || 0 === c.decimalPlaces || "0" === c.decimalPlaces ? Object(wt.c)(f, c.decimalPlaces) : wt.b[A.format].render(f);else {
        var p;
        if (c.decimalPlaces || 0 === c.decimalPlaces) {
          if (!K(Number(f)) && "" != X(p = String(f)).call(p)) {
            var g = c.decimalPlaces;
            "percent" == A.format && (g = +c.decimalPlaces + 2);
            f = Object(wt.c)(f, g);
          }
        }
        f = wt.b[A.format].render(f);
      }
    }
    var v = o.displayConfig;
    a.rectPrint(h, function () {
      if (N(Et).call(Et, c.display) >= 0 && X(f).call(f).length > 0) {
        var n;
        if (c.text) {
          if (console.log("cell.rendered", c.rendered), n = "qrcode" == c.display ? document.getElementById("qr-".concat(c.rendered)).firstChild : document.getElementById("".concat(c.rendered)).querySelector("img")) {
            var i = {};
            if (c.config) {
              var r = v[c.config];
              i.height = r.height;
              "qrcode" == c.display && (i.width = r.width);
            } else if ("qrcode" == c.display) {
              var s = h.width > h.height ? h.height : h.width;
              i.width = s;
              i.height = s;
            }
            var d = J(kt({}, c), {
              left: h.x,
              top: h.y,
              width: h.width,
              height: h.height,
              display: c.display
            }, i);
            n.crossorigin = "Anonymous";
            a.cellLayerImage(d, n);
          }
        }
      } else {
        var p = J({}, A.font);
        p.size = Object(vt.c)(p.size);
        a.text(f, h, {
          align: A.align,
          valign: A.valign,
          font: p,
          color: A.color,
          strike: A.strike,
          underline: A.underline
        }, A.textwrap, function (t) {
          t && 1 == o.settings.readOnly && o.rows.setAutoLineHeight(l, t);
        });
        o.validations.getError(t, e) && a.error(h);
        u && a.frozen(h);
      }
    });
  }
}
function Zt(t, e, n, i, r, a) {
  var o = this,
    s = this.draw,
    l = this.data;
  s.save();
  s.translate(e, n).translate(0, 0);
  !0 === a && s.translate(-1, -2);
  var c = l.exceptRowSet,
    u = l.exceptRowTotalHeight(t.sri, t.eri);
  s.save();
  s.translate(0, -u);
  console.log("===============begin");
  var A = t.eci;
  t.each(function (t, e) {
    Jt.call(o, t, e, i, r, A);
  }, function (t) {
    return function (t) {
      var e = c.has(t);
      if (e) {
        var n = l.rows.getHeight(t);
        s.translate(0, -n);
      }
      return !e;
    }(t);
  });
  s.restore();
  console.log("===============end");
  var h = new $();
  s.save();
  s.translate(0, -u);
  l.eachMergesInView(t, function (t) {
    var e = t.sri,
      n = t.sci,
      i = t.eri;
    if (c.has(e)) {
      if (!h.has(e)) {
        h.add(e);
        var r = l.rows.sumHeight(e, i + 1);
        s.translate(0, -r);
      }
    } else Qt.call(o, e, n);
  });
  s.restore();
  Rt.call(this, t);
  s.restore();
  _t.a.clear();
}
function $t(t, e) {
  var n = t.width,
    i = t.height,
    r = t.top,
    a = t.left,
    o = it(r) + it(i),
    s = it(a) + it(n),
    l = it(e.x),
    c = it(e.y);
  return a = it(a, 10), r = it(r, 10), l <= s && l >= a && c <= o && c >= r;
}
function te() {
  var t = this.data,
    e = t.fixedPrintHeadRows,
    n = t.fixedPrintTailRows,
    i = t.loopBlockList,
    r = t.zonedEditionList,
    a = t.hiddenCells,
    o = t.hidden,
    s = t.recordSubTableOrCollection;
  ee.call(this, i, "循环块");
  ee.call(this, r, "分版");
  ee.call(this, e, "固定打印表头");
  ee.call(this, n, "固定打印表尾");
  ee.call(this, a, "隐藏");
  ee.call(this, o.rows, "隐藏行");
  ee.call(this, s.group, "子表\\集合");
}
function ee(t, e) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -5,
    i = this.draw,
    r = this.data;
  if (t && t.length > 0) {
    i.save();
    var a,
      o = It(t);
    try {
      for (o.s(); !(a = o.n()).done;) {
        var s = a.value,
          l = s.sri,
          c = s.sci,
          u = s.eri,
          A = s.eci,
          h = new Ct.a(l, c, u, A),
          d = r.getRect(h),
          f = d.width,
          p = d.height,
          g = d.top + 25,
          v = d.left + 60,
          m = r.settings,
          y = m.loopBlockLineColor,
          w = m.loopBlockLineDash;
        y && (Ft.strokeStyle = y);
        i.attr(Ft);
        w && i.setLineDash([2.5, 2.5]);
        var b = [v, g],
          x = [v + f, g],
          B = [v + f, g + p],
          C = [v, g + p];
        i.line(b, x);
        i.line(b, C);
        i.line(x, B);
        i.line(C, B);
        i.fillText(e, v, g + n);
      }
    } catch (t) {
      o.e(t);
    } finally {
      o.f();
    }
    i.restore();
  }
}
function ne(t) {
  var e = this.data;
  if (this.layerList && this.layerList.length > 0) {
    var n;
    at(n = this.layerList).call(n, function (t, e) {
      return t.designRow - e.designRow;
    });
    console.log("this.layerList>>", this.layerList);
    var i,
      r = It(this.layerList);
    try {
      for (r.s(); !(i = r.n()).done;) {
        var a = i.value;
        if (!1 !== a.exist) {
          var o = void 0;
          if (t || !0 !== e.settings.readOnly) o = e.getRCPosition(a.row, a.col);else {
            var s = a.getViewPagePosition();
            o = e.getRCPosition(s.row, s.col);
          }
          a.changeContainerPadding(e.settings.readOnly);
          a.changeLittlePosition(o, !0);
        }
      }
    } catch (t) {
      r.e(t);
    } finally {
      r.f();
    }
  }
}
function ie() {
  for (var t, e = this.cellLayerList, n = this.data, i = function (t, i) {
      var o = e[t];
      if (!1 === o.exist) return r = t, a = i, 0;
      var s = o.getLayerId(),
        l = n.getLayerCellIndex(s),
        c = l.row,
        u = l.col,
        A = l.width,
        h = l.height;
      if (null == c && null == u) {
        var d = st(e).call(e, function (t) {
            return t === o;
          }),
          f = document.getElementById("".concat(s));
        if (f) return f.remove(), ct(e).call(e, d, 1), t--, i--, r = t, a = i, 1;
      }
      var p,
        g = n.getRCPosition(c, u),
        v = n.getCell(c, u);
      v && "qrcode" == v.display && v.config && (A = n.displayConfig[v.config].width, h = n.displayConfig[v.config].height);
      p = !0 === n.settings.readOnly ? kt({}, g) : J({
        width: A,
        height: h
      }, g);
      o.changeCellLayerStyle(p);
      r = t;
      a = i;
    }, r = 0, a = e.length; r < a && (0 === (t = i(r, a)) || 1 !== t); r++);
}
function ae(t) {
  var e = this;
  return new et(function (n) {
    var i;
    t || n();
    var r,
      a,
      o,
      s,
      l = e.data.settings.domain,
      c = {
        width: t.width,
        height: t.height,
        top: 0,
        left: 0,
        src: t.path
      };
    pt(i = c.src).call(i, "http") ? e.data.settings.downLoadImage(c.src).then(function (t) {
      var e = t.data;
      if (e.success) {
        var i,
          r,
          a,
          o,
          s = H(i = H(r = H(a = "".concat(l)).call(a, bt.d)).call(r, pt(o = e.result).call(o, "/") ? "" : "/")).call(i, e.result);
        c.absrc = s;
      } else c.absrc = c.src;
      n(c);
    }) : (c.absrc = H(r = H(a = H(o = "".concat(l)).call(o, bt.d)).call(a, (pt(s = c.src).call(s, "/"), ""))).call(r, c.src), n(c));
  });
}
export default class TableRenderer {
  constructor(e, n, i, r) {
    this.bar = e;
    this.el = n;
    this.draw = new Bt.a(n, i.viewWidth(), i.viewHeight());
    this.data = i;
    this.layerList = r;
    this.cellRenderEvent = function (t) {};
    this.cellLayerList = [];
  }
  addRowHeight(t, e) {
    e > 0 && this.dispatchRefreshScrollEvent();
  }
  dispatchRefreshScrollEvent() {
    var t = new CustomEvent("refreshScrollEvent", {
      detail: {}
    });
    this.el.dispatchEvent(t);
  }
  changePrintStatus(t) {
    !0 === t && this.draw.changePrintDegree(this.data.printDegree);
  }
  addCellLayer(t) {
    this.cellLayerList.push(t);
  }
  cellLayerRendered(t) {
    return !!this.getCellLayerById(t);
  }
  getCellLayerById(t) {
    var e = null;
    if (this.cellLayerList && this.cellLayerList.length > 0) {
      for (var n = 0; n < this.cellLayerList.length; n++) if (this.cellLayerList[n].getLayerId() == t) {
        e = this.cellLayerList[n];
        break;
      }
    }
    return e;
  }
  changeCellLayerSize(t) {
    if (this.cellLayerList && this.cellLayerList.length > 0) for (var e = 0; e < t.length; e++) for (var n = t[e], i = n.id, r = n.width, a = n.height, o = 0; o < this.cellLayerList.length; o++) {
      if (this.cellLayerList[o].getLayerId() == i) this.cellLayerList[o].changeCellLayerSize(r, a);
    }
  }
  setBackground(t) {
    this.background = t;
  }
  drawImage(t) {
    Xt.call(this, t);
  }
  drawPrintLine(t, e) {
    var n = this.draw,
      i = n.ctx;
    n.save();
    i.strokeStyle = "green";
    i.lineWidth = 2;
    var r = this.data.settings.col.minWidth,
      a = (t - e) * Object(Bt.c)() + Object(Bt.e)(r);
    i.moveTo(a, 0);
    i.lineTo(a, i.canvas.height);
    i.setLineDash([2.5, 2.5]);
    i.stroke();
    n.restore();
  }
  drawPrintLineX(t, e) {
    var n = this.draw,
      i = n.ctx;
    n.save();
    i.strokeStyle = "green";
    i.lineWidth = 2;
    var r = this.data.settings.row.height,
      a = (t - e) * Object(Bt.c)() + Object(Bt.e)(r);
    i.moveTo(x, 0);
    i.moveTo(0, a);
    i.lineTo(i.canvas.width, a);
    i.setLineDash([2.5, 2.5]);
    i.stroke();
    n.restore();
  }
  changePrintLine(t, e) {
    this.render(t, e);
  }
  getLineWidth() {
    if (this.bar) return this.data.printPaperWidth;
  }
  getLineHeight() {
    if (this.bar) return this.data.printPaperHeight;
  }
  render(t, e, n) {
    var i = this;
    t || (t = this.getLineWidth());
    e || (e = this.getLineHeight());
    var r = this.bar.toolbar;
    if (n && this.changePrintStatus(), r && !r.isHide && !n) {
      if (t) {
        var a = Number(t);
        this.data.printElWidth = a;
      }
      if (e) {
        var o = Number(e);
        this.data.printElHeight = o;
      }
    }
    return new et(function (r) {
      var a = i.data,
        o = a.scroll,
        s = o.x,
        l = o.y,
        c = a.rows,
        u = a.cols,
        A = O(a.freeze, 2),
        h = A[0],
        d = A[1],
        f = a.settings.readOnly ? 0 : u.indexWidth,
        p = a.settings.readOnly ? 0 : c.height;
      i.draw.resize(a.viewWidth(), a.viewHeight());
      i.background && 0 != i.background.getInfo() && (i.draw.noFillWhite(), i.background.setPosition(a.settings.readOnly), i.background.changePositionOfScroll(s, l));
      i.clear();
      !1 === a.settings.readOnly && (a.markData = []);
      var g = a.viewRange();
      if (1 == a.settings.expReplace) {
        g.eri = a.settings.rowNumber;
        var v = a.getDataWidth().maxCol;
        g.eci = v;
      }
      var m = a.freezeTotalWidth(),
        y = a.freezeTotalHeight();
      if (Gt.call(i, g, f, p, m, y), a.settings.readOnly, Ht.call(i, g, f, p, -s, -l), !1 === a.settings.readOnly && (0 == h && 0 == d && te.call(i), zt.call(i, "all", g, f, p, m, y), Vt.call(i, f, p)), ne.call(i, n), ie.call(i), h > 0 || d > 0) {
        if (h > 0) {
          var w = g.clone();
          w.sri = 0;
          w.eri = h - 1;
          w.h = y;
          Gt.call(i, w, f, p, m, 0);
          Ht.call(i, w, f, p, -s, 0);
          0 == a.settings.readOnly && zt.call(i, "top", w, f, p, m, 0);
        }
        if (d > 0) {
          var b = g.clone();
          b.sci = 0;
          b.eci = d - 1;
          b.w = m;
          Gt.call(i, b, f, p, 0, y);
          0 == a.settings.readOnly && zt.call(i, "left", b, f, p, 0, y);
          Ht.call(i, b, f, p, 0, -l);
        }
        var x = a.freezeViewRange();
        Gt.call(i, x, f, p, 0, 0);
        0 == a.settings.readOnly && zt.call(i, "all", x, f, p, 0, 0);
        Ht.call(i, x, f, p, 0, 0);
        0 == a.settings.readOnly && te.call(i);
        qt.call(i, f, p, m, y);
      }
      var B = i.bar.toolbar;
      if (B && !B.isHide) {
        var C = a.printConfig.paginationShow,
          _ = void 0 !== C && C ? 20 : 0;
        i.drawPrintLine(t, s);
        i.drawPrintLineX(e - _, l);
      }
      r();
    });
  }
  getMoveRow(t) {
    console.log("-------------获取需要移动的距离");
    var e = this.data,
      n = 0,
      i = e.repeatRange;
    if (!i) return n;
    var r,
      a = It(i);
    try {
      for (a.s(); !(r = a.n()).done;) {
        var o = r.value,
          s = new Ct.a(o.sri, o.sci, o.eri, o.eci, 0, 0);
        console.log("data.settings.repeatRange", e.repeatRange);
        var l = t.designRow;
        n > 0 && (l += Number(n));
        var c = t.designCol,
          u = t.containerWidth,
          A = t.containerHeight,
          h = !1;
        if (console.log("行：" + l + "，列：" + c), At(s).call(s, l, c)) h = !0;else if (c <= s.sci && l <= s.eri && l >= s.sri) {
          var d = Number(e.cols.sumWidth(c, s.sci));
          console.log("distance:" + d + ",layerWidth:" + u);
          d < u && (h = !0);
        }
        if (h) {
          var f = s.eri - s.sri;
          n += Number(f);
          t.setMoveRow(n);
          t.setRendered(!0);
        } else {
          var p,
            g = e.getRCPosition(l, c),
            v = g.left,
            m = g.top,
            y = {
              x: v,
              y: m
            },
            w = {
              x: Number(v) + Number(u),
              y: m
            },
            b = {
              x: Number(v) + Number(u),
              y: Number(m) + Number(A)
            },
            x = {
              x: v,
              y: Number(m) + Number(A)
            },
            B = It(this.layerList);
          try {
            for (B.s(); !(p = B.n()).done;) {
              var C = p.value;
              if (!0 === C.getRendered()) {
                var _ = e.getRCPosition(C.row, C.designCol),
                  S = C.getLayerRect(),
                  k = S.width,
                  I = S.height;
                if (J(_, {
                  width: k,
                  height: I
                }), console.log("itemLayerPosition", _), $t(_, y) || $t(_, w) || $t(_, b) || $t(_, x)) {
                  var L = s.eri - s.sri;
                  n += Number(L);
                  t.setMoveRow(n);
                  t.setRendered(!0);
                  break;
                }
              }
            }
          } catch (t) {
            B.e(t);
          } finally {
            B.f();
          }
        }
      }
    } catch (t) {
      a.e(t);
    } finally {
      a.f();
    }
    return console.log("移动行数：", n), n;
  }
  resizeDraw() {
    if (this.data.chartList) {
      this.draw.ctx.canvas.width /= 2;
      var t = this.draw.el,
        e = t.height,
        n = t.width;
      this.draw.resize(e, n);
    }
  }
  renderScreen() {
    var t = this;
    return new et(function (e) {
      var n = t.data,
        i = t.draw,
        r = n.rows,
        a = n.cols,
        o = n.settings.readOnly ? 0 : a.indexWidth,
        s = n.settings.readOnly ? 0 : r.height,
        l = n.getRealPrintSize(),
        c = l.width,
        u = l.height,
        A = window.devicePixelRatio;
      A > 1 ? t.draw.resize(c * A, u * A) : t.draw.resize(c, u);
      t.clear();
      var h = n.viewPrintRange();
      h.setWidthAndHeight(h.w - o, h.h);
      var d = n.freezeTotalWidth(),
        f = n.freezeTotalHeight(),
        p = n.scroll,
        g = p.x,
        v = p.y;
      Yt.call(t, h, o, s, d, f);
      ae.call(t, n.background).then(function (n) {
        i.img(n).then(function () {
          i.restore();
          Zt.call(t, h, o, 0, -g, -v);
          e(null);
        });
      });
    });
  }
  renderOneForMulti() {
    var t = this;
    return new et(function (e) {
      var n = t.data,
        i = n.rows,
        r = n.cols,
        a = n.settings.readOnly ? 0 : r.indexWidth,
        o = n.settings.readOnly ? 0 : i.height,
        s = n.printElWidth,
        l = n.printElHeight || n.viewHeight(),
        c = window.devicePixelRatio;
      c > 1 ? t.draw.resize(s * c, l * c) : t.draw.resize(s, l);
      console.log("打印高宽设置-----");
      console.log("width-----", s);
      console.log("height-----", l);
      console.log("打印高宽设置-----");
      t.draw.resizeForPrintty(s, l);
      t.clear();
      var u = n.viewRange();
      u.setWidthAndHeight(u.w - a, u.h);
      var A = n.freezeTotalWidth(),
        h = n.freezeTotalHeight(),
        d = n.scroll,
        f = d.x,
        p = d.y;
      console.log("renderOneForMulti:", u, a, o, f, p);
      Yt.call(t, u, a, o, A, h);
      Zt.call(t, u, a, o, -f, -p);
      e(null);
    });
  }
  renderAllRange(t) {
    var e = this;
    return this.layerList = t, new et(function (n) {
      var i = e.data,
        r = i.rows,
        a = i.cols,
        o = i.allRange,
        s = o.sri,
        l = o.eri,
        c = o.sci,
        u = o.eci,
        A = "";
      l > 1e3 && (l = 1e3, A = "请注意：只能导出前1000条数据！");
      var h = a.sumWidth(0, c),
        d = r.sumHeight(0, s);
      c = 0;
      s = 0;
      var f = a.sumWidth(c, u + 1) + h,
        p = r.sumHeight(s, l + 1) + d;
      e.draw.resize(f, p);
      var g = i.settings.readOnly ? 0 : a.indexWidth,
        v = i.settings.readOnly ? 0 : r.height;
      e.clear();
      e.draw.ctx.fillStyle = xs.sheet.data.settings.style.bgcolor;
      e.draw.ctx.fillRect(0, 0, Object(Bt.d)(f), Object(Bt.d)(p));
      var m = i.getAllCellRange({
          sci: c,
          sri: s,
          eci: u + 1,
          eri: l + 1,
          height: p,
          width: f
        }),
        y = (i.freezeTotalWidth(), i.freezeTotalHeight(), i.scroll),
        w = y.x,
        b = y.y,
        x = "";
      if (t) {
        var B,
          C = It(t);
        try {
          for (C.s(); !(B = C.n()).done;) {
            var _ = B.value;
            !0 === _.isBackend && (x = _);
          }
        } catch (t) {
          C.e(t);
        } finally {
          C.f();
        }
      }
      var S = function () {
        Ht.call(e, m, g, v, -w, -b);
        ne.call(e, !0);
        ie.call(e);
        n(A);
      };
      if ("1" == i.settings.exportImage && i.background || x) {
        var k = e.draw;
        ae.call(e, i.background || {
          path: x.src
        }).then(function (t) {
          k.img(t).then(function () {
            var e = i.background;
            e && dt(e) && "no-repeat" != dt(e) ? Object(xt.d)({
              ctx: k.ctx,
              boxW: Object(Bt.d)(f),
              boxH: Object(Bt.d)(p),
              imgSrc: t.absrc,
              renderImgW: e.height,
              renderImgH: e.width,
              bgRepeat: dt(e)
            }).then(function () {
              k.restore();
              S();
            }) : (k.restore(), S());
          });
        });
      } else S();
    });
  }
  renderSelector() {
    var t = this;
    return new et(function (e) {
      var n = t.data,
        i = n.rows,
        r = n.cols,
        a = n.settings.readOnly ? 0 : r.indexWidth,
        o = n.settings.readOnly ? 0 : i.height,
        s = n.getSelectRect(),
        l = s.eci,
        c = s.eri,
        u = s.sci,
        A = s.sri,
        h = s.h,
        d = s.w;
      if (l) {
        var f = n.getRect({
            sri: A,
            sci: u,
            eri: c,
            eci: l
          }),
          p = f.t,
          g = f.l;
        t.draw.resize(d + a, h + o);
        t.clear();
        var v = n.getAllCellRange({
          sci: u,
          sri: A,
          eci: l,
          eri: c + 1,
          height: h,
          width: d
        });
        console.log(n.getSelectRect());
        console.log("viewRange", v);
        n.freezeTotalWidth();
        n.freezeTotalHeight();
        var m = n.scroll;
        m.x;
        m.y;
        Yt.call(t, v, a, o, 0, 0);
        Zt.call(t, v, a, o, p, g);
        e({
          t: p,
          l: g
        });
      } else xs.tip("请选择打印区域");
    });
  }
  clear() {
    this.draw.clear();
  }
  renderBackend(t, e) {
    var n = this;
    return new et(function (i) {
      if (t && 0 != t.length) {
        var r = t[0];
        if (r.isBackend) {
          var a = n.data,
            o = a.rows,
            s = a.cols.indexWidth;
          o.height;
          r.getBackendDrawBox(a.settings.downLoadImage, !0).then(function (t) {
            var r = Number(t.width),
              o = Number(t.height);
            n.draw.resize(r, o);
            n.clear();
            var l = a.calcBackendRange(r, o),
              c = (a.freezeTotalWidth(), a.freezeTotalHeight(), a.scroll),
              u = c.x,
              A = c.y,
              h = n.draw;
            h.save();
            h.attr(Dt);
            h.clearRect(0, 0, l.w, l.h);
            h.restore();
            e ? h.img(t).then(function () {
              console.log("图片地址", t.absrc);
              h.restore();
              Zt.call(n, l, s, 0, -u, -A, !0);
              i({
                width: r,
                height: o
              });
            }) : (Zt.call(n, l, s, 0, -u, -A, !0), i({
              width: r,
              height: o
            }));
          });
        } else i();
      } else i();
    });
  }
  renderOnePage(t, e) {
    var n = this;
    return new et(function (i) {
      var r,
        a = n.data,
        o = n.draw,
        s = a.rows,
        l = a.cols.indexWidth,
        c = s.height;
      if ("pdf" == t) {
        if (r = a.getRealPdfSize(), window.x.spreadsheet.isAllZoomPrint) {
          var u = a.getDataRect(),
            A = u.h,
            h = u.w;
          r.height = A;
          r.width = h;
        }
      } else r = a.getRealPrintSize();
      var d = r,
        f = d.width,
        p = d.height;
      !0 === e && (p = a.viewHeight());
      var g = window.devicePixelRatio;
      g > 1 ? n.draw.resize(f * g, p * g) : n.draw.resize(f, p);
      n.clear();
      var v = a.viewPrintPaperRange(f, p),
        m = a.freezeTotalWidth(),
        y = a.freezeTotalHeight(),
        w = a.scroll,
        b = w.x,
        x = w.y;
      Yt.call(n, v, l, c, m, y);
      ae.call(n, a.background).then(function (t) {
        o.img(t).then(function () {
          var e = a.background;
          e && dt(e) && "no-repeat" != dt(e) ? Object(xt.d)({
            ctx: o.ctx,
            boxW: o.el.width,
            boxH: o.el.height,
            imgSrc: t.absrc,
            renderImgW: e.height,
            renderImgH: e.width,
            bgRepeat: dt(e)
          }).then(function () {
            o.restore();
            Zt.call(n, v, l, 0, -b, -x);
            i(null);
          }) : (o.restore(), Zt.call(n, v, l, 0, -b, -x), i(null));
        });
      });
    });
  }
}
