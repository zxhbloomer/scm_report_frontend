// Native ES class generated mechanically from the legacy webpack class factory. Preserve the measured canvas behavior.
import devicePixel from './device-pixel.js';
import CellBox from './cell-box.js';
import P from './text-decoration.js';
import N from './rich-text.js';
import r from '../jmsheet/module-16.js';
import o from '../jmsheet/module-19.js';
import f from '../jmsheet/module-41.js';
import h from '../jmsheet/module-8.js';
import g from '../jmsheet/module-26.js';
import m from '../jmsheet/module-22.js';
import w from '../jmsheet/module-4.js';
import C from '../jmsheet/module-28.js';
import S from '../jmsheet/module-185.js';
import x from '../jmsheet/module-7.js';
import * as k from '../jmsheet/module-81.js';
import * as I from '../jmsheet/module-84.js';
const {
  getDevicePixelRatio: L,
  getHalfPixelRatio: M,
  parseScaledPixels: T,
  getPixelOffset: D
} = devicePixel;
const F = 6;
const E = 4;
export class CanvasRenderer {
  constructor(e, n, i) {
    this.el = e;
    this.ctx = e.getContext("2d");
    this.resize(n, i);
    this.ctx.scale(L(), L());
    this.isPrint = !1;
    this.printDegree = 0;
    this.fillCellWhite = !0;
  }
  resize(t, e) {
    this.el.style.width = "".concat(t, "px");
    this.el.style.height = "".concat(e, "px");
    this.el.width = T(t);
    this.el.height = T(e);
    this.isPrint && this.resizeForPrintty(t, e);
  }
  noFillWhite() {
    this.fillCellWhite = !1;
  }
  resizeForPrintty(t, e, n) {
    n || (n = this.printDegree);
    n > 1 && (console.log("清晰度", n), this.el.width = n * t, this.el.height = n * e, this.ctx.scale(n, n));
  }
  changePrintDegree(t) {
    this.isPrint = !0;
    this.printDegree = t;
  }
  resizePrint(t, e) {
    this.el.width = T(t);
    this.el.height = T(e);
    this.el.removeAttribute("style");
    this.el.style.height = "".concat(e, "px");
  }
  clear() {
    var t = this.el,
      e = t.width,
      n = t.height;
    return this.ctx.clearRect(0, 0, e, n), this;
  }
  attr(t) {
    return f(this.ctx, t), this;
  }
  save() {
    return this.ctx.save(), this.ctx.beginPath(), this;
  }
  restore() {
    return this.ctx.restore(), this;
  }
  img(t) {
    var e = this;
    return new g(function (n) {
      if (t) {
        var i = t.top,
          r = t.left,
          a = t.width,
          o = t.height,
          s = t.absrc;
        e.save();
        var l = new Image();
        l.crossOrigin = "Anonymous";
        console.log("================");
        console.log("absrc", s);
        console.log("================");
        l.src = s;
        l.addEventListener("load", function () {
          a || o || (a = l.width, o = l.height);
          a && !o && (o = l.height / l.width * a);
          !a && o && (a = l.width / l.height * o);
          e.ctx.scale(L(), L());
          e.ctx.drawImage(l, r, i, a, o);
          e.ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
          e.ctx.rect(r, i, a, o);
          e.ctx.stroke();
          e.restore();
          n();
        });
      } else n();
    });
  }
  cellLayerImage(t, e) {
    var n = t.top,
      i = t.left,
      r = t.width,
      a = t.height;
    this.save();
    "qrcode" == t.display && (r -= 4, a -= 4, i += 2, n += 2);
    "barcode" == t.display && (r -= 2, a -= 2);
    this.ctx.scale(L(), L());
    "img" == t.display && t.imgSize ? Object(k.b)({
      ctx: this.ctx,
      boxH: a - 1,
      boxW: r - 1,
      imgHeight: e.height,
      imgWidth: e.width,
      imgSize: +t.imgSize,
      img: e,
      targetLeft: i,
      targetTop: n
    }) : this.ctx.drawImage(e, i, n, r, a);
    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    this.ctx.rect(i, n, r, a);
    this.ctx.stroke();
    this.restore();
  }
  beginPath() {
    return this.ctx.beginPath(), this;
  }
  translate(t, e) {
    return this.ctx.translate(T(t), T(e)), this;
  }
  clearRect(t, e, n, i) {
    return this.ctx.clearRect(t, e, n, i), this;
  }
  fillRect(t, e, n, i) {
    return this.ctx.fillRect(T(t) - .5, T(e) - .5, T(n), T(i)), this;
  }
  fillText(t, e, n, i) {
    return i ? this.ctx.fillText(t, T(e), T(n), i) : this.ctx.fillText(t, T(e), T(n)), this;
  }
  fillText2(t, e, n, i, r, a) {
    var o,
      s = 1;
    if (t && m(o = t + "").call(o, "\n") > 0) {
      var l = (t + "").split("\n");
      s = l.length;
      for (var c = 0; c < s; c++) a && this.fillText(l[c], e, n + c * r, i);
    } else a && this.fillText(t, e, n, i);
    return s;
  }
  getTextHeight(t, e, n) {
    for (var i = this.ctx, r = 0, a = 0, o = 0; o < t.length; o += 1) r >= e && (a += n, r = 0, o), "\n" == t[o] ? r += 999 : r += i.measureText(t[o]).width;
    return r > 0 && (a += n), a / 2;
  }
  text(t, e) {
    var n,
      i,
      r,
      a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      o = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
      s = arguments.length > 4 ? arguments[4] : void 0,
      l = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
      c = xs.data;
    null != l && l.fillForm && c.settings.readOnly && (t = null);
    var u,
      A = this.ctx,
      d = a.align,
      f = a.valign,
      p = a.font,
      g = a.color,
      v = a.strike,
      y = a.underline,
      b = a.isDrawText,
      B = void 0 === b || b,
      _ = e.textx(d, l);
    A.save();
    A.beginPath();
    this.attr({
      textAlign: d,
      textBaseline: f,
      font: w(n = w(i = w(r = "".concat(p.italic ? "italic" : "", " ")).call(r, p.bold ? "bold" : "", " ")).call(i, T(p.size), "px ")).call(n, p.name),
      fillStyle: g,
      strokeStyle: g
    });
    t || 0 == t || (t = " ");
    var S = 0,
      k = T(e.innerWidth());
    if ("string" == typeof t && -1 != m(t).call(t, "\n")) {
      var I = t.split("\n");
      u = 0;
      x(I).call(I, function (t) {
        var e = A.measureText(t).width;
        u < e && (u = e);
      });
      S = (I.length - 1) * p.size / 2;
    } else u = A.measureText(t).width;
    if (o) {
      var L = t + "";
      if (m(L).call(L, "\n") >= 0) S = this.getTextHeight(t, k, p.size);else {
        var M = function () {
          for (var n = [], i = T(e.textMaxWidth()), r = {
              len: 0,
              start: 0
            }, a = 0; a < t.length; a += 1) {
            "\n" == t[a] ? r.len += 999 : r.len += A.measureText(t[a]).width;
            var o = t.substring(r.start, a);
            r.len >= i && (m(o).call(o, "\n") > 0 && console.log(1), m(o).call(o, "\\n") > 0 && console.log(1), n.push(t.substring(r.start, a)), r.len = A.measureText(t[a]).width, r.start = a);
          }
          if (r.len > 0) {
            var s = t.substring(r.start);
            n.push(s);
          }
          return n;
        }().length;
        S = (M - 1) * (p.size + 2) / 2;
      }
    }
    var D = e.texty(f, p.size, S);
    if (o && u > k) {
      k = T(e.textMaxWidth());
      var F = 0;
      m(t).call(t, "\n") > 0 && console.log(1);
      m(t).call(t, "\\n") > 0 && console.log(1);
      for (var E = {
          len: 0,
          start: 0
        }, O = 0; O < t.length; O += 1) {
        var U = !1;
        if ("\n" == t[O]) E.len += 999;else if (E.len += A.measureText(t[O]).width, " " == t[O]) {
          var Q = t.substring([O + 1]);
          if (Q.length) {
            var R = Q.match(/\b[a-zA-Z]+\b/);
            if (R) {
              var H = A.measureText(R).width;
              H > k || E.len + H >= k && (U = !0);
            }
          }
        }
        var j = t.substring(E.start, O);
        (E.len >= k || U) && (m(j).call(j, "\n") > 0 && console.log(1), m(j).call(j, "\\n") > 0 && console.log(1), this.fillText2(t.substring(E.start, O), _, D, "", T(p.size), B), F += p.size + 2, v && P.call(this, "strike", _, D, d, f, p.size, E.len), y && P.call(this, "underline", _, D, d, f, p.size, E.len), D += p.size + 2, E.len = A.measureText(t[O]).width, E.start = O);
      }
      if (E.len > 0) {
        var z = t.substring(E.start);
        F += this.fillText2(z, _, D, "", T(p.size), B) * (p.size + 2);
        v && P.call(this, "strike", _, D, d, f, p.size, E.len);
        y && P.call(this, "underline", _, D, d, f, p.size, E.len);
      }
      s(h(F) + 2 * h(e.padding));
    } else {
      var V = function (t) {
        var e = this,
          n = t.txt,
          i = t.tx,
          r = t.ty,
          a = t.font,
          s = !1,
          l = -1;
        if (o && u < k && "string" == typeof n && C(n).call(n, "\n")) {
          s = !0;
          l = n.split("\n").length * (a.size + 2);
        }
        var c = function () {
          var t = n.split("\n");
          x(t).call(t, function (t) {
            e.fillText2(t, i, r, "", T(a.size), B);
            r += a.size + 2;
          });
        };
        return {
          draw: c,
          isAdjust: s,
          realRowHeight: l
        };
      }.call(this, {
        txt: t,
        tx: _,
        ty: D,
        font: p
      });
      if (u < k) {
        if (1 == e.lineCell) N.call(this, t, e, _, D);else if (V.isAdjust) V.draw();else {
          var G = function () {
            var e = 0;
            if (null != l && l.fillFormLabel) {
              var n = a.align;
              A.save();
              A.fillStyle = "red";
              "left" === n ? (e = 6, this.fillText2("*", _, D, "", T(p.size), B)) : "right" === n ? this.fillText2("*", _ - A.measureText(t).width - 2, D, "", T(p.size), B) : "center" === n && this.fillText2("*", _ - A.measureText(t).width / 2 - 3, D, "", T(p.size), B);
              A.restore();
            }
            return e;
          }.call(this);
          this.fillText2(t, _ + G, D, "", T(p.size), B);
        }
      } else {
        var W = this.getRealFillText(A, k, t, t, 0);
        1 == e.lineCell ? N.call(this, W, e, _, D) : this.fillText2(W, _, D, "", T(p.size), B);
      }
      v && P.call(this, "strike", _, D, d, f, p.size, u);
      y && P.call(this, "underline", _, D, d, f, p.size, u);
      V.isAdjust && s(h(V.realRowHeight) + 2 * h(e.padding));
    }
    return A.restore(), this;
  }
  getRealFillText(t, e, n, i, r) {
    if (r > 10) return i;
    var a = t.measureText(i).width,
      o = h(a / i.length);
    if (e - a > o) {
      r++;
      var s = n.substr(0, i.length + 1);
      return this.getRealFillText(t, e, n, s, r);
    }
    if (a - e > o) {
      r++;
      var l = h(e / a * i.length) + 1,
        c = i.substr(0, l);
      return this.getRealFillText(t, e, n, c, r);
    }
    return i;
  }
  setStroke(t) {
    this.ctx.strokeStyle = t;
  }
  border(t, e) {
    var n = this.ctx;
    return n.lineWidth = M, n.strokeStyle = e, "medium" === t ? n.lineWidth = T(2) - .5 : "thick" === t ? n.lineWidth = T(3) : "dashed" === t ? n.setLineDash([T(3), T(2)]) : "dotted" === t ? 1 === window.devicePixelRatio ? n.setLineDash([1, 2]) : n.setLineDash([T(1), T(1)]) : "double" === t && n.setLineDash([T(2), 0]), this;
  }
  line() {
    var t = this.ctx;
    this.fillCellWhite;
    if (arguments.length > 1) {
      var e = arguments.length <= 0 ? void 0 : arguments[0],
        n = o(e, 2),
        i = n[0],
        r = n[1];
      t.moveTo(D(i), D(r));
      for (var a = 1; a < arguments.length; a += 1) {
        var s = a < 0 || arguments.length <= a ? void 0 : arguments[a],
          l = o(s, 2),
          c = l[0],
          u = l[1];
        t.lineTo(D(c), D(u));
      }
      t.stroke();
    }
    return this;
  }
  strokeBorders(t) {
    var e = this.ctx,
      n = t.borderTop,
      i = t.borderRight,
      a = t.borderBottom,
      o = t.borderLeft;
    n && (e.save(), e.beginPath(), this.border.apply(this, r(n)), this.line.apply(this, r(t.topxys())), e.restore());
    i && (e.save(), e.beginPath(), this.border.apply(this, r(i)), this.line.apply(this, r(t.rightxys())), e.restore());
    a && (e.save(), e.beginPath(), this.border.apply(this, r(a)), this.line.apply(this, r(t.bottomxys())), e.restore());
    o && (e.save(), e.beginPath(), this.border.apply(this, r(o)), this.line.apply(this, r(t.leftxys())), e.restore());
  }
  dropdown(t) {
    var e = this.ctx,
      n = t.x,
      i = t.y,
      r = n + t.width - 15,
      a = i + t.height - 15;
    e.save();
    e.beginPath();
    e.moveTo(T(r), T(a));
    e.lineTo(T(r + 8), T(a));
    e.lineTo(T(r + 4), T(a + 6));
    e.closePath();
    e.fillStyle = "rgba(0, 0, 0, .45)";
    S(e).call(e);
    e.restore();
  }
  error(t) {
    var e = this.ctx,
      n = t.x,
      i = t.y,
      r = n + t.width - 1;
    e.save();
    e.beginPath();
    e.moveTo(T(r - 8), T(i - 1));
    e.lineTo(T(r), T(i - 1));
    e.lineTo(T(r), T(i + 8));
    e.closePath();
    e.fillStyle = "rgba(255, 0, 0, .65)";
    S(e).call(e);
    e.restore();
  }
  frozen(t) {
    var e = this.ctx,
      n = t.x,
      i = t.y,
      r = n + t.width - 1;
    e.save();
    e.beginPath();
    e.moveTo(T(r - 8), T(i - 1));
    e.lineTo(T(r), T(i - 1));
    e.lineTo(T(r), T(i + 8));
    e.closePath();
    e.fillStyle = "rgba(0, 255, 0, .85)";
    S(e).call(e);
    e.restore();
  }
  rect(t, e) {
    var n = this.ctx,
      i = t.x,
      r = t.y,
      a = t.width,
      o = t.height,
      s = t.bgcolor,
      l = t.merge;
    if (n.save(), n.beginPath(), s && "#fff" != s && "#ffffff" != s || !0 === this.fillCellWhite) {
      if (n.fillStyle = s || "#fff", "#fff" === n.fillStyle || "#ffffff" === n.fillStyle) n.rect(D(i + 1), D(r + 1), T(a - 2), T(o - 2));else if (1 == l) {
        var c = D(i),
          u = D(r),
          A = T(a),
          h = T(o);
        c < 1 && (A -= 1);
        u < 1 && (h -= 1);
        n.rect(c, u, A, h);
      } else n.rect(D(i), D(r), a * L(), o * L());
      n.clip();
      !0 === t.hasCellBackground && S(n).call(n);
    }
    e();
    n.restore();
  }
  rectPrint(t, e) {
    var n = this.ctx,
      i = t.x,
      r = t.y,
      a = t.width,
      o = t.height,
      s = t.bgcolor,
      l = t.merge;
    n.save();
    n.beginPath();
    n.fillStyle = s || "#fff";
    var c = D(i),
      u = D(r),
      A = T(a),
      h = T(o);
    if ("#fff" != n.fillStyle && "#ffffff" != n.fillStyle) {
      if (1 == l) {
        var d = D(i);
        d < 1 ? n.rect(d, u, A - 1, h) : n.rect(d, u, A, h);
      } else n.rect(c, u, A, h);
      n.clip();
      S(n).call(n);
    }
    e();
    n.restore();
  }
  strokeRect(t, e, n, i) {
    return this.ctx.strokeRect(T(t) - .5, T(e) - .5, T(n), T(i)), this;
  }
  setLineDash(t) {
    return this.ctx.setLineDash(t), this;
  }
  groupArrow(t, e) {
    if (e && "group" === e.aggregate) {
      var n = D(t.x),
        i = D(t.y),
        r = "right" == e.direction,
        a = this.ctx,
        o = F,
        s = E;
      s = T(s);
      o = T(o);
      var l = r ? [n, i + s] : [n + s, i],
        c = r ? [n + o, i + s] : [n + s, i + o],
        u = r ? [n + o / 2, i + 2 * s / 5] : [n + 2 * s / 5, i + o / 2],
        A = r ? [n + o / 2, i + 8 * s / 5] : [n + 8 * s / 5, i + o / 2];
      a.save();
      a.strokeStyle = "#000";
      a.lineWidth = 1 == window.devicePixelRatio ? .5 : 1;
      a.beginPath();
      a.moveTo.apply(a, l);
      a.lineTo.apply(a, c);
      a.moveTo.apply(a, u);
      a.lineTo.apply(a, c);
      a.moveTo.apply(a, A);
      a.lineTo.apply(a, c);
      a.stroke();
      a.restore();
    }
  }
  drawMark(t, e, n, i) {
    var r = xs.data;
    if (n) {
      var a = r.getRCPosition(t, e);
      a.left;
      a.top;
      !function (a) {
        var o,
          s = a.ctx,
          l = null;
        if (n.rightFollowExten) "follow" === n.rightFollowExten && (o = 1);else if (n.fillForm && n.text) /^(#|\$)\{[^}]+\}$/.test(n.text) && (o = 2);else {
          if (1 != n.dynamicMerge) return;
          o = 3;
        }
        if (o) {
          var c;
          l = I.a[o];
          var u = T(i.x),
            A = T(i.y),
            h = (T(i.height), T(i.width)),
            d = T(6),
            f = u + h - d,
            p = A,
            g = u + h,
            v = A,
            m = u + h,
            y = A + d;
          r.markData.push({
            id: w(c = "".concat(t, "-")).call(c, e),
            markKey: o,
            rect: [A, g, y, f]
          });
          s.save();
          s.beginPath();
          s.moveTo(f, p);
          s.lineTo(g, v);
          s.lineTo(m, y);
          s.closePath();
          s.fillStyle = l.color;
          S(s).call(s);
          s.restore();
        }
      }({
        ctx: this.ctx
      });
    }
  }
}
export default CanvasRenderer;
