var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-371.js"), o = require("./module-543.js").layoutCovers, s = i.extendComponentView({
    type: "brush",
    init: function(t, e) {
        this.ecModel = t;
        this.api = e;
        this.model;
        (this._brushController = new a(e.getZr())).on("brush", r.bind(this._onBrush, this)).mount();
    },
    render: function(t) {
        return this.model = t, l.apply(this, arguments);
    },
    updateTransform: function(t, e) {
        return o(e), l.apply(this, arguments);
    },
    updateView: l,
    dispose: function() {
        this._brushController.dispose();
    },
    _onBrush: function(t, e) {
        var n = this.model.id;
        this.model.brushTargetManager.setOutputRanges(t, this.ecModel);
        (!e.isEnd || e.removeOnClick) && this.api.dispatchAction({
            type: "brush",
            brushId: n,
            areas: r.clone(t),
            $from: n
        });
        e.isEnd && this.api.dispatchAction({
            type: "brushEnd",
            brushId: n,
            areas: r.clone(t),
            $from: n
        });
    }
});
function l(t, e, n, i) {
    (!i || i.$from !== t.id) && this._brushController.setPanels(t.brushTargetManager.makePanelOpts(n)).enableBrush(t.brushOption).updateCovers(t.areas.slice());
}
module.exports = s;
