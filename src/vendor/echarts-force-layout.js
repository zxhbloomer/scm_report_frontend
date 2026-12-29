import * as i from "./zrender-vector2.js";
var r = i.scaleAndAdd;
export const forceLayout = function(t, e, n) {
    for(var a = n.rect, o = a.width, s = a.height, l = [
        a.x + o / 2,
        a.y + s / 2
    ], c = null == n.gravity ? .1 : n.gravity, u = 0; u < t.length; u++){
        var A = t[u];
        A.p || (A.p = i.create(o * (Math.random() - .5) + l[0], s * (Math.random() - .5) + l[1]));
        A.pp = i.clone(A.p);
        A.edges = null;
    }
    var h = null == n.friction ? .6 : n.friction, d = h;
    return {
        warmUp: function() {
            d = .8 * h;
        },
        setFixed: function(e) {
            t[e].fixed = !0;
        },
        setUnfixed: function(e) {
            t[e].fixed = !1;
        },
        step: function(n) {
            for(var a = [], o = t.length, s = 0; s < e.length; s++){
                var u = e[s];
                if (!u.ignoreForceLayout) {
                    var A = u.n1, h = u.n2;
                    i.sub(a, h.p, A.p);
                    var f = i.len(a) - u.d, p = h.w / (A.w + h.w);
                    isNaN(p) && (p = 0);
                    i.normalize(a, a);
                    !A.fixed && r(A.p, A.p, a, p * f * d);
                    !h.fixed && r(h.p, h.p, a, -(1 - p) * f * d);
                }
            }
            for(s = 0; s < o; s++){
                (y = t[s]).fixed || (i.sub(a, l, y.p), r(y.p, y.p, a, c * d));
            }
            for(s = 0; s < o; s++){
                A = t[s];
                for(var g = s + 1; g < o; g++){
                    h = t[g];
                    i.sub(a, h.p, A.p);
                    0 === (f = i.len(a)) && (i.set(a, Math.random() - .5, Math.random() - .5), f = 1);
                    var v = (A.rep + h.rep) / f / f;
                    !A.fixed && r(A.pp, A.pp, a, v);
                    !h.fixed && r(h.pp, h.pp, a, -v);
                }
            }
            var m = [];
            for(s = 0; s < o; s++){
                var y;
                (y = t[s]).fixed || (i.sub(m, y.p, y.pp), r(y.p, y.p, m, d), i.copy(y.pp, y.p));
            }
            d *= .992;
            n && n(t, e, d < .01);
        }
    };
};
