var i = require("./module-61.js"), r = i.getLayoutRect, a = i.box, o = i.positionElement, s = require("./module-62.js"), l = require("./module-32.js");
exports.layout = function(t, e, n) {
    var i = e.getBoxLayoutParams(), s = e.get("padding"), l = {
        width: n.getWidth(),
        height: n.getHeight()
    }, c = r(i, l, s);
    a(e.get("orient"), t, e.get("itemGap"), c.width, c.height);
    o(t, i, l, s);
};
exports.makeBackground = function(t, e) {
    var n = s.normalizeCssArray(e.get("padding")), i = e.getItemStyle([
        "color",
        "opacity"
    ]);
    return i.fill = e.get("backgroundColor"), t = new l.Rect({
        shape: {
            x: t.x - n[3],
            y: t.y - n[0],
            width: t.width + n[1] + n[3],
            height: t.height + n[0] + n[2],
            r: e.get("borderRadius")
        },
        style: i,
        silent: !0,
        z2: -1
    });
};
