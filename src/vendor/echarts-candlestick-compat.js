import * as i from "./zrender-util.js";
export default function(t) {
    t && i.isArray(t.series) && i.each(t.series, function(t) {
        i.isObject(t) && "k" === t.type && (t.type = "candlestick");
    });
};
