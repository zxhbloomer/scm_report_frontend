import { each } from './zrender-util.js';
import { getLayoutRect } from './echarts-layout.js';

// Chooses the alignment side for a visualMap item from its option and viewport.
export function getItemAlign(controllerModel, view, boxLayout) {
    const option = controllerModel.option;
    const align = option.align;
    if (align != null && align !== 'auto') return align;
    const viewport = { width: view.getWidth(), height: view.getHeight() };
    const axisIndex = option.orient === 'horizontal' ? 1 : 0;
    const dimensions = [['left', 'right', 'width'], ['top', 'bottom', 'height']];
    const mainDimensions = dimensions[axisIndex];
    const defaults = [0, null, 10];
    const layoutOption = {};
    for (let i = 0; i < 3; i++) {
        layoutOption[dimensions[1 - axisIndex][i]] = defaults[i];
        layoutOption[mainDimensions[i]] = i === 2 ? boxLayout[0] : option[mainDimensions[i]];
    }
    const position = [['x', 'width', 3], ['y', 'height', 0]][axisIndex];
    const rect = getLayoutRect(layoutOption, viewport, option.padding);
    return mainDimensions[(rect.margin[position[2]] || 0) + rect[position[0]] + 0.5 * rect[position[1]] < 0.5 * viewport[position[1]] ? 0 : 1];
}

export function makeHighDownBatch(batch, controllerModel) {
    each(batch || [], item => {
        if (item.dataIndex != null) {
            item.dataIndexInside = item.dataIndex;
            item.dataIndex = null;
        }
        item.highlightKey = 'visualMap' + (controllerModel ? controllerModel.componentIndex : '');
    });
    return batch;
}
