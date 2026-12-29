var i;
i = function() {
    return function(t) {
        var e = {};
        function n(i) {
            if (e[i]) return e[i].exports;
            var r = e[i] = {
                exports: {},
                id: i,
                loaded: !1
            };
            return t[i].call(r.exports, r, r.exports, n), r.loaded = !0, r.exports;
        }
        return n.m = t, n.c = e, n.p = "", n(0);
    }([
        function(t, e) {
            "use strict";
            var n;
            Object.defineProperty(e, "__esModule", {
                value: !0
            });
            (function(t) {
                function e(t) {
                    this.mode = r.MODE_8BIT_BYTE;
                    this.data = t;
                    this.parsedData = [];
                    for(var e = 0, n = this.data.length; e < n; e++){
                        var i = [], a = this.data.charCodeAt(e);
                        a > 65536 ? (i[0] = 240 | (1835008 & a) >>> 18, i[1] = 128 | (258048 & a) >>> 12, i[2] = 128 | (4032 & a) >>> 6, i[3] = 128 | 63 & a) : a > 2048 ? (i[0] = 224 | (61440 & a) >>> 12, i[1] = 128 | (4032 & a) >>> 6, i[2] = 128 | 63 & a) : a > 128 ? (i[0] = 192 | (1984 & a) >>> 6, i[1] = 128 | 63 & a) : i[0] = a;
                        this.parsedData.push(i);
                    }
                    this.parsedData = Array.prototype.concat.apply([], this.parsedData);
                    this.parsedData.length != this.data.length && (this.parsedData.unshift(191), this.parsedData.unshift(187), this.parsedData.unshift(239));
                }
                function i(t, e) {
                    this.typeNumber = t;
                    this.errorCorrectLevel = e;
                    this.modules = null;
                    this.moduleCount = 0;
                    this.dataCache = null;
                    this.dataList = [];
                }
                e.prototype = {
                    getLength: function(t) {
                        return this.parsedData.length;
                    },
                    write: function(t) {
                        for(var e = 0, n = this.parsedData.length; e < n; e++)t.put(this.parsedData[e], 8);
                    }
                };
                i.prototype = {
                    addData: function(t) {
                        var n = new e(t);
                        this.dataList.push(n);
                        this.dataCache = null;
                    },
                    isDark: function(t, e) {
                        if (t < 0 || this.moduleCount <= t || e < 0 || this.moduleCount <= e) throw new Error(t + "," + e);
                        return this.modules[t][e];
                    },
                    getModuleCount: function() {
                        return this.moduleCount;
                    },
                    make: function() {
                        this.makeImpl(!1, this.getBestMaskPattern());
                    },
                    makeImpl: function(t, e) {
                        this.moduleCount = 4 * this.typeNumber + 17;
                        this.modules = new Array(this.moduleCount);
                        for(var n = 0; n < this.moduleCount; n++){
                            this.modules[n] = new Array(this.moduleCount);
                            for(var r = 0; r < this.moduleCount; r++)this.modules[n][r] = null;
                        }
                        this.setupPositionProbePattern(0, 0);
                        this.setupPositionProbePattern(this.moduleCount - 7, 0);
                        this.setupPositionProbePattern(0, this.moduleCount - 7);
                        this.setupPositionAdjustPattern();
                        this.setupTimingPattern();
                        this.setupTypeInfo(t, e);
                        this.typeNumber >= 7 && this.setupTypeNumber(t);
                        null == this.dataCache && (this.dataCache = i.createData(this.typeNumber, this.errorCorrectLevel, this.dataList));
                        this.mapData(this.dataCache, e);
                    },
                    setupPositionProbePattern: function(t, e) {
                        for(var n = -1; n <= 7; n++)if (!(t + n <= -1 || this.moduleCount <= t + n)) for(var i = -1; i <= 7; i++)e + i <= -1 || this.moduleCount <= e + i || (this.modules[t + n][e + i] = 0 <= n && n <= 6 && (0 == i || 6 == i) || 0 <= i && i <= 6 && (0 == n || 6 == n) || 2 <= n && n <= 4 && 2 <= i && i <= 4);
                    },
                    getBestMaskPattern: function() {
                        for(var t = 0, e = 0, n = 0; n < 8; n++){
                            this.makeImpl(!0, n);
                            var i = f.getLostPoint(this);
                            (0 == n || t > i) && (t = i, e = n);
                        }
                        return e;
                    },
                    createMovieClip: function(t, e, n) {
                        var i = t.createEmptyMovieClip(e, n);
                        this.make();
                        for(var r = 0; r < this.modules.length; r++)for(var a = 1 * r, o = 0; o < this.modules[r].length; o++){
                            var s = 1 * o;
                            this.modules[r][o] && (i.beginFill(0, 100), i.moveTo(s, a), i.lineTo(s + 1, a), i.lineTo(s + 1, a + 1), i.lineTo(s, a + 1), i.endFill());
                        }
                        return i;
                    },
                    setupTimingPattern: function() {
                        for(var t = 8; t < this.moduleCount - 8; t++)null == this.modules[t][6] && (this.modules[t][6] = t % 2 == 0);
                        for(var e = 8; e < this.moduleCount - 8; e++)null == this.modules[6][e] && (this.modules[6][e] = e % 2 == 0);
                    },
                    setupPositionAdjustPattern: function() {
                        for(var t = f.getPatternPosition(this.typeNumber), e = 0; e < t.length; e++)for(var n = 0; n < t.length; n++){
                            var i = t[e], r = t[n];
                            if (null == this.modules[i][r]) for(var a = -2; a <= 2; a++)for(var o = -2; o <= 2; o++)this.modules[i + a][r + o] = -2 == a || 2 == a || -2 == o || 2 == o || 0 == a && 0 == o;
                        }
                    },
                    setupTypeNumber: function(t) {
                        for(var e = f.getBCHTypeNumber(this.typeNumber), n = 0; n < 18; n++){
                            var i = !t && 1 == (e >> n & 1);
                            this.modules[Math.floor(n / 3)][n % 3 + this.moduleCount - 8 - 3] = i;
                        }
                        for(n = 0; n < 18; n++)i = !t && 1 == (e >> n & 1), this.modules[n % 3 + this.moduleCount - 8 - 3][Math.floor(n / 3)] = i;
                    },
                    setupTypeInfo: function(t, e) {
                        for(var n = this.errorCorrectLevel << 3 | e, i = f.getBCHTypeInfo(n), r = 0; r < 15; r++){
                            var a = !t && 1 == (i >> r & 1);
                            r < 6 ? this.modules[r][8] = a : r < 8 ? this.modules[r + 1][8] = a : this.modules[this.moduleCount - 15 + r][8] = a;
                        }
                        for(r = 0; r < 15; r++)a = !t && 1 == (i >> r & 1), r < 8 ? this.modules[8][this.moduleCount - r - 1] = a : r < 9 ? this.modules[8][15 - r - 1 + 1] = a : this.modules[8][15 - r - 1] = a;
                        this.modules[this.moduleCount - 8][8] = !t;
                    },
                    mapData: function(t, e) {
                        for(var n = -1, i = this.moduleCount - 1, r = 7, a = 0, o = this.moduleCount - 1; o > 0; o -= 2)for(6 == o && o--;;){
                            for(var s = 0; s < 2; s++)if (null == this.modules[i][o - s]) {
                                var l = !1;
                                a < t.length && (l = 1 == (t[a] >>> r & 1));
                                f.getMask(e, i, o - s) && (l = !l);
                                this.modules[i][o - s] = l;
                                -1 == --r && (a++, r = 7);
                            }
                            if ((i += n) < 0 || this.moduleCount <= i) {
                                i -= n;
                                n = -n;
                                break;
                            }
                        }
                    }
                };
                i.PAD0 = 236;
                i.PAD1 = 17;
                i.createData = function(t, e, n) {
                    for(var r = m.getRSBlocks(t, e), a = new y, o = 0; o < n.length; o++){
                        var s = n[o];
                        a.put(s.mode, 4);
                        a.put(s.getLength(), f.getLengthInBits(s.mode, t));
                        s.write(a);
                    }
                    var l = 0;
                    for(o = 0; o < r.length; o++)l += r[o].dataCount;
                    if (a.getLengthInBits() > 8 * l) throw new Error("code length overflow. (" + a.getLengthInBits() + ">" + 8 * l + ")");
                    for(a.getLengthInBits() + 4 <= 8 * l && a.put(0, 4); a.getLengthInBits() % 8 != 0;)a.putBit(!1);
                    for(; !(a.getLengthInBits() >= 8 * l || (a.put(i.PAD0, 8), a.getLengthInBits() >= 8 * l));)a.put(i.PAD1, 8);
                    return i.createBytes(a, r);
                };
                i.createBytes = function(t, e) {
                    for(var n = 0, i = 0, r = 0, a = new Array(e.length), o = new Array(e.length), s = 0; s < e.length; s++){
                        var l = e[s].dataCount, c = e[s].totalCount - l;
                        i = Math.max(i, l);
                        r = Math.max(r, c);
                        a[s] = new Array(l);
                        for(var u = 0; u < a[s].length; u++)a[s][u] = 255 & t.buffer[u + n];
                        n += l;
                        var A = f.getErrorCorrectPolynomial(c), h = new v(a[s], A.getLength() - 1).mod(A);
                        for(o[s] = new Array(A.getLength() - 1), u = 0; u < o[s].length; u++){
                            var d = u + h.getLength() - o[s].length;
                            o[s][u] = d >= 0 ? h.get(d) : 0;
                        }
                    }
                    var p = 0;
                    for(u = 0; u < e.length; u++)p += e[u].totalCount;
                    var g = new Array(p), m = 0;
                    for(u = 0; u < i; u++)for(s = 0; s < e.length; s++)u < a[s].length && (g[m++] = a[s][u]);
                    for(u = 0; u < r; u++)for(s = 0; s < e.length; s++)u < o[s].length && (g[m++] = o[s][u]);
                    return g;
                };
                for(var r = {
                    MODE_NUMBER: 1,
                    MODE_ALPHA_NUM: 2,
                    MODE_8BIT_BYTE: 4,
                    MODE_KANJI: 8
                }, a = {
                    L: 1,
                    M: 0,
                    Q: 3,
                    H: 2
                }, o = 0, s = 1, l = 2, c = 3, u = 4, A = 5, h = 6, d = 7, f = {
                    PATTERN_POSITION_TABLE: [
                        [],
                        [
                            6,
                            18
                        ],
                        [
                            6,
                            22
                        ],
                        [
                            6,
                            26
                        ],
                        [
                            6,
                            30
                        ],
                        [
                            6,
                            34
                        ],
                        [
                            6,
                            22,
                            38
                        ],
                        [
                            6,
                            24,
                            42
                        ],
                        [
                            6,
                            26,
                            46
                        ],
                        [
                            6,
                            28,
                            50
                        ],
                        [
                            6,
                            30,
                            54
                        ],
                        [
                            6,
                            32,
                            58
                        ],
                        [
                            6,
                            34,
                            62
                        ],
                        [
                            6,
                            26,
                            46,
                            66
                        ],
                        [
                            6,
                            26,
                            48,
                            70
                        ],
                        [
                            6,
                            26,
                            50,
                            74
                        ],
                        [
                            6,
                            30,
                            54,
                            78
                        ],
                        [
                            6,
                            30,
                            56,
                            82
                        ],
                        [
                            6,
                            30,
                            58,
                            86
                        ],
                        [
                            6,
                            34,
                            62,
                            90
                        ],
                        [
                            6,
                            28,
                            50,
                            72,
                            94
                        ],
                        [
                            6,
                            26,
                            50,
                            74,
                            98
                        ],
                        [
                            6,
                            30,
                            54,
                            78,
                            102
                        ],
                        [
                            6,
                            28,
                            54,
                            80,
                            106
                        ],
                        [
                            6,
                            32,
                            58,
                            84,
                            110
                        ],
                        [
                            6,
                            30,
                            58,
                            86,
                            114
                        ],
                        [
                            6,
                            34,
                            62,
                            90,
                            118
                        ],
                        [
                            6,
                            26,
                            50,
                            74,
                            98,
                            122
                        ],
                        [
                            6,
                            30,
                            54,
                            78,
                            102,
                            126
                        ],
                        [
                            6,
                            26,
                            52,
                            78,
                            104,
                            130
                        ],
                        [
                            6,
                            30,
                            56,
                            82,
                            108,
                            134
                        ],
                        [
                            6,
                            34,
                            60,
                            86,
                            112,
                            138
                        ],
                        [
                            6,
                            30,
                            58,
                            86,
                            114,
                            142
                        ],
                        [
                            6,
                            34,
                            62,
                            90,
                            118,
                            146
                        ],
                        [
                            6,
                            30,
                            54,
                            78,
                            102,
                            126,
                            150
                        ],
                        [
                            6,
                            24,
                            50,
                            76,
                            102,
                            128,
                            154
                        ],
                        [
                            6,
                            28,
                            54,
                            80,
                            106,
                            132,
                            158
                        ],
                        [
                            6,
                            32,
                            58,
                            84,
                            110,
                            136,
                            162
                        ],
                        [
                            6,
                            26,
                            54,
                            82,
                            110,
                            138,
                            166
                        ],
                        [
                            6,
                            30,
                            58,
                            86,
                            114,
                            142,
                            170
                        ]
                    ],
                    G15: 1335,
                    G18: 7973,
                    G15_MASK: 21522,
                    getBCHTypeInfo: function(t) {
                        for(var e = t << 10; f.getBCHDigit(e) - f.getBCHDigit(f.G15) >= 0;)e ^= f.G15 << f.getBCHDigit(e) - f.getBCHDigit(f.G15);
                        return (t << 10 | e) ^ f.G15_MASK;
                    },
                    getBCHTypeNumber: function(t) {
                        for(var e = t << 12; f.getBCHDigit(e) - f.getBCHDigit(f.G18) >= 0;)e ^= f.G18 << f.getBCHDigit(e) - f.getBCHDigit(f.G18);
                        return t << 12 | e;
                    },
                    getBCHDigit: function(t) {
                        for(var e = 0; 0 != t;)e++, t >>>= 1;
                        return e;
                    },
                    getPatternPosition: function(t) {
                        return f.PATTERN_POSITION_TABLE[t - 1];
                    },
                    getMask: function(t, e, n) {
                        switch(t){
                            case o:
                                return (e + n) % 2 == 0;
                            case s:
                                return e % 2 == 0;
                            case l:
                                return n % 3 == 0;
                            case c:
                                return (e + n) % 3 == 0;
                            case u:
                                return (Math.floor(e / 2) + Math.floor(n / 3)) % 2 == 0;
                            case A:
                                return e * n % 2 + e * n % 3 == 0;
                            case h:
                                return (e * n % 2 + e * n % 3) % 2 == 0;
                            case d:
                                return (e * n % 3 + (e + n) % 2) % 2 == 0;
                            default:
                                throw new Error("bad maskPattern:" + t);
                        }
                    },
                    getErrorCorrectPolynomial: function(t) {
                        for(var e = new v([
                            1
                        ], 0), n = 0; n < t; n++)e = e.multiply(new v([
                            1,
                            p.gexp(n)
                        ], 0));
                        return e;
                    },
                    getLengthInBits: function(t, e) {
                        if (1 <= e && e < 10) switch(t){
                            case r.MODE_NUMBER:
                                return 10;
                            case r.MODE_ALPHA_NUM:
                                return 9;
                            case r.MODE_8BIT_BYTE:
                            case r.MODE_KANJI:
                                return 8;
                            default:
                                throw new Error("mode:" + t);
                        }
                        else if (e < 27) switch(t){
                            case r.MODE_NUMBER:
                                return 12;
                            case r.MODE_ALPHA_NUM:
                                return 11;
                            case r.MODE_8BIT_BYTE:
                                return 16;
                            case r.MODE_KANJI:
                                return 10;
                            default:
                                throw new Error("mode:" + t);
                        }
                        else {
                            if (!(e < 41)) throw new Error("type:" + e);
                            switch(t){
                                case r.MODE_NUMBER:
                                    return 14;
                                case r.MODE_ALPHA_NUM:
                                    return 13;
                                case r.MODE_8BIT_BYTE:
                                    return 16;
                                case r.MODE_KANJI:
                                    return 12;
                                default:
                                    throw new Error("mode:" + t);
                            }
                        }
                    },
                    getLostPoint: function(t) {
                        for(var e = t.getModuleCount(), n = 0, i = 0; i < e; i++)for(var r = 0; r < e; r++){
                            for(var a = 0, o = t.isDark(i, r), s = -1; s <= 1; s++)if (!(i + s < 0 || e <= i + s)) for(var l = -1; l <= 1; l++)r + l < 0 || e <= r + l || 0 == s && 0 == l || o == t.isDark(i + s, r + l) && a++;
                            a > 5 && (n += 3 + a - 5);
                        }
                        for(i = 0; i < e - 1; i++)for(r = 0; r < e - 1; r++){
                            var c = 0;
                            t.isDark(i, r) && c++;
                            t.isDark(i + 1, r) && c++;
                            t.isDark(i, r + 1) && c++;
                            t.isDark(i + 1, r + 1) && c++;
                            0 != c && 4 != c || (n += 3);
                        }
                        for(i = 0; i < e; i++)for(r = 0; r < e - 6; r++)t.isDark(i, r) && !t.isDark(i, r + 1) && t.isDark(i, r + 2) && t.isDark(i, r + 3) && t.isDark(i, r + 4) && !t.isDark(i, r + 5) && t.isDark(i, r + 6) && (n += 40);
                        for(r = 0; r < e; r++)for(i = 0; i < e - 6; i++)t.isDark(i, r) && !t.isDark(i + 1, r) && t.isDark(i + 2, r) && t.isDark(i + 3, r) && t.isDark(i + 4, r) && !t.isDark(i + 5, r) && t.isDark(i + 6, r) && (n += 40);
                        var u = 0;
                        for(r = 0; r < e; r++)for(i = 0; i < e; i++)t.isDark(i, r) && u++;
                        return n += Math.abs(100 * u / e / e - 50) / 5 * 10;
                    }
                }, p = {
                    glog: function(t) {
                        if (t < 1) throw new Error("glog(" + t + ")");
                        return p.LOG_TABLE[t];
                    },
                    gexp: function(t) {
                        for(; t < 0;)t += 255;
                        for(; t >= 256;)t -= 255;
                        return p.EXP_TABLE[t];
                    },
                    EXP_TABLE: new Array(256),
                    LOG_TABLE: new Array(256)
                }, g = 0; g < 8; g++)p.EXP_TABLE[g] = 1 << g;
                for(g = 8; g < 256; g++)p.EXP_TABLE[g] = p.EXP_TABLE[g - 4] ^ p.EXP_TABLE[g - 5] ^ p.EXP_TABLE[g - 6] ^ p.EXP_TABLE[g - 8];
                for(g = 0; g < 255; g++)p.LOG_TABLE[p.EXP_TABLE[g]] = g;
                function v(t, e) {
                    if (null == t.length) throw new Error(t.length + "/" + e);
                    for(var n = 0; n < t.length && 0 == t[n];)n++;
                    this.num = new Array(t.length - n + e);
                    for(var i = 0; i < t.length - n; i++)this.num[i] = t[i + n];
                }
                function m(t, e) {
                    this.totalCount = t;
                    this.dataCount = e;
                }
                function y() {
                    this.buffer = [];
                    this.length = 0;
                }
                v.prototype = {
                    get: function(t) {
                        return this.num[t];
                    },
                    getLength: function() {
                        return this.num.length;
                    },
                    multiply: function(t) {
                        for(var e = new Array(this.getLength() + t.getLength() - 1), n = 0; n < this.getLength(); n++)for(var i = 0; i < t.getLength(); i++)e[n + i] ^= p.gexp(p.glog(this.get(n)) + p.glog(t.get(i)));
                        return new v(e, 0);
                    },
                    mod: function(t) {
                        if (this.getLength() - t.getLength() < 0) return this;
                        for(var e = p.glog(this.get(0)) - p.glog(t.get(0)), n = new Array(this.getLength()), i = 0; i < this.getLength(); i++)n[i] = this.get(i);
                        for(i = 0; i < t.getLength(); i++)n[i] ^= p.gexp(p.glog(t.get(i)) + e);
                        return new v(n, 0).mod(t);
                    }
                };
                m.RS_BLOCK_TABLE = [
                    [
                        1,
                        26,
                        19
                    ],
                    [
                        1,
                        26,
                        16
                    ],
                    [
                        1,
                        26,
                        13
                    ],
                    [
                        1,
                        26,
                        9
                    ],
                    [
                        1,
                        44,
                        34
                    ],
                    [
                        1,
                        44,
                        28
                    ],
                    [
                        1,
                        44,
                        22
                    ],
                    [
                        1,
                        44,
                        16
                    ],
                    [
                        1,
                        70,
                        55
                    ],
                    [
                        1,
                        70,
                        44
                    ],
                    [
                        2,
                        35,
                        17
                    ],
                    [
                        2,
                        35,
                        13
                    ],
                    [
                        1,
                        100,
                        80
                    ],
                    [
                        2,
                        50,
                        32
                    ],
                    [
                        2,
                        50,
                        24
                    ],
                    [
                        4,
                        25,
                        9
                    ],
                    [
                        1,
                        134,
                        108
                    ],
                    [
                        2,
                        67,
                        43
                    ],
                    [
                        2,
                        33,
                        15,
                        2,
                        34,
                        16
                    ],
                    [
                        2,
                        33,
                        11,
                        2,
                        34,
                        12
                    ],
                    [
                        2,
                        86,
                        68
                    ],
                    [
                        4,
                        43,
                        27
                    ],
                    [
                        4,
                        43,
                        19
                    ],
                    [
                        4,
                        43,
                        15
                    ],
                    [
                        2,
                        98,
                        78
                    ],
                    [
                        4,
                        49,
                        31
                    ],
                    [
                        2,
                        32,
                        14,
                        4,
                        33,
                        15
                    ],
                    [
                        4,
                        39,
                        13,
                        1,
                        40,
                        14
                    ],
                    [
                        2,
                        121,
                        97
                    ],
                    [
                        2,
                        60,
                        38,
                        2,
                        61,
                        39
                    ],
                    [
                        4,
                        40,
                        18,
                        2,
                        41,
                        19
                    ],
                    [
                        4,
                        40,
                        14,
                        2,
                        41,
                        15
                    ],
                    [
                        2,
                        146,
                        116
                    ],
                    [
                        3,
                        58,
                        36,
                        2,
                        59,
                        37
                    ],
                    [
                        4,
                        36,
                        16,
                        4,
                        37,
                        17
                    ],
                    [
                        4,
                        36,
                        12,
                        4,
                        37,
                        13
                    ],
                    [
                        2,
                        86,
                        68,
                        2,
                        87,
                        69
                    ],
                    [
                        4,
                        69,
                        43,
                        1,
                        70,
                        44
                    ],
                    [
                        6,
                        43,
                        19,
                        2,
                        44,
                        20
                    ],
                    [
                        6,
                        43,
                        15,
                        2,
                        44,
                        16
                    ],
                    [
                        4,
                        101,
                        81
                    ],
                    [
                        1,
                        80,
                        50,
                        4,
                        81,
                        51
                    ],
                    [
                        4,
                        50,
                        22,
                        4,
                        51,
                        23
                    ],
                    [
                        3,
                        36,
                        12,
                        8,
                        37,
                        13
                    ],
                    [
                        2,
                        116,
                        92,
                        2,
                        117,
                        93
                    ],
                    [
                        6,
                        58,
                        36,
                        2,
                        59,
                        37
                    ],
                    [
                        4,
                        46,
                        20,
                        6,
                        47,
                        21
                    ],
                    [
                        7,
                        42,
                        14,
                        4,
                        43,
                        15
                    ],
                    [
                        4,
                        133,
                        107
                    ],
                    [
                        8,
                        59,
                        37,
                        1,
                        60,
                        38
                    ],
                    [
                        8,
                        44,
                        20,
                        4,
                        45,
                        21
                    ],
                    [
                        12,
                        33,
                        11,
                        4,
                        34,
                        12
                    ],
                    [
                        3,
                        145,
                        115,
                        1,
                        146,
                        116
                    ],
                    [
                        4,
                        64,
                        40,
                        5,
                        65,
                        41
                    ],
                    [
                        11,
                        36,
                        16,
                        5,
                        37,
                        17
                    ],
                    [
                        11,
                        36,
                        12,
                        5,
                        37,
                        13
                    ],
                    [
                        5,
                        109,
                        87,
                        1,
                        110,
                        88
                    ],
                    [
                        5,
                        65,
                        41,
                        5,
                        66,
                        42
                    ],
                    [
                        5,
                        54,
                        24,
                        7,
                        55,
                        25
                    ],
                    [
                        11,
                        36,
                        12
                    ],
                    [
                        5,
                        122,
                        98,
                        1,
                        123,
                        99
                    ],
                    [
                        7,
                        73,
                        45,
                        3,
                        74,
                        46
                    ],
                    [
                        15,
                        43,
                        19,
                        2,
                        44,
                        20
                    ],
                    [
                        3,
                        45,
                        15,
                        13,
                        46,
                        16
                    ],
                    [
                        1,
                        135,
                        107,
                        5,
                        136,
                        108
                    ],
                    [
                        10,
                        74,
                        46,
                        1,
                        75,
                        47
                    ],
                    [
                        1,
                        50,
                        22,
                        15,
                        51,
                        23
                    ],
                    [
                        2,
                        42,
                        14,
                        17,
                        43,
                        15
                    ],
                    [
                        5,
                        150,
                        120,
                        1,
                        151,
                        121
                    ],
                    [
                        9,
                        69,
                        43,
                        4,
                        70,
                        44
                    ],
                    [
                        17,
                        50,
                        22,
                        1,
                        51,
                        23
                    ],
                    [
                        2,
                        42,
                        14,
                        19,
                        43,
                        15
                    ],
                    [
                        3,
                        141,
                        113,
                        4,
                        142,
                        114
                    ],
                    [
                        3,
                        70,
                        44,
                        11,
                        71,
                        45
                    ],
                    [
                        17,
                        47,
                        21,
                        4,
                        48,
                        22
                    ],
                    [
                        9,
                        39,
                        13,
                        16,
                        40,
                        14
                    ],
                    [
                        3,
                        135,
                        107,
                        5,
                        136,
                        108
                    ],
                    [
                        3,
                        67,
                        41,
                        13,
                        68,
                        42
                    ],
                    [
                        15,
                        54,
                        24,
                        5,
                        55,
                        25
                    ],
                    [
                        15,
                        43,
                        15,
                        10,
                        44,
                        16
                    ],
                    [
                        4,
                        144,
                        116,
                        4,
                        145,
                        117
                    ],
                    [
                        17,
                        68,
                        42
                    ],
                    [
                        17,
                        50,
                        22,
                        6,
                        51,
                        23
                    ],
                    [
                        19,
                        46,
                        16,
                        6,
                        47,
                        17
                    ],
                    [
                        2,
                        139,
                        111,
                        7,
                        140,
                        112
                    ],
                    [
                        17,
                        74,
                        46
                    ],
                    [
                        7,
                        54,
                        24,
                        16,
                        55,
                        25
                    ],
                    [
                        34,
                        37,
                        13
                    ],
                    [
                        4,
                        151,
                        121,
                        5,
                        152,
                        122
                    ],
                    [
                        4,
                        75,
                        47,
                        14,
                        76,
                        48
                    ],
                    [
                        11,
                        54,
                        24,
                        14,
                        55,
                        25
                    ],
                    [
                        16,
                        45,
                        15,
                        14,
                        46,
                        16
                    ],
                    [
                        6,
                        147,
                        117,
                        4,
                        148,
                        118
                    ],
                    [
                        6,
                        73,
                        45,
                        14,
                        74,
                        46
                    ],
                    [
                        11,
                        54,
                        24,
                        16,
                        55,
                        25
                    ],
                    [
                        30,
                        46,
                        16,
                        2,
                        47,
                        17
                    ],
                    [
                        8,
                        132,
                        106,
                        4,
                        133,
                        107
                    ],
                    [
                        8,
                        75,
                        47,
                        13,
                        76,
                        48
                    ],
                    [
                        7,
                        54,
                        24,
                        22,
                        55,
                        25
                    ],
                    [
                        22,
                        45,
                        15,
                        13,
                        46,
                        16
                    ],
                    [
                        10,
                        142,
                        114,
                        2,
                        143,
                        115
                    ],
                    [
                        19,
                        74,
                        46,
                        4,
                        75,
                        47
                    ],
                    [
                        28,
                        50,
                        22,
                        6,
                        51,
                        23
                    ],
                    [
                        33,
                        46,
                        16,
                        4,
                        47,
                        17
                    ],
                    [
                        8,
                        152,
                        122,
                        4,
                        153,
                        123
                    ],
                    [
                        22,
                        73,
                        45,
                        3,
                        74,
                        46
                    ],
                    [
                        8,
                        53,
                        23,
                        26,
                        54,
                        24
                    ],
                    [
                        12,
                        45,
                        15,
                        28,
                        46,
                        16
                    ],
                    [
                        3,
                        147,
                        117,
                        10,
                        148,
                        118
                    ],
                    [
                        3,
                        73,
                        45,
                        23,
                        74,
                        46
                    ],
                    [
                        4,
                        54,
                        24,
                        31,
                        55,
                        25
                    ],
                    [
                        11,
                        45,
                        15,
                        31,
                        46,
                        16
                    ],
                    [
                        7,
                        146,
                        116,
                        7,
                        147,
                        117
                    ],
                    [
                        21,
                        73,
                        45,
                        7,
                        74,
                        46
                    ],
                    [
                        1,
                        53,
                        23,
                        37,
                        54,
                        24
                    ],
                    [
                        19,
                        45,
                        15,
                        26,
                        46,
                        16
                    ],
                    [
                        5,
                        145,
                        115,
                        10,
                        146,
                        116
                    ],
                    [
                        19,
                        75,
                        47,
                        10,
                        76,
                        48
                    ],
                    [
                        15,
                        54,
                        24,
                        25,
                        55,
                        25
                    ],
                    [
                        23,
                        45,
                        15,
                        25,
                        46,
                        16
                    ],
                    [
                        13,
                        145,
                        115,
                        3,
                        146,
                        116
                    ],
                    [
                        2,
                        74,
                        46,
                        29,
                        75,
                        47
                    ],
                    [
                        42,
                        54,
                        24,
                        1,
                        55,
                        25
                    ],
                    [
                        23,
                        45,
                        15,
                        28,
                        46,
                        16
                    ],
                    [
                        17,
                        145,
                        115
                    ],
                    [
                        10,
                        74,
                        46,
                        23,
                        75,
                        47
                    ],
                    [
                        10,
                        54,
                        24,
                        35,
                        55,
                        25
                    ],
                    [
                        19,
                        45,
                        15,
                        35,
                        46,
                        16
                    ],
                    [
                        17,
                        145,
                        115,
                        1,
                        146,
                        116
                    ],
                    [
                        14,
                        74,
                        46,
                        21,
                        75,
                        47
                    ],
                    [
                        29,
                        54,
                        24,
                        19,
                        55,
                        25
                    ],
                    [
                        11,
                        45,
                        15,
                        46,
                        46,
                        16
                    ],
                    [
                        13,
                        145,
                        115,
                        6,
                        146,
                        116
                    ],
                    [
                        14,
                        74,
                        46,
                        23,
                        75,
                        47
                    ],
                    [
                        44,
                        54,
                        24,
                        7,
                        55,
                        25
                    ],
                    [
                        59,
                        46,
                        16,
                        1,
                        47,
                        17
                    ],
                    [
                        12,
                        151,
                        121,
                        7,
                        152,
                        122
                    ],
                    [
                        12,
                        75,
                        47,
                        26,
                        76,
                        48
                    ],
                    [
                        39,
                        54,
                        24,
                        14,
                        55,
                        25
                    ],
                    [
                        22,
                        45,
                        15,
                        41,
                        46,
                        16
                    ],
                    [
                        6,
                        151,
                        121,
                        14,
                        152,
                        122
                    ],
                    [
                        6,
                        75,
                        47,
                        34,
                        76,
                        48
                    ],
                    [
                        46,
                        54,
                        24,
                        10,
                        55,
                        25
                    ],
                    [
                        2,
                        45,
                        15,
                        64,
                        46,
                        16
                    ],
                    [
                        17,
                        152,
                        122,
                        4,
                        153,
                        123
                    ],
                    [
                        29,
                        74,
                        46,
                        14,
                        75,
                        47
                    ],
                    [
                        49,
                        54,
                        24,
                        10,
                        55,
                        25
                    ],
                    [
                        24,
                        45,
                        15,
                        46,
                        46,
                        16
                    ],
                    [
                        4,
                        152,
                        122,
                        18,
                        153,
                        123
                    ],
                    [
                        13,
                        74,
                        46,
                        32,
                        75,
                        47
                    ],
                    [
                        48,
                        54,
                        24,
                        14,
                        55,
                        25
                    ],
                    [
                        42,
                        45,
                        15,
                        32,
                        46,
                        16
                    ],
                    [
                        20,
                        147,
                        117,
                        4,
                        148,
                        118
                    ],
                    [
                        40,
                        75,
                        47,
                        7,
                        76,
                        48
                    ],
                    [
                        43,
                        54,
                        24,
                        22,
                        55,
                        25
                    ],
                    [
                        10,
                        45,
                        15,
                        67,
                        46,
                        16
                    ],
                    [
                        19,
                        148,
                        118,
                        6,
                        149,
                        119
                    ],
                    [
                        18,
                        75,
                        47,
                        31,
                        76,
                        48
                    ],
                    [
                        34,
                        54,
                        24,
                        34,
                        55,
                        25
                    ],
                    [
                        20,
                        45,
                        15,
                        61,
                        46,
                        16
                    ]
                ];
                m.getRSBlocks = function(t, e) {
                    var n = m.getRsBlockTable(t, e);
                    if (null == n) throw new Error("bad rs block @ typeNumber:" + t + "/errorCorrectLevel:" + e);
                    for(var i = n.length / 3, r = [], a = 0; a < i; a++)for(var o = n[3 * a + 0], s = n[3 * a + 1], l = n[3 * a + 2], c = 0; c < o; c++)r.push(new m(s, l));
                    return r;
                };
                m.getRsBlockTable = function(t, e) {
                    switch(e){
                        case a.L:
                            return m.RS_BLOCK_TABLE[4 * (t - 1) + 0];
                        case a.M:
                            return m.RS_BLOCK_TABLE[4 * (t - 1) + 1];
                        case a.Q:
                            return m.RS_BLOCK_TABLE[4 * (t - 1) + 2];
                        case a.H:
                            return m.RS_BLOCK_TABLE[4 * (t - 1) + 3];
                        default:
                            return;
                    }
                };
                y.prototype = {
                    get: function(t) {
                        var e = Math.floor(t / 8);
                        return 1 == (this.buffer[e] >>> 7 - t % 8 & 1);
                    },
                    put: function(t, e) {
                        for(var n = 0; n < e; n++)this.putBit(1 == (t >>> e - n - 1 & 1));
                    },
                    getLengthInBits: function() {
                        return this.length;
                    },
                    putBit: function(t) {
                        var e = Math.floor(this.length / 8);
                        this.buffer.length <= e && this.buffer.push(0);
                        t && (this.buffer[e] |= 128 >>> this.length % 8);
                        this.length++;
                    }
                };
                var w = [
                    [
                        17,
                        14,
                        11,
                        7
                    ],
                    [
                        32,
                        26,
                        20,
                        14
                    ],
                    [
                        53,
                        42,
                        32,
                        24
                    ],
                    [
                        78,
                        62,
                        46,
                        34
                    ],
                    [
                        106,
                        84,
                        60,
                        44
                    ],
                    [
                        134,
                        106,
                        74,
                        58
                    ],
                    [
                        154,
                        122,
                        86,
                        64
                    ],
                    [
                        192,
                        152,
                        108,
                        84
                    ],
                    [
                        230,
                        180,
                        130,
                        98
                    ],
                    [
                        271,
                        213,
                        151,
                        119
                    ],
                    [
                        321,
                        251,
                        177,
                        137
                    ],
                    [
                        367,
                        287,
                        203,
                        155
                    ],
                    [
                        425,
                        331,
                        241,
                        177
                    ],
                    [
                        458,
                        362,
                        258,
                        194
                    ],
                    [
                        520,
                        412,
                        292,
                        220
                    ],
                    [
                        586,
                        450,
                        322,
                        250
                    ],
                    [
                        644,
                        504,
                        364,
                        280
                    ],
                    [
                        718,
                        560,
                        394,
                        310
                    ],
                    [
                        792,
                        624,
                        442,
                        338
                    ],
                    [
                        858,
                        666,
                        482,
                        382
                    ],
                    [
                        929,
                        711,
                        509,
                        403
                    ],
                    [
                        1003,
                        779,
                        565,
                        439
                    ],
                    [
                        1091,
                        857,
                        611,
                        461
                    ],
                    [
                        1171,
                        911,
                        661,
                        511
                    ],
                    [
                        1273,
                        997,
                        715,
                        535
                    ],
                    [
                        1367,
                        1059,
                        751,
                        593
                    ],
                    [
                        1465,
                        1125,
                        805,
                        625
                    ],
                    [
                        1528,
                        1190,
                        868,
                        658
                    ],
                    [
                        1628,
                        1264,
                        908,
                        698
                    ],
                    [
                        1732,
                        1370,
                        982,
                        742
                    ],
                    [
                        1840,
                        1452,
                        1030,
                        790
                    ],
                    [
                        1952,
                        1538,
                        1112,
                        842
                    ],
                    [
                        2068,
                        1628,
                        1168,
                        898
                    ],
                    [
                        2188,
                        1722,
                        1228,
                        958
                    ],
                    [
                        2303,
                        1809,
                        1283,
                        983
                    ],
                    [
                        2431,
                        1911,
                        1351,
                        1051
                    ],
                    [
                        2563,
                        1989,
                        1423,
                        1093
                    ],
                    [
                        2699,
                        2099,
                        1499,
                        1139
                    ],
                    [
                        2809,
                        2213,
                        1579,
                        1219
                    ],
                    [
                        2953,
                        2331,
                        1663,
                        1273
                    ]
                ];
                function b() {
                    var t = !1, e = navigator.userAgent;
                    if (/android/i.test(e)) {
                        t = !0;
                        var n = e.toString().match(/android ([0-9]\.[0-9])/i);
                        n && n[1] && (t = parseFloat(n[1]));
                    }
                    return t;
                }
                var x = function() {
                    var t = function(t, e) {
                        this._el = t;
                        this._htOption = e;
                    };
                    return t.prototype.draw = function(t) {
                        var e = this._htOption, n = this._el, i = t.getModuleCount();
                        function r(t, e) {
                            var n = document.createElementNS("http://www.w3.org/2000/svg", t);
                            for(var i in e)e.hasOwnProperty(i) && n.setAttribute(i, e[i]);
                            return n;
                        }
                        Math.floor(e.width / i);
                        Math.floor(e.height / i);
                        this.clear();
                        var a = r("svg", {
                            viewBox: "0 0 " + String(i) + " " + String(i),
                            width: "100%",
                            height: "100%",
                            fill: e.colorLight
                        });
                        a.setAttributeNS("http://www.w3.org/2000/xmlns/", "xmlns:xlink", "http://www.w3.org/1999/xlink");
                        n.appendChild(a);
                        a.appendChild(r("rect", {
                            fill: e.colorLight,
                            width: "100%",
                            height: "100%"
                        }));
                        a.appendChild(r("rect", {
                            fill: e.colorDark,
                            width: "1",
                            height: "1",
                            id: "template"
                        }));
                        for(var o = 0; o < i; o++)for(var s = 0; s < i; s++)if (t.isDark(o, s)) {
                            var l = r("use", {
                                x: String(s),
                                y: String(o)
                            });
                            l.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#template");
                            a.appendChild(l);
                        }
                    }, t.prototype.clear = function() {
                        for(; this._el.hasChildNodes();)this._el.removeChild(this._el.lastChild);
                    }, t;
                }(), B = "svg" === document.documentElement.tagName.toLowerCase() ? x : "undefined" == typeof CanvasRenderingContext2D ? function() {
                    var t = function(t, e) {
                        this._el = t;
                        this._htOption = e;
                    };
                    return t.prototype.draw = function(t) {
                        for(var e = this._htOption, n = this._el, i = t.getModuleCount(), r = Math.floor(e.width / i), a = Math.floor(e.height / i), o = [
                            '<table style="border:0;border-collapse:collapse;">'
                        ], s = 0; s < i; s++){
                            o.push("<tr>");
                            for(var l = 0; l < i; l++)o.push('<td style="border:0;border-collapse:collapse;padding:0;margin:0;width:' + r + "px;height:" + a + "px;background-color:" + (t.isDark(s, l) ? e.colorDark : e.colorLight) + ';"></td>');
                            o.push("</tr>");
                        }
                        o.push("</table>");
                        n.innerHTML = o.join("");
                        var c = n.childNodes[0], u = (e.width - c.offsetWidth) / 2, A = (e.height - c.offsetHeight) / 2;
                        u > 0 && A > 0 && (c.style.margin = A + "px " + u + "px");
                    }, t.prototype.clear = function() {
                        this._el.innerHTML = "";
                    }, t;
                }() : function() {
                    function e() {
                        this._elImage.src = this._elCanvas.toDataURL("image/png");
                        this._elImage.style.display = "block";
                        this._elCanvas.style.display = "none";
                    }
                    if (t._android && t._android <= 2.1) {
                        var n = 1 / window.devicePixelRatio, i = CanvasRenderingContext2D.prototype.drawImage;
                        CanvasRenderingContext2D.prototype.drawImage = function(t, e, r, a, o, s, l, c, u) {
                            if ("nodeName" in t && /img/i.test(t.nodeName)) for(var A = arguments.length - 1; A >= 1; A--)arguments[A] = arguments[A] * n;
                            else void 0 === c && (arguments[1] *= n, arguments[2] *= n, arguments[3] *= n, arguments[4] *= n);
                            i.apply(this, arguments);
                        };
                    }
                    function r(t, e) {
                        var n = this;
                        if (n._fFail = e, n._fSuccess = t, null === n._bSupportDataURI) {
                            var i = document.createElement("img"), r = function() {
                                n._bSupportDataURI = !1;
                                n._fFail && n._fFail.call(n);
                            };
                            return i.onabort = r, i.onerror = r, i.onload = function() {
                                n._bSupportDataURI = !0;
                                n._fSuccess && n._fSuccess.call(n);
                            }, void (i.src = "data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==");
                        }
                        !0 === n._bSupportDataURI && n._fSuccess ? n._fSuccess.call(n) : !1 === n._bSupportDataURI && n._fFail && n._fFail.call(n);
                    }
                    var a = function(t, e) {
                        this._bIsPainted = !1;
                        this._android = b();
                        this._htOption = e;
                        this._elCanvas = document.createElement("canvas");
                        this._elCanvas.width = e.width;
                        this._elCanvas.height = e.height;
                        t.appendChild(this._elCanvas);
                        this._el = t;
                        this._oContext = this._elCanvas.getContext("2d");
                        this._bIsPainted = !1;
                        this._elImage = document.createElement("img");
                        this._elImage.alt = "Scan me!";
                        this._elImage.style.display = "none";
                        this._el.appendChild(this._elImage);
                        this._bSupportDataURI = null;
                    };
                    return a.prototype.draw = function(t) {
                        var e = this._elImage, n = this._oContext, i = this._htOption, r = t.getModuleCount(), a = i.width / r, o = i.height / r, s = Math.round(a), l = Math.round(o);
                        e.style.display = "none";
                        this.clear();
                        for(var c = 0; c < r; c++)for(var u = 0; u < r; u++){
                            var A = t.isDark(c, u), h = u * a, d = c * o;
                            n.strokeStyle = A ? i.colorDark : i.colorLight;
                            n.lineWidth = 1;
                            n.fillStyle = A ? i.colorDark : i.colorLight;
                            n.fillRect(h, d, a, o);
                            n.strokeRect(Math.floor(h) + .5, Math.floor(d) + .5, s, l);
                            n.strokeRect(Math.ceil(h) - .5, Math.ceil(d) - .5, s, l);
                        }
                        this._bIsPainted = !0;
                    }, a.prototype.makeImage = function() {
                        this._bIsPainted && r.call(this, e);
                    }, a.prototype.isPainted = function() {
                        return this._bIsPainted;
                    }, a.prototype.clear = function() {
                        this._oContext.clearRect(0, 0, this._elCanvas.width, this._elCanvas.height);
                        this._bIsPainted = !1;
                    }, a.prototype.round = function(t) {
                        return t ? Math.floor(1e3 * t) / 1e3 : t;
                    }, a;
                }();
                function C(t, e) {
                    for(var n = 1, i = function(t) {
                        var e = encodeURI(t).toString().replace(/\%[0-9a-fA-F]{2}/g, "a");
                        return e.length + (e.length != t ? 3 : 0);
                    }(t), r = 0, o = w.length; r <= o; r++){
                        var s = 0;
                        switch(e){
                            case a.L:
                                s = w[r][0];
                                break;
                            case a.M:
                                s = w[r][1];
                                break;
                            case a.Q:
                                s = w[r][2];
                                break;
                            case a.H:
                                s = w[r][3];
                        }
                        if (i <= s) break;
                        n++;
                    }
                    if (n > w.length) throw new Error("Too long data");
                    return n;
                }
                n = function(t, e) {
                    if (this._htOption = {
                        width: 256,
                        height: 256,
                        typeNumber: 4,
                        colorDark: "#000000",
                        colorLight: "#ffffff",
                        correctLevel: a.H
                    }, "string" == typeof e && (e = {
                        text: e
                    }), e) for(var n in e)this._htOption[n] = e[n];
                    "string" == typeof t && (t = document.getElementById(t));
                    this._htOption.useSVG && (B = x);
                    this._android = b();
                    this._el = t;
                    this._oQRCode = null;
                    this._oDrawing = new B(this._el, this._htOption);
                    this._htOption.text && this.makeCode(this._htOption.text);
                };
                n.prototype.makeCode = function(t) {
                    this._oQRCode = new i(C(t, this._htOption.correctLevel), this._htOption.correctLevel);
                    this._oQRCode.addData(t);
                    this._oQRCode.make();
                    this._el.title = t;
                    this._oDrawing.draw(this._oQRCode);
                    this.makeImage();
                };
                n.prototype.makeImage = function() {
                    "function" == typeof this._oDrawing.makeImage && (!this._android || this._android >= 3) && this._oDrawing.makeImage();
                };
                n.prototype.clear = function() {
                    this._oDrawing.clear();
                };
                n.CorrectLevel = a;
            })(window);
            e.default = n;
        }
    ]);
};
module.exports = i();
