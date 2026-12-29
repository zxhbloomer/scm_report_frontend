var n = {
    "南海诸岛": [
        32,
        80
    ],
    "广东": [
        0,
        -10
    ],
    "香港": [
        10,
        5
    ],
    "澳门": [
        -10,
        10
    ],
    "天津": [
        5,
        5
    ]
};
export default  function(t, e) {
    if ("china" === t) {
        var i = n[e.name];
        if (i) {
            var r = e.center;
            r[0] += i[0] / 10.5;
            r[1] += -i[1] / 14;
        }
    }
};
