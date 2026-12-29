// 原生 ECharts 布局工具：保留旧版盒排列、矩形约束、定位与尺寸合并语义。
import * as util from "./zrender-util.js";
import BoundingRect from "./zrender-bounding-rect.js";
import { parsePercent } from "./echarts-number-util.js";
import { normalizeCssArray } from "./echarts-format.js";

export const LOCATION_PARAMS = ["left", "right", "top", "bottom", "width", "height"];
export const HV_NAMES = [["width", "left", "right"], ["height", "top", "bottom"]];

export function box(type, group, gap, maxWidth, maxHeight) {
    var x = 0, y = 0;
    if (maxWidth == null) maxWidth = Infinity;
    if (maxHeight == null) maxHeight = Infinity;
    var rowSize = 0;
    group.eachChild(function(child, index) {
        var position = child.position;
        var rect = child.getBoundingRect();
        var next = group.childAt(index + 1);
        var nextRect = next && next.getBoundingRect();
        var nextX, nextY;
        if (type === "horizontal") {
            var extent = rect.width + (nextRect ? -nextRect.x + rect.x : 0);
            nextX = x + extent;
            if (nextX > maxWidth || child.newline) {
                x = 0; nextX = extent; y += rowSize + gap; rowSize = rect.height;
            } else {
                rowSize = Math.max(rowSize, rect.height);
            }
        } else {
            var verticalExtent = rect.height + (nextRect ? -nextRect.y + rect.y : 0);
            nextY = y + verticalExtent;
            if (nextY > maxHeight || child.newline) {
                x += rowSize + gap; y = 0; nextY = verticalExtent; rowSize = rect.width;
            } else {
                rowSize = Math.max(rowSize, rect.width);
            }
        }
        if (!child.newline) {
            position[0] = x;
            position[1] = y;
            if (type === "horizontal") x = nextX + gap;
            else y = nextY + gap;
        }
    });
}

export const vbox = util.curry(box, "vertical");
export const hbox = util.curry(box, "horizontal");

export function getLayoutRect(positionInfo, containerRect, margin) {
    margin = normalizeCssArray(margin || 0);
    var containerWidth = containerRect.width;
    var containerHeight = containerRect.height;
    var left = parsePercent(positionInfo.left, containerWidth);
    var top = parsePercent(positionInfo.top, containerHeight);
    var right = parsePercent(positionInfo.right, containerWidth);
    var bottom = parsePercent(positionInfo.bottom, containerHeight);
    var width = parsePercent(positionInfo.width, containerWidth);
    var height = parsePercent(positionInfo.height, containerHeight);
    var verticalMargin = margin[2] + margin[0];
    var horizontalMargin = margin[1] + margin[3];
    var aspect = positionInfo.aspect;
    if (isNaN(width)) width = containerWidth - right - horizontalMargin - left;
    if (isNaN(height)) height = containerHeight - bottom - verticalMargin - top;
    if (aspect != null) {
        if (isNaN(width) && isNaN(height)) {
            if (aspect > containerWidth / containerHeight) width = containerWidth * 0.8;
            else height = containerHeight * 0.8;
        }
        if (isNaN(width)) width = aspect * height;
        if (isNaN(height)) height = width / aspect;
    }
    if (isNaN(left)) left = containerWidth - right - width - horizontalMargin;
    if (isNaN(top)) top = containerHeight - bottom - height - verticalMargin;
    switch (positionInfo.left || positionInfo.right) {
        case "center":
            left = containerWidth / 2 - width / 2 - margin[3];
            break;
        case "right":
            left = containerWidth - width - horizontalMargin;
            break;
    }
    switch (positionInfo.top || positionInfo.bottom) {
        case "middle":
        case "center":
            top = containerHeight / 2 - height / 2 - margin[0];
            break;
        case "bottom":
            top = containerHeight - height - verticalMargin;
            break;
    }
    left = left || 0;
    top = top || 0;
    if (isNaN(width)) width = containerWidth - horizontalMargin - left - (right || 0);
    if (isNaN(height)) height = containerHeight - verticalMargin - top - (bottom || 0);
    var rect = new BoundingRect(left + margin[3], top + margin[0], width, height);
    rect.margin = margin;
    return rect;
}

