/**
 * 工作表鼠标按下动作。
 * 负责图层命中提示、选区定位、填充柄与拖拽框选、自动筛选弹窗以及设计器联动。
 */
import { JM_SHEET_ID } from '../config/endpoints.js';
import { mouseMoveUp } from './event.js';
import { showSheetToast } from './sheet-toast.js';
import {
  applyCellSelection,
  enableTableCellInput,
} from './sheet-pointer-actions.js';
import {
  applyPaintFormat,
  isPointInLayerRect,
} from './sheet-range-actions.js';
import {
  scrollHorizNearViewportEdge,
  selectLayerForCellRendering,
} from './sheet-interaction-actions.js';

/**
 * 处理工作表表格区域的鼠标按下，并注册随后的框选拖动与释放回调。
 * @param {MouseEvent} event 表格区域收到的鼠标按下事件，坐标使用工作表本地 offsetX/offsetY。
 * @returns {void|undefined} 点击自动筛选下拉角标时在弹出面板后提前返回。
 */
export function handleSheetPointerDown(event) {
  const sheet = this;
  const selector = sheet.selector;
  const sheetData = sheet.data;
  const sheetTable = sheet.table;
  const sortFilter = sheet.sortFilter;
  enableTableCellInput.call(sheet);
  const offsetX = event.offsetX;
  let offsetY = event.offsetY;
  if (sheet.layerList && sheet.layerList.length > 0) {
    const pointer = { x: offsetX, y: offsetY };
    for (const layer of sheet.layerList) {
      const layerRect = layer.getLayerRect();
      const layerPosition = sheetData.getRCPosition(layerRect.row, layerRect.col);
      Object.assign(layerPosition, { width: layerRect.width, height: layerRect.height });
      if (layer.isBackend) sheet.insideLayerItem = layer;
      if (layer.isBackendImg) sheet.insideLayerImg = layer;
      if (isPointInLayerRect(layerPosition, pointer) === true) {
        console.log('在内部');
        if (!layer.commonBackend) layer.showContainer();
      }
    }
  }
  console.log('鼠标点击事件,offsetX=' + offsetX + ',offsetY=' + offsetY);
  const isCorner = event.target.className === `${JM_SHEET_ID}-selector-corner`;
  // 只读模式在表格顶部存在查看提示区域，点击坐标整体下移 25 像素。
  if (sheetData.settings.readOnly === true) offsetY += 25;
  const cellRect = sheetData.getCellRectByXY(offsetX, offsetY);
  const left = cellRect.left;
  const top = cellRect.top;
  const width = cellRect.width;
  const height = cellRect.height;
  selector.setCellRect(cellRect);
  let row = cellRect.ri;
  let column = cellRect.ci;
  const cell = sheetData.getCell(row, column);
  console.log('ri:' + row + ',ci:' + column, cellRect);
  sheet.vmTextEditor?.handleHitTarget(row, column);
  sheet.fillFormView?.vmViewInstance.handleHitTarget(row, column);
  setTimeout(() => {
    sheet.onSettingEvent('clickcell', Object.assign({}, sheetData.getCell(row, column), {
      ri: row, ci: column, width, height,
    }));
  }, 50);
  sheet.clickCell = { ri: row, ci: column };
  const autoFilter = sheetData.autoFilter;
  if (autoFilter.includes(row, column) && left + width - 20 < offsetX && top + height - 20 < offsetY) {
    const filterItems = autoFilter.items(column, (sourceRow, sourceColumn) => (
      sheetData.rows.getCell(sourceRow, sourceColumn)
    ));
    sortFilter.set(column, filterItems, autoFilter.getFilter(column), autoFilter.getSort(column));
    sortFilter.setOffset({ left, top: top + height + 2 });
    return;
  }
  if (!event.shiftKey) {
    if (isCorner) selector.showAutofill(row, column);
    else applyCellSelection.call(sheet, false, row, column);
    mouseMoveUp(window, (moveEvent) => {
      const nextRect = sheetData.getCellRectByXY(moveEvent.offsetX, moveEvent.offsetY);
      row = nextRect.ri;
      column = nextRect.ci;
      if (isCorner) selector.showAutofill(row, column);
      else if (moveEvent.buttons !== 1 || moveEvent.shiftKey) {
        // 按键状态变化时不扩展选区。
      } else {
        applyCellSelection.call(sheet, true, row, column, true, true);
      }
      scrollHorizNearViewportEdge.call(sheet, moveEvent);
    }, () => {
      // 松开鼠标时提交填充柄自动填充，并结束拖动预览、执行填充格式粘贴。
      if (isCorner && sheetData.autofill(selector.arange, 'all', (message) => showSheetToast('Tip', message))) {
        sheetTable.render();
      }
      selector.hideAutofill();
      applyPaintFormat.call(sheet);
    });
  }
  if (!isCorner && event.buttons === 1 && !event.shiftKey) {
    applyCellSelection.call(sheet, true, row, column);
  }
  if (cell && ['qrcode', 'img', 'barcode'].includes(cell.display)) {
    selectLayerForCellRendering.call(sheet, cell);
  }
  if (sheet.layerList && sheet.layerList.length > 0) {
    sheet.layerList.forEach((layer) => layer.el?.removeClass('active'));
  }
  sheet.fillFormDesign?.clickCell({ cell, ri: row, ci: column });
}
