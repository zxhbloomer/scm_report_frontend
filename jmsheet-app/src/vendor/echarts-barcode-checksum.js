export function mod10(t) {
    for(var e = 0, n = 0; n < t.length; n++){
        var i = parseInt(t[n]);
        (n + t.length) % 2 == 0 ? e += i : e += 2 * i % 10 + Math.floor(2 * i / 10);
    }
    return (10 - e % 10) % 10;
};
export function mod11(t) {
    for(var e = 0, n = [
        2,
        3,
        4,
        5,
        6,
        7
    ], i = 0; i < t.length; i++){
        var r = parseInt(t[t.length - 1 - i]);
        e += n[i % n.length] * r;
    }
    return (11 - e % 11) % 11;
};
