import View from './zrender-view.js';
import { getLayoutRect } from './echarts-layout.js';
import { fromPoints } from './zrender-path-projection-bounds.js';
export default function layoutGraphViews(ecModel, api) {
  const views = [];
  ecModel.eachSeriesByType('graph', seriesModel => {
    const coordinateSystem = seriesModel.get('coordinateSystem');
    if (!coordinateSystem || coordinateSystem === 'view') {
      const data = seriesModel.getData();
      const points = data.mapArray(index => {
        const itemModel = data.getItemModel(index);
        return [+itemModel.get('x'), +itemModel.get('y')];
      });
      let min = [];
      let max = [];
      fromPoints(points, min, max);
      if (max[0] - min[0] === 0) {
        max[0] += 1;
        min[0] -= 1;
      }
      if (max[1] - min[1] === 0) {
        max[1] += 1;
        min[1] -= 1;
      }
      const aspect = (max[0] - min[0]) / (max[1] - min[1]);
      const boxLayout = seriesModel.getBoxLayoutParams();
      boxLayout.aspect = aspect;
      const rect = getLayoutRect(boxLayout, {
        width: api.getWidth(),
        height: api.getHeight()
      });
      if (isNaN(aspect)) {
        min = [rect.x, rect.y];
        max = [rect.x + rect.width, rect.y + rect.height];
      }
      const width = max[0] - min[0];
      const height = max[1] - min[1];
      const view = seriesModel.coordinateSystem = new View();
      view.zoomLimit = seriesModel.get('scaleLimit');
      view.setBoundingRect(min[0], min[1], width, height);
      view.setViewRect(rect.x, rect.y, rect.width, rect.height);
      view.setCenter(seriesModel.get('center'));
      view.setZoom(seriesModel.get('zoom'));
      views.push(view);
    }
  });
  return views;
}