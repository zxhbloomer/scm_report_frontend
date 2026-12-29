// 原生富文本／普通文字渲染：复用度量、圆角背景、图像缓存及阴影归一化。
import {
    retrieve2, retrieve3, each, normalizeCssArray, isString, isObject
} from "./zrender-util.js";
import {
    DEFAULT_FONT, makeFont, parseRichText, parsePlainText, adjustTextX, adjustTextY,
    getWidth, calculateTextPosition
} from "./zrender-text-metrics.js";
import * as roundedRectPath from "./zrender-rounded-rect-path.js";
import { createOrUpdateImage, isImageReady } from "./zrender-image-cache.js";
import normalizeShadowValue from "./zrender-shadow-dpr-scale.js";
import { ContextCachedBy, WILL_BE_RESTORED } from "./zrender-context-cache-flags.js";

const validTextAlign = { left: 1, right: 1, center: 1 };
const validTextVerticalAlign = { top: 1, bottom: 1, middle: 1 };
const textShadowProps = [
    ["textShadowBlur", "shadowBlur", 0],
    ["textShadowOffsetX", "shadowOffsetX", 0],
    ["textShadowOffsetY", "shadowOffsetY", 0],
    ["textShadowColor", "shadowColor", "transparent"]
];
const richTextPosition = {};
const plainTextPosition = {};

function normalizeStyle(style) {
    if (style) {
        style.font = makeFont(style);
        let textAlign = style.textAlign;
        if (textAlign === "middle") textAlign = "center";
        style.textAlign = textAlign == null || validTextAlign[textAlign] ? textAlign : "left";
        let verticalAlign = style.textVerticalAlign || style.textBaseline;
        if (verticalAlign === "center") verticalAlign = "middle";
        style.textVerticalAlign = verticalAlign == null || validTextVerticalAlign[verticalAlign] ? verticalAlign : "top";
        if (style.textPadding) style.textPadding = normalizeCssArray(style.textPadding);
    }
}

export function normalizeTextStyle(style) {
    normalizeStyle(style);
    each(style.rich, normalizeStyle);
    return style;
}

function applyTextRotation(ctx, style, rect, x, y) {
    if (rect && style.textRotation) {
        let originX = x;
        let originY = y;
        const origin = style.textOrigin;
        if (origin === "center") {
            originX = rect.width / 2 + rect.x;
            originY = rect.height / 2 + rect.y;
        } else if (origin) {
            originX = origin[0] + rect.x;
            originY = origin[1] + rect.y;
        }
        ctx.translate(originX, originY);
        ctx.rotate(-style.textRotation);
        ctx.translate(-originX, -originY);
    }
}

function setCtx(ctx, key, value) {
    ctx[key] = normalizeShadowValue(ctx, key, value);
    return ctx[key];
}

export function getStroke(stroke, lineWidth) {
    return stroke == null || lineWidth <= 0 || stroke === "transparent" || stroke === "none"
        ? null
        : stroke.image || stroke.colorStops ? "#000" : stroke;
}

export function getFill(fill) {
    return fill == null || fill === "none" ? null : fill.image || fill.colorStops ? "#000" : fill;
}

export function parsePercent(value, maxValue) {
    return typeof value === "string"
        ? value.lastIndexOf("%") >= 0 ? parseFloat(value) / 100 * maxValue : parseFloat(value)
        : value;
}

function adjustTextXForPadding(x, textAlign, padding) {
    return textAlign === "right"
        ? x - padding[1]
        : textAlign === "center" ? x + padding[3] / 2 - padding[1] / 2 : x + padding[3];
}

function needDrawBackground(style) {
    return !!(style.textBackgroundColor || style.textBorderWidth && style.textBorderColor);
}

function onImageLoaded(image, style) {
    style.image = image;
}

