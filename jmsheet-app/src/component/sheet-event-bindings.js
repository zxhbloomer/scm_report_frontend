/**
 * 工作表交互事件装配模块。
 *
 * 将 DOM、工具栏、编辑器、校验弹窗、右键菜单及积木菜单的事件连接到
 * 工作表动作函数；只负责装配与转发，具体业务由各动作模块执行。
 */
import { bind, calTouchDirection } from './event.js';
import { scrollByDirection, scrollSheetByWheel } from './sheet-viewport.js';
import { deleteSelectedChartLayer } from './sheet-layer-loader.js';
import {
  applyCellSelection,
  clearHistoryMerges,
  disableTableCellInput,
  enableTableCellInput,
  handleSheetPointerHover,
  insertFormulaFunctionAtPointer,
  moveSelectionByKeyboard,
  openExportSetting,
  positionLoopBlockMenu,
} from './sheet-pointer-actions.js';
import {
  activateSelectedCell,
  resizeSheetColumnWidth,
  resizeSheetRowHeight,
  scrollSheetHorizontallyBy,
  scrollSheetVerticallyBy,
} from './sheet-interaction-actions.js';
import {
  applyLoopBlock,
  applyZonedEdition,
  assignSelectedCells,
  clearSheetClipboard,
  copySelection,
  cutSelection,
  deleteSelectedCellProperty,
  emitBackgroundSetting,
  pasteSelection,
  removeLoopBlock,
  removeZonedEdition,
  setFixedPrintRows,
  toggleCustomGroupExpression,
  toggleHiddenCells,
  toggleHiddenColumns,
  toggleHiddenRows,
  updateGroupedSelection,
} from './sheet-range-actions.js';
import {
  changeAutoFilter,
  handleToolbarAction,
  runStructureCommand,
  syncVerticalScrollbarHeight,
  updateEditorText,
  updateLoopBlockPopupState,
} from './sheet-command-actions.js';
import { handleSheetPointerDown } from './sheet-pointer-down-action.js';

/**
 * 为当前工作表实例装配全部交互监听与回调。
 * 重复调用会按原实现再次绑定监听器，不在本函数内清理旧监听。
 *
 * @param {object} sheet 工作表实例，提供图层、滚动条、编辑器、菜单与数据等宿主对象。
 * @returns {void}
 */
