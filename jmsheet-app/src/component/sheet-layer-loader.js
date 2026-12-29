/**
 * 工作表图层装载与选区联动。
 *
 * 本模块把报表中的图片、图表、条码、二维码描述挂到工作表，并统一处理图层选中、
 * 套打、虚拟单元格清理和工具栏回调。函数接收工作表宿主 `sheet`，不会创建新的全局
 * 状态；延后回调沿用旧工作表的异步执行顺序。
 */
import ImageLayer from './image-layer.js';
import BarcodeLayer from './barcode-layer.js';
import QRCodeLayer from './qrcode-layer.js';
import ChartLayer from './chart-layer.js';
import { UPLOAD_PATH } from '../config/endpoints.js';

/**
 * 取得图片上传服务地址。
 *
 * @param {object} sheet 当前工作表宿主。
 * @returns {string} 业务域与自定义（或默认）上传路径拼接的地址。
 */
export function getUploadImageUrl(sheet) {
    const settings = sheet.data.settings;
    let uploadUrl = settings.uploadUrl || UPLOAD_PATH;
    return settings.domain + uploadUrl;
}

/**
 * 在当前选区单元格位置新建可编辑图片图层。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {{src:string}} imageOptions 上传成功后返回的图片描述。
 * @returns {ImageLayer} 已进入非固定编辑状态并登记的图片图层。
 */
export function mountImageFromSelection(sheet, imageOptions) {
    const { left, top, ri, ci } = sheet.selector.cellRect;
    const { domain, viewLocalImage } = sheet.data.settings;
    const layer = new ImageLayer({
        src: imageOptions.src,
        domain: domain,
        viewLocalImage: viewLocalImage,
        top: top,
        left: left,
        toolbar: sheet.toolbar
    }).initRCPosition(ri, ci);
    layer.focusLayer();
    registerLayer(sheet, layer, false);
    return layer;
}

/**
 * 根据报表图片描述恢复图片图层。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {object} image 报表图片数据，使用行列、尺寸、虚拟范围及套打字段。
 * @returns {void}
 */
export function loadImageLayer(sheet, image) {
    const { domain, viewLocalImage } = sheet.data.settings;
    console.log('图片参数', image);
    console.log('this.datathis.datathis.data', sheet.data);
    const { top, left } = sheet.data.getRCPosition(image.row, image.col);
    const layer = new ImageLayer({
        domain: domain,
        viewLocalImage: viewLocalImage,
        src: image.src,
        top: top,
        left: left,
        width: image.width,
        height: image.height,
        isBackend: image.isBackend,
        isBackendImg: image.isBackendImg,
        commonBackend: image.commonBackend,
        toolbar: sheet.toolbar
    }).initRCPosition(image.row, image.col);
    layer.toggleFocus(false);
    if (image.virtualCellRange) {
        layer.setVirtualCellRange(image.virtualCellRange);
    }
    if (image.layer_id) {
        layer.setId(image.layer_id);
    }
    if (image.offsetX || image.offsetY) {
        layer.updateOffset(image.offsetX, image.offsetY);
    }
    registerLayer(sheet, layer, true);
    if (image.colspan || image.rowspan) {
        layer.resetLayerSize(image.rowspan, image.colspan);
    }
}

/**
 * 恢复条码图层并登记到工作表右侧图层列表。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {object} barcodeData 条码配置，含行列、尺寸、配置串和图层标识。
 * @returns {void}
 */
export function loadBarcodeLayer(sheet, barcodeData) {
    console.log('barcode参数', barcodeData);
    const { top, left } = sheet.data.getRCPosition(barcodeData.row, barcodeData.col);
    const layer = new BarcodeLayer({
        id: barcodeData.layer_id,
        jsonString: barcodeData.jsonString,
        top: top,
        left: left,
        width: barcodeData.width,
        height: barcodeData.height
    }).initRCPosition(barcodeData.row, barcodeData.col);
    layer.toggleFocus(false);
    if (barcodeData.virtualCellRange) {
        layer.setVirtualCellRange(barcodeData.virtualCellRange);
    }
    // 旧实现要求横纵偏移同时存在才恢复，单边偏移保持默认位置。
    if (barcodeData.offsetX && barcodeData.offsetY) {
        layer.updateOffset(barcodeData.offsetX, barcodeData.offsetY);
    }
    registerLayer(sheet, layer, true);
    if (barcodeData.colspan || barcodeData.rowspan) {
        layer.resetLayerSize(barcodeData.rowspan, barcodeData.colspan);
    }
}

/**
 * 恢复二维码图层并登记到工作表右侧图层列表。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {object} qrcodeData 二维码配置，含行列、尺寸、配置串和图层标识。
 * @returns {void}
 */
