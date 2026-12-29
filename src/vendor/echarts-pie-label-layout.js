// 原生饼图标签布局：扇区中点定位、外置引线、单侧避让、边缘标签截断。
import { getBoundingRect, truncateText, getWidth } from "./zrender-text-metrics.js";
import { parsePercent } from "./echarts-number-util.js";

const DEG = Math.PI / 180;

function adjustUp(labels, end, offset, viewY) {
    for (let i = end; i >= 0 && !(labels[i].y - offset < viewY) &&
        (labels[i].y -= offset, !(i > 0 && labels[i].y > labels[i - 1].y + labels[i - 1].height)); i--);
}

function adjustSingleSide(labels, cx, cy, radius, direction, _unusedA, height, _unusedS, viewY, edgeX) {
    function shiftDown(start, end, offset) {
        for (let i = start; i < end && !(labels[i].y + offset > viewY + height); i++) {
            labels[i].y += offset;
            if (i > start && i + 1 < end && labels[i + 1].y > labels[i].y + labels[i].height) {
                adjustUp(labels, i, offset / 2, viewY);
                return;
            }
        }
        adjustUp(labels, end - 1, offset / 2, viewY);
    }
    function adjustNoneAligned(sideLabels, isRight, centerX, centerY, pieRadius, dir) {
        let previousDistance = isRight ? Number.MAX_VALUE : 0;
        for (let i = 0; i < sideLabels.length; i++) {
            const label = sideLabels[i];
            if (label.labelAlignTo !== "none") continue;
            const verticalDistance = Math.abs(label.y - centerY);
            const len = label.len;
            const len2 = label.len2;
            let horizontalDistance = verticalDistance < pieRadius + len
                ? Math.sqrt((pieRadius + len + len2) * (pieRadius + len + len2) - verticalDistance * verticalDistance)
                : Math.abs(label.x - centerX);
            if (isRight && horizontalDistance >= previousDistance) horizontalDistance = previousDistance - 10;
            if (!isRight && horizontalDistance <= previousDistance) horizontalDistance = previousDistance + 10;
            label.x = centerX + horizontalDistance * dir;
            previousDistance = horizontalDistance;
        }
    }
    labels.sort((a, b) => a.y - b.y);
    let lastBottom = 0;
    const count = labels.length;
    const upper = [];
    const lower = [];
    for (let i = 0; i < count; i++) {
        const label = labels[i];
        if (label.position === "outer" && label.labelAlignTo === "labelLine") {
            const dx = label.x - edgeX;
            label.linePoints[1][0] += dx;
            label.x = edgeX;
        }
        const overlap = label.y - lastBottom;
        if (overlap < 0) shiftDown(i, count, -overlap);
        lastBottom = label.y + label.height;
    }
    if (height - lastBottom < 0) adjustUp(labels, count - 1, lastBottom - height, viewY);
    for (let i = 0; i < count; i++) {
        if (labels[i].y >= cy) lower.push(labels[i]);
        else upper.push(labels[i]);
    }
    adjustNoneAligned(upper, false, cx, cy, radius, direction);
    adjustNoneAligned(lower, true, cx, cy, radius, direction);
}

function isCenterLabel(label) {
    return label.position === "center";
}

function avoidLabelOverlap(labels, cx, cy, radius, width, height, viewX, viewY) {
    const left = [];
    const right = [];
    let minX = Number.MAX_VALUE;
    let maxX = -Number.MAX_VALUE;
    for (let i = 0; i < labels.length; i++) {
        if (isCenterLabel(labels[i])) continue;
        if (labels[i].x < cx) {
            minX = Math.min(minX, labels[i].x);
            left.push(labels[i]);
        } else {
            maxX = Math.max(maxX, labels[i].x);
            right.push(labels[i]);
        }
    }
    adjustSingleSide(right, cx, cy, radius, 1, 0, height, 0, viewY, maxX);
    adjustSingleSide(left, cx, cy, radius, -1, 0, height, 0, viewY, minX);
    for (let i = 0; i < labels.length; i++) {
        const label = labels[i];
        if (isCenterLabel(label)) continue;
        const linePoints = label.linePoints;
        if (!linePoints) continue;
        const isEdge = label.labelAlignTo === "edge";
        let availableWidth = label.textRect.width;
        const widthForText = isEdge
            ? label.x < cx
                ? linePoints[2][0] - label.labelDistance - viewX - label.labelMargin
                : viewX + width - label.labelMargin - linePoints[2][0] - label.labelDistance
            : label.x < cx
                ? label.x - viewX - label.bleedMargin
                : viewX + width - label.x - label.bleedMargin;
        if (widthForText < label.textRect.width) {
            label.text = truncateText(label.text, widthForText, label.font);
            if (label.labelAlignTo === "edge") availableWidth = getWidth(label.text, label.font);
        }
        const segmentDx = linePoints[1][0] - linePoints[2][0];
        if (isEdge) {
            linePoints[2][0] = label.x < cx
                ? viewX + label.labelMargin + availableWidth + label.labelDistance
                : viewX + width - label.labelMargin - availableWidth - label.labelDistance;
        } else {
            linePoints[2][0] = label.x < cx ? label.x + label.labelDistance : label.x - label.labelDistance;
            linePoints[1][0] = linePoints[2][0] + segmentDx;
        }
        linePoints[1][1] = linePoints[2][1] = label.y;
    }
}

