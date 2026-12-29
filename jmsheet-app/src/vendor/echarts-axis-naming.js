// 原生坐标轴命名与关联节点查找工具：保留旧 createNameEach 回调形状及遍历顺序。
import * as util from "./zrender-util.js";
import { capitalFirst } from "./echarts-format.js";

const coordTypes = ["cartesian2d", "polar", "singleAxis"];

export function isCoordSupported(type) { return util.indexOf(coordTypes, type) >= 0; }

export function createNameEach(dims, suffixes) {
    var sourceDims = dims.slice();
    var capitals = util.map(sourceDims, capitalFirst);
    var sourceSuffixes = (suffixes || []).slice();
    var capitalSuffixes = util.map(sourceSuffixes, capitalFirst);
    return function(callback, context) {
        util.each(sourceDims, function(name, index) {
            var record = { name: name, capital: capitals[index] };
            for (var i = 0; i < sourceSuffixes.length; i++) record[sourceSuffixes[i]] = name + capitalSuffixes[i];
            callback.call(context, record);
        });
    };
}

export const eachAxisDim = createNameEach(
    ["x", "y", "z", "radius", "angle", "single"],
    ["axisIndex", "axis", "index", "id"]
);

export function createLinkedNodesFinder(iterateLinkedNodes, eachNode, getLinkedNodes) {
    return function(initialNodes) {
        var changed;
        var result = { nodes: [], records: {} };
        eachNode(function(node) { result.records[node.name] = {}; });
        if (!initialNodes) return result;
        add(initialNodes, result);
        do {
            changed = false;
            iterateLinkedNodes(visit);
        } while (changed);
        return result;

        function visit(node) {
            function isRecorded(candidate) { return util.indexOf(result.nodes, candidate) >= 0; }
            function hasRecordedLink(candidate, state) {
                var linked = false;
                eachNode(function(nodeInfo) {
                    util.each(getLinkedNodes(candidate, nodeInfo) || [], function(id) {
                        if (state.records[nodeInfo.name][id]) linked = true;
                    });
                });
                return linked;
            }
            if (!isRecorded(node) && hasRecordedLink(node, result)) {
                add(node, result);
                changed = true;
            }
        }
        function add(node, state) {
            state.nodes.push(node);
            eachNode(function(nodeInfo) {
                util.each(getLinkedNodes(node, nodeInfo) || [], function(id) {
                    state.records[nodeInfo.name][id] = true;
                });
            });
        }
    };
}
