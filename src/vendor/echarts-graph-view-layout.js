import { forceLayout } from './echarts-force-layout.js';
import { simpleLayout } from './echarts-graph-simple-layout.js';
import { circularLayout } from './echarts-graph-circular-layout.js';
import { linearMap } from './echarts-number-util.js';
import * as vector2 from './zrender-vector2.js';
import * as util from './zrender-util.js';
import { getCurvenessForEdge } from './echarts-graph-curveness.js';

// Graph view layout dispatcher for force, circular and simple layouts.
export default function layoutGraphViewSeries(ecModel) {
    ecModel.eachSeriesByType('graph', seriesModel => {
        if (!seriesModel.coordinateSystem || seriesModel.coordinateSystem.type === 'view') {
            if (seriesModel.get('layout') === 'force') {
                const preservedPoints = seriesModel.preservedPoints || {};
                const graph = seriesModel.getGraph();
                const nodes = graph.data;
                const edges = graph.edgeData;
                const forceModel = seriesModel.getModel('force');
                const initLayout = forceModel.get('initLayout');
                if (seriesModel.preservedPoints) {
                    nodes.each(index => {
                        const id = nodes.getId(index);
                        nodes.setItemLayout(index, preservedPoints[id] || [NaN, NaN]);
                    });
                } else if (initLayout && initLayout !== 'none') {
                    if (initLayout === 'circular') circularLayout(seriesModel, 'value');
                } else {
                    simpleLayout(seriesModel);
                }
                const nodeExtent = nodes.getDataExtent('value');
                const edgeExtent = edges.getDataExtent('value');
                let repulsion = forceModel.get('repulsion');
                let edgeLength = forceModel.get('edgeLength');
                if (!util.isArray(repulsion)) repulsion = [repulsion, repulsion];
                if (!util.isArray(edgeLength)) edgeLength = [edgeLength, edgeLength];
                edgeLength = [edgeLength[1], edgeLength[0]];
                const nodeItems = nodes.mapArray('value', (value, index) => {
                    const layout = nodes.getItemLayout(index);
                    let weight = linearMap(value, nodeExtent, repulsion);
                    if (isNaN(weight)) weight = (repulsion[0] + repulsion[1]) / 2;
                    return {
                        w: weight,
                        rep: weight,
                        fixed: nodes.getItemModel(index).get('fixed'),
                        p: !layout || isNaN(layout[0]) || isNaN(layout[1]) ? null : layout
                    };
                });
                const edgeItems = edges.mapArray('value', (value, index) => {
                    const edge = graph.getEdgeByIndex(index);
                    let distance = linearMap(value, edgeExtent, edgeLength);
                    if (isNaN(distance)) distance = (edgeLength[0] + edgeLength[1]) / 2;
                    const edgeModel = edge.getModel();
                    const curveness = util.retrieve3(edgeModel.get('lineStyle.curveness'), -getCurvenessForEdge(edge, seriesModel, index, true), 0);
                    return {
                        n1: nodeItems[edge.node1.dataIndex],
                        n2: nodeItems[edge.node2.dataIndex],
                        d: distance,
                        curveness,
                        ignoreForceLayout: edgeModel.get('ignoreForceLayout')
                    };
                });
                const rect = seriesModel.coordinateSystem.getBoundingRect();
                const force = forceLayout(nodeItems, edgeItems, {
                    rect,
                    gravity: forceModel.get('gravity'),
                    friction: forceModel.get('friction')
                });
                const originalStep = force.step;
                force.step = function step(progressCallback) {
                    for (let i = 0, count = nodeItems.length; i < count; i++) {
                        if (nodeItems[i].fixed) vector2.copy(nodeItems[i].p, graph.getNodeByIndex(i).getLayout());
                    }
                    originalStep((currentNodes, currentEdges, stepResult) => {
                        for (let i = 0, count = currentNodes.length; i < count; i++) {
                            if (!currentNodes[i].fixed) graph.getNodeByIndex(i).setLayout(currentNodes[i].p);
                            preservedPoints[nodes.getId(i)] = currentNodes[i].p;
                        }
                        for (let i = 0, count = currentEdges.length; i < count; i++) {
                            const currentEdge = currentEdges[i];
                            const edge = graph.getEdgeByIndex(i);
                            const sourcePoint = currentEdge.n1.p;
                            const targetPoint = currentEdge.n2.p;
                            let edgeLayout = edge.getLayout();
                            edgeLayout = edgeLayout ? edgeLayout.slice() : [];
                            edgeLayout[0] = edgeLayout[0] || [];
                            edgeLayout[1] = edgeLayout[1] || [];
                            vector2.copy(edgeLayout[0], sourcePoint);
                            vector2.copy(edgeLayout[1], targetPoint);
                            if (+currentEdge.curveness) {
                                edgeLayout[2] = [
                                    (sourcePoint[0] + targetPoint[0]) / 2 - (sourcePoint[1] - targetPoint[1]) * currentEdge.curveness,
                                    (sourcePoint[1] + targetPoint[1]) / 2 - (targetPoint[0] - sourcePoint[0]) * currentEdge.curveness
                                ];
                            }
                            edge.setLayout(edgeLayout);
                        }
                        if (progressCallback) progressCallback(stepResult);
                    });
                };
                seriesModel.forceLayout = force;
                seriesModel.preservedPoints = preservedPoints;
                force.step();
            } else {
                seriesModel.forceLayout = null;
            }
        }
    });
}
