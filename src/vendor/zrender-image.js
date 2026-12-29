// 原生图像图元：保留旧 Image 的源图尺寸、裁剪绘制与边界缓存契约。
import Displayable from "./zrender-displayable.js";
import BoundingRect from "./zrender-bounding-rect.js";
import * as util from "./zrender-util.js";
import { createOrUpdateImage, isImageReady } from "./zrender-image-cache.js";

function Image(options) {
    Displayable.call(this, options);
}

Image.prototype = {
    constructor: Image,
    type: "image",
    brush: function(ctx, prevStyle) {
        var style = this.style;
        var image = style.image;
        style.bind(ctx, this, prevStyle);
        var imageEl = this._image = createOrUpdateImage(image, this._image, this, this.onload);
        if (imageEl && isImageReady(imageEl)) {
            var x = style.x || 0;
            var y = style.y || 0;
            var width = style.width;
            var height = style.height;
            var aspect = imageEl.width / imageEl.height;
            if (width == null && height != null) width = height * aspect;
            else if (height == null && width != null) height = width / aspect;
            else if (width == null && height == null) { width = imageEl.width; height = imageEl.height; }
            this.setTransform(ctx);
            if (style.sWidth && style.sHeight) {
                var sx = style.sx || 0;
                var sy = style.sy || 0;
                ctx.drawImage(imageEl, sx, sy, style.sWidth, style.sHeight, x, y, width, height);
            } else if (style.sx && style.sy) {
                var cropX = style.sx;
                var cropY = style.sy;
                var cropWidth = width - cropX;
                var cropHeight = height - cropY;
                ctx.drawImage(imageEl, cropX, cropY, cropWidth, cropHeight, x, y, width, height);
            } else {
                ctx.drawImage(imageEl, x, y, width, height);
            }
            if (style.text != null) {
                this.restoreTransform(ctx);
                this.drawRectText(ctx, this.getBoundingRect());
            }
        }
    },
    getBoundingRect: function() {
        var style = this.style;
        if (!this._rect) this._rect = new BoundingRect(style.x || 0, style.y || 0, style.width || 0, style.height || 0);
        return this._rect;
    }
};
util.inherits(Image, Displayable);
export default Image;