export function positionElement(el, positionInfo, containerRect, margin, opt) {
    var h = !opt || !opt.hv || opt.hv[0];
    var v = !opt || !opt.hv || opt.hv[1];
    var boundingMode = opt && opt.boundingMode || "all";
    if (!h && !v) return;
    var rect;
    if (boundingMode === "raw") {
        rect = el.type === "group"
            ? new BoundingRect(0, 0, +positionInfo.width || 0, +positionInfo.height || 0)
            : el.getBoundingRect();
    } else {
        rect = el.getBoundingRect();
        if (el.needLocalTransform()) {
            var transform = el.getLocalTransform();
            rect = rect.clone();
            rect.applyTransform(transform);
        }
    }
    positionInfo = getLayoutRect(util.defaults({ width: rect.width, height: rect.height }, positionInfo), containerRect, margin);
    var position = el.position;
    var dx = h ? positionInfo.x - rect.x : 0;
    var dy = v ? positionInfo.y - rect.y : 0;
    el.attr("position", boundingMode === "raw" ? [dx, dy] : [position[0] + dx, position[1] + dy]);
}

export function getAvailableSize(positionInfo, containerRect, margin) {
    var containerWidth = containerRect.width;
    var containerHeight = containerRect.height;
    var x = parsePercent(positionInfo.x, containerWidth);
    var y = parsePercent(positionInfo.y, containerHeight);
    var x2 = parsePercent(positionInfo.x2, containerWidth);
    var y2 = parsePercent(positionInfo.y2, containerHeight);
    if (isNaN(x) || isNaN(parseFloat(positionInfo.x))) x = 0;
    if (isNaN(x2) || isNaN(parseFloat(positionInfo.x2))) x2 = containerWidth;
    if (isNaN(y) || isNaN(parseFloat(positionInfo.y))) y = 0;
    if (isNaN(y2) || isNaN(parseFloat(positionInfo.y2))) y2 = containerHeight;
    margin = normalizeCssArray(margin || 0);
    return {
        width: Math.max(x2 - x - margin[1] - margin[3], 0),
        height: Math.max(y2 - y - margin[0] - margin[2], 0)
    };
}

export function sizeCalculable(option, dim) {
    return option[HV_NAMES[dim][0]] != null
        || (option[HV_NAMES[dim][1]] != null && option[HV_NAMES[dim][2]] != null);
}

function hasOwn(obj, key) { return obj.hasOwnProperty(key); }
function isValidValue(obj, key) { return obj[key] != null && obj[key] !== "auto"; }

export function mergeLayoutParam(targetOption, newOption, options) {
    if (!util.isObject(options)) options = {};
    var ignoreSize = options.ignoreSize;
    if (!util.isArray(ignoreSize)) ignoreSize = [ignoreSize, ignoreSize];
    function mergeDimension(names, dim) {
        var explicitNew = {};
        var countExplicitNew = 0;
        var merged = {};
        var countValidOld = 0;
        util.each(names, function(name) { merged[name] = targetOption[name]; });
        util.each(names, function(name) {
            if (hasOwn(newOption, name)) {
                explicitNew[name] = newOption[name];
                merged[name] = newOption[name];
            }
            if (isValidValue(explicitNew, name)) countExplicitNew++;
            if (isValidValue(merged, name)) countValidOld++;
        });
        if (ignoreSize[dim]) {
            if (isValidValue(newOption, names[1])) merged[names[2]] = null;
            else if (isValidValue(newOption, names[2])) merged[names[1]] = null;
            return merged;
        }
        if (countValidOld !== 2 && countExplicitNew) {
            if (countExplicitNew >= 2) return explicitNew;
            for (var i = 0; i < names.length; i++) {
                var name = names[i];
                if (!hasOwn(explicitNew, name) && hasOwn(targetOption, name)) {
                    explicitNew[name] = targetOption[name];
                    break;
                }
            }
            return explicitNew;
        }
        return merged;
    }
    var horizontal = mergeDimension(HV_NAMES[0], 0);
    var vertical = mergeDimension(HV_NAMES[1], 1);
    function copyNames(names, target, source) {
        util.each(names, function(name) { target[name] = source[name]; });
    }
    copyNames(HV_NAMES[0], targetOption, horizontal);
    copyNames(HV_NAMES[1], targetOption, vertical);
}

export function copyLayoutParams(target, option) {
    if (target && option) {
        util.each(LOCATION_PARAMS, function(name) {
            if (option.hasOwnProperty(name)) target[name] = option[name];
        });
    }
    return target;
}

export function getLayoutParams(option) {
    return copyLayoutParams({}, option);
}
