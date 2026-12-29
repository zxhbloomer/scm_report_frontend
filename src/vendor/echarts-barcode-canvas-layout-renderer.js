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
var l = function() {
    function t(e, n, i) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, t);
        this.canvas = e;
        this.encodings = n;
        this.options = i;
    }
    return r(t, [
        {
            key: "render",
            value: function() {
                if (!this.canvas.getContext) throw new Error("The browser does not support canvas.");
                this.prepareCanvas();
                for(var t = 0; t < this.encodings.length; t++){
                    var e = (0, o.default)(this.options, this.encodings[t].options);
                    this.drawCanvasBarcode(e, this.encodings[t]);
                    this.drawCanvasText(e, this.encodings[t]);
                    this.moveCanvasDrawing(this.encodings[t]);
                }
                this.restoreCanvas();
            }
        },
        {
            key: "prepareCanvas",
            value: function() {
                var t = this.canvas.getContext("2d");
                t.save();
                (0, s.calculateEncodingAttributes)(this.encodings, this.options, t);
                var e = (0, s.getTotalWidthOfEncodings)(this.encodings), n = (0, s.getMaximumHeightOfEncodings)(this.encodings);
                this.canvas.width = e + this.options.marginLeft + this.options.marginRight;
                this.canvas.height = n;
                t.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.options.background && (t.fillStyle = this.options.background, t.fillRect(0, 0, this.canvas.width, this.canvas.height));
                t.translate(this.options.marginLeft, 0);
            }
        },
        {
            key: "drawCanvasBarcode",
            value: function(t, e) {
                var n, i = this.canvas.getContext("2d"), r = e.data;
                n = "top" == t.textPosition ? t.marginTop + t.fontSize + t.textMargin : t.marginTop;
                i.fillStyle = t.lineColor;
                for(var a = 0; a < r.length; a++){
                    var o = a * t.width + e.barcodePadding;
                    "1" === r[a] ? i.fillRect(o, n, t.width, t.height) : r[a] && i.fillRect(o, n, t.width, t.height * r[a]);
                }
            }
        },
        {
            key: "drawCanvasText",
            value: function(t, e) {
                var n, i, r = this.canvas.getContext("2d"), a = t.fontOptions + " " + t.fontSize + "px " + t.font;
                t.displayValue && (i = "top" == t.textPosition ? t.marginTop + t.fontSize - t.textMargin : t.height + t.textMargin + t.marginTop + t.fontSize, r.font = a, "left" == t.textAlign || e.barcodePadding > 0 ? (n = 0, r.textAlign = "left") : "right" == t.textAlign ? (n = e.width - 1, r.textAlign = "right") : (n = e.width / 2, r.textAlign = "center"), r.fillText(e.text, n, i));
            }
        },
        {
            key: "moveCanvasDrawing",
            value: function(t) {
                this.canvas.getContext("2d").translate(t.width, 0);
            }
        },
        {
            key: "restoreCanvas",
            value: function() {
                this.canvas.getContext("2d").restore();
            }
        }
    ]), t;
}();
export default l;
