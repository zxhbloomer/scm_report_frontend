var i = require("./module-74.js"), r = require("./module-65.js").applyTransform, a = require("./module-66.js"), o = require("./module-115.js"), s = require("./module-99.js"), l = require("./module-285.js"), c = require("./module-483.js"), u = require("./module-233.js"), A = require("./module-196.js"), h = require("./module-173.js"), d = require("./module-72.js"), f = require("./module-198.js"), p = require("./module-286.js"), g = require("./module-559.js"), v = f.CMD, m = Math.round, y = Math.sqrt, w = Math.abs, b = Math.cos, x = Math.sin, B = Math.max;
if (!i.canvasSupported) {
    var C = ",", _ = "progid:DXImageTransform.Microsoft", S = 21600, k = S / 2, I = function(t) {
        t.style.cssText = "position:absolute;left:0;top:0;width:1px;height:1px;";
        t.coordsize = S + "," + S;
        t.coordorigin = "0,0";
    }, L = function(t, e, n) {
        return "rgb(" + [
            t,
            e,
            n
        ].join(",") + ")";
    }, M = function(t, e) {
        e && t && e.parentNode !== t && t.appendChild(e);
    }, T = function(t, e) {
        e && t && e.parentNode === t && t.removeChild(e);
    }, D = function(t, e, n) {
        return 1e5 * (parseFloat(t) || 0) + 1e3 * (parseFloat(e) || 0) + n;
    }, F = l.parsePercent, E = function(t, e, n) {
        var i = o.parse(e);
        n = +n;
        isNaN(n) && (n = 1);
        i && (t.color = L(i[0], i[1], i[2]), t.opacity = n * i[3]);
    }, O = function(t, e, n, i) {
        var a = "fill" === e, s = t.getElementsByTagName(e)[0];
        null != n[e] && "none" !== n[e] && (a || !a && n.lineWidth) ? (t[a ? "filled" : "stroked"] = "true", n[e] instanceof p && T(t, s), s || (s = g.createNode(e)), a ? function(t, e, n) {
            var i, a, s = e.fill;
            if (null != s) if (s instanceof p) {
                var l, c = 0, u = [
                    0,
                    0
                ], A = 0, h = 1, d = n.getBoundingRect(), f = d.width, g = d.height;
                if ("linear" === s.type) {
                    l = "gradient";
                    var v = n.transform, m = [
                        s.x * f,
                        s.y * g
                    ], y = [
                        s.x2 * f,
                        s.y2 * g
                    ];
                    v && (r(m, m, v), r(y, y, v));
                    var w = y[0] - m[0], b = y[1] - m[1];
                    (c = 180 * Math.atan2(w, b) / Math.PI) < 0 && (c += 360);
                    c < 1e-6 && (c = 0);
                } else {
                    l = "gradientradial";
                    m = [
                        s.x * f,
                        s.y * g
                    ];
                    v = n.transform;
                    var x = n.scale, C = f, _ = g;
                    u = [
                        (m[0] - d.x) / C,
                        (m[1] - d.y) / _
                    ];
                    v && r(m, m, v);
                    C /= x[0] * S;
                    _ /= x[1] * S;
                    var k = B(C, _);
                    A = 0 / k;
                    h = 2 * s.r / k - A;
                }
                var I = s.colorStops.slice();
                I.sort(function(t, e) {
                    return t.offset - e.offset;
                });
                for(var M = I.length, T = [], D = [], F = 0; F < M; F++){
                    var O = I[F], P = (i = O.color, a = void 0, a = o.parse(i), [
                        L(a[0], a[1], a[2]),
                        a[3]
                    ]);
                    D.push(O.offset * h + A + " " + P[0]);
                    0 !== F && F !== M - 1 || T.push(P);
                }
                if (M >= 2) {
                    var N = T[0][0], U = T[1][0], Q = T[0][1] * e.opacity, R = T[1][1] * e.opacity;
                    t.type = l;
                    t.method = "none";
                    t.focus = "100%";
                    t.angle = c;
                    t.color = N;
                    t.color2 = U;
                    t.colors = D.join(",");
                    t.opacity = R;
                    t.opacity2 = Q;
                }
                "radial" === l && (t.focusposition = u.join(","));
            } else E(t, s, e.opacity);
        }(s, n, i) : function(t, e) {
            e.lineDash && (t.dashstyle = e.lineDash.join(" "));
            null == e.stroke || e.stroke instanceof p || E(t, e.stroke, e.opacity);
        }(s, n), M(t, s)) : (t[a ? "filled" : "stroked"] = "false", T(t, s));
    }, P = [
        [],
        [],
        []
    ];
    d.prototype.brushVML = function(t) {
        var e = this.style, n = this._vmlEl;
        n || (n = g.createNode("shape"), I(n), this._vmlEl = n);
        O(n, "fill", e, this);
        O(n, "stroke", e, this);
        var i = this.transform, a = null != i, o = n.getElementsByTagName("stroke")[0];
        if (o) {
            var s = e.lineWidth;
            if (a && !e.strokeNoScale) {
                var l = i[0] * i[3] - i[1] * i[2];
                s *= y(w(l));
            }
            o.weight = s + "px";
        }
        var c = this.path || (this.path = new f);
        this.__dirtyPath && (c.beginPath(), c.subPixelOptimize = !1, this.buildPath(c, this.shape), c.toStatic(), this.__dirtyPath = !1);
        n.path = function(t, e) {
            var n, i, a, o, s, l, c = v.M, u = v.C, A = v.L, h = v.A, d = v.Q, f = [], p = t.data, g = t.len();
            for(o = 0; o < g;){
                switch(i = "", n = 0, a = p[o++]){
                    case c:
                        i = " m ";
                        n = 1;
                        s = p[o++];
                        l = p[o++];
                        P[0][0] = s;
                        P[0][1] = l;
                        break;
                    case A:
                        i = " l ";
                        n = 1;
                        s = p[o++];
                        l = p[o++];
                        P[0][0] = s;
                        P[0][1] = l;
                        break;
                    case d:
                    case u:
                        i = " c ";
                        n = 3;
                        var w, B, _ = p[o++], I = p[o++], L = p[o++], M = p[o++];
                        a === d ? (w = L, B = M, L = (L + 2 * _) / 3, M = (M + 2 * I) / 3, _ = (s + 2 * _) / 3, I = (l + 2 * I) / 3) : (w = p[o++], B = p[o++]);
                        P[0][0] = _;
                        P[0][1] = I;
                        P[1][0] = L;
                        P[1][1] = M;
                        P[2][0] = w;
                        P[2][1] = B;
                        s = w;
                        l = B;
                        break;
                    case h:
                        var T = 0, D = 0, F = 1, E = 1, O = 0;
                        e && (T = e[4], D = e[5], F = y(e[0] * e[0] + e[1] * e[1]), E = y(e[2] * e[2] + e[3] * e[3]), O = Math.atan2(-e[1] / E, e[0] / F));
                        var N = p[o++], U = p[o++], Q = p[o++], R = p[o++], H = p[o++] + O, j = p[o++] + H + O;
                        o++;
                        var z = p[o++], V = N + b(H) * Q, G = U + x(H) * R, W = (_ = N + b(j) * Q, I = U + x(j) * R, z ? " wa " : " at ");
                        Math.abs(V - _) < 1e-4 && (Math.abs(j - H) > .01 ? z && (V += 270 / S) : Math.abs(G - U) < 1e-4 ? z && V < N || !z && V > N ? I -= 270 / S : I += 270 / S : z && G < U || !z && G > U ? _ += 270 / S : _ -= 270 / S);
                        f.push(W, m(((N - Q) * F + T) * S - k), C, m(((U - R) * E + D) * S - k), C, m(((N + Q) * F + T) * S - k), C, m(((U + R) * E + D) * S - k), C, m((V * F + T) * S - k), C, m((G * E + D) * S - k), C, m((_ * F + T) * S - k), C, m((I * E + D) * S - k));
                        s = _;
                        l = I;
                        break;
                    case v.R:
                        var K = P[0], q = P[1];
                        K[0] = p[o++];
                        K[1] = p[o++];
                        q[0] = K[0] + p[o++];
                        q[1] = K[1] + p[o++];
                        e && (r(K, K, e), r(q, q, e));
                        K[0] = m(K[0] * S - k);
                        q[0] = m(q[0] * S - k);
                        K[1] = m(K[1] * S - k);
                        q[1] = m(q[1] * S - k);
                        f.push(" m ", K[0], C, K[1], " l ", q[0], C, K[1], " l ", q[0], C, q[1], " l ", K[0], C, q[1]);
                        break;
                    case v.Z:
                        f.push(" x ");
                }
                if (n > 0) {
                    f.push(i);
                    for(var X = 0; X < n; X++){
                        var Y = P[X];
                        e && r(Y, Y, e);
                        f.push(m(Y[0] * S - k), C, m(Y[1] * S - k), X < n - 1 ? C : "");
                    }
                }
            }
            return f.join("");
        }(c, this.transform);
        n.style.zIndex = D(this.zlevel, this.z, this.z2);
        M(t, n);
        null != e.text ? this.drawRectText(t, this.getBoundingRect()) : this.removeRectText(t);
    };
    d.prototype.onRemove = function(t) {
        T(t, this._vmlEl);
        this.removeRectText(t);
    };
    d.prototype.onAdd = function(t) {
        M(t, this._vmlEl);
        this.appendRectText(t);
    };
    A.prototype.brushVML = function(t) {
        var e, n, i, a = this.style, o = a.image;
        if ("object" == typeof (i = o) && i.tagName && "IMG" === i.tagName.toUpperCase()) {
            var s = o.src;
            if (s === this._imageSrc) e = this._imageWidth, n = this._imageHeight;
            else {
                var l = o.runtimeStyle, c = l.width, u = l.height;
                l.width = "auto";
                l.height = "auto";
                e = o.width;
                n = o.height;
                l.width = c;
                l.height = u;
                this._imageSrc = s;
                this._imageWidth = e;
                this._imageHeight = n;
            }
            o = s;
        } else o === this._imageSrc && (e = this._imageWidth, n = this._imageHeight);
        if (o) {
            var A = a.x || 0, h = a.y || 0, d = a.width, f = a.height, p = a.sWidth, v = a.sHeight, w = a.sx || 0, b = a.sy || 0, x = p && v, S = this._vmlEl;
            S || (S = g.doc.createElement("div"), I(S), this._vmlEl = S);
            var k, L = S.style, T = !1, F = 1, E = 1;
            if (this.transform && (k = this.transform, F = y(k[0] * k[0] + k[1] * k[1]), E = y(k[2] * k[2] + k[3] * k[3]), T = k[1] || k[2]), T) {
                var O = [
                    A,
                    h
                ], P = [
                    A + d,
                    h
                ], N = [
                    A,
                    h + f
                ], U = [
                    A + d,
                    h + f
                ];
                r(O, O, k);
                r(P, P, k);
                r(N, N, k);
                r(U, U, k);
                var Q = B(O[0], P[0], N[0], U[0]), R = B(O[1], P[1], N[1], U[1]), H = [];
                H.push("M11=", k[0] / F, C, "M12=", k[2] / E, C, "M21=", k[1] / F, C, "M22=", k[3] / E, C, "Dx=", m(A * F + k[4]), C, "Dy=", m(h * E + k[5]));
                L.padding = "0 " + m(Q) + "px " + m(R) + "px 0";
                L.filter = _ + ".Matrix(" + H.join("") + ", SizingMethod=clip)";
            } else k && (A = A * F + k[4], h = h * E + k[5]), L.filter = "", L.left = m(A) + "px", L.top = m(h) + "px";
            var j = this._imageEl, z = this._cropEl;
            j || (j = g.doc.createElement("div"), this._imageEl = j);
            var V = j.style;
            if (x) {
                if (e && n) V.width = m(F * e * d / p) + "px", V.height = m(E * n * f / v) + "px";
                else {
                    var G = new Image, W = this;
                    G.onload = function() {
                        G.onload = null;
                        e = G.width;
                        n = G.height;
                        V.width = m(F * e * d / p) + "px";
                        V.height = m(E * n * f / v) + "px";
                        W._imageWidth = e;
                        W._imageHeight = n;
                        W._imageSrc = o;
                    };
                    G.src = o;
                }
                z || ((z = g.doc.createElement("div")).style.overflow = "hidden", this._cropEl = z);
                var K = z.style;
                K.width = m((d + w * d / p) * F);
                K.height = m((f + b * f / v) * E);
                K.filter = _ + ".Matrix(Dx=" + -w * d / p * F + ",Dy=" + -b * f / v * E + ")";
                z.parentNode || S.appendChild(z);
                j.parentNode !== z && z.appendChild(j);
            } else V.width = m(F * d) + "px", V.height = m(E * f) + "px", S.appendChild(j), z && z.parentNode && (S.removeChild(z), this._cropEl = null);
            var q = "", X = a.opacity;
            X < 1 && (q += ".Alpha(opacity=" + m(100 * X) + ") ");
            q += _ + ".AlphaImageLoader(src=" + o + ", SizingMethod=scale)";
            V.filter = q;
            S.style.zIndex = D(this.zlevel, this.z, this.z2);
            M(t, S);
            null != a.text && this.drawRectText(t, this.getBoundingRect());
        }
    };
    A.prototype.onRemove = function(t) {
        T(t, this._vmlEl);
        this._vmlEl = null;
        this._cropEl = null;
        this._imageEl = null;
        this.removeRectText(t);
    };
    A.prototype.onAdd = function(t) {
        M(t, this._vmlEl);
        this.appendRectText(t);
    };
    var N, U = "normal", Q = {}, R = 0, H = document.createElement("div");
    s.$override("measureText", function(t, e) {
        var n = g.doc;
        N || ((N = n.createElement("div")).style.cssText = "position:absolute;top:-20000px;left:0;padding:0;margin:0;border:none;white-space:pre;", g.doc.body.appendChild(N));
        try {
            N.style.font = e;
        } catch (t) {}
        return N.innerHTML = "", N.appendChild(n.createTextNode(t)), {
            width: N.offsetWidth
        };
    });
    for(var j = new a, z = function(t, e, n, i) {
        var a = this.style;
        this.__dirty && l.normalizeTextStyle(a, !0);
        var o = a.text;
        if (null != o && (o += ""), o) {
            if (a.rich) {
                var c = s.parseRichText(o, a);
                o = [];
                for(var u = 0; u < c.lines.length; u++){
                    for(var A = c.lines[u].tokens, h = [], d = 0; d < A.length; d++)h.push(A[d].text);
                    o.push(h.join(""));
                }
                o = o.join("\n");
            }
            var f, p, v = a.textAlign, y = a.textVerticalAlign, w = function(t) {
                var e = Q[t];
                if (!e) {
                    R > 100 && (R = 0, Q = {});
                    var n, i = H.style;
                    try {
                        i.font = t;
                        n = i.fontFamily.split(",")[0];
                    } catch (t) {}
                    e = {
                        style: i.fontStyle || U,
                        variant: i.fontVariant || U,
                        weight: i.fontWeight || U,
                        size: 0 | parseFloat(i.fontSize || 12),
                        family: n || "Microsoft YaHei"
                    };
                    Q[t] = e;
                    R++;
                }
                return e;
            }(a.font), b = w.style + " " + w.variant + " " + w.weight + " " + w.size + 'px "' + w.family + '"';
            n = n || s.getBoundingRect(o, b, v, y, a.textPadding, a.textLineHeight);
            var x = this.transform;
            if (x && !i && (j.copy(e), j.applyTransform(x), e = j), i) f = e.x, p = e.y;
            else {
                var B = a.textPosition;
                if (B instanceof Array) f = e.x + F(B[0], e.width), p = e.y + F(B[1], e.height), v = v || "left";
                else {
                    var _ = this.calculateTextPosition ? this.calculateTextPosition({}, a, e) : s.calculateTextPosition({}, a, e);
                    f = _.x;
                    p = _.y;
                    v = v || _.textAlign;
                    y = y || _.textVerticalAlign;
                }
            }
            f = s.adjustTextX(f, n.width, v);
            p = s.adjustTextY(p, n.height, y);
            p += n.height / 2;
            var S, k, L, T = g.createNode, E = this._textVmlEl;
            E ? k = (S = (L = E.firstChild).nextSibling).nextSibling : (E = T("line"), S = T("path"), k = T("textpath"), L = T("skew"), k.style["v-text-align"] = "left", I(E), S.textpathok = !0, k.on = !0, E.from = "0 0", E.to = "1000 0.05", M(E, L), M(E, S), M(E, k), this._textVmlEl = E);
            var P = [
                f,
                p
            ], N = E.style;
            x && i ? (r(P, P, x), L.on = !0, L.matrix = x[0].toFixed(3) + C + x[2].toFixed(3) + C + x[1].toFixed(3) + C + x[3].toFixed(3) + ",0,0", L.offset = (m(P[0]) || 0) + "," + (m(P[1]) || 0), L.origin = "0 0", N.left = "0px", N.top = "0px") : (L.on = !1, N.left = m(f) + "px", N.top = m(p) + "px");
            k.string = String(o).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
            try {
                k.style.font = b;
            } catch (t) {}
            O(E, "fill", {
                fill: a.textFill,
                opacity: a.opacity
            }, this);
            O(E, "stroke", {
                stroke: a.textStroke,
                opacity: a.opacity,
                lineDash: a.lineDash || null
            }, this);
            E.style.zIndex = D(this.zlevel, this.z, this.z2);
            M(t, E);
        }
    }, V = function(t) {
        T(t, this._textVmlEl);
        this._textVmlEl = null;
    }, G = function(t) {
        M(t, this._textVmlEl);
    }, W = [
        c,
        u,
        A,
        d,
        h
    ], K = 0; K < W.length; K++){
        var q = W[K].prototype;
        q.drawRectText = z;
        q.removeRectText = V;
        q.appendRectText = G;
    }
    h.prototype.brushVML = function(t) {
        var e = this.style;
        null != e.text ? this.drawRectText(t, {
            x: e.x || 0,
            y: e.y || 0,
            width: 0,
            height: 0
        }, this.getBoundingRect(), !0) : this.removeRectText(t);
    };
    h.prototype.onRemove = function(t) {
        this.removeRectText(t);
    };
    h.prototype.onAdd = function(t) {
        this.appendRectText(t);
    };
}
