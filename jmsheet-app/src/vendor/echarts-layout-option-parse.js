export default function(t) {
    var e = [
        "width",
        "height",
        "textMargin",
        "fontSize",
        "margin",
        "marginTop",
        "marginBottom",
        "marginLeft",
        "marginRight"
    ];
    for(var n in e)e.hasOwnProperty(n) && "string" == typeof t[n = e[n]] && (t[n] = parseInt(t[n], 10));
    "string" == typeof t.displayValue && (t.displayValue = "false" != t.displayValue);
    return t;
};
