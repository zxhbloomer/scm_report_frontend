var i = require("./module-3.js"), r = require("./module-23.js"), a = require("./module-32.js"), o = require("./module-61.js").getLayoutRect, s = require("./module-62.js").windowOpen;
r.extendComponentModel({
    type: "title",
    layoutMode: {
        type: "box",
        ignoreSize: !0
    },
    defaultOption: {
        zlevel: 0,
        z: 6,
        show: !0,
        text: "",
        target: "blank",
        subtext: "",
        subtarget: "blank",
        left: 0,
        top: 0,
        backgroundColor: "rgba(0,0,0,0)",
        borderColor: "#ccc",
        borderWidth: 0,
        padding: 5,
        itemGap: 10,
        textStyle: {
            fontSize: 18,
            fontWeight: "bolder",
            color: "#333"
        },
        subtextStyle: {
            color: "#aaa"
        }
    }
});
r.extendComponentView({
    type: "title",
    render: function(t, e, n) {
        if (this.group.removeAll(), t.get("show")) {
            var r = this.group, l = t.getModel("textStyle"), c = t.getModel("subtextStyle"), u = t.get("textAlign"), A = i.retrieve2(t.get("textBaseline"), t.get("textVerticalAlign")), h = new a.Text({
                style: a.setTextStyle({}, l, {
                    text: t.get("text"),
                    textFill: l.getTextColor()
                }, {
                    disableBox: !0
                }),
                z2: 10
            }), d = h.getBoundingRect(), f = t.get("subtext"), p = new a.Text({
                style: a.setTextStyle({}, c, {
                    text: f,
                    textFill: c.getTextColor(),
                    y: d.height + t.get("itemGap"),
                    textVerticalAlign: "top"
                }, {
                    disableBox: !0
                }),
                z2: 10
            }), g = t.get("link"), v = t.get("sublink"), m = t.get("triggerEvent", !0);
            h.silent = !g && !m;
            p.silent = !v && !m;
            g && h.on("click", function() {
                s(g, "_" + t.get("target"));
            });
            v && p.on("click", function() {
                s(v, "_" + t.get("subtarget"));
            });
            h.eventData = p.eventData = m ? {
                componentType: "title",
                componentIndex: t.componentIndex
            } : null;
            r.add(h);
            f && r.add(p);
            var y = r.getBoundingRect(), w = t.getBoxLayoutParams();
            w.width = y.width;
            w.height = y.height;
            var b = o(w, {
                width: n.getWidth(),
                height: n.getHeight()
            }, t.get("padding"));
            u || ("middle" === (u = t.get("left") || t.get("right")) && (u = "center"), "right" === u ? b.x += b.width : "center" === u && (b.x += b.width / 2));
            A || ("center" === (A = t.get("top") || t.get("bottom")) && (A = "middle"), "bottom" === A ? b.y += b.height : "middle" === A && (b.y += b.height / 2), A = A || "top");
            r.attr("position", [
                b.x,
                b.y
            ]);
            var x = {
                textAlign: u,
                textVerticalAlign: A
            };
            h.setStyle(x);
            p.setStyle(x);
            y = r.getBoundingRect();
            var B = b.margin, C = t.getItemStyle([
                "color",
                "opacity"
            ]);
            C.fill = t.get("backgroundColor");
            var _ = new a.Rect({
                shape: {
                    x: y.x - B[3],
                    y: y.y - B[0],
                    width: y.width + B[1] + B[3],
                    height: y.height + B[0] + B[2],
                    r: t.get("borderRadius")
                },
                style: C,
                subPixelOptimize: !0,
                silent: !0
            });
            r.add(_);
        }
    }
});
