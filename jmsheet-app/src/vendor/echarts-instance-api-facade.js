import * as i from "./zrender-util.js";
var r = [
    "getDom",
    "getZr",
    "getWidth",
    "getHeight",
    "getDevicePixelRatio",
    "dispatchAction",
    "isDisposed",
    "on",
    "off",
    "getDataURL",
    "getConnectedDataURL",
    "getModel",
    "getOption",
    "getViewOfComponentModel",
    "getViewOfSeriesModel"
];
var a = function(t) {
    i.each(r, function(e) {
        this[e] = i.bind(t[e], t);
    }, this);
};
export default a;
