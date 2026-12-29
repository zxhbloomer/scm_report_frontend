var i = require("./module-3.js"), r = require("./module-173.js"), a = require("./module-32.js");
function o(t, e, n, i) {
    t[0] = n;
    t[1] = i;
    t[2] = t[0] / e.getWidth();
    t[3] = t[1] / e.getHeight();
}
function s(t) {
    var e = this._zr = t.getZr();
    this._styleCoord = [
        0,
        0,
        0,
        0
    ];
    o(this._styleCoord, e, t.getWidth() / 2, t.getHeight() / 2);
    this._show = !1;
    this._hideTimeout;
}
s.prototype = {
    constructor: s,
    _enterable: !0,
    update: function(t) {
        t.get("alwaysShowContent") && this._moveTooltipIfResized();
    },
    _moveTooltipIfResized: function() {
        var t = this._styleCoord[2], e = this._styleCoord[3], n = t * this._zr.getWidth(), i = e * this._zr.getHeight();
        this.moveTo(n, i);
    },
    show: function(t) {
        this._hideTimeout && clearTimeout(this._hideTimeout);
        this.el.attr("show", !0);
        this._show = !0;
    },
    setContent: function(t, e, n) {
        this.el && this._zr.remove(this.el);
        for(var i = {}, o = t, s = "{marker", l = o.indexOf(s); l >= 0;){
            var c = o.indexOf("|}"), u = o.substr(l + 7, c - l - 7);
            u.indexOf("sub") > -1 ? i["marker" + u] = {
                textWidth: 4,
                textHeight: 4,
                textBorderRadius: 2,
                textBackgroundColor: e[u],
                textOffset: [
                    3,
                    0
                ]
            } : i["marker" + u] = {
                textWidth: 10,
                textHeight: 10,
                textBorderRadius: 5,
                textBackgroundColor: e[u]
            };
            l = (o = o.substr(c + 1)).indexOf("{marker");
        }
        var A = n.getModel("textStyle"), h = A.get("fontSize"), d = n.get("textLineHeight");
        null == d && (d = Math.round(3 * h / 2));
        this.el = new r({
            style: a.setTextStyle({}, A, {
                rich: i,
                text: t,
                textBackgroundColor: n.get("backgroundColor"),
                textBorderRadius: n.get("borderRadius"),
                textFill: n.get("textStyle.color"),
                textPadding: n.get("padding"),
                textLineHeight: d
            }),
            z: n.get("z")
        });
        this._zr.add(this.el);
        var f = this;
        this.el.on("mouseover", function() {
            f._enterable && (clearTimeout(f._hideTimeout), f._show = !0);
            f._inContent = !0;
        });
        this.el.on("mouseout", function() {
            f._enterable && f._show && f.hideLater(f._hideDelay);
            f._inContent = !1;
        });
    },
    setEnterable: function(t) {
        this._enterable = t;
    },
    getSize: function() {
        var t = this.el.getBoundingRect();
        return [
            t.width,
            t.height
        ];
    },
    moveTo: function(t, e) {
        if (this.el) {
            var n = this._styleCoord;
            o(n, this._zr, t, e);
            this.el.attr("position", [
                n[0],
                n[1]
            ]);
        }
    },
    hide: function() {
        this.el && this.el.hide();
        this._show = !1;
    },
    hideLater: function(t) {
        !this._show || this._inContent && this._enterable || (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(i.bind(this.hide, this), t)) : this.hide());
    },
    isShow: function() {
        return this._show;
    },
    dispose: function() {
        clearTimeout(this._hideTimeout);
        this.el && this._zr.remove(this.el);
    },
    getOuterSize: function() {
        var t = this.getSize();
        return {
            width: t[0],
            height: t[1]
        };
    }
};
var l = s;
module.exports = l;
