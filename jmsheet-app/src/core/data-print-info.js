import { millimetersToPixels } from "./app-utils.js";

export function getPrintPaperInfo(data) {
    let t, e;
    const paper = data.printConfig.paper;
    const layout = data.printConfig.layout;
    if (layout === "landscape") {
        t = millimetersToPixels(data.printConfig.height);
        e = millimetersToPixels(data.printConfig.width);
    } else {
        t = millimetersToPixels(data.printConfig.width);
        e = millimetersToPixels(data.printConfig.height);
    }
    return {
        w: Number(data.printPaperWidth),
        h: Number(data.printPaperHeight),
        type: paper,
        mx: data.printConfig.marginX,
        my: data.printConfig.marginY,
        layout,
        fullWidth: t,
        fullHeight: e
    };
}

export function getRealPrintSize(data) {
    const info = data.getPrintPaperInfo();
    const paperWidth = info.w;
    const height = info.h;
    const layout = info.layout;
    const measured = data.getDataWidth();
    let width = measured.width;
    const noPadding = measured.noPadding;
    const size = { noPadding };
    if (width > paperWidth) width = paperWidth;
    size.width = 1 == noPadding ? width : paperWidth;
    size.height = height;
    data.isPrintLandscape = layout === "landscape";
    return size;
}

export function getRealPrintSizeOld(data) {
    const size = {};
    const measured = data.getDataWidth();
    const contentWidth = measured.width;
    const noPadding = measured.noPadding;
    const info = data.getPrintPaperInfo();
    const paperWidth = info.w;
    const paperHeight = info.h;
    if (contentWidth > paperWidth) {
        size.width = contentWidth;
        if (paperWidth < paperHeight) {
            data.isPrintLandscape = true;
            if (!(contentWidth < paperHeight)) size.width = paperHeight;
            size.height = paperWidth;
        } else {
            data.isPrintLandscape = false;
            size.height = paperHeight;
        }
    } else {
        size.height = paperHeight;
        size.width = 1 == noPadding ? contentWidth : paperWidth;
        data.isPrintLandscape = false;
    }
    return size;
}

export function getRealPdfSize(data) {
    const size = {};
    const contentWidth = data.getDataWidth().width;
    const info = data.getPrintPaperInfo();
    const paperWidth = info.w;
    const paperHeight = info.h;
    const layout = info.layout;
    size.height = paperHeight;
    size.width = contentWidth > paperWidth ? contentWidth : paperWidth;
    data.isPrintLandscape = "landscape" == layout;
    return size;
}

export function getRealPdfSizeOld(data) {
    const size = {};
    const measured = data.getDataWidth();
    const contentWidth = measured.width;
    const noPadding = measured.noPadding;
    const info = data.getPrintPaperInfo();
    const paperWidth = info.w;
    const paperHeight = info.h;
    if (contentWidth > paperWidth) {
        size.width = contentWidth;
        if (paperWidth < paperHeight) {
            data.isPrintLandscape = true;
            size.height = paperWidth;
        } else {
            data.isPrintLandscape = false;
            size.height = paperHeight;
        }
    } else {
        size.height = paperHeight;
        size.width = 1 == noPadding ? contentWidth : paperWidth;
        data.isPrintLandscape = false;
    }
    return size;
}
