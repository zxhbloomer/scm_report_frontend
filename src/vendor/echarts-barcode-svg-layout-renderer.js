import * as o from "./echarts-extend-object.js";
import * as s from "./echarts-barcode-layout-metrics.js";
var r = function() {
    function t(t, e) {
        for(var n = 0; n < e.length; n++){
            var i = e[n];
            i.enumerable = i.enumerable || !1;
            i.configurable = !0;
            "value" in i && (i.writable = !0);
            Object.defineProperty(t, i.key, i);
        }
    }
    return function(e, n, i) {
        return n && t(e.prototype, n), i && t(e, i), e;
    };
}();
var l = "http://www.w3.org/2000/svg", c = function() {
    function t(e, n, i) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, t);
        this.svg = e;
        this.encodings = n;
        this.options = i;
        this.document = i.xmlDocument || document;
    }
    return r(t, [
        {
            key: "render",
            value: function() {
                var t = this.options.marginLeft;
                this.prepareSVG();
                for(var e = 0; e < this.encodings.length; e++){
                    var n = this.encodings[e], i = (0, o.default)(this.options, n.options), r = this.createGroup(t, i.marginTop, this.svg);
                    this.setGroupOptions(r, i);
                    this.drawSvgBarcode(r, i, n);
                    this.drawSVGText(r, i, n);
                    t += n.width;
                }
            }
        },
        {
            key: "prepareSVG",
            value: function() {
                for(; this.svg.firstChild;)this.svg.removeChild(this.svg.firstChild);
                (0, s.calculateEncodingAttributes)(this.encodings, this.options);
                var t = (0, s.getTotalWidthOfEncodings)(this.encodings), e = (0, s.getMaximumHeightOfEncodings)(this.encodings), n = t + this.options.marginLeft + this.options.marginRight;
                this.setSvgAttributes(n, e);
                this.options.background && this.drawRect(0, 0, n, e, this.svg).setAttribute("style", "fill:" + this.options.background + ";");
            }
        },
        {
            key: "drawSvgBarcode",
            value: function(t, e, n) {
                var i, r = n.data;
                i = "top" == e.textPosition ? e.fontSize + e.textMargin : 0;
                for(var a = 0, o = 0, s = 0; s < r.length; s++)o = s * e.width + n.barcodePadding, "1" === r[s] ? a++ : a > 0 && (this.drawRect(o - e.width * a, i, e.width * a, e.height, t), a = 0);
                a > 0 && this.drawRect(o - e.width * (a - 1), i, e.width * a, e.height, t);
            }
        },
        {
            key: "drawSVGText",
            value: function(t, e, n) {
                var i, r, a = this.document.createElementNS(l, "text");
                e.displayValue && (a.setAttribute("style", "font:" + e.fontOptions + " " + e.fontSize + "px " + e.font), r = "top" == e.textPosition ? e.fontSize - e.textMargin : e.height + e.textMargin + e.fontSize, "left" == e.textAlign || n.barcodePadding > 0 ? (i = 0, a.setAttribute("text-anchor", "start")) : "right" == e.textAlign ? (i = n.width - 1, a.setAttribute("text-anchor", "end")) : (i = n.width / 2, a.setAttribute("text-anchor", "middle")), a.setAttribute("x", i), a.setAttribute("y", r), a.appendChild(this.document.createTextNode(n.text)), t.appendChild(a));
            }
        },
        {
            key: "setSvgAttributes",
            value: function(t, e) {
                var n = this.svg;
                n.setAttribute("width", t + "px");
                n.setAttribute("height", e + "px");
                n.setAttribute("x", "0px");
                n.setAttribute("y", "0px");
                n.setAttribute("viewBox", "0 0 " + t + " " + e);
                n.setAttribute("xmlns", l);
                n.setAttribute("version", "1.1");
                n.setAttribute("style", "transform: translate(0,0)");
            }
        },
        {
            key: "createGroup",
            value: function(t, e, n) {
                var i = this.document.createElementNS(l, "g");
                return i.setAttribute("transform", "translate(" + t + ", " + e + ")"), n.appendChild(i), i;
            }
        },
        {
            key: "setGroupOptions",
            value: function(t, e) {
                t.setAttribute("style", "fill:" + e.lineColor + ";");
            }
        },
        {
            key: "drawRect",
            value: function(t, e, n, i, r) {
                var a = this.document.createElementNS(l, "rect");
                return a.setAttribute("x", t), a.setAttribute("y", e), a.setAttribute("width", n), a.setAttribute("height", i), r.appendChild(a), a;
            }
        }
    ]), t;
}();
export default c;
