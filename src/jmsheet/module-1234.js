var i = require("./module-74.js"), r = require("./module-150.js"), a = require("./module-153.js"), o = r.toolbox.saveAsImage;
function s(t) {
    this.model = t;
}
s.defaultOption = {
    show: !0,
    icon: "M4.7,22.9L29.3,45.5L54.7,23.4M4.6,43.6L4.6,58L53.8,58L53.8,43.6M29.2,45.1L29.2,0",
    title: o.title,
    type: "png",
    connectedBackgroundColor: "#fff",
    name: "",
    excludeComponents: [
        "toolbox"
    ],
    pixelRatio: 1,
    lang: o.lang.slice()
};
s.prototype.unusable = !i.canvasSupported;
s.prototype.onclick = function(t, e) {
    var n = this.model, r = n.get("name") || t.get("title.0.text") || "echarts", a = "svg" === e.getZr().painter.getType() ? "svg" : n.get("type", !0) || "png", o = e.getConnectedDataURL({
        type: a,
        backgroundColor: n.get("backgroundColor", !0) || t.get("backgroundColor") || "#fff",
        connectedBackgroundColor: n.get("connectedBackgroundColor"),
        excludeComponents: n.get("excludeComponents"),
        pixelRatio: n.get("pixelRatio")
    });
    if ("function" != typeof MouseEvent || i.browser.ie || i.browser.edge) if (window.navigator.msSaveOrOpenBlob) {
        for(var s = atob(o.split(",")[1]), l = s.length, c = new Uint8Array(l); l--;)c[l] = s.charCodeAt(l);
        var u = new Blob([
            c
        ]);
        window.navigator.msSaveOrOpenBlob(u, r + "." + a);
    } else {
        var A = n.get("lang"), h = '<body style="margin:0;"><img src="' + o + '" style="max-width:100%;" title="' + (A && A[0] || "") + '" /></body>';
        window.open().document.write(h);
    }
    else {
        var d = document.createElement("a");
        d.download = r + "." + a;
        d.target = "_blank";
        d.href = o;
        var f = new MouseEvent("click", {
            view: document.defaultView,
            bubbles: !0,
            cancelable: !1
        });
        d.dispatchEvent(f);
    }
};
a.register("saveAsImage", s);
var l = s;
module.exports = l;
