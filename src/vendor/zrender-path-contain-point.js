// 原生形状包含判定：沿 PathProxy 命令累计绕数；描边命中沿现有原生几何谓词判定。
import PathProxy from "./zrender-path-proxy.js";
import * as bezier from "./zrender-bezier-curve-math.js";
import { containStroke as lineContainStroke } from "./zrender-line-contain-stroke.js";
import { containStroke as cubicContainStroke } from "./zrender-bezier-contain-stroke.js";
import { containStroke as quadraticContainStroke } from "./zrender-quadratic-contain-stroke.js";
import { containStroke as arcContainStroke } from "./zrender-arc-contain-stroke.js";
import { normalizeRadian } from "./zrender-normalize-radian.js";
import segmentWindingContribution from "./zrender-segment-winding-contribution.js";

const CMD = PathProxy.CMD;
const TAU = 2 * Math.PI;
const EPSILON = 1e-4;
const rootsScratch = [-1, -1, -1];
const extremaScratch = [-1, -1];

// 三次贝塞尔在 y 方向穿越射线的带符号计数。
function cubicWinding(x1, y1, cp1x, cp1y, cp2x, cp2y, x2, y2, queryX, queryY) {
    if (queryY > y1 && queryY > cp1y && queryY > cp2y && queryY > y2 ||
        queryY < y1 && queryY < cp1y && queryY < cp2y && queryY < y2) return 0;
    const rootCount = bezier.cubicRootAt(y1, cp1y, cp2y, y2, queryY, rootsScratch);
    if (rootCount === 0) return 0;
    let extremaCount = -1;
    let firstExtremumY;
    let secondExtremumY;
    let winding = 0;
    for (let i = 0; i < rootCount; i++) {
        const root = rootsScratch[i];
        const weight = root === 0 || root === 1 ? 0.5 : 1;
        if (bezier.cubicAt(x1, cp1x, cp2x, x2, root) < queryX) continue;
        if (extremaCount < 0) {
            extremaCount = bezier.cubicExtrema(y1, cp1y, cp2y, y2, extremaScratch);
            if (extremaScratch[1] < extremaScratch[0] && extremaCount > 1) {
                const swap = extremaScratch[0];
                extremaScratch[0] = extremaScratch[1];
                extremaScratch[1] = swap;
            }
            firstExtremumY = bezier.cubicAt(y1, cp1y, cp2y, y2, extremaScratch[0]);
            if (extremaCount > 1) secondExtremumY = bezier.cubicAt(y1, cp1y, cp2y, y2, extremaScratch[1]);
        }
        if (extremaCount === 2) {
            if (root < extremaScratch[0]) winding += firstExtremumY < y1 ? weight : -weight;
            else if (root < extremaScratch[1]) winding += secondExtremumY < firstExtremumY ? weight : -weight;
            else winding += y2 < secondExtremumY ? weight : -weight;
        } else if (root < extremaScratch[0]) {
            winding += firstExtremumY < y1 ? weight : -weight;
        } else {
            winding += y2 < firstExtremumY ? weight : -weight;
        }
    }
    return winding;
}

function quadraticWinding(x1, y1, cp1x, cp1y, x2, y2, queryX, queryY) {
    if (queryY > y1 && queryY > cp1y && queryY > y2 || queryY < y1 && queryY < cp1y && queryY < y2) return 0;
    const rootCount = bezier.quadraticRootAt(y1, cp1y, y2, queryY, rootsScratch);
    if (rootCount === 0) return 0;
    const extremum = bezier.quadraticExtremum(y1, cp1y, y2);
    if (extremum >= 0 && extremum <= 1) {
        let winding = 0;
        const extremumY = bezier.quadraticAt(y1, cp1y, y2, extremum);
        for (let i = 0; i < rootCount; i++) {
            const root = rootsScratch[i];
            const weight = root === 0 || root === 1 ? 0.5 : 1;
            if (bezier.quadraticAt(x1, cp1x, x2, root) < queryX) continue;
            if (root < extremum) winding += extremumY < y1 ? weight : -weight;
            else winding += y2 < extremumY ? weight : -weight;
        }
        return winding;
    }
    const weight = rootsScratch[0] === 0 || rootsScratch[0] === 1 ? 0.5 : 1;
    if (bezier.quadraticAt(x1, cp1x, x2, rootsScratch[0]) < queryX) return 0;
    return y2 < y1 ? weight : -weight;
}

function arcWinding(cx, cy, radius, startAngle, endAngle, anticlockwise, queryX, queryY) {
    const offsetY = queryY - cy;
    if (offsetY > radius || offsetY < -radius) return 0;
    const halfChord = Math.sqrt(radius * radius - offsetY * offsetY);
    rootsScratch[0] = -halfChord;
    rootsScratch[1] = halfChord;
    const sweep = Math.abs(startAngle - endAngle);
    if (sweep < EPSILON) return 0;
    if (sweep % TAU < EPSILON) {
        const direction = anticlockwise ? 1 : -1;
        return queryX >= rootsScratch[0] + cx && queryX <= rootsScratch[1] + cx ? direction : 0;
    }
    let from;
    let to;
    if (anticlockwise) {
        from = normalizeRadian(endAngle);
        to = normalizeRadian(startAngle);
    } else {
        from = normalizeRadian(startAngle);
        to = normalizeRadian(endAngle);
    }
    if (from > to) to += TAU;
    let winding = 0;
    for (let i = 0; i < 2; i++) {
        const offsetX = rootsScratch[i];
        if (offsetX + cx > queryX) {
            let angle = Math.atan2(offsetY, offsetX);
            let direction = anticlockwise ? 1 : -1;
            if (angle < 0) angle += TAU;
            if ((angle >= from && angle <= to || angle + TAU >= from && angle + TAU <= to)) {
                if (angle > Math.PI / 2 && angle < 1.5 * Math.PI) direction = -direction;
                winding += direction;
            }
        }
    }
    return winding;
}

