import * as i from "./zrender-util.js";
var r = {
    get: function(t, e, n) {
        var r = i.clone((a[t] || {})[e]);
        return n && i.isArray(r) ? r[r.length - 1] : r;
    }
}, a = {
    color: {
        active: [
            "#006edd",
            "#e0ffff"
        ],
        inactive: [
            "rgba(0,0,0,0)"
        ]
    },
    colorHue: {
        active: [
            0,
            360
        ],
        inactive: [
            0,
            0
        ]
    },
    colorSaturation: {
        active: [
            .3,
            1
        ],
        inactive: [
            0,
            0
        ]
    },
    colorLightness: {
        active: [
            .9,
            .5
        ],
        inactive: [
            0,
            0
        ]
    },
    colorAlpha: {
        active: [
            .3,
            1
        ],
        inactive: [
            0,
            0
        ]
    },
    opacity: {
        active: [
            .3,
            1
        ],
        inactive: [
            0,
            0
        ]
    },
    symbol: {
        active: [
            "circle",
            "roundRect",
            "diamond"
        ],
        inactive: [
            "none"
        ]
    },
    symbolSize: {
        active: [
            10,
            50
        ],
        inactive: [
            0,
            0
        ]
    }
}, o = r;
export default o;
