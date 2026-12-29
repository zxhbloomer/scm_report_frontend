/**
 * 工作表原始数据归一化。
 *
 * 将报表数据中的空单元格、合并单元格和虚拟图层范围整理为工作表可消费的状态。
 * 本模块只处理普通数据对象，不依赖 Vue、DOM 或工作表实例；对外的写入仅有原始数据、
 * 合并描述和 `sheetData.setAllRange`，便于独立验证边界和特殊数据。
 */
import { xy2expr as formatCellReference } from '../core/alphabet.js';

/** 工作区默认最小行列哨兵值，与旧实现的初始数据范围一致。 */
const DEFAULT_MINIMUM_INDEX = 999;

/**
 * 记录一个合并单元格并返回其右下角坐标。
 *
 * @param {object} cell 合并单元格，`merge` 是相对偏移数组。
 * @param {number} rowIndex 合并起点行索引（整数）。
 * @param {number} colIndex 合并起点列索引（整数）。
 * @param {Array<object>} mergeRanges 累计的合并范围列表，将被追加。
 * @returns {{maxRow:number,maxCol:number}} 合并结束行列，含相对偏移。
 */
function registerMergeRange(cell, rowIndex, colIndex, mergeRanges) {
    const [rowOffset, colOffset] = cell.merge;
    const range = {
        sri: rowIndex,
        eri: rowIndex + rowOffset,
        sci: colIndex,
        eci: colIndex + colOffset
    };
    mergeRanges.push(range);
    return { maxRow: range.eri, maxCol: range.eci };
}

/**
 * 判断坐标是否已经被先前收集的合并范围覆盖。
 *
 * @param {Array<object>} mergeRanges 已收集的合并范围。
 * @param {number} colIndex 待确认列索引。
 * @param {number} rowIndex 待确认行索引。
 * @returns {boolean} 坐标落在任一范围内则为 true。
 */
function isCellCoveredByMerge(mergeRanges, colIndex, rowIndex) {
    let covered = false;
    for (let index = 0; index < mergeRanges.length; index++) {
        const range = mergeRanges[index];
        const startCol = range.sci;
        const startRow = range.sri;
        const endCol = range.eci;
        const endRow = range.eri;
        if (startRow <= rowIndex && endRow >= rowIndex && startCol <= colIndex && endCol >= colIndex) {
            covered = true;
            break;
        }
    }
    return covered;
}

/**
 * 将内部合并范围转换成 A1 或 A1:B2 形式的显示地址。
 *
 * @param {{sri:number,eri:number,sci:number,eci:number}} range 合并范围。
 * @returns {string} 单格地址或带冒号的区域地址。
 */
function formatMergeRange(range) {
    const { sri, sci, eri, eci } = range;
    let address = formatCellReference(sci, sri);
    if (eri - sri > 0 || eci - sci > 0) {
        address = `${address}:${formatCellReference(eci, eri)}`;
    }
    return address;
}

/**
 * 在图层列表中按标识查找第一个图层。
 *
 * @param {Array<object>|undefined} layers 图层数组，可能缺省。
 * @param {string|number} layerId 图层标识。
 * @returns {object|false} 命中的图层；未命中返回 false。
 */
function findLayerById(layers, layerId) {
    let matchedLayer = false;
    if (layers) {
        for (let index = 0; index < layers.length; index++) {
            const layer = layers[index];
            // 保留旧实现的宽松比较：接口 id 可能为字符串，而图层字段为数值。
            if (layerId == layer.layer_id) {
                matchedLayer = layer;
                break;
            }
        }
    }
    return matchedLayer;
}

/**
 * 更新虚拟单元格对应的图层位置和占用范围。
 *
 * 已有图层只扩展（旧实现把起点推向较大行和较小列，保持原样）；首次出现时从
 * 图片、图表、条码、二维码及可选的额外图层列表取得 span。
 *
 * @param {object} rawData 含各图层列表的原始报表数据。
 * @param {string|number} layerId 虚拟单元格关联的图层标识。
 * @param {number} rowIndex 单元格行索引。
 * @param {number} colIndex 单元格列索引。
 * @param {Object<string,object>} boundsById 图层占用范围的累计映射，原地更新。
 * @param {Array<object>|undefined} layerList 可选外部图层，按 id 匹配。
 * @returns {void}
 */
function updateVirtualLayerBounds(rawData, layerId, rowIndex, colIndex, boundsById, layerList) {
    const existingBounds = boundsById[layerId];
    if (existingBounds) {
        const previousRow = existingBounds.ri;
        const previousCol = existingBounds.ci;
        if (previousRow < rowIndex) {
            existingBounds.ri = rowIndex;
        }
        if (previousCol > colIndex) {
            existingBounds.ci = colIndex;
        }
        boundsById[layerId] = existingBounds;
        return;
    }

    let layer = findLayerById(rawData.imgList, layerId);
    if (!layer) {
        layer = findLayerById(rawData.chartList, layerId);
    }
    if (!layer) {
        layer = findLayerById(rawData.barcodeList, layerId);
    }
    if (!layer) {
        layer = findLayerById(rawData.qrcodeList, layerId);
    }
    if (!layer && layerList && layerList.length > 0) {
        for (let index = 0; index < layerList.length; index++) {
            if (layerId == layerList[index].id) {
                layer = layerList[index];
                break;
            }
        }
    }
    if (layer) {
        const { colspan, rowspan } = layer;
        boundsById[layerId] = {
            ri: rowIndex,
            ci: colIndex,
            colspan: parseInt(colspan),
            rowspan: parseInt(rowspan)
        };
    }
}

/**
 * 汇总虚拟单元格所占图层的最大外接范围。
 *
 * @param {Object<string,object>} boundsById 各图层占用范围。
 * @returns {{maxRow:number,maxCol:number,minRow:number,minCol:number}} 汇总矩形。
 */
