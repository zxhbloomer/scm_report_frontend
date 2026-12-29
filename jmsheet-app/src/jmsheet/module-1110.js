var i = require("./module-32.js"), r = require("./module-61.js"), a = require("./module-3.js"), o = require("./module-178.js").wrapTreePathInfo;
function s(t) {
    this.group = new i.Group;
    t.add(this.group);
}
function l(t, e, n, i, r, a) {
    var o = [
        [
            r ? t : t - 5,
            e
        ],
        [
            t + n,
            e
        ],
        [
            t + n,
            e + i
        ],
        [
            r ? t : t - 5,
            e + i
        ]
    ];
    return !a && o.splice(2, 0, [
        t + n + 5,
        e + i / 2
    ]), !r && o.push([
        t,
        e + i / 2
    ]), o;
}
function c(t, e, n) {
    t.eventData = {
        componentType: "series",
        componentSubType: "treemap",
        componentIndex: e.componentIndex,
        seriesIndex: e.componentIndex,
        seriesName: e.name,
        seriesType: "treemap",
        selfType: "breadcrumb",
        nodeData: {
            dataIndex: n && n.dataIndex,
            name: n && n.name
        },
        treePathInfo: n && o(n, e)
    };
}
s.prototype = {
    constructor: s,
    render: function(t, e, n, i) {
        var a = t.getModel("breadcrumb"), o = this.group;
        if (o.removeAll(), a.get("show") && n) {
            var s = a.getModel("itemStyle"), l = s.getModel("textStyle"), c = {
                pos: {
                    left: a.get("left"),
                    right: a.get("right"),
                    top: a.get("top"),
                    bottom: a.get("bottom")
                },
                box: {
                    width: e.getWidth(),
                    height: e.getHeight()
                },
                emptyItemWidth: a.get("emptyItemWidth"),
                totalWidth: 0,
                renderList: []
            };
            this._prepare(n, c, l);
            this._renderContent(t, c, s, l, i);
            r.positionElement(o, c.pos, c.box);
        }
    },
    _prepare: function(t, e, n) {
        for(var i = t; i; i = i.parentNode){
            var r = i.getModel().get("name"), a = n.getTextRect(r), o = Math.max(a.width + 16, e.emptyItemWidth);
            e.totalWidth += o + 8;
            e.renderList.push({
                node: i,
                text: r,
                width: o
            });
        }
    },
    _renderContent: function(t, e, n, o, s) {
        for(var u = 0, A = e.emptyItemWidth, h = t.get("breadcrumb.height"), d = r.getAvailableSize(e.pos, e.box), f = e.totalWidth, p = e.renderList, g = p.length - 1; g >= 0; g--){
            var v = p[g], m = v.node, y = v.width, w = v.text;
            f > d.width && (f -= y - A, y = A, w = null);
            var b = new i.Polygon({
                shape: {
                    points: l(u, 0, y, h, g === p.length - 1, 0 === g)
                },
                style: a.defaults(n.getItemStyle(), {
                    lineJoin: "bevel",
                    text: w,
                    textFill: o.getTextColor(),
                    textFont: o.getFont()
                }),
                z: 10,
                onclick: a.curry(s, m)
            });
            this.group.add(b);
            c(b, t, m);
            u += y + 8;
        }
    },
    remove: function() {
        this.group.removeAll();
    }
};
var u = s;
module.exports = u;
