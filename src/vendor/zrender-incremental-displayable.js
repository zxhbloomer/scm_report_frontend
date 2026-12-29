// 原生增量显示容器：保留待更新、临时批次与增量绘制的旧语义。
import Displayable from "./zrender-displayable.js";
import BoundingRect from "./zrender-bounding-rect.js";
import * as util from "./zrender-util.js";

function IncrementalDisplayable(options) {
    Displayable.call(this, options);
    this._displayables = [];
    this._temporaryDisplayables = [];
    this._cursor = 0;
    this.notClear = true;
}

IncrementalDisplayable.prototype.incremental = true;
IncrementalDisplayable.prototype.clearDisplaybles = function() {
    this._displayables = [];
    this._temporaryDisplayables = [];
    this._cursor = 0;
    this.dirty();
    this.notClear = false;
};
IncrementalDisplayable.prototype.addDisplayable = function(displayable, temporary) {
    if (temporary) this._temporaryDisplayables.push(displayable);
    else this._displayables.push(displayable);
    this.dirty();
};
IncrementalDisplayable.prototype.addDisplayables = function(displayables, temporary) {
    temporary = temporary || false;
    for (var i = 0; i < displayables.length; i++) this.addDisplayable(displayables[i], temporary);
};
IncrementalDisplayable.prototype.eachPendingDisplayable = function(callback) {
    var i;
    for (i = this._cursor; i < this._displayables.length; i++) {
        if (callback) callback(this._displayables[i]);
    }
    for (i = 0; i < this._temporaryDisplayables.length; i++) {
        if (callback) callback(this._temporaryDisplayables[i]);
    }
};
IncrementalDisplayable.prototype.update = function() {
    this.updateTransform();
    var i, displayable;
    for (i = this._cursor; i < this._displayables.length; i++) {
        displayable = this._displayables[i];
        displayable.parent = this;
        displayable.update();
        displayable.parent = null;
    }
    for (i = 0; i < this._temporaryDisplayables.length; i++) {
        displayable = this._temporaryDisplayables[i];
        displayable.parent = this;
        displayable.update();
        displayable.parent = null;
    }
};
IncrementalDisplayable.prototype.brush = function(ctx, prevStyle) {
    var i, displayable;
    for (i = this._cursor; i < this._displayables.length; i++) {
        displayable = this._displayables[i];
        if (displayable.beforeBrush) displayable.beforeBrush(ctx);
        displayable.brush(ctx, i === this._cursor ? null : this._displayables[i - 1]);
        if (displayable.afterBrush) displayable.afterBrush(ctx);
    }
    this._cursor = i;
    for (i = 0; i < this._temporaryDisplayables.length; i++) {
        displayable = this._temporaryDisplayables[i];
        if (displayable.beforeBrush) displayable.beforeBrush(ctx);
        displayable.brush(ctx, i === 0 ? null : this._temporaryDisplayables[i - 1]);
        if (displayable.afterBrush) displayable.afterBrush(ctx);
    }
    this._temporaryDisplayables = [];
    this.notClear = true;
};
var tmpTransform = [];
IncrementalDisplayable.prototype.getBoundingRect = function() {
    if (!this._rect) {
        var rect = new BoundingRect(Infinity, Infinity, -Infinity, -Infinity);
        for (var i = 0; i < this._displayables.length; i++) {
            var displayable = this._displayables[i];
            var childRect = displayable.getBoundingRect().clone();
            if (displayable.needLocalTransform()) childRect.applyTransform(displayable.getLocalTransform(tmpTransform));
            rect.union(childRect);
        }
        this._rect = rect;
    }
    return this._rect;
};
IncrementalDisplayable.prototype.contain = function(x, y) {
    var local = this.transformCoordToLocal(x, y);
    if (this.getBoundingRect().contain(local[0], local[1])) {
        for (var i = 0; i < this._displayables.length; i++) {
            if (this._displayables[i].contain(x, y)) return true;
        }
    }
    return false;
};
util.inherits(IncrementalDisplayable, Displayable);
export default IncrementalDisplayable;