export default function layoutPieLabels(seriesModel, radius, width, height, viewX, viewY) {
    let cx;
    let cy;
    const data = seriesModel.getData();
    const labels = [];
    let rotated = false;
    const minShowLabelAngle = (seriesModel.get("minShowLabelAngle") || 0) * DEG;
    data.each(function (dataIndex) {
        const layout = data.getItemLayout(dataIndex);
        const itemModel = data.getItemModel(dataIndex);
        const labelModel = itemModel.getModel("label");
        const position = labelModel.get("position") || itemModel.get("emphasis.label.position");
        const distanceToLabelLine = labelModel.get("distanceToLabelLine");
        const alignTo = labelModel.get("alignTo");
        const margin = parsePercent(labelModel.get("margin"), width);
        const bleedMargin = labelModel.get("bleedMargin");
        const font = labelModel.getFont();
        const labelLineModel = itemModel.getModel("labelLine");
        let len = labelLineModel.get("length");
        len = parsePercent(len, width);
        let len2 = labelLineModel.get("length2");
        len2 = parsePercent(len2, width);
        if (layout.angle < minShowLabelAngle) return;
        let x;
        let y;
        let linePoints;
        let textAlign;
        const midAngle = (layout.startAngle + layout.endAngle) / 2;
        const cos = Math.cos(midAngle);
        const sin = Math.sin(midAngle);
        cx = layout.cx;
        cy = layout.cy;
        const text = seriesModel.getFormattedLabel(dataIndex, "normal") || data.getName(dataIndex);
        const textRect = getBoundingRect(text, font, undefined, "top");
        const inside = position === "inside" || position === "inner";
        if (position === "center") {
            x = layout.cx;
            y = layout.cy;
            textAlign = "center";
        } else {
            const pointX = (inside ? (layout.r + layout.r0) / 2 * cos : layout.r * cos) + cx;
            const pointY = (inside ? (layout.r + layout.r0) / 2 * sin : layout.r * sin) + cy;
            x = pointX + 3 * cos;
            y = pointY + 3 * sin;
            if (!inside) {
                const lineX = pointX + cos * (len + radius - layout.r);
                const lineY = pointY + sin * (len + radius - layout.r);
                const bendX = lineX + (cos < 0 ? -1 : 1) * len2;
                x = alignTo === "edge"
                    ? cos < 0 ? viewX + margin : viewX + width - margin
                    : bendX + (cos < 0 ? -distanceToLabelLine : distanceToLabelLine);
                y = lineY;
                linePoints = [[pointX, pointY], [lineX, lineY], [bendX, lineY]];
            }
            textAlign = inside ? "center" : alignTo === "edge" ? cos > 0 ? "right" : "left" : cos > 0 ? "left" : "right";
        }
        const rotateOption = labelModel.get("rotate");
        const rotation = typeof rotateOption === "number"
            ? rotateOption * DEG
            : rotateOption ? cos < 0 ? -midAngle + Math.PI : -midAngle : 0;
        rotated = !!rotation;
        const label = {
            x, y, position,
            height: textRect.height,
            len, len2, linePoints, textAlign,
            verticalAlign: "middle",
            rotation,
            inside,
            labelDistance: distanceToLabelLine,
            labelAlignTo: alignTo,
            labelMargin: margin,
            bleedMargin,
            textRect,
            text,
            font
        };
        layout.label = label;
        if (!inside) labels.push(label);
    });
    if (!rotated && seriesModel.get("avoidLabelOverlap")) {
        avoidLabelOverlap(labels, cx, cy, radius, width, height, viewX, viewY);
    }
}
