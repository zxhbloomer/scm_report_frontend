export function getNodeGlobalScale(t) {
    var e = t.coordinateSystem;
    if ("view" !== e.type) return 1;
    var n = t.option.nodeScaleRatio, i = e.scale, r = i && i[0] || 1;
    return ((e.getZoom() - 1) * n + 1) / r;
};
export function getSymbolSize(t) {
    var e = t.getVisual("symbolSize");
    return e instanceof Array && (e = (e[0] + e[1]) / 2), +e;
};
