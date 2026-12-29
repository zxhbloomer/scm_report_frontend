// 原生 SVG 路径字符串构建器：保留旧解析、命令归一、圆弧参数换算和路径合并契约。
import Path from "./zrender-path.js";
import PathProxy from "./zrender-path-proxy.js";
import transformPath from "./zrender-path-transform.js";

const sqrt = Math.sqrt;
const sin = Math.sin;
const cos = Math.cos;
const PI = Math.PI;
const CMD = PathProxy.CMD;
const commandPattern = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/gi;
const numberPattern = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;

function vectorLength(v) { return sqrt(v[0] * v[0] + v[1] * v[1]); }
function vectorCosine(v1, v2) { return (v1[0] * v2[0] + v1[1] * v2[1]) / (vectorLength(v1) * vectorLength(v2)); }
function vectorAngle(v1, v2) {
    return (v1[0] * v2[1] < v1[1] * v2[0] ? -1 : 1) * Math.acos(vectorCosine(v1, v2));
}

// 将端点参数化圆弧转为旧代理要求的中心参数化命令。
function addArcData(x1, y1, x2, y2, largeArcFlag, sweepFlag, radiusXInput, radiusYInput, angle, command, proxy) {
    var rotation = angle * (PI / 180);
    var dx = x1 - x2;
    var dy = y1 - y2;
    var xPrime = cos(rotation) * dx / 2 + sin(rotation) * dy / 2;
    var yPrime = -1 * sin(rotation) * dx / 2 + cos(rotation) * dy / 2;
    var radiusX = radiusXInput;
    var radiusY = radiusYInput;
    var scale = xPrime * xPrime / (radiusX * radiusX) + yPrime * yPrime / (radiusY * radiusY);
    if (scale > 1) {
        radiusX *= sqrt(scale);
        radiusY *= sqrt(scale);
    }
    var rx2 = radiusX * radiusX;
    var ry2 = radiusY * radiusY;
    var xp2 = xPrime * xPrime;
    var yp2 = yPrime * yPrime;
    var sign = largeArcFlag === sweepFlag ? -1 : 1;
    var coefficient = sign * sqrt((rx2 * ry2 - rx2 * yp2 - ry2 * xp2) / (rx2 * yp2 + ry2 * xp2)) || 0;
    var cxPrime = coefficient * radiusX * yPrime / radiusY;
    var cyPrime = coefficient * -radiusY * xPrime / radiusX;
    var cx = (x1 + x2) / 2 + cos(rotation) * cxPrime - sin(rotation) * cyPrime;
    var cy = (y1 + y2) / 2 + sin(rotation) * cxPrime + cos(rotation) * cyPrime;
    var startVector = [(xPrime - cxPrime) / radiusX, (yPrime - cyPrime) / radiusY];
    var endVector = [(-1 * xPrime - cxPrime) / radiusX, (-1 * yPrime - cyPrime) / radiusY];
    var startAngle = vectorAngle([1, 0], startVector);
    var deltaAngle = vectorAngle(startVector, endVector);
    if (vectorCosine(startVector, endVector) <= -1) deltaAngle = PI;
    if (vectorCosine(startVector, endVector) >= 1) deltaAngle = 0;
    if (sweepFlag === 0 && deltaAngle > 0) deltaAngle -= 2 * PI;
    if (sweepFlag === 1 && deltaAngle < 0) deltaAngle += 2 * PI;
    proxy.addData(command, cx, cy, radiusX, radiusY, startAngle, deltaAngle, rotation, sweepFlag);
}