function drawBackground(host, ctx, style, x, y, width, height) {
    const background = style.textBackgroundColor;
    const borderWidth = style.textBorderWidth;
    const borderColor = style.textBorderColor;
    const isStringBackground = isString(background);
    setCtx(ctx, "shadowBlur", style.textBoxShadowBlur || 0);
    setCtx(ctx, "shadowColor", style.textBoxShadowColor || "transparent");
    setCtx(ctx, "shadowOffsetX", style.textBoxShadowOffsetX || 0);
    setCtx(ctx, "shadowOffsetY", style.textBoxShadowOffsetY || 0);
    if (isStringBackground || borderWidth && borderColor) {
        ctx.beginPath();
        const borderRadius = style.textBorderRadius;
        if (borderRadius) {
            roundedRectPath.buildPath(ctx, { x, y, width, height, r: borderRadius });
        } else {
            ctx.rect(x, y, width, height);
        }
        ctx.closePath();
    }
    if (isStringBackground) {
        setCtx(ctx, "fillStyle", background);
        if (style.fillOpacity != null) {
            const originalAlpha = ctx.globalAlpha;
            ctx.globalAlpha = style.fillOpacity * style.opacity;
            ctx.fill();
            ctx.globalAlpha = originalAlpha;
        } else {
            ctx.fill();
        }
    } else if (isObject(background)) {
        let image = background.image;
        image = createOrUpdateImage(image, null, host, onImageLoaded, background);
        if (image && isImageReady(image)) ctx.drawImage(image, x, y, width, height);
    }
    if (borderWidth && borderColor) {
        setCtx(ctx, "lineWidth", borderWidth);
        setCtx(ctx, "strokeStyle", borderColor);
        if (style.strokeOpacity != null) {
            const originalAlpha = ctx.globalAlpha;
            ctx.globalAlpha = style.strokeOpacity * style.opacity;
            ctx.stroke();
            ctx.globalAlpha = originalAlpha;
        } else {
            ctx.stroke();
        }
    }
}

function drawRichToken(host, ctx, token, style, lineHeight, lineTop, x, textAlign) {
    const tokenStyle = style.rich[token.styleName] || {};
    tokenStyle.text = token.text;
    let centerY = lineTop + lineHeight / 2;
    if (token.textVerticalAlign === "top") centerY = lineTop + token.height / 2;
    else if (token.textVerticalAlign === "bottom") centerY = lineTop + lineHeight - token.height / 2;
    if (!token.isLineHolder && needDrawBackground(tokenStyle)) {
        const boxX = textAlign === "right" ? x - token.width : textAlign === "center" ? x - token.width / 2 : x;
        drawBackground(host, ctx, tokenStyle, boxX, centerY - token.height / 2, token.width, token.height);
    }
    const padding = token.textPadding;
    if (padding) {
        x = adjustTextXForPadding(x, textAlign, padding);
        centerY -= token.height / 2 - padding[2] - token.textHeight / 2;
    }
    setCtx(ctx, "shadowBlur", retrieve3(tokenStyle.textShadowBlur, style.textShadowBlur, 0));
    setCtx(ctx, "shadowColor", tokenStyle.textShadowColor || style.textShadowColor || "transparent");
    setCtx(ctx, "shadowOffsetX", retrieve3(tokenStyle.textShadowOffsetX, style.textShadowOffsetX, 0));
    setCtx(ctx, "shadowOffsetY", retrieve3(tokenStyle.textShadowOffsetY, style.textShadowOffsetY, 0));
    setCtx(ctx, "textAlign", textAlign);
    setCtx(ctx, "textBaseline", "middle");
    setCtx(ctx, "font", token.font || DEFAULT_FONT);
    // 旧实现先以尚未赋值的线宽参数判定描边，再读取回退后的 textStrokeWidth；保留该次序。
    const stroke = getStroke(tokenStyle.textStroke || style.textStroke, undefined);
    const fill = getFill(tokenStyle.textFill || style.textFill);
    const strokeWidth = retrieve2(tokenStyle.textStrokeWidth, style.textStrokeWidth);
    if (stroke) {
        setCtx(ctx, "lineWidth", strokeWidth);
        setCtx(ctx, "strokeStyle", stroke);
        ctx.strokeText(token.text, x, centerY);
    }
    if (fill) {
        setCtx(ctx, "fillStyle", fill);
        ctx.fillText(token.text, x, centerY);
    }
}

