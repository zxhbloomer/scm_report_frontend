import objectSpread from "../helpers/object-spread.js";
import { getWidthPixels, getHeightPixels } from "../config/print.js";

// Native Be print/display/page state slices reconstructed from the frozen legacy methods.
export function getPxPrintSize(data) {
  const config = data.printConfig;
  const width = config.width;
  const height = config.height;
  const isBackend = config.isBackend;
  const marginX = config.marginX;
  const marginY = config.marginY;
  const layout = config.layout;
  const widthPixels = getWidthPixels(width, isBackend ? 0 : marginX);
  const heightPixels = getHeightPixels(height, isBackend ? 0 : marginY);
  return layout === "landscape"
    ? { pxWidth: heightPixels, pxHeight: widthPixels }
    : { pxWidth: widthPixels, pxHeight: heightPixels };
}

export function updatePrintConfig(data, config) {
  if (config) data.printConfig = objectSpread({}, config);
  const size = data.getPxPrintSize();
  const pxWidth = size.pxWidth;
  const pxHeight = size.pxHeight;
  data.setPrintPaperInfo(pxWidth, pxHeight);
}

export function changeDisplayConfigSize(data, width, height, configKey) {
  data.displayConfig[configKey].width = width;
  data.displayConfig[configKey].height = height;
}

export function updateDataSettings(data, key, value) {
  data.settings[key] = value;
}

export function updateRpBarData(data, rpBarData) {
  const show = rpBarData.show;
  const btnList = rpBarData.btnList;
  const pageSize = rpBarData.pageSize;
  data.rpbar.show = show;
  data.rpbar.btnList = btnList;
  data.rpbar.pageSize = pageSize;
}

export function getDefaultPageSize(data) {
  return data.rpbar.pageSize;
}

export function getCurrentPageSize(data) {
  return data.currentPageSize;
}

export function getRowHeight(data, row) {
  return data.rows.getHeight(row);
}
