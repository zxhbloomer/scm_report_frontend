var n = {
    linear: function(t) {
        return t;
    },
    quadraticIn: function(t) {
        return t * t;
    },
    quadraticOut: function(t) {
        return t * (2 - t);
    },
    quadraticInOut: function(t) {
        return (t *= 2) < 1 ? .5 * t * t : -.5 * (--t * (t - 2) - 1);
    },
    cubicIn: function(t) {
        return t * t * t;
    },
    cubicOut: function(t) {
        return --t * t * t + 1;
    },
    cubicInOut: function(t) {
        return (t *= 2) < 1 ? .5 * t * t * t : .5 * ((t -= 2) * t * t + 2);
    },
    quarticIn: function(t) {
        return t * t * t * t;
    },
    quarticOut: function(t) {
        return 1 - --t * t * t * t;
    },
    quarticInOut: function(t) {
        return (t *= 2) < 1 ? .5 * t * t * t * t : -.5 * ((t -= 2) * t * t * t - 2);
    },
    quinticIn: function(t) {
        return t * t * t * t * t;
    },
    quinticOut: function(t) {
        return --t * t * t * t * t + 1;
    },
    quinticInOut: function(t) {
        return (t *= 2) < 1 ? .5 * t * t * t * t * t : .5 * ((t -= 2) * t * t * t * t + 2);
    },
    sinusoidalIn: function(t) {
        return 1 - Math.cos(t * Math.PI / 2);
    },
    sinusoidalOut: function(t) {
        return Math.sin(t * Math.PI / 2);
    },
    sinusoidalInOut: function(t) {
        return .5 * (1 - Math.cos(Math.PI * t));
    },
    exponentialIn: function(t) {
        return 0 === t ? 0 : Math.pow(1024, t - 1);
    },
    exponentialOut: function(t) {
        return 1 === t ? 1 : 1 - Math.pow(2, -10 * t);
    },
    exponentialInOut: function(t) {
        return 0 === t ? 0 : 1 === t ? 1 : (t *= 2) < 1 ? .5 * Math.pow(1024, t - 1) : .5 * (2 - Math.pow(2, -10 * (t - 1)));
    },
    circularIn: function(t) {
        return 1 - Math.sqrt(1 - t * t);
    },
    circularOut: function(t) {
        return Math.sqrt(1 - --t * t);
    },
    circularInOut: function(t) {
        return (t *= 2) < 1 ? -.5 * (Math.sqrt(1 - t * t) - 1) : .5 * (Math.sqrt(1 - (t -= 2) * t) + 1);
    },
    elasticIn: function(t) {
        var e, n = .1;
        return 0 === t ? 0 : 1 === t ? 1 : (!n || n < 1 ? (n = 1, e = .1) : e = .4 * Math.asin(1 / n) / (2 * Math.PI), -n * Math.pow(2, 10 * (t -= 1)) * Math.sin((t - e) * (2 * Math.PI) / .4));
    },
    elasticOut: function(t) {
        var e, n = .1;
        return 0 === t ? 0 : 1 === t ? 1 : (!n || n < 1 ? (n = 1, e = .1) : e = .4 * Math.asin(1 / n) / (2 * Math.PI), n * Math.pow(2, -10 * t) * Math.sin((t - e) * (2 * Math.PI) / .4) + 1);
    },
    elasticInOut: function(t) {
        var e, n = .1, i = .4;
        return 0 === t ? 0 : 1 === t ? 1 : (!n || n < 1 ? (n = 1, e = .1) : e = i * Math.asin(1 / n) / (2 * Math.PI), (t *= 2) < 1 ? n * Math.pow(2, 10 * (t -= 1)) * Math.sin((t - e) * (2 * Math.PI) / i) * -.5 : n * Math.pow(2, -10 * (t -= 1)) * Math.sin((t - e) * (2 * Math.PI) / i) * .5 + 1);
    },
    backIn: function(t) {
        var e = 1.70158;
        return t * t * ((e + 1) * t - e);
    },
    backOut: function(t) {
        var e = 1.70158;
        return --t * t * ((e + 1) * t + e) + 1;
    },
    backInOut: function(t) {
        var e = 2.5949095;
        return (t *= 2) < 1 ? t * t * ((e + 1) * t - e) * .5 : .5 * ((t -= 2) * t * ((e + 1) * t + e) + 2);
    },
    bounceIn: function(t) {
        return 1 - n.bounceOut(1 - t);
    },
    bounceOut: function(t) {
        return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + .75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + .9375 : 7.5625 * (t -= 2.625 / 2.75) * t + .984375;
    },
    bounceInOut: function(t) {
        return t < .5 ? .5 * n.bounceIn(2 * t) : .5 * n.bounceOut(2 * t - 1) + .5;
    }
}, i = n;
export default  i;