export function loadQRCodeLayer(sheet, qrcodeData) {
    console.log('qrcode参数', qrcodeData);
    const { top, left } = sheet.data.getRCPosition(qrcodeData.row, qrcodeData.col);
    const layer = new QRCodeLayer({
        id: qrcodeData.layer_id,
        jsonString: qrcodeData.jsonString,
        top: top,
        left: left,
        width: qrcodeData.width,
        height: qrcodeData.height
    }).initRCPosition(qrcodeData.row, qrcodeData.col);
    layer.toggleFocus(false);
    if (qrcodeData.virtualCellRange) {
        layer.setVirtualCellRange(qrcodeData.virtualCellRange);
    }
    // 旧实现要求横纵偏移同时存在才恢复，单边偏移保持默认位置。
    if (qrcodeData.offsetX && qrcodeData.offsetY) {
        layer.updateOffset(qrcodeData.offsetX, qrcodeData.offsetY);
    }
    registerLayer(sheet, layer, true);
    if (qrcodeData.colspan || qrcodeData.rowspan) {
        layer.resetLayerSize(qrcodeData.rowspan, qrcodeData.colspan);
    }
}

/**
 * 在当前选区新建图表；远端配置完成后再登记并回调图表选项。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {object} chartOption 图表类型及初始配置。
 * @param {string|undefined} configUrl 远端图表配置地址。
 * @param {function(object):void|undefined} onCreated 图表初始化完成的回调。
 * @returns {void}
 */
export function createChartAtSelection(sheet, chartOption, configUrl, onCreated) {
    const { left, top, ri, ci } = sheet.selector.cellRect;
    const layer = new ChartLayer({ top: top, left: left })
        .initRCPosition(ri, ci)
        .setDomain(sheet.data.settings.domain);
    layer.focusLayer();
    selectLayerById(sheet, layer.id);
    layer.initOption(chartOption, configUrl).then(function handleChartReady() {
        registerLayer(sheet, layer, false);
        if (onCreated) {
            onCreated(layer.getChartOptions());
        }
        layer.resize();
        layer.resetLayerSize();
    }).catch(function showChartError(error) {
        sheet.custTip(error);
    });
}

/**
 * 恢复已保存图表，包括只读预览下的配置容器与点击转发。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {object} chartData 图表保存数据，含行列、尺寸、JSON 配置和 URL 等。
 * @returns {void}
 */
export function loadChartLayer(sheet, chartData) {
    const readOnly = sheet.data.settings.readOnly;
    const { top, left } = sheet.data.getRCPosition(chartData.row, chartData.col);
    const layer = new ChartLayer({
        top: top,
        left: left,
        width: chartData.width,
        height: chartData.height,
        readOnly: readOnly
    })
        .setDomain(sheet.data.settings.domain)
        .setBackgroud(chartData.backgroud)
        .initChart(JSON.parse(chartData.config), chartData.url)
        .initRCPosition(chartData.row, chartData.col)
        .setChartExtData(chartData.extData);
    layer.toggleFocus(false);
    registerLayer(sheet, layer, true);
    layer.resize();
    if (chartData.virtualCellRange) {
        layer.setVirtualCellRange(chartData.virtualCellRange);
    }
    if (chartData.layer_id) {
        layer.setId(chartData.layer_id);
    }
    if (chartData.offsetX && chartData.offsetY) {
        layer.updateOffset(chartData.offsetX, chartData.offsetY);
    }
    if (chartData.colspan || chartData.rowspan) {
        layer.resetLayerSize(chartData.rowspan, chartData.colspan);
    }
    if (readOnly) {
        layer.showContainer();
        layer.addClickEvent(function forwardChartClick(clickEvent) {
            sheet.onClickChart(clickEvent);
        });
    }
}

/**
 * 登记图层并把工具栏命令、固定/编辑切换和尺寸位置变化接到工作表。
 *
 * @param {object} sheet 当前工作表宿主，提供图层容器、数据模型和事件处理器。
 * @param {object} layer 已创建的图层实例。
 * @param {boolean} fixed 是否以固定图层方式登记。
 * @returns {void}
 */
