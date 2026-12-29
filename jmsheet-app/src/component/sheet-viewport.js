/**
 * @file Sheet 视口辅助操作。
 * 将旧入口中散落的滚动条同步、滚轮滚动、滚动条测距与打印纸张更新逻辑还原为显式依赖的原生函数。
 */

/**
 * 将当前选区滚动到可见区域内，并在冻结行列边界处调整滚动条位置。
 * @param {object} sheet 工作表实例，提供 data、滚动条与尺寸查询方法。
 * @returns {void}
 */
export function syncSelectionScroll(sheet) {
  const data = sheet.data;
  const verticalScrollbar = sheet.verticalScrollbar;
  const horizontalScrollbar = sheet.horizontalScrollbar;
  const selectedRect = data.getSelectedRect();
  const selectedLeft = selectedRect.l;
  const selectedTop = selectedRect.t;
  const viewLeft = selectedRect.left;
  const viewTop = selectedRect.top;
  const selectedWidth = selectedRect.width;
  const selectedHeight = selectedRect.height;
  const tableOffset = sheet.getTableOffset();
  const screenInnerWidth = sheet.getScreenInnerWidth();
  // 只读模式只能滚到表格自身宽度；可编辑模式优先使用实际屏幕可视宽度。
  const visibleWidth = data.settings.readOnly === true ? tableOffset.width : screenInnerWidth || tableOffset.width;
  if (Math.abs(viewLeft) + selectedWidth > visibleWidth) {
    horizontalScrollbar.move({ left: selectedLeft + selectedWidth - visibleWidth });
  } else {
    const frozenWidth = data.freezeTotalWidth();
    if (viewLeft < frozenWidth) {
      horizontalScrollbar.move({ left: selectedLeft - 1 - frozenWidth });
    }
  }
  if (Math.abs(viewTop) + selectedHeight > tableOffset.height) {
    verticalScrollbar.move({ top: selectedTop + selectedHeight - tableOffset.height - 1 });
  } else {
    const frozenHeight = data.freezeTotalHeight();
    if (viewTop < frozenHeight) {
      verticalScrollbar.move({ top: selectedTop - 1 - frozenHeight });
    }
  }
}

/**
 * 从起始行列向后查找第一个具有正尺寸的行或列，兼容隐藏行列（尺寸为零）。
 * @param {number} startIndex 起始行列索引。
 * @param {(index: number) => number} getSize 读取指定行高或列宽的函数。
 * @returns {number} 首个正尺寸；尺寸始终非正时保持旧实现的循环语义。
 */
function findPositiveSize(startIndex, getSize) {
  let index = startIndex;
  let size = 0;
  do {
    size = getSize(index);
    index += 1;
  } while (size <= 0);
  return size;
}

/**
 * 按一次滚轮事件滚动工作表的行或列，保留原实现的方向判定与 Firefox 特殊路径。
 * @param {object} sheet 工作表实例，要求 data.rows、data.cols 与两条滚动条可用。
 * @param {WheelEvent|object} event 滚轮事件，读取 deltaX、deltaY、detail 与浏览器 UA。
 * @returns {void}
 */
export function scrollSheetByWheel(sheet, event) {
  const verticalScrollbar = sheet.verticalScrollbar;
  const horizontalScrollbar = sheet.horizontalScrollbar;
  const data = sheet.data;
  const currentTop = verticalScrollbar.scroll().top;
  const currentLeft = horizontalScrollbar.scroll().left;
  const rows = data.rows;
  const cols = data.cols;
  const deltaY = event.deltaY;
  const deltaX = event.deltaX;
  /**
   * 沿行方向移动一格，第一行直接回到顶部，其余行按相邻行高移动。
   * @param {number} direction 正数向下，其余值向上。
   * @returns {void}
   */
  const moveVertically = (direction) => {
    if (direction > 0) {
      const nextRow = data.scroll.ri + 1;
      if (nextRow < rows.len) {
        const height = findPositiveSize(nextRow, (rowIndex) => rows.getHeight(rowIndex));
        verticalScrollbar.move({ top: currentTop + height - 1 });
      }
    } else {
      const previousRow = data.scroll.ri - 1;
      if (previousRow >= 0) {
        const height = findPositiveSize(previousRow, (rowIndex) => rows.getHeight(rowIndex));
        verticalScrollbar.move({ top: previousRow === 0 ? 0 : currentTop - height });
      }
    }
  };
  /**
   * 沿列方向移动一格，第一列直接回到左边界，其余列按相邻列宽移动。
   * @param {number} direction 正数向右，其余值向左。
   * @returns {void}
   */
  const moveHorizontally = (direction) => {
    if (direction > 0) {
      const nextCol = data.scroll.ci + 1;
      if (nextCol < cols.len) {
        const width = findPositiveSize(nextCol, (colIndex) => cols.getWidth(colIndex));
        horizontalScrollbar.move({ left: currentLeft + width - 1 });
      }
    } else {
      const previousCol = data.scroll.ci - 1;
      if (previousCol >= 0) {
        const width = findPositiveSize(previousCol, (colIndex) => cols.getWidth(colIndex));
        horizontalScrollbar.move({ left: previousCol === 0 ? 0 : currentLeft - width });
      }
    }
  };
  const absoluteY = Math.abs(deltaY);
  const absoluteX = Math.abs(deltaX);
  const dominantDelta = Math.max(absoluteY, absoluteX);
  // 旧实现先立即执行垂直移动，再把 undefined 传给延迟包装器；包装器返回值被丢弃。
  // 因此这里保留“立即执行一次”的可观察行为，移除没有实际效果的包装器构造。
  if (/Firefox/i.test(window.navigator.userAgent)) {
    moveVertically(event.detail);
  }
  if (dominantDelta === absoluteX) {
    moveHorizontally(deltaX);
  }
  if (dominantDelta === absoluteY) {
    moveVertically(deltaY);
  }
}

