var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-99.js"), o = Math.PI;
module.exports = function(t, e) {
    e = e || {};
    i.defaults(e, {
        text: "loading",
        textColor: "#000",
        fontSize: "12px",
        maskColor: "rgba(255, 255, 255, 0.8)",
        showSpinner: !0,
        color: "#c23531",
        spinnerRadius: 10,
        lineWidth: 5,
        zlevel: 0
    });
    var n = new r.Group, s = new r.Rect({
        style: {
            fill: e.maskColor
        },
        zlevel: e.zlevel,
        z: 1e4
    });
    n.add(s);
    var l = e.fontSize + " sans-serif", c = new r.Rect({
        style: {
            fill: "none",
            text: e.text,
            font: l,
            textPosition: "right",
            textDistance: 10,
            textFill: e.textColor
        },
        zlevel: e.zlevel,
        z: 10001
    });
    if (n.add(c), e.showSpinner) {
        var u = new r.Arc({
            shape: {
                startAngle: -o / 2,
                endAngle: -o / 2 + .1,
                r: e.spinnerRadius
            },
            style: {
                stroke: e.color,
                lineCap: "round",
                lineWidth: e.lineWidth
            },
            zlevel: e.zlevel,
            z: 10001
        });
        u.animateShape(!0).when(1e3, {
            endAngle: 3 * o / 2
        }).start("circularInOut");
        u.animateShape(!0).when(1e3, {
            startAngle: 3 * o / 2
        }).delay(300).start("circularInOut");
        n.add(u);
    }
    return n.resize = function() {
        var n = a.getWidth(e.text, l), i = e.showSpinner ? e.spinnerRadius : 0, r = (t.getWidth() - 2 * i - (e.showSpinner && n ? 10 : 0) - n) / 2 - (e.showSpinner ? 0 : n / 2), o = t.getHeight() / 2;
        e.showSpinner && u.setShape({
            cx: r,
            cy: o
        });
        c.setShape({
            x: r - i,
            y: o - i,
            width: 2 * i,
            height: 2 * i
        });
        s.setShape({
            x: 0,
            y: 0,
            width: t.getWidth(),
            height: t.getHeight()
        });
    }, n.resize(), n;
};
