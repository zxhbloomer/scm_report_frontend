// 原生复合路径：沿用旧 Path.extend 的脏标记传播、缩放和批量构建契约。
import Path from "./zrender-path.js";

const CompoundPath = Path.extend({
    type: "compound",
    shape: { paths: null },
    _updatePathDirty: function() {
        var dirtyPath = this.__dirtyPath;
        var paths = this.shape.paths;
        for (var i = 0; i < paths.length; i++) dirtyPath = dirtyPath || paths[i].__dirtyPath;
        this.__dirtyPath = dirtyPath;
        this.__dirty = this.__dirty || dirtyPath;
    },
    beforeBrush: function() {
        this._updatePathDirty();
        var paths = this.shape.paths || [];
        var scale = this.getGlobalScale();
        for (var i = 0; i < paths.length; i++) {
            var path = paths[i];
            if (!path.path) path.createPathProxy();
            path.path.setScale(scale[0], scale[1], path.segmentIgnoreThreshold);
        }
    },
    buildPath: function(ctx, shape) {
        var paths = shape.paths || [];
        for (var i = 0; i < paths.length; i++) paths[i].buildPath(ctx, paths[i].shape, true);
    },
    afterBrush: function() {
        var paths = this.shape.paths || [];
        for (var i = 0; i < paths.length; i++) paths[i].__dirtyPath = false;
    },
    getBoundingRect: function() {
        this._updatePathDirty();
        return Path.prototype.getBoundingRect.call(this);
    }
});
export default CompoundPath;