export function getBoxPosition(out, host, style, rect) {
    let x = style.x || 0;
    let y = style.y || 0;
    let textAlign = style.textAlign;
    let verticalAlign = style.textVerticalAlign;
    if (rect) {
        const textPosition = style.textPosition;
        if (textPosition instanceof Array) {
            x = rect.x + parsePercent(textPosition[0], rect.width);
            y = rect.y + parsePercent(textPosition[1], rect.height);
        } else {
            const calculated = host && host.calculateTextPosition
                ? host.calculateTextPosition(richTextPosition, style, rect)
                : calculateTextPosition(richTextPosition, style, rect);
            x = calculated.x;
            y = calculated.y;
            textAlign = textAlign || calculated.textAlign;
            verticalAlign = verticalAlign || calculated.textVerticalAlign;
        }
        const offset = style.textOffset;
        if (offset) {
            x += offset[0];
            y += offset[1];
        }
    }
    out = out || {};
    out.baseX = x;
    out.baseY = y;
    out.textAlign = textAlign;
    out.textVerticalAlign = verticalAlign;
    return out;
}

function renderRichBlock(host, ctx, block, style, rect) {
    const width = block.width;
    const outerWidth = block.outerWidth;
    const outerHeight = block.outerHeight;
    const padding = style.textPadding;
    const position = getBoxPosition(plainTextPosition, host, style, rect);
    const baseX = position.baseX;
    const baseY = position.baseY;
    const textAlign = position.textAlign;
    const verticalAlign = position.textVerticalAlign;
    applyTextRotation(ctx, style, rect, baseX, baseY);
    const textX = adjustTextX(baseX, outerWidth, textAlign);
    const textY = adjustTextY(baseY, outerHeight, verticalAlign);
    let lineLeft = textX;
    let lineTop = textY;
    if (padding) {
        lineLeft += padding[3];
        lineTop += padding[0];
    }
    const lineRight = lineLeft + width;
    if (needDrawBackground(style)) drawBackground(host, ctx, style, textX, textY, outerWidth, outerHeight);
    for (let lineIndex = 0; lineIndex < block.lines.length; lineIndex++) {
        const line = block.lines[lineIndex];
        const tokens = line.tokens;
        const count = tokens.length;
        const lineHeight = line.lineHeight;
        let remainingWidth = line.width;
        let first = 0;
        let leftX = lineLeft;
        let rightX = lineRight;
        let last = count - 1;
        let token;
        while (first < count && (!(token = tokens[first]).textAlign || token.textAlign === "left")) {
            drawRichToken(host, ctx, token, style, lineHeight, lineTop, leftX, "left");
            remainingWidth -= token.width;
            leftX += token.width;
            first++;
        }
        while (last >= 0 && (token = tokens[last]).textAlign === "right") {
            drawRichToken(host, ctx, token, style, lineHeight, lineTop, rightX, "right");
            remainingWidth -= token.width;
            rightX -= token.width;
            last--;
        }
        leftX += (width - (leftX - lineLeft) - (lineRight - rightX) - remainingWidth) / 2;
        while (first <= last) {
            token = tokens[first];
            drawRichToken(host, ctx, token, style, lineHeight, lineTop, leftX + token.width / 2, "center");
            leftX += token.width;
            first++;
        }
        lineTop += lineHeight;
    }
}

function renderRichText(host, ctx, text, style, rect, prevStyle) {
    if (prevStyle !== WILL_BE_RESTORED) ctx.__attrCachedBy = ContextCachedBy.NONE;
    let block = host.__textCotentBlock;
    if (!block || host.__dirtyText) block = host.__textCotentBlock = parseRichText(text, style);
    renderRichBlock(host, ctx, block, style, rect);
}

