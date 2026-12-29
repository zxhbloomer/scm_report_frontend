// Native restoration of the frozen Be setData/getData contract.
import getForEach from "../jmsheet/module-7.js";
import getMap from "../jmsheet/module-9.js";
import getEntries from "../jmsheet/module-44.js";
import getIndexOf from "../jmsheet/module-22.js";
import objectSpread from "../helpers/object-spread.js";
import { expr2xy, xy2expr } from "./alphabet.js";

export function setData(data, source) {
    const keys = Object.keys(source);
    getForEach(keys).call(keys, function(key) {
        if ("merges" === key || "rows" === key || "cols" === key || "validations" === key) {
            data[key].setData(source[key]);
        } else if ("freeze" === key) {
            const settingsSource = data.settings.source;
            if (!settingsSource || "export_img" != settingsSource && "export_pdf" != settingsSource && "other" != settingsSource) {
                if (false === globalThis.x.spreadsheet.isLimitUse) {
                    const coordinates = expr2xy(source[key]);
                    const [x, y] = coordinates;
                    data.freeze = [y, x];
                }
            } else {
                data.freeze = [0, 0];
            }
        } else if ("currentPageSize" === key) {
            data.currentPageSize = source[key];
        } else if ("settings" === key) {
            const settings = source[key];
            const settingKeys = Object.keys(settings);
            getMap(settingKeys).call(settingKeys, function(settingKey) {
                data.settings[settingKey] = settings[settingKey];
            });
        } else if ("fillFormInfo" === key) {
            data[key].layout.direction = source[key].layout.direction;
        } else if (undefined !== source[key]) {
            data[key] = source[key];
        }
    });
    return data;
}

export function getData(data) {
    const name = data.name;
    const freeze = data.freeze;
    const styles = data.styles;
    const merges = data.merges;
    const rows = data.rows;
    const cols = data.cols;
    const validations = data.validations;
    const autoFilter = data.autoFilter;
    const dicts = data.dicts;
    const fixedPrintHeadRows = data.fixedPrintHeadRows;
    const fixedPrintTailRows = data.fixedPrintTailRows;
    data.dbExpression;
    const loopBlockList = data.loopBlockList;
    const zonedEditionList = data.zonedEditionList;
    const displayConfig = data.displayConfig;
    const printConfig = data.printConfig;
    const rpbar = data.rpbar;
    const hiddenCells = data.hiddenCells;
    const freezeLineColor = data.freezeLineColor;
    const hidden = data.hidden;
    const fillFormInfo = data.fillFormInfo;
    const recordSubTableOrCollection = data.recordSubTableOrCollection;
    const fillFormToolbar = data.fillFormToolbar;
    const dbexps = [];
    const savedRows = rows.getData();
    const rowEntries = getEntries(savedRows);
    getForEach(rowEntries).call(rowEntries, function(rowEntry) {
        const row = rowEntry[1];
        const rowCells = null !== row && undefined !== row ? row.cells : undefined;
        const cells = null !== rowCells && undefined !== rowCells ? rowCells : {};
        const cellEntries = getEntries(cells);
        getForEach(cellEntries).call(cellEntries, function(cellEntry) {
            const cell = cellEntry[1];
            const cellText = null !== cell && undefined !== cell ? cell.text : undefined;
            const text = null !== cellText && undefined !== cellText ? cellText : "";
            if (getIndexOf(text).call(text, "=DB") >= 0 || getIndexOf(text).call(text, "=db") >= 0) {
                dbexps.push(text);
            }
            if (null != cell && cell.fillForm) {
                if (!cell.fillForm.componentFlag) {
                    delete cell.fillForm;
                }
            }
        });
    });
    const result = {
        name: name,
        freeze: xy2expr(freeze[1], freeze[0]),
        freezeLineColor: freezeLineColor,
        styles: styles,
        displayConfig: displayConfig,
        printConfig: printConfig,
        merges: merges.getData(),
        rows: rows.getData(),
        cols: cols.getData(),
        validations: validations.getData(),
        autofilter: autoFilter.getData(),
        dbexps: dbexps,
        dicts: dicts,
        loopBlockList: loopBlockList,
        zonedEditionList: zonedEditionList,
        fixedPrintHeadRows: fixedPrintHeadRows,
        fixedPrintTailRows: fixedPrintTailRows,
        rpbar: rpbar,
        fillFormToolbar: fillFormToolbar,
        hiddenCells: hiddenCells,
        hidden: hidden,
        fillFormInfo: fillFormInfo,
        recordSubTableOrCollection: recordSubTableOrCollection
    };
    if (1 == data.settings.printTable) {
        result.allRange = objectSpread({}, data.allRange);
    }
    if (0 == data.settings.showGrid) {
        result.settings = { showGrid: false };
    }
    return result;
}