export function bindSheetInteractionEvents(sheet) {
  const overlayElement = sheet.overlayerEl;
  const rowResizer = sheet.rowResizer;
  const columnResizer = sheet.colResizer;
  const verticalScrollbar = sheet.verticalScrollbar;
  const horizontalScrollbar = sheet.horizontalScrollbar;
  const editor = sheet.editor;
  const contextMenu = sheet.contextMenu;
  const loopBlockMenu = sheet.loopBlockMenu;
  const sheetData = sheet.data;
  const toolbar = sheet.toolbar;
  const validationDialog = sheet.modalValidation;
  const repeatCountDialog = sheet.modalInput;
  const sortFilter = sheet.sortFilter;

  overlayElement
    .on('mousemove', (event) => {
      // 悬停提示、行列调整手柄均由指针动作模块按当前坐标计算。
      handleSheetPointerHover.call(sheet, event);
    })
    .on('mousedown', (event) => {
      // 右键点击已选合并区域或已选单元格区域时直接打开上下文菜单。
      if (event.buttons === 2) {
        const selectedRange = sheet.data.selector.range;
        const insideSelected = sheet.data.xyInSelectedRect(event.offsetX, event.offsetY);
        const insideMergedSelection = selectedRange.sci === 0 && selectedRange.eri !== selectedRange.sri && sheet.data.xyInSelectedRect(event.offsetX, event.offsetY, true);
        if (insideSelected || insideMergedSelection) {
          updateLoopBlockPopupState.call(sheet);
          contextMenu.setPosition(event.offsetX, event.offsetY);
          disableTableCellInput.call(sheet);
          event.stopPropagation();
        } else {
          editor.clear();
          handleSheetPointerDown.call(sheet, event);
          updateLoopBlockPopupState.call(sheet);
          contextMenu.setPosition(event.offsetX, event.offsetY);
          disableTableCellInput.call(sheet);
          event.stopPropagation();
        }
      } else if (event.detail === 2) {
        // 双击进入当前选中单元格的激活流程。
        activateSelectedCell.call(sheet);
      } else {
        // 公式编辑中把点击转成函数引用；普通点击先清理编辑态再处理选区。
        if (sheetData.expressionCellInfo) {
          insertFormulaFunctionAtPointer.call(sheet, event);
        } else {
          editor.clear();
          handleSheetPointerDown.call(sheet, event);
        }
        sheet.fillFormView?.handlePageMousedown();
      }
    })
    .on('mousewheel.stop', (event) => {
      // 阻止页面随滚轮滚动，并委托视口模块同步表格与滚动条。
      scrollSheetByWheel(sheet, event);
    });

  const overlayDom = overlayElement.el;
  const touchHandlers = {
    /**
     * 响应滑动方向并滚动表格。
     * @param {string} direction 方向（left/right/up/down）。
     * @param {number} distance 滑动距离。
     * @returns {void}
     */
    move(direction, distance) {
      scrollByDirection(sheet, direction, distance);
    },
  };
  // 旧配置对象只提供 move；读取不存在的 end 得到 undefined，因此 touchend 不滚动。
  // 保留监听器的空路径，避免以现代触摸惯性语义改变旧交互。
  let touchStartX = 0;
  let touchStartY = 0;
  bind(overlayDom, 'touchstart', (event) => {
    // 记录单指起点，作为后续唯一触摸增量计算的基准。
    const touch = event.touches[0];
    touchStartX = touch.pageX;
    touchStartY = touch.pageY;
  });
  bind(overlayDom, 'touchmove', (event) => {
    if (touchHandlers.move) {
      // 以 changedTouches 计算本段位移，超过 10 像素才滚动并推进基准点。
      const touch = event.changedTouches[0];
      const currentX = touch.pageX;
      const currentY = touch.pageY;
      const deltaX = currentX - touchStartX;
      const deltaY = currentY - touchStartY;
      if (Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10) {
        calTouchDirection(deltaX, deltaY, event, touchHandlers.move);
        touchStartX = currentX;
        touchStartY = currentY;
      }
      // 无论是否达到滚动阈值，均阻止移动端默认页面滚动。
      event.preventDefault();
    }
  });
  bind(overlayDom, 'touchend', () => {
    // 旧实现绑定成功但不会调用滚动：e.end 未提供，保留无操作行为。
  });

  // 工具栏与筛选器把用户命令交给对应动作模块，回调结果不向外传递。
  toolbar.change = (action, value) => handleToolbarAction.call(sheet, action, value);
  sortFilter.ok = (column, row, filter, sort) => changeAutoFilter.call(sheet, column, row, filter, sort);
  // 行列调整结束、滚动条移动继续沿用带显式 this 协议的旧动作函数。
  rowResizer.finishedFn = (index, delta) => { resizeSheetRowHeight.call(sheet, index, delta); };
  columnResizer.finishedFn = (index, delta) => { resizeSheetColumnWidth.call(sheet, index, delta); };
  verticalScrollbar.moveFn = (delta, event) => { scrollSheetVerticallyBy.call(sheet, delta, event); };
  horizontalScrollbar.moveFn = (delta, event) => { scrollSheetHorizontallyBy.call(sheet, delta, event); };
  editor.change = (status, text) => {
    // 编辑变化先清理查找替换提示，再提交文本；仅 finished 状态触发渲染。
    sheet.clearFindReplace({ clear: 'info' });
    updateEditorText.call(sheet, text, status);
    sheet.vmTextEditor?.handleInput(text);
  };
  validationDialog.change = (action, ...details) => {
    // 对话框只区分保存与取消，保存时把校验规则原样转交数据模型。
    if (action === 'save') {
      sheetData.addValidation(...details);
    } else {
      sheetData.removeValidation();
    }
  };

  // 与旧版一致：菜单回调只执行副作用，所有分支均隐式返回 undefined。
  contextMenu.itemClick = (action, payload) => {
    if (action === 'error') {
      sheet.custTip(payload);
      return;
    }
    enableTableCellInput.call(sheet);
    if (action === 'validation') {
      validationDialog.setValue(sheetData.getSelectedValidation());
      return;
    }
    if (action === 'export-config') {
      openExportSetting.call(sheet);
      return;
    }
    if (action === 'copy') {
      copySelection.call(sheet);
      return;
    }
    if (action === 'cut') {
      cutSelection.call(sheet);
      return;
    }
    if (action === 'paste') {
      pasteSelection.call(sheet, 'all');
      return;
    }
    if (action === 'paste-value') {
      pasteSelection.call(sheet, 'text');
      return;
    }
    if (action === 'paste-format') {
      pasteSelection.call(sheet, 'format');
      return;
    }
    if (action === 'background') {
      emitBackgroundSetting.call(sheet);
      return;
    }
    if (['loop-block', 'zoned-edition', 'dynamic-merge', 'custom-group', 'fixed-head', 'fixed-tail', 'hide', 'other', 'subTableOrCollection'].includes(action)) {
      positionLoopBlockMenu.call(sheet, action, payload);
      return;
    }
    if (action === 'clearMerge') {
      clearHistoryMerges.call(sheet);
      return;
    }
    if (action === 'cancleBackend') {
      sheet.cancleBackend();
      return;
    }
    runStructureCommand.call(sheet, action, payload);
  };

  // 积木菜单分为设置组、循环次数输入与携带 other 的子操作三套协议。
  loopBlockMenu.itemClick = (menuGroup, action) => {
    if (menuGroup === 'setting') {
      if (action === 'zoned-edition') {
        applyZonedEdition.call(sheet);
      } else if (action === 'loop-block') {
        applyLoopBlock.call(sheet);
      } else if (action === 'dynamic-merge') {
        assignSelectedCells.call(sheet, 'dynamicMerge', 1);
      } else if (action === 'custom-group') {
        toggleCustomGroupExpression.call(sheet, true);
        sheet.vmTextEditor?.reloadValue();
      } else if (action === 'fixed-head') {
        setFixedPrintRows.call(sheet, true, true);
      } else if (action === 'fixed-tail') {
        setFixedPrintRows.call(sheet, false, true);
      } else if (action === 'hidden') {
        toggleHiddenCells.call(sheet, true);
      } else if (action === 'hiddenRows') {
        toggleHiddenRows.call(sheet, true);
      } else if (action === 'hiddenCols') {
        toggleHiddenColumns.call(sheet, true);
      } else if (action === 'subTableOrCollection') {
        updateGroupedSelection.call(sheet, true);
      }
    } else if (menuGroup === 'cancel') {
      if (action === 'zoned-edition') {
        removeZonedEdition.call(sheet);
      } else if (action === 'loop-block') {
        removeLoopBlock.call(sheet);
      } else if (action === 'dynamic-merge') {
        deleteSelectedCellProperty.call(sheet, 'dynamicMerge');
        window.xs.sheet.toolbar.reset();
      } else if (action === 'custom-group') {
        toggleCustomGroupExpression.call(sheet, false);
        window.xs.sheet.toolbar.reset();
        sheet.vmTextEditor?.reloadValue();
      } else if (action === 'fixed-head') {
        setFixedPrintRows.call(sheet, true, false);
      } else if (action === 'fixed-tail') {
        setFixedPrintRows.call(sheet, false, false);
      } else if (action === 'hidden') {
        toggleHiddenCells.call(sheet, false);
      } else if (action === 'hiddenRows') {
        toggleHiddenRows.call(sheet, false);
      } else if (action === 'hiddenCols') {
        toggleHiddenColumns.call(sheet, false);
      } else if (action === 'subTableOrCollection') {
        updateGroupedSelection.call(sheet, false);
      }
    } else if (menuGroup === 'loopTime') {
      sheet.modalInput.open({ title: '设定循环块次数', width: 300, key: 'loopTime' });
    } else if (menuGroup === 'clearMerge' && action === 'other') {
      clearHistoryMerges.call(sheet);
    } else if (menuGroup === 'validation' && action === 'other') {
      validationDialog.setValue(sheetData.getSelectedValidation());
    } else if (menuGroup === 'hidden' && action === 'hide') {
      toggleHiddenCells.call(sheet, true);
    }
  };
  repeatCountDialog.change = (key, action, value) => {
    // 只接受循环次数对话框的保存动作，其他对话框变更不进入积木生成逻辑。
    if (key === 'loopTime' && action === 'save') {
      applyLoopBlock.call(sheet, value);
    }
  };

  bind(window, 'resize', () => {
    // 窗口尺寸变化后同步滚动条高度，并重新加载工作表布局。
    syncVerticalScrollbarHeight.call(sheet);
    sheet.reload();
  });
  bind(window, 'click', (event) => {
    // 焦点状态以点击目标是否位于覆盖层内部为准，供键盘快捷键判断。
    sheet.focusing = overlayElement.contains(event.target);
  });
  bind(window, 'keydown', (event) => {
    // 只读提交态以及行列插入输入框不响应工作表快捷键。
    if (sheet.data.isSubmitForm && sheet.data.settings.readOnly) return;
    if (event.target.name === 'insert-row' || event.target.name === 'insert-column') return;
    const keyCode = event.keyCode || event.which;
    // Delete 即使窗口失去表格焦点也可删除当前选中的图表图层。
    if (keyCode === 46) {
      deleteSelectedChartLayer(sheet);
      event.preventDefault();
    }
    if (!sheet.focusing) return;
    const key = event.key;
    const hasCtrl = event.ctrlKey;
    const hasShift = event.shiftKey;
    const hasAlt = event.altKey;
    const hasMeta = event.metaKey;
    if (hasCtrl || hasMeta) {
      // Ctrl/Meta 组合键优先匹配剪贴板、撤销、行列定位与文字样式快捷键。
      let pasteMode = 'all';
      if (hasShift) pasteMode = 'text';
      if (hasAlt) pasteMode = 'format';
      switch (keyCode) {
        // 带 Ctrl/Meta 的字母组合不进入普通键入分支。
        case 90: sheet.undo(); event.preventDefault(); break;
        case 83: sheet.saveReportData(); event.preventDefault(); break;
        case 89: sheet.redo(); event.preventDefault(); break;
        case 67: copySelection.call(sheet); event.preventDefault(); break;
        case 88: cutSelection.call(sheet); event.preventDefault(); break;
        case 85: toolbar.trigger('underline'); event.preventDefault(); break;
        case 86: pasteSelection.call(sheet, pasteMode); event.preventDefault(); break;
        case 37: moveSelectionByKeyboard.call(sheet, hasShift, 'row-first'); event.preventDefault(); break;
        case 38: moveSelectionByKeyboard.call(sheet, hasShift, 'col-first'); event.preventDefault(); break;
        case 39: moveSelectionByKeyboard.call(sheet, hasShift, 'row-last'); event.preventDefault(); break;
        case 40: moveSelectionByKeyboard.call(sheet, hasShift, 'col-last'); event.preventDefault(); break;
        case 32: applyCellSelection.call(sheet, false, -1, sheetData.selector.ci, false); event.preventDefault(); break;
        case 66: toolbar.trigger('bold'); break;
        case 73: toolbar.trigger('italic'); break;
        default: break;
      }
    } else {
      switch (keyCode) {
        // 无修饰键时按导航、编辑和删除键继续保留旧键码映射。
        case 32: if (hasShift) applyCellSelection.call(sheet, false, sheetData.selector.ri, -1, false); break;
        case 27: contextMenu.hide(); clearSheetClipboard.call(sheet); break;
        case 37: moveSelectionByKeyboard.call(sheet, hasShift, 'left'); event.preventDefault(); break;
        case 38: moveSelectionByKeyboard.call(sheet, hasShift, 'up'); event.preventDefault(); break;
        case 39: moveSelectionByKeyboard.call(sheet, hasShift, 'right'); event.preventDefault(); break;
        case 40: moveSelectionByKeyboard.call(sheet, hasShift, 'down'); event.preventDefault(); break;
        case 9: editor.clear(); moveSelectionByKeyboard.call(sheet, false, hasShift ? 'left' : 'right'); event.preventDefault(); break;
        case 13: editor.clear(); moveSelectionByKeyboard.call(sheet, false, hasShift ? 'up' : 'down'); sheet.selector.hideClipboard(); event.preventDefault(); break;
        case 8: runStructureCommand.call(sheet, 'delete-cell-text'); event.preventDefault(); break;
        default: break;
      }
      if (key === 'Delete') {
        // 标准 key 与旧键码 8 分别覆盖 Mac 删除键和退格键。
        runStructureCommand.call(sheet, 'delete-cell-text');
        event.preventDefault();
      } else if ((keyCode >= 65 && keyCode <= 90) || (keyCode >= 48 && keyCode <= 57) || (keyCode >= 96 && keyCode <= 105) || key === '=') {
        // 字母、数字、小键盘或等号仅在处于表格键入态时写入编辑器并激活按钮。
        if (sheet.tableCellInput === true) {
          sheet.vmTextEditor?.handleInput(event.key);
          updateEditorText.call(sheet, event.key, 'input');
          activateSelectedCell.call(sheet, { source: 'tableCellInput' });
        }
      } else if (keyCode === 113) {
        // F2 激活当前选中单元格的编辑或按钮操作。
        activateSelectedCell.call(sheet);
      }
    }
  });
}