/**
 * 按方向和距离调整表格滚动位置。
 * @param {object} sheet 工作表实例，提供 verticalScrollbar 与 horizontalScrollbar。
 * @param {string} direction 滚动方向：left、right、up、down；其他值不滚动。
 * @param {number} distance 从当前位置扣除的距离。
 * @returns {void}
 */
export function scrollByDirection(sheet, direction, distance) {
  const verticalScrollbar = sheet.verticalScrollbar;
  const horizontalScrollbar = sheet.horizontalScrollbar;
  const currentTop = verticalScrollbar.scroll().top;
  const currentLeft = horizontalScrollbar.scroll().left;
  if (direction === "left" || direction === "right") {
    horizontalScrollbar.move({ left: currentLeft - distance });
  } else if (direction === "up" || direction === "down") {
    verticalScrollbar.move({ top: currentTop - distance });
  }
}

/**
 * 重新计算垂直滚动条的可滚动范围、内容总高度与固定区偏移。
 * @param {object} sheet 工作表实例。
 * @returns {void}
 */
export function refreshVerticalScrollbar(sheet) {
  const data = sheet.data;
  const verticalScrollbar = sheet.verticalScrollbar;
  const viewHeight = data.viewHeight();
  let visibleHeight = 0;
  let fixedHeight = 0;
  if (data.settings.readOnly === true) {
    visibleHeight = viewHeight;
    fixedHeight = 0;
  } else {
    visibleHeight = viewHeight - data.rows.height;
    fixedHeight = data.rows.height;
  }
  const excludedHeight = data.exceptRowTotalHeight(0, -1);
  verticalScrollbar.set(visibleHeight, data.rows.totalHeight() - excludedHeight, fixedHeight);
}

/**
 * 重新计算水平滚动条的可见宽度与内容总宽度。
 * @param {object} sheet 工作表实例。
 * @returns {void}
 */
export function refreshHorizontalScrollbar(sheet) {
  const data = sheet.data;
  const horizontalScrollbar = sheet.horizontalScrollbar;
  const visibleWidth = sheet.getTableOffset().width;
  if (data) {
    horizontalScrollbar.set(visibleWidth, data.cols.totalWidth());
  }
}

/**
 * 恢复冻结行列长度并重置选区区域偏移。
 * @param {object} sheet 工作表实例，要求 selector、data、editor 与 freeze 二元组存在。
 * @returns {void}
 */
export function resetViewport(sheet) {
  const selector = sheet.selector;
  const data = sheet.data;
  const editor = sheet.editor;
  const [frozenRow, frozenCol] = data.freeze;
  if (frozenRow > 0 || frozenCol > 0) {
    const frozenWidth = data.freezeTotalWidth();
    const frozenHeight = data.freezeTotalHeight();
    editor.setFreezeLengths(frozenWidth, frozenHeight);
  }
  selector.resetAreaOffset();
}

/**
 * 按当前打印尺寸重建纸张信息，并同步分页栏的打印精度定义。
 * @param {object} sheet 工作表实例，可选提供 rpbar。
 * @returns {void}
 */
export function updatePrintPaper(sheet) {
  const { pxWidth, pxHeight } = sheet.data.getPxPrintSize();
  sheet.data.setPrintPaperInfo(pxWidth, pxHeight);
  if (sheet.rpbar) {
    sheet.rpbar.setPrintDefinition(10 * sheet.data.printConfig.definition);
  }
}
