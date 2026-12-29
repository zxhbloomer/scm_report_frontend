var i = require("./module-519.js"), r = require("./module-23.js").extendComponentView({
    type: "geo",
    init: function(t, e) {
        var n = new i(e, !0);
        this._mapDraw = n;
        this.group.add(n.group);
    },
    render: function(t, e, n, i) {
        if (!i || "geoToggleSelect" !== i.type || i.from !== this.uid) {
            var r = this._mapDraw;
            t.get("show") ? r.draw(t, e, n, this, i) : this._mapDraw.group.removeAll();
            this.group.silent = t.get("silent");
        }
    },
    dispose: function() {
        this._mapDraw && this._mapDraw.remove();
    }
});
module.exports = r;
