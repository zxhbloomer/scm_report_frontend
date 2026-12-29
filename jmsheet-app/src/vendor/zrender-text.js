// 原生文字图元：保留旧 Text 的样式归一、文字渲染与边界缓存契约。
import Displayable from "./zrender-displayable.js";
import * as util from "./zrender-util.js";
import { ContextCachedBy } from "./zrender-context-cache-flags.js";
import { getBoundingRect } from "./zrender-text-metrics.js";
import { normalizeTextStyle, needDrawText, renderText, getStroke } from "./zrender-text-render.js";

function Text(options) {
    Displayable.call(this, options);
}

Text.prototype = {
    constructor: Text,
    type: "text",
    brush: function(ctx, prevStyle) {
        var style = this.style;
        if (this.__dirty) normalizeTextStyle(style, true);
        style.fill = style.stroke = style.shadowBlur = style.shadowColor = style.shadowOffsetX = style.shadowOffsetY = null;
        var text = style.text;
        if (text != null) text += "";
        if (needDrawText(text, style)) {
            this.setTransform(ctx);
            renderText(this, ctx, text, style, null, prevStyle);
            this.restoreTransform(ctx);
        } else {
            ctx.__attrCachedBy = ContextCachedBy.NONE;
        }
    },
    getBoundingRect: function() {
        var style = this.style;
        if (this.__dirty) normalizeTextStyle(style, true);
        if (!this._rect) {
            // 旧实现直接拼接原始 text；缺失值与 null 分别按 "undefined"/"null" 测量，不能先用可绘制性分支归一。
            var rect = getBoundingRect(style.text + "", style.font, style.textAlign, style.textVerticalAlign, style.textPadding, style.textLineHeight, style.rich);
            rect.x += style.x || 0;
            rect.y += style.y || 0;
            if (getStroke(style.textStroke, style.textStrokeWidth)) {
                var width = style.textStrokeWidth;
                rect.x -= width / 2;
                rect.y -= width / 2;
                rect.width += width;
                rect.height += width;
            }
            this._rect = rect;
        }
        return this._rect;
    }
};
util.inherits(Text, Displayable);
export default Text;
