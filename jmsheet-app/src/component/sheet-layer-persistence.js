/**
 * 工作表图层持久化与文件上传动作。
 * 单元格媒体图层统一在此创建，导出图像绘制与附件上传保持旧工作表的异步协议。
 */
import { uploadFile } from '../core/app-utils.js';
import { IMPORT_EXCEL_PATH } from '../config/endpoints.js';
import WindowLayer from './window-layer.js';
import CellImageLayer from './cell-image-layer.js';
import Base64ImageLayer from './base64-image-layer.js';
import QRCodeLayer from './qrcode-layer.js';
import BarcodeLayer from './barcode-layer.js';
import { getUploadImageUrl, mountImageFromSelection } from './sheet-layer-loader.js';

/**
 * 根据单元格显示类型创建对应图层实例并挂到单元格层容器。
 * @param {object} cell 单元格数据，包含坐标、尺寸、显示类型及图层配置。
 * @returns {void}
 */
export function createCellLayer(cell) {
  if (cell.text && String(cell.text).trim().length !== 0 && (!cell.rendered || !this.table.cellLayerRendered(cell.rendered))) {
    console.log('cell.rendered addCellLayer', cell.rendered);
    const left = cell.left;
    const top = cell.top;
    const row = cell.ri;
    const column = cell.ci;
    const width = cell.width;
    const height = cell.height;
    const content = cell.text;
    const layerConfig = this.data.getCellLayerConfig(cell.config);
    let layer;
    if (cell.display === 'richText') {
      const settings = this.data.settings;
      layer = new WindowLayer({
        src: content,
        domain: settings.domain,
        viewLocalImage: settings.viewLocalImage,
        top, left, width: `${width}`, height: `${height}`,
        cell, ri: row, ci: column, sheet: this,
      }).initRCPosition(row, column);
    } else if (cell.display === 'img') {
      const settings = this.data.settings;
      layer = new CellImageLayer({
        src: content, domain: settings.domain, viewLocalImage: settings.viewLocalImage,
        top, left, width: `${width}`, height: `${height}`,
        cell: this.data.rows.getCell(row, column),
      }).initRCPosition(row, column);
    } else if (cell.display === 'base64Img') {
      const settings = this.data.settings;
      layer = new Base64ImageLayer({
        src: content, domain: settings.domain, viewLocalImage: settings.viewLocalImage,
        top, left, width: `${width}`, height: `${height}`,
        cell: this.data.rows.getCell(row, column),
      }).initRCPosition(row, column);
    } else if (cell.display === 'qrcode') {
      const squareSize = width > height ? height : width;
      const qrConfig = Object.assign({ height: squareSize, width: squareSize }, layerConfig, { text: content });
      layer = new QRCodeLayer({
        top, left, width: qrConfig.width, height: qrConfig.height, jsonString: JSON.stringify(qrConfig),
      }, this.data.settings.win).initRCPosition(row, column);
      layer.changePostionTop();
    } else if (cell.display === 'barcode') {
      const barcodeConfig = Object.assign({ height, displayValue: false }, layerConfig, { barcodeContent: content });
      layer = new BarcodeLayer({
        top, left, width, height, jsonString: JSON.stringify(barcodeConfig),
      }).initRCPosition(row, column);
    }
    // 未识别的 display 保留旧行为：layer 仍为空，随后在 fixedLayer 处暴露同一异常。
    layer.fixedLayer();
    layer.disable();
    layer.addClass('cell-layer');
    this.overlayerCEl.child(layer.el);
    this.cellProp(row, column, { rendered: layer.getLayerId() }, false);
    this.table.addCellLayer(layer);
  }
}

/**
 * 在延迟 100 毫秒后把所有非背景图层绘制到目标画布。
 * @param {HTMLCanvasElement} canvas 导出目标画布。
 * @returns {Promise<void>} 所有图层绘制任务完成后兑现。
 */
export function drawLayersToCanvas(canvas) {
  return new Promise((resolve) => {
    const sheet = this;
    const layers = [
      ...sheet.layerList,
      ...sheet.table.cellLayerList,
    ];
    const tasks = [];
    setTimeout(() => {
      if (layers && layers.length > 0) {
        const context = canvas.getContext('2d');
        const pixelRatio = window.devicePixelRatio || 1;
        for (const layer of layers) {
          // 背景图层由画布自身的背景处理，其余图层按相同像素比提交异步绘制任务。
          if (layer.isBackend !== true) {
            tasks.push(layer.drawImage(context, pixelRatio, 0, '', sheet.data.settings.downLoadImage, { newLeft: -1, newTop: -1 }));
          }
        }
      }
      if (tasks.length === 0) resolve();
      else Promise.all(tasks).then(() => resolve());
    }, 100);
  });
}

/**
 * 汇总图片、图表、条码和二维码图层的可序列化数据及背景信息。
 * @returns {Promise<object>} 包含 background、imgList、chartList、barcodeList、qrcodeList 的导出对象。
 */
export function collectSheetExportData() {
  return new Promise((resolve) => {
    const sheet = this;
    const imgList = [];
    const chartList = [];
    const barcodeList = [];
    const qrcodeList = [];
    for (const layer of sheet.layerList) {
      const layerData = layer.getJsonData();
      if (layerData !== false) {
        const layerType = layer.getLayerType();
        if (layerType === 'img') imgList.push(layerData);
        else if (layerType === 'chart') chartList.push(layerData);
        else if (layerType === 'barcode') barcodeList.push(layerData);
        else if (layerType === 'qrcode') qrcodeList.push(layerData);
      }
    }
    resolve({
      background: sheet.background.getInfo(),
      imgList,
      chartList,
      barcodeList,
      qrcodeList,
    });
  });
}

/**
 * 上传用户选择的图片，成功后挂到当前选区并重置文件输入。
 * @param {File} file 图片文件。
 * @returns {void}
 */
export function uploadInsertedImage(file) {
  const sheet = this;
  const uploadUrl = getUploadImageUrl(sheet);
  uploadFile(file, uploadUrl).then((response) => {
    mountImageFromSelection(sheet, { src: response.message });
    sheet.toolbar.InsertImgEl.img.el.value = '';
  }).catch((error) => {
    sheet.custTip(error);
  });
}

/**
 * 上传 Excel 文件并交给宿主的导入回调处理。
 * @param {File} file 已通过扩展类型检查的 Excel 文件。
 * @returns {void}
 */
export function uploadExcelFile(file) {
  const sheet = this;
  const settings = sheet.data.settings;
  const domain = settings.domain;
  let uploadPath = settings.uploadExcelUrl;
  if (!uploadPath) uploadPath = IMPORT_EXCEL_PATH;
  uploadFile(file, domain + uploadPath).then((response) => {
    sheet.onUploadExcel(response);
  }).catch((error) => {
    sheet.custTip(error);
  });
}
