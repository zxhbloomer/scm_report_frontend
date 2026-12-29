import * as i from "./echarts-layout-option-parse.js";
import * as r from "./echarts-text-layout-defaults.js";
export default function(t) {
    var e = {};
    for(var n in r.default)r.default.hasOwnProperty(n) && (t.hasAttribute("jsbarcode-" + n.toLowerCase()) && (e[n] = t.getAttribute("jsbarcode-" + n.toLowerCase())), t.hasAttribute("data-" + n.toLowerCase()) && (e[n] = t.getAttribute("data-" + n.toLowerCase())));
    return e.value = t.getAttribute("jsbarcode-value") || t.getAttribute("data-value"), e = (0, i.default)(e);
};