function shapeContains(data, lineWidth, isStroke, queryX, queryY) {
    let startX = 0;
    let startY = 0;
    let prevX = 0;
    let prevY = 0;
    let winding = 0;
    for (let index = 0; index < data.length;) {
        const command = data[index++];
        if (command === CMD.M && index > 1 && !isStroke) {
            winding += segmentWindingContribution(prevX, prevY, startX, startY, queryX, queryY);
        }
        if (index === 1) {
            startX = prevX = data[index];
            startY = prevY = data[index + 1];
        }
        switch (command) {
            case CMD.M:
                prevX = startX = data[index++];
                prevY = startY = data[index++];
                break;
            case CMD.L:
                if (isStroke) {
                    if (lineContainStroke(prevX, prevY, data[index], data[index + 1], lineWidth, queryX, queryY)) return true;
                } else {
                    winding += segmentWindingContribution(prevX, prevY, data[index], data[index + 1], queryX, queryY) || 0;
                }
                prevX = data[index++];
                prevY = data[index++];
                break;
            case CMD.C: {
                const cp1x = data[index++];
                const cp1y = data[index++];
                const cp2x = data[index++];
                const cp2y = data[index++];
                const endX = data[index];
                const endY = data[index + 1];
                if (isStroke) {
                    if (cubicContainStroke(prevX, prevY, cp1x, cp1y, cp2x, cp2y, endX, endY, lineWidth, queryX, queryY)) return true;
                } else {
                    winding += cubicWinding(prevX, prevY, cp1x, cp1y, cp2x, cp2y, endX, endY, queryX, queryY) || 0;
                }
                prevX = data[index++];
                prevY = data[index++];
                break;
            }
            case CMD.Q: {
                const cp1x = data[index++];
                const cp1y = data[index++];
                const endX = data[index];
                const endY = data[index + 1];
                if (isStroke) {
                    if (quadraticContainStroke(prevX, prevY, cp1x, cp1y, endX, endY, lineWidth, queryX, queryY)) return true;
                } else {
                    winding += quadraticWinding(prevX, prevY, cp1x, cp1y, endX, endY, queryX, queryY) || 0;
                }
                prevX = data[index++];
                prevY = data[index++];
                break;
            }
            case CMD.A: {
                const cx = data[index++];
                const cy = data[index++];
                const rx = data[index++];
                const ry = data[index++];
                const startAngle = data[index++];
                const sweepAngle = data[index++];
                index += 1;
                const anticlockwise = 1 - data[index++];
                const arcStartX = Math.cos(startAngle) * rx + cx;
                const arcStartY = Math.sin(startAngle) * ry + cy;
                if (index > 1) winding += segmentWindingContribution(prevX, prevY, arcStartX, arcStartY, queryX, queryY);
                else {
                    startX = arcStartX;
                    startY = arcStartY;
                }
                const circleQueryX = (queryX - cx) * ry / rx + cx;
                if (isStroke) {
                    if (arcContainStroke(cx, cy, ry, startAngle, startAngle + sweepAngle, anticlockwise, lineWidth, circleQueryX, queryY)) return true;
                } else {
                    winding += arcWinding(cx, cy, ry, startAngle, startAngle + sweepAngle, anticlockwise, circleQueryX, queryY);
                }
                prevX = Math.cos(startAngle + sweepAngle) * rx + cx;
                prevY = Math.sin(startAngle + sweepAngle) * ry + cy;
                break;
            }
            case CMD.R: {
                const x = startX = prevX = data[index++];
                const y = startY = prevY = data[index++];
                const widthEndX = x + data[index++];
                const heightEndY = y + data[index++];
                if (isStroke) {
                    if (lineContainStroke(x, y, widthEndX, y, lineWidth, queryX, queryY) ||
                        lineContainStroke(widthEndX, y, widthEndX, heightEndY, lineWidth, queryX, queryY) ||
                        lineContainStroke(widthEndX, heightEndY, x, heightEndY, lineWidth, queryX, queryY) ||
                        lineContainStroke(x, heightEndY, x, y, lineWidth, queryX, queryY)) return true;
                } else {
                    winding += segmentWindingContribution(widthEndX, y, widthEndX, heightEndY, queryX, queryY);
                    winding += segmentWindingContribution(x, heightEndY, x, y, queryX, queryY);
                }
                break;
            }
            case CMD.Z:
                if (isStroke) {
                    if (lineContainStroke(prevX, prevY, startX, startY, lineWidth, queryX, queryY)) return true;
                } else {
                    winding += segmentWindingContribution(prevX, prevY, startX, startY, queryX, queryY);
                }
                prevX = startX;
                prevY = startY;
        }
    }
    if (!isStroke && !(Math.abs(prevY - startY) < EPSILON)) {
        winding += segmentWindingContribution(prevX, prevY, startX, startY, queryX, queryY) || 0;
    }
    return winding !== 0;
}

export function contain(data, x, y) {
    return shapeContains(data, 0, false, x, y);
}

export function containStroke(data, lineWidth, x, y) {
    return shapeContains(data, lineWidth, true, x, y);
}
