var n = {
    axisPointer: 1,
    tooltip: 1,
    brush: 1
};
export function onIrrelevantElement(t, e, i) {
    var r = e.getComponentByElement(t.topTarget), a = r && r.coordinateSystem;
    return r && r !== i && !n[r.mainType] && a && a.model !== i;
};
