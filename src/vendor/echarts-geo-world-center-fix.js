var n = {
    Russia: [
        100,
        60
    ],
    "United States": [
        -99,
        38
    ],
    "United States of America": [
        -99,
        38
    ]
};
export default  function(t, e) {
    if ("world" === t) {
        var i = n[e.name];
        if (i) {
            var r = e.center;
            r[0] = i[0];
            r[1] = i[1];
        }
    }
};