export function registerLayer(sheet, layer, fixed) {
    if (sheet.data.settings.showToolbar === false) {
        layer.disable();
    }
    layer.change = function handleLayerCommand(command, payload) {
        if (command === 'fixed') {
            sheet.overlayerCEl.child(layer.el);
        } else if (command === 'active') {
            sheet.el.child(layer.el);
        } else if (command === 'selected') {
            selectLayerById(sheet, payload);
        } else if (command === 'delete') {
            removeLayerById(sheet, payload);
        } else if (command === 'backgroud') {
            applyLayerBackground(sheet, payload);
        } else if (command === 'backend') {
            if (sheet.data.printConfig.isBackend == 1) {
                sheet.custTip('已存在套打图,不可重复设置');
            } else {
                sheet.overlayerCEl.child(layer.el);
                setBackendPrintMode(sheet, true);
                payload();
            }
        } else if (command === 'updateImage') {
            const uploadUrl = getUploadImageUrl(sheet);
            layer.updateImage(uploadUrl);
        }
    };
    layer.moveChange = function handleLayerMove(top, left, row, col, width, height, movement, callback) {
        if (movement == 1) {
            clearLayerVirtualSpan(sheet, row, col, layer.colspan, layer.id);
        }
        const data = sheet.data;
        const position = data.getCellPositionByXy(left, top);
        // 旧实现以 indexOf('px') > 0 判断尺寸：前缀恰为 px 的无效字符串保持原值。
        let numericWidth = width;
        let numericHeight = height;
        if (width && String(width).indexOf('px') > 0) {
            numericWidth = Number(String(width).replace('px', ''));
        }
        if (height && String(height).indexOf('px') > 0) {
            numericHeight = Number(String(height).replace('px', ''));
        }
        const rowspan = data.getEndRowIndex(row, numericHeight).rowspan;
        const colspan = data.getEndColIndex(col, numericWidth).colspan;
        callback({
            row: position.ri,
            col: position.ci,
            left: position.left,
            top: position.top,
            rowspan: rowspan,
            colspan: colspan
        });
    };
    layer.setFixed(fixed);
    if (fixed === true) {
        sheet.overlayerCEl.child(layer.el);
    } else {
        sheet.el.child(layer.el);
    }
    sheet.layerList.push(layer);
}

/**
 * 设置工作表容器的 CSS 背景图。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {string} backgroundUrl 背景资源地址。
 * @returns {void}
 */
export function applyLayerBackground(sheet, backgroundUrl) {
    console.log(sheet.overlayerCEl);
    const backgroundImage = `url('${backgroundUrl}')`;
    sheet.el.css('backgroundImage', backgroundImage);
}

/**
 * 清理某行开始的若干虚拟单元格；未给跨度时清除该行全部虚拟单元格。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {number} row 虚拟区域起始行。
 * @param {number|string} col 起始列，按旧数据模型 parseInt 后使用。
 * @param {number} span 行跨度；假值走整行清理。
 * @param {string|number} layerId 虚拟单元格关联的图层标识。
 * @returns {void}
 */
export function clearLayerVirtualSpan(sheet, row, col, span, layerId) {
    if (span) {
        for (let offset = 0; offset < span; offset++) {
            sheet.data.clearVirtualCellByIndex(layerId, row, parseInt(col) + offset);
        }
    } else {
        sheet.data.clearRowVirtualCell(layerId);
    }
}

/**
 * 切换套打模式并按当前模式重新计算表格打印像素尺寸。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {boolean} isBackend 是否处于后端套打模式。
 * @returns {void}
 */
export function setBackendPrintMode(sheet, isBackend) {
    const data = sheet.data;
    data.printConfig.isBackend = isBackend;
    const { pxWidth, pxHeight } = data.getPxPrintSize();
    sheet.table.render(pxWidth, pxHeight);
}

/**
 * 按图层标识更新选中项；图表、图片和码图层分别投影到上层图表选择回调。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {string|number} layerId 被选中的图层标识。
 * @returns {void}
 */
export function selectLayerById(sheet, layerId) {
    for (const layer of sheet.layerList) {
        if (layer.exist != 0) {
            if (layer.id === layerId) {
                if (layer.type === 'chart') {
                    const options = layer.getChartOptions();
                    sheet.selectedChartId = options.id;
                    sheet.onSelectChart(options);
                } else if (layer.type === 'img') {
                    const options = layer.getImgOptions();
                    sheet.selectedChartId = options.id;
                    sheet.onSelectChart(options);
                } else if (layer.type === 'barcode' || layer.type === 'qrcode') {
                    const codeInfo = layer.getCodeInfo();
                    sheet.selectedChartId = codeInfo.id;
                    sheet.onSelectChart(codeInfo);
                }
            } else if (layer.fixed == 1) {
                layer.unselect();
            } else {
                layer.fixedLayer();
            }
        }
    }
}

/**
 * 删除当前选中的图表图层。
 *
 * @param {object} sheet 当前工作表宿主。
 * @returns {void}
 */
export function deleteSelectedChartLayer(sheet) {
    for (let index = 0; index < sheet.layerList.length; index++) {
        const layer = sheet.layerList[index];
        if (layer.id === sheet.selectedChartId) {
            layer.deleteLayer();
            break;
        }
    }
}

/**
 * 删除非固定码图层时清掉它占用的虚拟单元格，并通知工作表图表已删除。
 *
 * @param {object} sheet 当前工作表宿主。
 * @param {string|number} layerId 被删除的图层标识。
 * @returns {void}
 */
export function removeLayerById(sheet, layerId) {
    for (const layer of sheet.layerList) {
        if (layer.exist === false && layer.id === layerId) {
            for (const cellRange of layer.virtualCellRange) {
                sheet.data.removeCell(...cellRange);
            }
            break;
        }
    }
    sheet.onChartDelete(layerId);
}
