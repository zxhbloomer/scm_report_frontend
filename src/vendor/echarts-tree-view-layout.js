import { eachAfter, eachBefore } from './echarts-tree-traversal.js';
import { init, firstWalk, secondWalk, separation, radialCoordinate, getViewRect } from './echarts-tree-layout-helper.js';

function layoutTree(seriesModel, api) {
    const viewRect = getViewRect(seriesModel, api);
    seriesModel.layoutInfo = viewRect;
    const layout = seriesModel.get('layout');
    let extentX = 0;
    let extentY = 0;
    let separationFn = null;
    if (layout === 'radial') {
        extentX = 2 * Math.PI;
        extentY = Math.min(viewRect.height, viewRect.width) / 2;
        separationFn = separation((nodeA, nodeB) => (nodeA.parentNode === nodeB.parentNode ? 1 : 2) / nodeA.depth);
    } else {
        extentX = viewRect.width;
        extentY = viewRect.height;
        separationFn = separation();
    }
    const root = seriesModel.getData().tree.root;
    const firstChild = root.children[0];
    if (!firstChild) return;
    init(root);
    eachAfter(firstChild, firstWalk, separationFn);
    root.hierNode.modifier = -firstChild.hierNode.prelim;
    eachBefore(firstChild, secondWalk);
    let left = firstChild;
    let right = firstChild;
    let deepest = firstChild;
    eachBefore(firstChild, node => {
        const x = node.getLayout().x;
        if (x < left.getLayout().x) left = node;
        if (x > right.getLayout().x) right = node;
        if (node.depth > deepest.depth) deepest = node;
    });
    const halfGap = left === right ? 1 : separationFn(left, right) / 2;
    const offset = halfGap - left.getLayout().x;
    let x;
    let y;
    if (layout === 'radial') {
        const radiusScale = extentX / (right.getLayout().x + halfGap + offset);
        const depthScale = extentY / (deepest.depth - 1 || 1);
        eachBefore(firstChild, node => {
            x = (node.getLayout().x + offset) * radiusScale;
            y = (node.depth - 1) * depthScale;
            const point = radialCoordinate(x, y);
            node.setLayout({ x: point.x, y: point.y, rawX: x, rawY: y }, true);
        });
    } else {
        const direction = seriesModel.getOrient();
        if (direction === 'RL' || direction === 'LR') {
            const yScale = extentY / (right.getLayout().x + halfGap + offset);
            const xScale = extentX / (deepest.depth - 1 || 1);
            eachBefore(firstChild, node => {
                y = (node.getLayout().x + offset) * yScale;
                x = direction === 'LR' ? (node.depth - 1) * xScale : extentX - (node.depth - 1) * xScale;
                node.setLayout({ x, y }, true);
            });
        } else if (direction === 'TB' || direction === 'BT') {
            const xScale = extentX / (right.getLayout().x + halfGap + offset);
            const yScale = extentY / (deepest.depth - 1 || 1);
            eachBefore(firstChild, node => {
                x = (node.getLayout().x + offset) * xScale;
                y = direction === 'TB' ? (node.depth - 1) * yScale : extentY - (node.depth - 1) * yScale;
                node.setLayout({ x, y }, true);
            });
        }
    }
}

export default function layoutTreeViews(ecModel, api) {
    ecModel.eachSeriesByType('tree', seriesModel => layoutTree(seriesModel, api));
}
