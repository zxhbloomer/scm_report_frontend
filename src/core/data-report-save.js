import prepareSubmitData from "./submit-data.js";

// Native Be report-payload assembly and save dispatch; downstream helpers stay authoritative.
export function getReportSaveData(data, options) {
  return new Promise(function(resolve) {
    const payload = data.getData();
    if (options) {
      const imgList = options.imgList;
      const chartList = options.chartList;
      const background = options.background;
      const barcodeList = options.barcodeList;
      const qrcodeList = options.qrcodeList;
      if (imgList && imgList.length > 0) {
        data.handleLayerVirtualCellRange(imgList, payload);
        payload.imgList = imgList;
      }
      if (chartList && chartList.length > 0) {
        data.handleLayerVirtualCellRange(chartList, payload);
        payload.chartList = chartList;
      }
      if (barcodeList && barcodeList.length > 0) {
        data.handleLayerVirtualCellRange(barcodeList, payload);
        payload.barcodeList = barcodeList;
      }
      if (qrcodeList && qrcodeList.length > 0) {
        data.handleLayerVirtualCellRange(qrcodeList, payload);
        payload.qrcodeList = qrcodeList;
      }
      payload.background = background;
    }
    payload.area = data.getSelectArea();
    data.handleCompleteBlankRowList(payload);
    console.log("saveData", payload);
    resolve(payload);
  });
}

export function saveJsonData(data, options) {
  data.getReportSaveData(options).then(function(payload) {
    prepareSubmitData.call(data, payload).then(function(saved) {
      data.saveData(saved);
    });
  });
}