function calculateLayerBounds(boundsById) {
    let maxRow = 0;
    let maxCol = 0;
    let minRow = DEFAULT_MINIMUM_INDEX;
    let minCol = DEFAULT_MINIMUM_INDEX;
    for (const layerId of Object.keys(boundsById)) {
        const bounds = boundsById[layerId];
        const layerEndRow = bounds.ri + bounds.rowspan;
        const layerEndCol = bounds.ci + bounds.colspan;
        if (layerEndRow > maxRow) {
            maxRow = layerEndRow;
        }
        if (layerEndCol > maxCol) {
            maxCol = layerEndCol;
        }
        if (bounds.ri < minRow) {
            minRow = bounds.ri;
        }
        if (bounds.ci < minCol) {
            minCol = bounds.ci;
        }
    }
    return { maxRow, maxCol, minRow, minCol };
}

/**
 * 归一化工作表原始数据，收集合并范围并计算全表占用边界。
 *
 * 处理顺序与旧实现一致：按原始行键、列键顺序收集范围；随后删除合并区内的空文本
 * 单元格，为无文本但有样式或虚拟标记的单元格补一个空格，再汇总 `rawData.merges`
 * 与虚拟图层边界，最后通过 `sheetData.setAllRange` 发布全表范围。
 *
 * @param {object} rawData 原始数据，读取 `rows` 并原地更新单元格、`merges`。
 * @param {object} sheetData 工作表数据模型，读取设置并调用 `setAllRange`。
 * @param {Array<object>|undefined} layerList 可选的外部图层列表。
 * @returns {void}
 */
export function normalizeSheetData(rawData, sheetData, layerList) {
    const rows = rawData.rows;
    const mergeRanges = [];
    const clearEmpty = sheetData.settings.clearEmpty;
    let minRow = DEFAULT_MINIMUM_INDEX;
    let maxRow = 0;
    let minCol = DEFAULT_MINIMUM_INDEX;
    let maxCol = 0;
    const virtualLayerBounds = {};
    if (rows) {
        for (const rowKey of Object.keys(rows)) {
            const rawRow = rows[rowKey];
            if (!rawRow || !rawRow.cells) {
                continue;
            }
            const cells = rawRow.cells;
            if (!cells) {
                continue;
            }
            for (const colKey of Object.keys(cells)) {
                const cell = cells[colKey];
                const colIndex = parseInt(colKey);
                const rowIndex = parseInt(rowKey);
                let maxColForCell = 0;
                let maxRowForCell = 0;
                let cellActive = true;
                if (cell) {
                    if (cell.text) {
                        if (typeof cell.text === 'string' && cell.text.trim().length === 0 && cell.virtual) {
                            updateVirtualLayerBounds(rawData, cell.virtual, rowIndex, colIndex, virtualLayerBounds, layerList);
                        }
                        const text = `${cell.text}`;
                        if (cell.merge) {
                            const { maxRow: mergedRow, maxCol: mergedCol } = registerMergeRange(cell, rowIndex, colIndex, mergeRanges);
                            maxColForCell = mergedCol;
                            maxRowForCell = mergedRow;
                        } else if (text.trim().length === 0) {
                            if (isCellCoveredByMerge(mergeRanges, colIndex, rowIndex) === true) {
                                delete cells[colKey];
                                cellActive = false;
                            }
                        }
                    } else {
                        if (cell.merge) {
                            const { maxRow: mergedRow, maxCol: mergedCol } = registerMergeRange(cell, rowIndex, colIndex, mergeRanges);
                            maxColForCell = mergedCol;
                            maxRowForCell = mergedRow;
                        }
                        const propertyNames = Object.keys(cell).toString();
                        if (cell.virtual || propertyNames.includes('style')) {
                            cell.text = ' ';
                            updateVirtualLayerBounds(rawData, cell.virtual, rowIndex, colIndex, virtualLayerBounds, layerList);
                        } else if (clearEmpty == 1 || propertyNames === 'style') {
                            // 宽松比较与逗号拼接的键串均是旧数据兼容契约的一部分。
                            delete cells[colKey];
                            cellActive = false;
                        }
                    }
                    if (cellActive === true) {
                        if (minRow > rowIndex) {
                            minRow = rowIndex;
                        }
                        if (maxRow < rowIndex) {
                            maxRow = rowIndex;
                        }
                        if (maxRow < maxRowForCell) {
                            maxRow = maxRowForCell;
                        }
                        if (minCol > colIndex) {
                            minCol = colIndex;
                        }
                        if (maxCol < colIndex) {
                            maxCol = colIndex;
                        }
                        if (maxCol < maxColForCell) {
                            maxCol = maxColForCell;
                        }
                    }
                }
            }
        }
    }

    const mergeAddresses = [];
    if (mergeRanges.length > 0) {
        for (const mergeRange of mergeRanges) {
            const address = formatMergeRange(mergeRange);
            if (mergeAddresses.includes(address) === false) {
                mergeAddresses.push(address);
            }
        }
    }
    rawData.merges = mergeAddresses;

    const layerBounds = calculateLayerBounds(virtualLayerBounds);
    if (maxRow < layerBounds.maxRow) {
        maxRow = layerBounds.maxRow;
    }
    if (maxCol < layerBounds.maxCol) {
        maxCol = layerBounds.maxCol;
    }
    if (minRow > layerBounds.minRow) {
        minRow = layerBounds.minRow;
    }
    if (minCol > layerBounds.minCol) {
        minCol = layerBounds.minCol;
    }
    sheetData.setAllRange({
        sri: minRow,
        eri: maxRow,
        sci: minCol,
        eci: maxCol
    });
}
