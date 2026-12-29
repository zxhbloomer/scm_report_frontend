var i = require("./module-3.js"), r = require("./module-555.js"), a = require("./module-32.js"), o = require("./module-105.js").createSymbol, s = require("./module-61.js"), l = require("./module-556.js"), c = r.extend({
    type: "visualMap.piecewise",
    doRender: function() {
        var t = this.group;
        t.removeAll();
        var e = this.visualMapModel, n = e.get("textGap"), r = e.textStyleModel, o = r.getFont(), l = r.getTextColor(), c = this._getItemAlign(), u = e.itemSize, A = this._getViewData(), h = A.endsText, d = i.retrieve(e.get("showLabel", !0), !h);
        h && this._renderEndsText(t, h[0], u, d, c);
        i.each(A.viewPieceList, function(r) {
            var s = r.piece, A = new a.Group;
            A.onclick = i.bind(this._onItemClick, this, s);
            this._enableHoverLink(A, r.indexInModelPieceList);
            var h = e.getRepresentValue(s);
            if (this._createItemSymbol(A, h, [
                0,
                0,
                u[0],
                u[1]
            ]), d) {
                var f = this.visualMapModel.getValueState(h);
                A.add(new a.Text({
                    style: {
                        x: "right" === c ? -n : u[0] + n,
                        y: u[1] / 2,
                        text: s.text,
                        textVerticalAlign: "middle",
                        textAlign: c,
                        textFont: o,
                        textFill: l,
                        opacity: "outOfRange" === f ? .5 : 1
                    }
                }));
            }
            t.add(A);
        }, this);
        h && this._renderEndsText(t, h[1], u, d, c);
        s.box(e.get("orient"), t, e.get("itemGap"));
        this.renderBackground(t);
        this.positionGroup(t);
    },
    _enableHoverLink: function(t, e) {
        function n(t) {
            var n = this.visualMapModel;
            n.option.hoverLink && this.api.dispatchAction({
                type: t,
                batch: l.makeHighDownBatch(n.findTargetDataIndices(e), n)
            });
        }
        t.on("mouseover", i.bind(n, this, "highlight")).on("mouseout", i.bind(n, this, "downplay"));
    },
    _getItemAlign: function() {
        var t = this.visualMapModel, e = t.option;
        if ("vertical" === e.orient) return l.getItemAlign(t, this.api, t.itemSize);
        var n = e.align;
        return n && "auto" !== n || (n = "left"), n;
    },
    _renderEndsText: function(t, e, n, i, r) {
        if (e) {
            var o = new a.Group, s = this.visualMapModel.textStyleModel;
            o.add(new a.Text({
                style: {
                    x: i ? "right" === r ? n[0] : 0 : n[0] / 2,
                    y: n[1] / 2,
                    textVerticalAlign: "middle",
                    textAlign: i ? r : "center",
                    text: e,
                    textFont: s.getFont(),
                    textFill: s.getTextColor()
                }
            }));
            t.add(o);
        }
    },
    _getViewData: function() {
        var t = this.visualMapModel, e = i.map(t.getPieceList(), function(t, e) {
            return {
                piece: t,
                indexInModelPieceList: e
            };
        }), n = t.get("text"), r = t.get("orient"), a = t.get("inverse");
        return ("horizontal" === r ? a : !a) ? e.reverse() : n && (n = n.slice().reverse()), {
            viewPieceList: e,
            endsText: n
        };
    },
    _createItemSymbol: function(t, e, n) {
        t.add(o(this.getControllerVisual(e, "symbol"), n[0], n[1], n[2], n[3], this.getControllerVisual(e, "color")));
    },
    _onItemClick: function(t) {
        var e = this.visualMapModel, n = e.option, r = i.clone(n.selected), a = e.getSelectedMapKey(t);
        "single" === n.selectedMode ? (r[a] = !0, i.each(r, function(t, e) {
            r[e] = e === a;
        })) : r[a] = !r[a];
        this.api.dispatchAction({
            type: "selectDataRange",
            from: this.uid,
            visualMapId: this.visualMapModel.id,
            selected: r
        });
    }
});
module.exports = c;
