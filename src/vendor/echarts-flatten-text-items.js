export default function(t) {
    var e = [];
    return function t(n) {
        if (Array.isArray(n)) for(var i = 0; i < n.length; i++)t(n[i]);
        else n.text = n.text || "", n.data = n.data || "", e.push(n);
    }(t), e;
};