function parsePathData(data) {
    if (!data) return new PathProxy();
    var proxy = new PathProxy();
    var x = 0, y = 0, x0 = 0, y0 = 0;
    var lastCommand;
    var prevCommand;
    var commands = data.match(commandPattern);
    for (var ci = 0; ci < commands.length; ci++) {
        var command = commands[ci];
        var letter = command.charAt(0);
        var args = command.match(numberPattern) || [];
        var len = args.length;
        for (var j = 0; j < len; j++) args[j] = parseFloat(args[j]);
        for (var w = 0; w < len;) {
            var cpX, cpY, radiusX, radiusY, rotation, largeArcFlag, sweepFlag;
            var oldX = x, oldY = y;
            switch (letter) {
                case "l":
                    x += args[w++]; y += args[w++];
                    lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "L":
                    x = args[w++]; y = args[w++];
                    lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "m":
                    x += args[w++]; y += args[w++];
                    lastCommand = CMD.M; proxy.addData(lastCommand, x, y);
                    x0 = x; y0 = y; letter = "l";
                    break;
                case "M":
                    x = args[w++]; y = args[w++];
                    lastCommand = CMD.M; proxy.addData(lastCommand, x, y);
                    x0 = x; y0 = y; letter = "L";
                    break;
                case "h":
                    x += args[w++]; lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "H":
                    x = args[w++]; lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "v":
                    y += args[w++]; lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "V":
                    y = args[w++]; lastCommand = CMD.L; proxy.addData(lastCommand, x, y);
                    break;
                case "C":
                    lastCommand = CMD.C;
                    proxy.addData(lastCommand, args[w++], args[w++], args[w++], args[w++], args[w++], args[w++]);
                    x = args[w - 2]; y = args[w - 1];
                    break;
                case "c":
                    lastCommand = CMD.C;
                    proxy.addData(lastCommand, args[w++] + x, args[w++] + y, args[w++] + x, args[w++] + y, args[w++] + x, args[w++] + y);
                    x += args[w - 2]; y += args[w - 1];
                    break;
                case "S":
                    cpX = x; cpY = y;
                    var prevLen = proxy.len(), prevData = proxy.data;
                    if (prevCommand === CMD.C) { cpX += x - prevData[prevLen - 4]; cpY += y - prevData[prevLen - 3]; }
                    lastCommand = CMD.C;
                    var sx = args[w++], sy = args[w++];
                    x = args[w++]; y = args[w++];
                    proxy.addData(lastCommand, cpX, cpY, sx, sy, x, y);
                    break;
                case "s":
                    cpX = x; cpY = y;
                    prevLen = proxy.len(); prevData = proxy.data;
                    if (prevCommand === CMD.C) { cpX += x - prevData[prevLen - 4]; cpY += y - prevData[prevLen - 3]; }
                    lastCommand = CMD.C;
                    sx = x + args[w++]; sy = y + args[w++];
                    x += args[w++]; y += args[w++];
                    proxy.addData(lastCommand, cpX, cpY, sx, sy, x, y);
                    break;
                case "Q":
                    cpX = args[w++]; cpY = args[w++];
                    x = args[w++]; y = args[w++];
                    lastCommand = CMD.Q; proxy.addData(lastCommand, cpX, cpY, x, y);
                    break;
                case "q":
                    cpX = args[w++] + x; cpY = args[w++] + y;
                    x += args[w++]; y += args[w++];
                    lastCommand = CMD.Q; proxy.addData(lastCommand, cpX, cpY, x, y);
                    break;
                case "T":
                    cpX = x; cpY = y;
                    prevLen = proxy.len(); prevData = proxy.data;
                    if (prevCommand === CMD.Q) { cpX += x - prevData[prevLen - 4]; cpY += y - prevData[prevLen - 3]; }
                    x = args[w++]; y = args[w++];
                    lastCommand = CMD.Q; proxy.addData(lastCommand, cpX, cpY, x, y);
                    break;
                case "t":
                    cpX = x; cpY = y;
                    prevLen = proxy.len(); prevData = proxy.data;
                    if (prevCommand === CMD.Q) { cpX += x - prevData[prevLen - 4]; cpY += y - prevData[prevLen - 3]; }
                    x += args[w++]; y += args[w++];
                    lastCommand = CMD.Q; proxy.addData(lastCommand, cpX, cpY, x, y);
                    break;
                case "A":
                    radiusX = args[w++]; radiusY = args[w++]; rotation = args[w++];
                    largeArcFlag = args[w++]; sweepFlag = args[w++];
                    oldX = x; oldY = y; x = args[w++]; y = args[w++];
                    lastCommand = CMD.A;
                    addArcData(oldX, oldY, x, y, largeArcFlag, sweepFlag, radiusX, radiusY, rotation, lastCommand, proxy);
                    break;
                case "a":
                    radiusX = args[w++]; radiusY = args[w++]; rotation = args[w++];
                    largeArcFlag = args[w++]; sweepFlag = args[w++];
                    oldX = x; oldY = y; x += args[w++]; y += args[w++];
                    lastCommand = CMD.A;
                    addArcData(oldX, oldY, x, y, largeArcFlag, sweepFlag, radiusX, radiusY, rotation, lastCommand, proxy);
                    break;
                default:
                    // 与旧实现相同，未知字母不产生命令；中止本轮以免无效输入耗尽进程。
                    w = len;
            }
        }
        if (letter === "z" || letter === "Z") {
            lastCommand = CMD.Z; proxy.addData(lastCommand); x = x0; y = y0;
        }
        prevCommand = lastCommand;
    }
    proxy.toStatic();
    return proxy;
}

function buildPathFromString(pathData, options) {
    var proxy = parsePathData(pathData);
    options = options || {};
    options.buildPath = function(ctx) {
        if (ctx.setData) {
            ctx.setData(proxy.data);
            var context = ctx.getContext();
            if (context) ctx.rebuildPath(context);
        } else {
            proxy.rebuildPath(ctx);
        }
    };
    options.applyTransform = function(matrix) {
        transformPath(proxy, matrix);
        this.dirty(true);
    };
    return options;
}

export function createFromString(pathData, options) {
    return new Path(buildPathFromString(pathData, options));
}
export function extendFromString(pathData, options) {
    return Path.extend(buildPathFromString(pathData, options));
}
export function mergePath(paths, options) {
    var collected = [];
    var len = paths.length;
    for (var i = 0; i < len; i++) {
        var path = paths[i];
        if (!path.path) path.createPathProxy();
        if (path.__dirtyPath) path.buildPath(path.path, path.shape, true);
        collected.push(path.path);
    }
    var merged = new Path(options);
    merged.createPathProxy();
    merged.buildPath = function(ctx) {
        ctx.appendPath(collected);
        var context = ctx.getContext();
        if (context) ctx.rebuildPath(context);
    };
    return merged;
}
