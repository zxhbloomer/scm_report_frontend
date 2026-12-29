var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-32.js"), o = require("./module-62.js"), s = require("./module-61.js"), l = require("./module-179.js"), c = i.extendComponentView({
    type: "visualMap",
    autoPositionValues: {
        left: 1,
        right: 1,
        top: 1,
        bottom: 1
    },
    init: function(t, e) {
        this.ecModel = t;
        this.api = e;
        this.visualMapModel;
    },
    render: function(t, e, n, i) {
        this.visualMapModel = t;
        !1 !== t.get("show") ? this.doRender.apply(this, arguments) : this.group.removeAll();
    },
    renderBackground: function(t) {
        var e = this.visualMapModel, n = o.normalizeCssArray(e.get("padding") || 0), i = t.getBoundingRect();
        t.add(new a.Rect({
            z2: -1,
            silent: !0,
            shape: {
                x: i.x - n[3],
                y: i.y - n[0],
                width: i.width + n[3] + n[1],
                height: i.height + n[0] + n[2]
            },
            style: {
                fill: e.get("backgroundColor"),
                stroke: e.get("borderColor"),
                lineWidth: e.get("borderWidth")
            }
        }));
    },
    getControllerVisual: function(t, e, n) {
        var i = (n = n || {}).forceState, a = this.visualMapModel, o = {};
        if ("symbol" === e && (o.symbol = a.get("itemSymbol")), "color" === e) {
            var s = a.get("contentColor");
            o.color = s;
        }
        function c(t) {
            return o[t];
        }
        function u(t, e) {
            o[t] = e;
        }
        var A = a.controllerVisuals[i || a.getValueState(t)], h = l.prepareVisualTypes(A);
        return r.each(h, function(i) {
            var r = A[i];
            n.convertOpacityToAlpha && "opacity" === i && (i = "colorAlpha", r = A.__alphaForOpacity);
            l.dependsOn(i, e) && r && r.applyVisual(t, c, u);
        }), o[e];
    },
    positionGroup: function(t) {
        var e = this.visualMapModel, n = this.api;
        s.positionElement(t, e.getBoxLayoutParams(), {
            width: n.getWidth(),
            height: n.getHeight()
        });
    },
    doRender: r.noop
});
module.exports = c;