function renderPlainText(host, ctx, text, style, rect, prevStyle) {
    let cachedStyle;
    const hasBackground = needDrawBackground(style);
    let plainCached = false;
    const cachedPlain = ctx.__attrCachedBy === ContextCachedBy.PLAIN_TEXT;
    if (prevStyle !== WILL_BE_RESTORED) {
        if (prevStyle) {
            cachedStyle = prevStyle.style;
            plainCached = !hasBackground && cachedPlain && cachedStyle;
        }
        ctx.__attrCachedBy = hasBackground ? ContextCachedBy.NONE : ContextCachedBy.PLAIN_TEXT;
    } else if (cachedPlain) {
        ctx.__attrCachedBy = ContextCachedBy.NONE;
    }
    const font = style.font || DEFAULT_FONT;
    if (!(plainCached && font === (cachedStyle.font || DEFAULT_FONT))) ctx.font = font;
    let computedFont = host.__computedFont;
    if (host.__styleFont !== font) {
        host.__styleFont = font;
        computedFont = host.__computedFont = ctx.font;
    }
    const padding = style.textPadding;
    const lineHeightOption = style.textLineHeight;
    let block = host.__textCotentBlock;
    if (!block || host.__dirtyText) {
        block = host.__textCotentBlock = parsePlainText(text, computedFont, padding, lineHeightOption, style.truncate);
    }
    const outerHeight = block.outerHeight;
    const lines = block.lines;
    const lineHeight = block.lineHeight;
    const position = getBoxPosition(plainTextPosition, host, style, rect);
    const baseX = position.baseX;
    const baseY = position.baseY;
    const textAlign = position.textAlign || "left";
    const verticalAlign = position.textVerticalAlign;
    applyTextRotation(ctx, style, rect, baseX, baseY);
    const textY = adjustTextY(baseY, outerHeight, verticalAlign);
    let drawX = baseX;
    let drawY = textY;
    if (hasBackground || padding) {
        let textWidth = getWidth(text, computedFont);
        if (padding) textWidth += padding[1] + padding[3];
        const backgroundX = adjustTextX(baseX, textWidth, textAlign);
        if (hasBackground) drawBackground(host, ctx, style, backgroundX, textY, textWidth, outerHeight);
        if (padding) {
            drawX = adjustTextXForPadding(baseX, textAlign, padding);
            drawY += padding[0];
        }
    }
    ctx.textAlign = textAlign;
    ctx.textBaseline = "middle";
    ctx.globalAlpha = style.opacity || 1;
    for (let i = 0; i < textShadowProps.length; i++) {
        const prop = textShadowProps[i];
        const key = prop[0];
        const ctxKey = prop[1];
        const value = style[key];
        if (!(plainCached && value === cachedStyle[key])) {
            ctx[ctxKey] = normalizeShadowValue(ctx, ctxKey, value || prop[2]);
        }
    }
    drawY += lineHeight / 2;
    const strokeWidth = style.textStrokeWidth;
    const cachedStrokeWidth = plainCached ? cachedStyle.textStrokeWidth : null;
    const strokeWidthChanged = !plainCached || strokeWidth !== cachedStrokeWidth;
    const strokeChanged = !plainCached || strokeWidthChanged || style.textStroke !== cachedStyle.textStroke;
    const stroke = getStroke(style.textStroke, strokeWidth);
    const fill = getFill(style.textFill);
    if (stroke) {
        if (strokeWidthChanged) ctx.lineWidth = strokeWidth;
        if (strokeChanged) ctx.strokeStyle = stroke;
    }
    if (fill && !(plainCached && style.textFill === cachedStyle.textFill)) ctx.fillStyle = fill;
    if (lines.length === 1) {
        if (stroke) ctx.strokeText(lines[0], drawX, drawY);
        if (fill) ctx.fillText(lines[0], drawX, drawY);
    } else {
        for (let i = 0; i < lines.length; i++) {
            if (stroke) ctx.strokeText(lines[i], drawX, drawY);
            if (fill) ctx.fillText(lines[i], drawX, drawY);
            drawY += lineHeight;
        }
    }
}

export function renderText(host, ctx, text, style, rect, prevStyle) {
    if (style.rich) renderRichText(host, ctx, text, style, rect, prevStyle);
    else renderPlainText(host, ctx, text, style, rect, prevStyle);
}

export function needDrawText(text, style) {
    return text != null && (text || style.textBackgroundColor || style.textBorderWidth && style.textBorderColor || style.textPadding);
}
