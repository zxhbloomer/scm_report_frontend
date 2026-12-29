// 原生格式化工具：保留旧模块的模板替换、时间格式化与转义契约。
import { each, isArray, isString, normalizeCssArray } from "./zrender-util.js";
import { getBoundingRect, truncateText } from "./zrender-text-metrics.js";
import { parseDate } from "./echarts-number-util.js";

const ENTITY_REGEXP = /([&<>"'])/g;
const ENTITIES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
};
const SERIES_LETTERS = ["a", "b", "c", "d", "e", "f", "g"];

export function encodeHTML(source) {
    return source == null ? "" : (source + "").replace(ENTITY_REGEXP, (_, key) => ENTITIES[key]);
}

function placeholder(name, index) {
    return "{" + name + (index == null ? "" : index) + "}";
}

function pad(value, width) {
    value += "";
    return "0000".substr(0, width - value.length) + value;
}

export function addCommas(value) {
    if (isNaN(value)) return "-";
    const parts = (value + "").split(".");
    return parts[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (parts.length > 1 ? "." + parts[1] : "");
}

export function toCamelCase(value, capitalize) {
    let result = (value || "").toLowerCase().replace(/-(.)/g, (_, letter) => letter.toUpperCase());
    if (capitalize && result) result = result.charAt(0).toUpperCase() + result.slice(1);
    return result;
}

export { normalizeCssArray };

export function formatTpl(template, params, encode) {
    if (!isArray(params)) params = [params];
    const count = params.length;
    if (!count) return "";
    const vars = params[0].$vars || [];
    for (let i = 0; i < vars.length; i++) {
        const letter = SERIES_LETTERS[i];
        template = template.replace(placeholder(letter), placeholder(letter, 0));
    }
    for (let seriesIndex = 0; seriesIndex < count; seriesIndex++) {
        for (let i = 0; i < vars.length; i++) {
            const value = params[seriesIndex][vars[i]];
            template = template.replace(placeholder(SERIES_LETTERS[i], seriesIndex), encode ? encodeHTML(value) : value);
        }
    }
    return template;
}

export function formatTplSimple(template, params, encode) {
    each(params, (value, key) => {
        template = template.replace("{" + key + "}", encode ? encodeHTML(value) : value);
    });
    return template;
}

export function getTooltipMarker(marker, extraCssText) {
    if (isString(marker)) marker = { color: marker, extraCssText };
    else marker = marker || {};
    const color = marker.color;
    const type = marker.type;
    const renderMode = marker.renderMode || "html";
    extraCssText = marker.extraCssText;
    const markerId = marker.markerId || "X";
    if (!color) return "";
    if (renderMode === "html") {
        return type === "subItem"
            ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + encodeHTML(color) + ";" + (extraCssText || "") + '"></span>'
            : '<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:' + encodeHTML(color) + ";" + (extraCssText || "") + '"></span>';
    }
    return {
        renderMode,
        content: "{marker" + markerId + "|}  ",
        style: { color }
    };
}

export function formatTime(template, value, useUTC) {
    if (["week", "month", "quarter", "half-year", "year"].includes(template)) template = "MM-dd\nyyyy";
    const date = parseDate(value);
    const utc = useUTC ? "UTC" : "";
    const year = date["get" + utc + "FullYear"]();
    const month = date["get" + utc + "Month"]() + 1;
    const day = date["get" + utc + "Date"]();
    const hours = date["get" + utc + "Hours"]();
    const minutes = date["get" + utc + "Minutes"]();
    const seconds = date["get" + utc + "Seconds"]();
    const milliseconds = date["get" + utc + "Milliseconds"]();
    return template
        .replace("MM", pad(month, 2)).replace("M", month)
        .replace("yyyy", year).replace("yy", year % 100)
        .replace("dd", pad(day, 2)).replace("d", day)
        .replace("hh", pad(hours, 2)).replace("h", hours)
        .replace("mm", pad(minutes, 2)).replace("m", minutes)
        .replace("ss", pad(seconds, 2)).replace("s", seconds)
        .replace("SSS", pad(milliseconds, 3));
}

export function capitalFirst(value) {
    return value ? value.charAt(0).toUpperCase() + value.substr(1) : value;
}

export { truncateText };

export function getTextBoundingRect(textStyle) {
    return getBoundingRect(textStyle.text, textStyle.font, textStyle.textAlign, textStyle.textVerticalAlign, textStyle.textPadding, textStyle.textLineHeight, textStyle.rich, textStyle.truncate);
}

// 旧 m62 的 getTextRect 参数顺序为 padding、rich、truncate、lineHeight；
// 与 getTextBoundingRect 不同，底层度量按 lineHeight、rich、truncate 接收。
export function getTextRect(text, font, align, verticalAlign, padding, rich, truncate, lineHeight) {
    return getBoundingRect(text, font, align, verticalAlign, padding, lineHeight, rich, truncate);
}

export function windowOpen(url, target) {
    if (target === "_blank" || target === "blank") {
        const opened = window.open();
        opened.opener = null;
        opened.location = url;
    } else {
        window.open(url, target);
    }
}
