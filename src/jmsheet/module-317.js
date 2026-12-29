import { scrollHorizNearViewportEdge, positionEditorAtSelection, activateSelectedCell, activateSelectedLayer, selectLayerForCellRendering, scrollLayersWithSheet, scrollSheetVerticallyBy, scrollSheetHorizontallyBy, resizeCellLayersForColumn, resizeCellLayersForRow, resizeSheetRowHeight, resizeSheetColumnWidth, syncMergedRowHeights } from '../component/sheet-interaction-actions.js';
import { measureExpandedSheetBounds, updateSheetGridDimensions, refreshSheetLayout, clearSheetClipboard, emitBackgroundSetting, emitPrintSetting, assignSelectedCells, toggleCustomGroupExpression, setFixedPrintRows, toggleHiddenCells, toggleHiddenRows, toggleHiddenColumns, updateGroupedSelection, cloneSelectionRange, deleteSelectedCellProperty, copySelection, cutSelection, pasteSelection, applyPaintFormat, isPointInLayerRect, iterateCellRange, findSelectedDataSource, collectSelectedDataSources, pickRangeFields, applyZonedEdition, removeZonedEdition, resetRangeMarker, applyLoopBlock, removeLoopBlock } from '../component/sheet-range-actions.js';
import { UiDesignHost, UiViewHost } from '../component/vue-view-hosts.js';
import OverlayLayer from '../component/overlay-layer.js';
import ImageLayer from '../component/image-layer.js';
import Base64ImageLayer from '../component/base64-image-layer.js';
import CellImageLayer from '../component/cell-image-layer.js';
import WindowLayer from '../component/window-layer.js';
import ChartLayer from '../component/chart-layer.js';
import QRCodeLayer from '../component/qrcode-layer.js';
import BarcodeLayer from '../component/barcode-layer.js';
import FillFormView from '../component/fill-form-view.js';

import MergeCellModal from '../component/merge-cell-modal.js';


import viewToolbarSettingsModalOptions from '../component/view-toolbar-settings-modal-options.js';
import CellFindHighlightBoard from '../component/cell-find-highlight-board.js';
import FormModal from '../component/form-modal.js';

import LineCellModal from '../component/line-cell-modal.js';
import LoopBlockMenu from '../component/loop-block-menu.js';
import Background from '../component/background.js';
"use strict";
import Selectors from "../component/selector.js";
import SortFilter, { Button } from "../component/sort_filter.js";
import ContextMenu from "../component/context-menu.js";

import { bind, unbind, mouseMoveUp, calTouchDirection } from "../component/event.js";
import Resizer from "../component/resizer.js";
import Scrollbar from "../component/scrollbar.js";
import Suggest from "../component/suggest.js";
import Icon from "../component/icon.js";
import DatePicker from "../component/date-picker.js";
import Editor from "../component/editor.js";
import Modal from '../component/modal.js';
import FormInput from '../component/form-input.js';
import FormField from '../component/form-field.js';
import FormSelect from '../component/form-select.js';
import ValidationCriteriaDialog from '../component/validation-criteria-dialog.js';
import RepeatCountDialog from '../component/repeat-count-dialog.js';
import Dropdown from "../component/dropdown.js";
import AlignDropdown from "../component/align-dropdown.js";
import FontNameDropdown from "../component/font-name-dropdown.js";
import LineStyleDropdown from "../component/line-style-dropdown.js";
import HelpDropdown from "../component/help-dropdown.js";
import QrcodeDropdown from "../component/qrcode-dropdown.js";
import ClearFormatDropdown from "../component/clear-format-dropdown.js";
import FontSizeDropdown from "../component/font-size-dropdown.js";
import FormatDropdown from "../component/format-dropdown.js";
import PageSizeDropdown from "../component/page-size-dropdown.js";
import ColorDropdown from "../component/color-dropdown.js";
import BorderDropdown from "../component/border-dropdown.js";
import PaginationButton from "../component/pagination-button.js";
import PaginationInput from "../component/pagination-input.js";
import PrintQualitySlider from "../component/print-quality-slider.js";
import ExportDropdown from "../component/export-dropdown.js";
import PrintDropdown from "../component/print-dropdown.js";
import {
  ToolbarButton as ToolbarButton, ToolbarDropdownButton as ToolbarDropdownButton, ToolbarToggleButton as ToolbarToggleButton, ToolbarLimitedToggleButton as ToolbarLimitedToggleButton, ToolbarCommandButton as ToolbarCommandButton
} from "../component/toolbar-button.js";
import {
  AlignButton as AlignButton, VerticalAlignButton as VerticalAlignButton, BoldButton as BoldButton, ItalicButton as ItalicButton, StrikeButton as StrikeButton, UnderlineButton as UnderlineButton, BorderButton as BorderButton, FindReplaceButton as FindReplaceButton, PaintFormatButton as PaintFormatButton, FontColorButton as FontColorButton, BackgroundColorButton as BackgroundColorButton, FontSizeButton as FontSizeButton, FontNameButton as FontNameButton, FormatButton as FormatButton, FreezeButton as FreezeButton, MergeButton as MergeButton, RedoButton as RedoButton, UndoButton as UndoButton, SaveButton as SaveButton, PrintSettingButton as PrintSettingButton, ViewSettingButton as ViewSettingButton, HelpButton as HelpButton, QrcodeButton as QrcodeButton, ClearFormatButton as ClearFormatButton, ImageButton as ImageButton, CellLineButton as CellLineButton, CellBatchSetRizeButton as CellBatchSetRizeButton, CellExpandButton as CellExpandButton, ViewButton as ViewButton, ChartButton as ChartButton, UploadExcelButton as UploadExcelButton, CustomGroupButton as CustomGroupButton, DynamicMergeButton as DynamicMergeButton, TextWrapButton as TextWrapButton, FillFormLayoutButton as FillFormLayoutButton
} from "../component/toolbar-controls.js";
export { $c as a };
import { syncSelectionScroll, scrollSheetByWheel, scrollByDirection, refreshVerticalScrollbar, refreshHorizontalScrollbar, resetViewport, updatePrintPaper } from "../component/sheet-viewport.js";
import { showSheetToast } from "../component/sheet-toast.js";
var i = require("./module-29.js"), r = ()=>i && i.__esModule ? i.default : i, a = require("./module-30.js"), o = ()=>a && a.__esModule ? a.default : a, s = require("./module-31.js"), l = ()=>s && s.__esModule ? s.default : s, c = require("./module-39.js"), u = ()=>c && c.__esModule ? c.default : c, A = require("./module-40.js"), h = ()=>A && A.__esModule ? A.default : A, d = require("./module-42.js"), f = ()=>d && d.__esModule ? d.default : d, p = require("./module-49.js"), g = ()=>p && p.__esModule ? p.default : p, v = require("./module-50.js"), m = ()=>v && v.__esModule ? v.default : v, y = require("./module-24.js"), w = ()=>y && y.__esModule ? y.default : y, b = require("./module-388.js"), B = ()=>b && b.__esModule ? b.default : b, C = require("./module-1.js"), _ = ()=>C && C.__esModule ? C.default : C, S = require("./module-2.js"), k = ()=>S && S.__esModule ? S.default : S, I = require("./module-118.js"), L = ()=>I && I.__esModule ? I.default : I, M = require("./module-16.js"), T = ()=>M && M.__esModule ? M.default : M, D = require("./module-35.js"), F = ()=>D && D.__esModule ? D.default : D, E = require("./module-19.js"), O = ()=>E && E.__esModule ? E.default : E, P = require("./module-252.js"), N = ()=>P && P.__esModule ? P.default : P, U = require("./module-11.js"), Q = ()=>U && U.__esModule ? U.default : U, R = require("./module-22.js"), H = ()=>R && R.__esModule ? R.default : R, j = require("./module-21.js"), z = ()=>j && j.__esModule ? j.default : j, V = require("./module-28.js"), G = ()=>V && V.__esModule ? V.default : V, W = require("./module-34.js"), K = ()=>W && W.__esModule ? W.default : W, q = require("./module-4.js"), X = ()=>q && q.__esModule ? q.default : q, Y = require("./module-7.js"), J = ()=>Y && Y.__esModule ? Y.default : Y, Z = require("./module-8.js"), $ = ()=>Z && Z.__esModule ? Z.default : Z, tt = require("./module-43.js"), et = ()=>tt && tt.__esModule ? tt.default : tt, nt = require("./module-181.js"), it = ()=>nt && nt.__esModule ? nt.default : nt, rt = require("./module-33.js"), at = ()=>rt && rt.__esModule ? rt.default : rt, ot = require("./module-52.js"), st = ()=>ot && ot.__esModule ? ot.default : ot, lt = require("./module-611.js"), ct = ()=>lt && lt.__esModule ? lt.default : lt, ut = require("./module-36.js"), At = ()=>ut && ut.__esModule ? ut.default : ut, ht = require("./module-77.js"), dt = ()=>ht && ht.__esModule ? ht.default : ht, ft = require("./module-41.js"), pt = ()=>ft && ft.__esModule ? ft.default : ft, gt = require("./module-26.js"), vt = ()=>gt && gt.__esModule ? gt.default : gt, mt = require("./module-9.js"), yt = ()=>mt && mt.__esModule ? mt.default : mt, wt = require("./module-46.js"), bt = ()=>wt && wt.__esModule ? wt.default : wt, xt = require("./module-25.js"), Bt = ()=>xt && xt.__esModule ? xt.default : xt, Ct = require("./module-44.js"), _t = ()=>Ct && Ct.__esModule ? Ct.default : Ct, St = require("./module-37.js"), kt = ()=>St && St.__esModule ? St.default : St, It = require("./module-0.js");
var Ot = require("./module-10.js")
var ee = require("./module-184.js"), ne = ()=>ee && ee.__esModule ? ee.default : ee, ie = require("./module-180.js"), re = ()=>ie && ie.__esModule ? ie.default : ie;





var Ae = require("./module-6.js"), he = ()=>Ae && Ae.__esModule ? Ae.default : Ae, de = require("./module-14.js"), fe = ()=>de && de.__esModule ? de.default : de, pe = require("./module-5.js"), ge = ()=>pe && pe.__esModule ? pe.default : pe;
function ye(t, e, n) {
    return e = ge()(e), fe()(t, we() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function we() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (we = function() {
        return !!t;
    })();
}
var xe = require("./module-15.js");


var ke = require("./module-84.js");
















function tn(t, e) {
    var n = void 0 !== g() && m()(t) || t["@@iterator"];
    if (!n) {
        if (w()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return en(t, e);
                var i = kt()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? f()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? en(t, e) : void 0;
            }
        }(t)) || e && t && "number" == typeof t.length) {
            n && (t = n);
            var i = 0, r = function() {};
            return {
                s: r,
                n: function() {
                    return i >= t.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: t[i++]
                    };
                },
                e: function(t) {
                    throw t;
                },
                f: r
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a, o = !0, s = !1;
    return {
        s: function() {
            n = n.call(t);
        },
        n: function() {
            var t = n.next();
            return o = t.done, t;
        },
        e: function(t) {
            s = !0;
            a = t;
        },
        f: function() {
            try {
                o || null == n.return || n.return();
            } finally{
                if (s) throw a;
            }
        }
    };
}
function en(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}




var cn = require("./module-248.js");


































































var Li = require("./module-83.js");

















var Xi = require("./module-134.js");










































































var Ba = require("./module-45.js"), ka = (require("./module-1005.js"), require("./module-20.js"));
import Toolbar from '../component/toolbar.js';
import { normalizeSheetData } from '../component/sheet-data-normalizer.js';
import { getUploadImageUrl, mountImageFromSelection, loadImageLayer, loadBarcodeLayer, loadQRCodeLayer, createChartAtSelection, loadChartLayer, registerLayer, applyLayerBackground, clearLayerVirtualSpan, setBackendPrintMode, selectLayerById, deleteSelectedChartLayer, removeLayerById } from '../component/sheet-layer-loader.js';



var Oa = require("./module-12.js");



function Qa(t, e, n) {
    return e = ge()(e), fe()(t, Ra() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function Ra() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (Ra = function() {
        return !!t;
    })();
}
var ja = require("./module-81.js");
function za(t, e, n) {
    return e = ge()(e), fe()(t, Va() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function Va() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (Va = function() {
        return !!t;
    })();
}

function Wa(t, e, n) {
    return e = ge()(e), fe()(t, Ka() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function Ka() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (Ka = function() {
        return !!t;
    })();
}
var Xa = require("./module-307.js"), Ya = ()=>Xa && Xa.__esModule ? Xa.default : Xa;
function Ja(t, e, n) {
    return e = ge()(e), fe()(t, Za() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function Za() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (Za = function() {
        return !!t;
    })();
}
var eo = require("./module-612.js"), no = require("./module-250.js"), io = ()=>no && no.__esModule ? no.default : no;
io().registerMap("china", eo);

function so(t, e, n) {
    return e = ge()(e), fe()(t, lo() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function lo() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (lo = function() {
        return !!t;
    })();
}



























import RpBar from '../component/rpbar.js';
function Zo(t, e, n) {
    return e = ge()(e), fe()(t, $o() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function $o() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return ($o = function() {
        return !!t;
    })();
}

function es(t, e, n) {
    return e = ge()(e), fe()(t, ns() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function ns() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (ns = function() {
        return !!t;
    })();
}

function rs(t, e, n) {
    return e = ge()(e), fe()(t, as() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function as() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (as = function() {
        return !!t;
    })();
}

;

var ds = require("./module-306.js"), fs = require("./module-138.js"), ps = require("./module-107.js"), gs = ()=>ps && ps.__esModule ? ps.default : ps;
function ms(t, e, n) {
    return e = ge()(e), fe()(t, ys() ? he()(e, n || [], ge()(t).constructor) : e.apply(t, n));
}
function ys() {
    try {
        var t = !Boolean.prototype.valueOf.call(he()(Boolean, [], function() {}));
    } catch (t) {}
    return (ys = function() {
        return !!t;
    })();
}

function Cs(t, e) {
    var n = void 0 !== g() && m()(t) || t["@@iterator"];
    if (!n) {
        if (w()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return _s(t, e);
                var i = kt()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? f()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? _s(t, e) : void 0;
            }
        }(t)) || e && t && "number" == typeof t.length) {
            n && (t = n);
            var i = 0, r = function() {};
            return {
                s: r,
                n: function() {
                    return i >= t.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: t[i++]
                    };
                },
                e: function(t) {
                    throw t;
                },
                f: r
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a, o = !0, s = !1;
    return {
        s: function() {
            n = n.call(t);
        },
        n: function() {
            var t = n.next();
            return o = t.done, t;
        },
        e: function(t) {
            s = !0;
            a = t;
        },
        f: function() {
            try {
                o || null == n.return || n.return();
            } finally{
                if (s) throw a;
            }
        }
    };
}
function _s(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}






var Ds = require("./module-59.js"), Es = require("./module-156.js"), Os = ()=>Es && Es.__esModule ? Es.default : Es, Ps = require("./module-318.js"), Ns = require("./module-58.js"), Us = require("./module-160.js");
function Qs(t, e) {
    var n = Q()(t);
    if (r()) {
        var i = r()(t);
        e && (i = Bt()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function Rs(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? J()(n = Qs(Object(r), !0)).call(n, function(e) {
            F()(t, e, r[e]);
        }) : l() ? u()(t, l()(r)) : J()(i = Qs(Object(r))).call(i, function(e) {
            h()(t, e, o()(r, e));
        });
    }
    return t;
}
window.dayjs = Os();
var Hs, zs = require("./module-614.js"), Ys = require("./module-106.js"), Js = ()=>Ys && Ys.__esModule ? Ys.default : Ys, Zs = require("./module-316.js");
require("./module-570.js");
function $s(t, e) {
    var n = Q()(t);
    if (r()) {
        var i = r()(t);
        e && (i = Bt()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function tl(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? J()(n = $s(Object(r), !0)).call(n, function(e) {
            F()(t, e, r[e]);
        }) : l() ? u()(t, l()(r)) : J()(i = $s(Object(r))).call(i, function(e) {
            h()(t, e, o()(r, e));
        });
    }
    return t;
}
Vue.use(Zs.a);
var el = {};



function cl(t, e) {
    var n = Q()(t);
    if (r()) {
        var i = r()(t);
        e && (i = Bt()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function ul(t) {
    for(var e = 1; e < arguments.length; e++){
        var n, i, r = null != arguments[e] ? arguments[e] : {};
        e % 2 ? J()(n = cl(Object(r), !0)).call(n, function(e) {
            F()(t, e, r[e]);
        }) : l() ? u()(t, l()(r)) : J()(i = cl(Object(r))).call(i, function(e) {
            h()(t, e, o()(r, e));
        });
    }
    return t;
}

function hl(t, e) {
    var n = void 0 !== g() && m()(t) || t["@@iterator"];
    if (!n) {
        if (w()(t) || (n = function(t, e) {
            if (t) {
                var n;
                if ("string" == typeof t) return dl(t, e);
                var i = kt()(n = ({}).toString.call(t)).call(n, 8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name), "Map" === i || "Set" === i ? f()(t) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? dl(t, e) : void 0;
            }
        }(t)) || e && t && "number" == typeof t.length) {
            n && (t = n);
            var i = 0, r = function() {};
            return {
                s: r,
                n: function() {
                    return i >= t.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: t[i++]
                    };
                },
                e: function(t) {
                    throw t;
                },
                f: r
            };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var a, o = !0, s = !1;
    return {
        s: function() {
            n = n.call(t);
        },
        n: function() {
            var t = n.next();
            return o = t.done, t;
        },
        e: function(t) {
            s = !0;
            a = t;
        },
        f: function() {
            try {
                o || null == n.return || n.return();
            } finally{
                if (s) throw a;
            }
        }
    };
}
function dl(t, e) {
    (null == e || e > t.length) && (e = t.length);
    for(var n = 0, i = Array(e); n < e; n++)i[n] = t[n];
    return i;
}
function fl(t, e) {
    var n = Q()(t);
    if (r()) {
        var i = r()(t);
        e && (i = Bt()(i).call(i, function(e) {
            return o()(t, e).enumerable;
        }));
        n.push.apply(n, i);
    }
    return n;
}
function pl(t, e) {
    var n, i = this;
    return function() {
        for(var r = i, a = arguments.length, o = new Array(a), s = 0; s < a; s++)o[s] = arguments[s];
        var l = o;
        n || (n = z()(function() {
            n = null;
            t.apply(r, l);
        }, e));
    };
}

function vl(t, e, n) {
    var i = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (-1 !== e || -1 !== n) {
        var a = this.table, o = this.selector, s = this.toolbar, l = (this.layerList, this.data.settings);
        if (l) {
            var c;
            if (!0 === l.readOnly) {
                var u, A = this.data.rows.getCell(e, n);
                if (null != A && A.fillForm) return;
                if (!this.data.isSubmitForm && null != A && A.text && "img" === (null == A ? void 0 : A.display)) return void (null == this || null === (u = this.uiViewApp) || void 0 === u || u.viewerImg([
                    A.text
                ]));
                if (A && A.display && ("richText" === A.display || "barcode" === A.display || "qrcode" === A.display || "img" === A.display)) return;
                return void o.setForReadonly(e, n);
            }
            if (l.readOnlyCol && G()(c = l.readOnlyCol).call(c, n)) return void o.setForReadonly(e, n);
        }
        t ? o.setEnd(e, n, r) : o.set(e, n, i);
        s.reset();
        a.render();
    }
}
function ml(t, e) {
    var n, i, r = this.selector, a = this.data, o = a.rows, s = a.cols, l = O()(r.indexes, 2), c = l[0], u = l[1], A = r.range, h = A.eri, d = A.eci;
    if (t) {
        var f = O()(r.moveIndexes, 2);
        c = f[0];
        u = f[1];
    }
    "left" === e ? u > 0 && (u -= 1) : "right" === e ? (d !== u && (u = d), u < s.len - 1 && (u += 1)) : "up" === e ? c > 0 && (c -= 1) : "down" === e ? (h !== c && (c = h), c < o.len - 1 && (c += 1)) : "row-first" === e ? u = 0 : "row-last" === e ? u = s.len - 1 : "col-first" === e ? c = 0 : "col-last" === e && (c = o.len - 1);
    t && (r.moveIndexes = [
        c,
        u
    ]);
    vl.call(this, t, c, u);
    syncSelectionScroll(this);
    null === (n = this.vmTextEditor) || void 0 === n || n.handleHitTarget(r.indexes[0], r.indexes[1]);
    null === (i = this.fillFormDesign) || void 0 === i || i.clickCell({
        ri: c,
        ci: u
    });
}
function yl(t) {
    if (0 === t.buttons && t.target.className !== "".concat(Ot.a, "-resizer-hover")) {
        var e = t.offsetX, n = t.offsetY, i = this.rowResizer, r = this.colResizer, a = this.tableEl, o = this.data, s = o.rows, l = o.cols;
        if (e > l.indexWidth && n > s.height) {
            i.hide();
            r.hide();
            var c = o.scroll, u = c.x, A = c.y, h = e - (Number(o.printElWidth) - u);
            if (h < 62 && h > 58) {
                var d = a.box(), f = {
                    left: e,
                    top: n - 12.5,
                    height: 25,
                    width: 8,
                    print: !0
                };
                r.printShow(f, {
                    height: d.height
                });
            }
            var p = n - (Number(o.printElHeight) - A);
            if (p < 26 && p > 24) {
                var g = a.box(), v = {
                    left: e - 12,
                    top: n,
                    height: 8,
                    width: 24,
                    print: !0
                };
                i.printShow(v, {
                    width: g.width
                });
            }
            bl.call(this, t);
        } else {
            var m = a.box(), y = o.getCellRectByXY(t.offsetX, t.offsetY);
            y.ri >= 0 && -1 === y.ci ? (y.width = l.indexWidth, i.show(y, {
                width: m.width
            })) : i.hide();
            -1 === y.ri && y.ci >= 0 ? (y.height = s.height, r.show(y, {
                height: m.height
            })) : r.hide();
        }
    }
}
var wl = null;
function bl(t) {
    var e = this, n = this.data, i = n.cols, r = n.rows, a = t.offsetX, o = t.offsetY, s = Object(Ds.d)(a) - Object(Ds.d)(i.indexWidth), l = Object(Ds.d)(o) - Object(Ds.d)(r.height), c = function(t) {
        return 1 === window.devicePixelRatio ? t : t / window.devicePixelRatio;
    };
    n.markData.length && z()(function() {
        if (n.markData.length) {
            var t, a = K()(t = n.markData).call(t, function(t) {
                var e = O()(t.rect, 4), n = e[0], i = e[1], r = e[2], a = e[3];
                return s >= a - 5 && s <= i && l >= n && l <= r + 5;
            });
            if (a) {
                var o = O()(a.rect, 4), u = o[0], A = (o[1], o[2], o[3]), h = ke.a[a.markKey], d = u + Object(Ds.d)(r.height), f = A + Object(Ds.d)(i.indexWidth);
                if (wl) {
                    var p;
                    wl.innerHTML = h.desc;
                    wl.style = X()(p = "left:".concat(c(f), "px;top:")).call(p, c(d), "px;display:block;transform:translate(-50%, 10px);");
                } else {
                    var g, v = document.createElement("div");
                    v.className = "".concat(Ot.a, "-tooltip");
                    v.innerHTML = h.desc;
                    v.style = X()(g = "left:".concat(c(f), "px;top:")).call(g, c(d), "px;");
                    e.el.el.appendChild(v);
                    wl = v;
                }
            } else wl && (wl.style = "display:none;");
        }
    }, 500);
}












function El() {
    this.onSettingEvent("export-config");
}
function Ol() {
    if (this.data.isSubmitForm) {
        var t;
        null === (t = this.vmUiDesign) || void 0 === t || t.showViewToolbarSettingsModal();
    } else {
        var e = this.data.rpbar;
        this.onSettingEvent("view-setting", e);
    }
}
function Pl() {
    var t = this;
    this.data.clearMerge().then(function(e) {
        e.length > 0 && t.custTip("清除历史合并单元格:" + et()(e));
    });
}
function Nl(t, e) {
    if (e) {
        var n = e.top, i = e.left;
        this.loopBlockMenu.setPosition(i, n, t);
    } else this.loopBlockMenu.hide();
}























function sc(t) {
    var e = this.data, n = this.editor, i = t.offsetX, r = t.offsetY, a = t.metaKey, o = t.ctrlKey;
    qc.call(this);
    var s = e.getCellRectByXY(i, r), l = (s.left, s.top, s.width, s.height, s.ri), c = s.ci, u = e.getCell(l, c), A = e.expressionCellInfo, h = A.text, d = [
        "date",
        "math",
        "str",
        "color",
        "condition",
        "judge"
    ];
    if (-1 != l && -1 != c) if ("cell" == A.type) {
        var f = Object(Ba.e)(c, l);
        h = a || o ? h.replace(/\(.*\)/, function(t) {
            if (t = t.replace(/\(|\)/g, ""), G()(t).call(t, f)) return "(".concat(t, ")");
            var e, n, i = t.length ? "," : "";
            return X()(e = X()(n = "(".concat(t)).call(n, i)).call(e, f, ")");
        }) : h.replace(/\(.*\)/, "(".concat(f, ")"));
        n.setText(h, h.length - 2);
        A.text = h;
    } else if ("db" == A.type) if (null != u && u.text) {
        /^[#|$]{.+}$/.test(u.text) ? (h = h.replace(/\(.*\)/, "(".concat(u.text, ")")), n.setText(h, h.length - 2), A.text = h) : n.setText(h, h.length - 2);
    } else n.setText(h, h.length - 2);
    else if (G()(d).call(d, A.type)) {
        var p = Object(Ba.e)(c, l);
        h = h.replace(/\(.*\)/, "(".concat(p, ")"));
        n.setText(h, h.length - 2);
        A.text = h;
    } else n.setText(h, h.length - 2);
    else n.setText(h, h.length - 2);
}
function lc(t) {
    var e, n, i, r, a, o = this, s = this.selector, l = this.data, c = this.table, u = this.sortFilter;
    qc.call(this);
    var A = t.offsetX, h = t.offsetY;
    if (this.layerList && this.layerList.length > 0) {
        var d, f = {
            x: A,
            y: h
        }, p = hl(this.layerList);
        try {
            for(p.s(); !(d = p.n()).done;){
                var g = d.value, v = g.getLayerRect(), m = v.width, y = v.height, w = v.row, b = v.col, x = l.getRCPosition(w, b);
                pt()(x, {
                    width: m,
                    height: y
                });
                g.isBackend && (this.insideLayerItem = g);
                g.isBackendImg && (this.insideLayerImg = g);
                !0 === isPointInLayerRect(x, f) && (console.log("在内部"), g.commonBackend || g.showContainer());
            }
        } catch (t) {
            p.e(t);
        } finally{
            p.f();
        }
    }
    console.log("鼠标点击事件,offsetX=" + A + ",offsetY=" + h);
    var B = t.target.className === "".concat(Ot.a, "-selector-corner");
    !0 === l.settings.readOnly && (h += 25);
    var C = l.getCellRectByXY(A, h), _ = C.left, S = C.top, k = C.width, I = C.height;
    s.setCellRect(C);
    var L = C.ri, M = C.ci, T = l.getCell(L, M);
    console.log("ri:" + L + ",ci:" + M, C);
    null === (e = this.vmTextEditor) || void 0 === e || e.handleHitTarget(L, M);
    null === (n = this.fillFormView) || void 0 === n || n.vmViewInstance.handleHitTarget(L, M);
    z()(function() {
        o.onSettingEvent("clickcell", pt()({}, l.getCell(L, M), {
            ri: L,
            ci: M,
            width: k,
            height: I
        }));
    }, 50);
    this.clickCell = {
        ri: L,
        ci: M
    };
    var D, F = l.autoFilter;
    if (G()(F).call(F, L, M) && _ + k - 20 < A && S + I - 20 < h) {
        var E = F.items(M, function(t, e) {
            return l.rows.getCell(t, e);
        });
        return u.set(M, E, F.getFilter(M), F.getSort(M)), void u.setOffset({
            left: _,
            top: S + I + 2
        });
    }
    (t.shiftKey || (B ? s.showAutofill(L, M) : vl.call(this, !1, L, M), mouseMoveUp(window, function(t) {
        var e = l.getCellRectByXY(t.offsetX, t.offsetY);
        L = e.ri;
        M = e.ci;
        B ? s.showAutofill(L, M) : 1 !== t.buttons || t.shiftKey || vl.call(o, !0, L, M, !0, !0);
        scrollHorizNearViewportEdge.call(o, t);
    }, function() {
        B && l.autofill(s.arange, "all", function(t) {
            return showSheetToast("Tip", t);
        }) && c.render();
        s.hideAutofill();
        applyPaintFormat.call(o);
    })), B || 1 !== t.buttons || t.shiftKey && vl.call(this, !0, L, M), T && H()(i = [
        "qrcode",
        "img",
        "barcode"
    ]).call(i, T.display) >= 0 && selectLayerForCellRendering.call(this, T), null !== (r = this.layerList) && void 0 !== r && r.length) && J()(D = this.layerList).call(D, function(t) {
        var e;
        null === (e = t.el) || void 0 === e || e.removeClass("active");
    });
    null === (a = this.fillFormDesign) || void 0 === a || a.clickCell({
        cell: T,
        ri: L,
        ci: M
    });
}













function xc(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "finished", n = this.data, i = this.table, r = this.selector;
    if (!0 !== n.settings.readOnly) {
        if (t && st()(t).call(t, "=DB")) {
            var a = O()(r.indexes, 2), o = a[0], s = a[1];
            this.onValidate("editor", {
                ri: o,
                ci: s,
                text: t
            });
        }
        n.setSelectedCellText(t, e);
        "finished" === e && i.render();
    }
}
function Bc(t, e) {
    var n = this, i = this.data;
    if ("insert-row" === t) i.insert("row", e > 0 ? e : 1);
    else if ("delete-row" === t) i.delete("row");
    else if ("insert-column" === t) i.insert("column", e > 0 ? e : 1);
    else if ("delete-column" === t) i.delete("column");
    else if ("delete-cell" === t) i.deleteCell();
    else if ("delete-cell-format" === t) i.deleteCell("format");
    else if ("delete-cell-configAndFormat" === t) i.deleteCell("configAndFormat"), i.deleteConfig();
    else if ("delete-cell-text" === t) {
        var r;
        i.deleteCell("text");
        1 != i.isSubmitForm && i.clearUndefinedRow();
        var a = this.selector;
        null === (r = this.vmTextEditor) || void 0 === r || r.handleHitTarget(a.indexes[0], a.indexes[1]);
    } else if ("cell-printable" === t) {
        var o = this.selector.range;
        this.data.changeData(function() {
            o.each(function(t, e) {
                if (null !== n.data.rows.get(t)) {
                    var i = n.data.rows.getCell(t, e);
                    console.log("CELL", i);
                    null !== i && (i.printable = !0);
                }
            });
        });
    } else if ("cell-non-printable" === t) {
        var s = this.selector.range;
        this.data.changeData(function() {
            s.each(function(t, e) {
                if (null !== n.data.rows.get(t)) {
                    var i = n.data.rows.getCell(t, e);
                    console.log("CELL", i);
                    null !== i && (i.printable = !1);
                }
            });
        });
    } else if ("cell-editable" === t) {
        var l = this.selector.range;
        this.data.changeData(function() {
            l.each(function(t, e) {
                if (null !== n.data.rows.get(t)) {
                    var i = n.data.rows.getCell(t, e);
                    console.log("CELL", i);
                    null !== i && (i.editable = !0);
                }
            });
        });
    } else if ("cell-non-editable" === t) {
        var c = this.selector.range;
        this.data.changeData(function() {
            c.each(function(t, e) {
                if (null !== n.data.rows.get(t)) {
                    var i = n.data.rows.getCell(t, e);
                    console.log("CELL", i);
                    null !== i && (i.editable = !1);
                }
            });
        });
    }
    clearSheetClipboard.call(this);
    refreshSheetLayout.call(this);
}

function _c(t) {
    var e = this, n = getUploadImageUrl(this);
    Object(Oa.z)(t, n).then(function(t) {
        mountImageFromSelection(e, {
            src: t.message
        });
        e.toolbar.InsertImgEl.img.el.value = "";
    }).catch(function(t) {
        e.custTip(t);
    });
}
function Sc(t) {
    var e = this, n = this, i = this.data.settings, r = i.domain, a = i.uploadExcelUrl;
    a || (a = Ot.b);
    Object(Oa.z)(t, r + a).then(function(t) {
        e.onUploadExcel(t);
    }).catch(function(t) {
        n.custTip(t);
    });
}













function Rc(t) {
    var e;
    if (t.text && 0 != at()(e = t.text).call(e).length && (!t.rendered || !this.table.cellLayerRendered(t.rendered))) {
        console.log("cell.rendered addCellLayer", t.rendered);
        var n, i = t.left, r = t.top, a = t.ri, o = t.ci, s = t.width, l = t.height, c = t.text, u = t.config, A = this.data.getCellLayerConfig(u);
        if ("richText" === t.display) {
            var h = this.data.settings, d = h.domain, f = h.viewLocalImage;
            n = new WindowLayer({
                src: c,
                domain: d,
                viewLocalImage: f,
                top: r,
                left: i,
                width: s + "",
                height: l + "",
                cell: t,
                ri: a,
                ci: o,
                sheet: this
            }).initRCPosition(a, o);
        } else if ("img" === t.display) {
            var p = this.data.settings, g = p.domain, v = p.viewLocalImage;
            n = new CellImageLayer({
                src: c,
                domain: g,
                viewLocalImage: v,
                top: r,
                left: i,
                width: s + "",
                height: l + "",
                cell: this.data.rows.getCell(a, o)
            }).initRCPosition(a, o);
        } else if ("base64Img" === t.display) {
            var m = this.data.settings, y = m.domain, w = m.viewLocalImage;
            n = new Base64ImageLayer({
                src: c,
                domain: y,
                viewLocalImage: w,
                top: r,
                left: i,
                width: s + "",
                height: l + "",
                cell: this.data.rows.getCell(a, o)
            }).initRCPosition(a, o);
        } else if ("qrcode" === t.display) {
            var b = s > l ? l : s, x = pt()({
                height: b,
                width: b
            }, A, {
                text: c
            });
            (n = new QRCodeLayer({
                top: r,
                left: i,
                width: x.width,
                height: x.height,
                jsonString: et()(x)
            }, this.data.settings.win).initRCPosition(a, o)).changePostionTop();
        } else if ("barcode" === t.display) {
            var B = pt()({
                height: l,
                displayValue: !1
            }, A, {
                barcodeContent: c
            });
            n = new BarcodeLayer({
                top: r,
                left: i,
                width: s,
                height: l,
                jsonString: et()(B)
            }).initRCPosition(a, o);
        }
        n.fixedLayer();
        n.disable();
        n.addClass("cell-layer");
        this.overlayerCEl.child(n.el);
        this.cellProp(a, o, {
            rendered: n.getLayerId()
        }, !1);
        this.table.addCellLayer(n);
    }
}
function Hc() {
    var t = this;
    return new (vt())(function(e) {
        var n, i = [], r = [], a = [], o = [], s = hl(t.layerList);
        try {
            for(s.s(); !(n = s.n()).done;){
                var l = n.value, c = l.getJsonData();
                if (!1 !== c) {
                    var u = l.getLayerType();
                    "img" === u ? i.push(c) : "chart" === u ? r.push(c) : "barcode" === u ? a.push(c) : "qrcode" === u && o.push(c);
                }
            }
        } catch (t) {
            s.e(t);
        } finally{
            s.f();
        }
        e({
            background: t.background.getInfo(),
            imgList: i,
            chartList: r,
            barcodeList: a,
            qrcodeList: o
        });
    });
}
function jc(t, e) {
    var n, i = this.data;
    if ("undo" === t) this.undo();
    else if ("print-setting" === t) emitPrintSetting.call(this);
    else if ("view-setting" === t) Ol.call(this);
    else if ("view" === t) ;
    else if ("redo" === t) this.redo();
    else if ("img" === t) _c.call(this, e);
    else if ("uploadExcel" === t) {
        if ("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" !== e.type && "application/vnd.ms-excel" !== e.type) return void this.custTip("请选择Excel文件");
        Sc.call(this, e);
    } else if ("chart" === t) {
        var r = this.selector.cellRect, a = r.left, o = r.top, s = r.ri, l = r.ci;
        this.onAddChart({
            left: a,
            top: o,
            row: s,
            col: l
        });
    } else if ("barcode" === t) this.addBarcode();
    else if ("qrcode" === t) "barcode" === e ? this.addBarcode() : this.addQrcode();
    else if ("cell-exp" === t) this.cellExpressHandler();
    else if ("cell-line" === t) this.cellLineHandler();
    else if ("save" === t) this.saveReportData();
    else if ("print" === t) i.printPage(this.layerList);
    else if ("paintformat" === t) !0 === e ? (copySelection.call(this), this.el.addClass("gss")) : (clearSheetClipboard.call(this), this.el.removeClass("gss"));
    else if ("clearformat" === t) "clearformat" == e ? Bc.call(this, "delete-cell-format") : "clearConfigAndFormat" == e && Bc.call(this, "delete-cell-configAndFormat");
    else if ("link" === t) ;
    else if ("autofilter" === t) this.custTip("此功能正在开发");
    else if ("freeze" === t) e ? this.onSettingEvent("freezeLineColor") : this.freeze(!1);
    else if ("error" === t) this.custTip(e);
    else if ("format" === t && H()(n = [
        "img",
        "barcode",
        "qrcode"
    ]).call(n, e) >= 0) {
        var c = i.selector, u = c.ri, A = c.ci;
        this.cellProp(u, A, {
            display: e
        });
    } else if ("cell-batch-set-rize" == t) this.onSettingEvent("batch-size-setting");
    else if ("findReplace" == t) this.onSettingEvent("find-replace");
    else if ("fillFormLayout" == t) this.setFillFormLayout({
        layout: e,
        isRender: !0
    });
    else if ("customGroup" == t) {
        var h;
        e ? toggleCustomGroupExpression.call(this, !0) : (toggleCustomGroupExpression.call(this, !1), this.toolbar.reset());
        null === (h = this.vmTextEditor) || void 0 === h || h.reloadValue();
    } else if ("dynamicMerge" == t) e ? assignSelectedCells.call(this, "dynamicMerge", 1) : (deleteSelectedCellProperty.call(this, "dynamicMerge"), this.toolbar.reset());
    else {
        if (i.setSelectedCellAttr(t, e), "formula" !== t || i.selector.multiple() || activateSelectedCell.call(this), "format" === t && "normal" === e) {
            var d = i.selector, f = d.ri, p = d.ci;
            this.clearCellFormat(f, p);
        }
        refreshSheetLayout.call(this);
    }
}
function zc() {
    Object(Oa.s)() && (localStorage.getItem("safariPrintTipFlag") || (window.vm || (window.vm = new Vue), vm.$Message.warning({
        render: function(t) {
            return t("div", {
                class: "jm-sheet-tips-text"
            }, "Safari浏览器须手动去掉勾选页眉页脚，才能打印正常");
        },
        duration: 4
    }), localStorage.setItem("safariPrintTipFlag", 1)));
}
function Vc(t, e) {
    var n, i = this, r = this.data, a = [
        "last",
        "next",
        "first",
        "end",
        "pageSize"
    ], o = null;
    if ("object" === L()(t) && (o = t, t = t.type), "exportExcel_page" === t) this.onExportExcelPage(r.settings);
    else if ("back_previous" === t) this.onSettingEvent("back_previous");
    else if ("tip" === t) this.custTip(e);
    else if (G()(n = [
        "exportExcel_pdf",
        "zoom_print",
        "all_zoom_print"
    ]).call(n, t)) "zoom_print" == t && (x.spreadsheet.isZoomPrint = 1, zc()), "all_zoom_print" == t && (x.spreadsheet.isAllZoomPrint = 1, zc()), this.onSettingEvent("pdf", "exportExcel_pdf" == t ? "pdf" : t);
    else if ("export_img" === t) this.onSettingEvent("export_img");
    else if ("exportText_pdf" === t) this.onSettingEvent("iText_pdf");
    else if ("exportExcel_all" === t) this.onExportExcelAll(r.settings);
    else if ("exportExcel_bigData" == t) this.onExportBigDataExcel(r.settings);
    else if ("print_screen" === t) this.verticalScrollbar.move({
        top: 0
    }), z()(function() {
        var t = i.table.cellLayerList;
        r.printPage(i.rpbar, i.layerList, t && t.length > 0);
    }, 500);
    else if ("pdf" === t) r.saveAsPdf(this.rpbar, this.layerList, this.data.settings.pdfName);
    else if ("print_all" === t) this.onSettingEvent("print_all");
    else if ("print_selector" === t) r.printPageArea(this.rpbar, this.layerList);
    else if ("print_table" === t || "print" === t || "print_current" === t) zc(), "print_current" === t && (x.spreadsheet.print_current = !0), this.onSettingEvent("print_table");
    else if ("slider" === t) r.changePrintDegree(e);
    else if (G()(a).call(a, t)) {
        var s = this.rpbar.btn_input.input.el, l = r.settings, c = l.getPageResult, u = l.page;
        c || "function" == typeof c || (c = function() {});
        var A = this.rpbar.btn_first.btn.el, h = this.rpbar.btn_next.btn.el, d = this.rpbar.btn_last.btn.el, f = this.rpbar.btn_end.btn.el, p = this.data.settings.total, g = void 0 === p ? 1 : p;
        A.disabled = !1;
        h.disabled = !1;
        d.disabled = !1;
        f.disabled = !1;
        var v = Number(u || 1);
        "last" === t ? (v -= 1) <= 1 && (A.disabled = !0, d.disabled = !0, v = 1) : "next" === t ? (v += 1) >= g && (h.disabled = !0, f.disabled = !0) : "first" === t ? (v = 1, A.disabled = !0, d.disabled = !0) : "end" === t ? (v = g, h.disabled = !0, f.disabled = !0) : "pageSize" === t && (r.settings.pageSize = o.key);
        s.value = v;
        this.data.settings.page = v;
        c(v, r.settings.pageSize, t);
    }
}
function Gc(t, e, n, i) {
    this.data.setAutoFilter(t, e, n, i);
    refreshSheetLayout.call(this);
}
function Wc() {
    var t = this.selector.cellRect, e = t.ri, n = t.ci;
    e >= 0 && n >= 0 ? this.loopBlockMenu.disabledMenuItem({
        disabledArr: [
            "hiddenRows",
            "hiddenCols"
        ]
    }) : (-1 == e && this.loopBlockMenu.disabledMenuItem({
        disabledArr: [
            "delete-row",
            "hiddenRows"
        ]
    }), -1 == n && this.loopBlockMenu.disabledMenuItem({
        disabledArr: [
            "delete-col",
            "hiddenCols"
        ]
    }));
}
function Kc() {
    this.tableCellInput = !1;
}
function qc() {
    this.tableCellInput = !0;
}
function Xc() {
    var t, e, n, i, r, a, o = this, s = this.overlayerEl, l = this.rowResizer, c = this.colResizer, u = this.verticalScrollbar, A = this.horizontalScrollbar, h = this.editor, d = this.contextMenu, f = this.loopBlockMenu, p = this.data, g = this.toolbar, v = this.modalValidation, m = this.modalInput, y = this.sortFilter;
    s.on("mousemove", function(t) {
        yl.call(o, t);
    }).on("mousedown", function(t) {
        if (2 === t.buttons) {
            var e = o.data.selector.range;
            o.data.xyInSelectedRect(t.offsetX, t.offsetY) || 0 == e.sci && e.eri != e.sri && o.data.xyInSelectedRect(t.offsetX, t.offsetY, !0) ? (Wc.call(o), d.setPosition(t.offsetX, t.offsetY), Kc.call(o), t.stopPropagation()) : (h.clear(), lc.call(o, t), Wc.call(o), d.setPosition(t.offsetX, t.offsetY), Kc.call(o), t.stopPropagation());
        } else if (2 === t.detail) activateSelectedCell.call(o);
        else {
            var n;
            p.expressionCellInfo ? sc.call(o, t) : (h.clear(), lc.call(o, t));
            null === (n = o.fillFormView) || void 0 === n || n.handlePageMousedown();
        }
    }).on("mousewheel.stop", function(t) {
        scrollSheetByWheel(o, t);
    });
    t = s.el;
    n = (e = {
        move: function(t, e) {
            scrollByDirection(o, t, e);
        }
    }).move;
    i = e.end;
    r = 0;
    a = 0;
    bind(t, "touchstart", function(t) {
        var e = t.touches[0], n = e.pageX, i = e.pageY;
        r = n;
        a = i;
    });
    bind(t, "touchmove", function(t) {
        if (n) {
            var e = t.changedTouches[0], i = e.pageX, o = e.pageY, s = i - r, l = o - a;
            (Math.abs(s) > 10 || Math.abs(l) > 10) && (calTouchDirection(s, l, t, n), r = i, a = o);
            t.preventDefault();
        }
    });
    bind(t, "touchend", function(t) {
        if (i) {
            var e = t.changedTouches[0], n = e.pageX, o = e.pageY;
            calTouchDirection(n - r, o - a, t, i);
        }
    });
    g.change = function(t, e) {
        return jc.call(o, t, e);
    };
    y.ok = function(t, e, n, i) {
        return Gc.call(o, t, e, n, i);
    };
    l.finishedFn = function(t, e) {
        resizeSheetRowHeight.call(o, t, e);
    };
    c.finishedFn = function(t, e) {
        resizeSheetColumnWidth.call(o, t, e);
    };
    u.moveFn = function(t, e) {
        scrollSheetVerticallyBy.call(o, t, e);
    };
    A.moveFn = function(t, e) {
        scrollSheetHorizontallyBy.call(o, t, e);
    };
    h.change = function(t, e) {
        var n;
        o.clearFindReplace({
            clear: "info"
        });
        xc.call(o, e, t);
        null === (n = o.vmTextEditor) || void 0 === n || n.handleInput(e);
    };
    v.change = function(t) {
        if ("save" === t) {
            for(var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++)n[i - 1] = arguments[i];
            p.addValidation.apply(p, n);
        } else p.removeValidation();
    };
    d.itemClick = function(t, e) {
        var n;
        "error" != t ? (qc.call(o), "validation" === t ? v.setValue(p.getSelectedValidation()) : "export-config" === t ? El.call(o) : "copy" === t ? copySelection.call(o) : "cut" === t ? cutSelection.call(o) : "paste" === t ? pasteSelection.call(o, "all") : "paste-value" === t ? pasteSelection.call(o, "text") : "paste-format" === t ? pasteSelection.call(o, "format") : "background" === t ? emitBackgroundSetting.call(o) : G()(n = [
            "loop-block",
            "zoned-edition",
            "dynamic-merge",
            "custom-group",
            "fixed-head",
            "fixed-tail",
            "hide",
            "other",
            "subTableOrCollection"
        ]).call(n, t) ? Nl.call(o, t, e) : "clearMerge" === t ? Pl.call(o) : "cancleBackend" === t ? o.cancleBackend() : Bc.call(o, t, e)) : o.custTip(e);
    };
    f.itemClick = function(t, e) {
        if ("setting" === t) if ("zoned-edition" == e) applyZonedEdition.call(o);
        else if ("loop-block" == e) applyLoopBlock.call(o);
        else if ("dynamic-merge" == e) assignSelectedCells.call(o, "dynamicMerge", 1);
        else if ("custom-group" == e) {
            var n;
            toggleCustomGroupExpression.call(o, !0);
            null === (n = o.vmTextEditor) || void 0 === n || n.reloadValue();
        } else "fixed-head" == e ? setFixedPrintRows.call(o, !0, !0) : "fixed-tail" == e ? setFixedPrintRows.call(o, !1, !0) : "hidden" == e ? toggleHiddenCells.call(o, !0) : "hiddenRows" === e ? toggleHiddenRows.call(o, !0) : "hiddenCols" === e ? toggleHiddenColumns.call(o, !0) : "subTableOrCollection" == e && updateGroupedSelection.call(o, !0);
        else if ("cancel" === t) if ("zoned-edition" == e) removeZonedEdition.call(o);
        else if ("loop-block" == e) removeLoopBlock.call(o);
        else if ("dynamic-merge" == e) deleteSelectedCellProperty.call(o, "dynamicMerge"), xs.sheet.toolbar.reset();
        else if ("custom-group" == e) {
            var i;
            toggleCustomGroupExpression.call(o, !1);
            xs.sheet.toolbar.reset();
            null === (i = o.vmTextEditor) || void 0 === i || i.reloadValue();
        } else "fixed-head" == e ? setFixedPrintRows.call(o, !0, !1) : "fixed-tail" == e ? setFixedPrintRows.call(o, !1, !1) : "hidden" == e ? toggleHiddenCells.call(o, !1) : "hiddenRows" === e ? toggleHiddenRows.call(o, !1) : "hiddenCols" === e ? toggleHiddenColumns.call(o, !1) : "subTableOrCollection" === e && updateGroupedSelection.call(o, !1);
        else "loopTime" == t ? o.modalInput.open({
            title: "设定循环块次数",
            width: 300,
            key: "loopTime"
        }) : "clearMerge" === t && "other" == e ? Pl.call(o) : "validation" === t && "other" == e ? v.setValue(p.getSelectedValidation()) : "hidden" == t && "hide" == e && toggleHiddenCells.call(o, !0);
    };
    m.change = function(t, e, n) {
        "loopTime" == t && "save" == e && applyLoopBlock.call(o, n);
    };
    bind(window, "resize", function() {
        Yc.call(o);
        o.reload();
    });
    bind(window, "click", function(t) {
        o.focusing = s.contains(t.target);
    });
    bind(window, "keydown", function(t) {
        if (!(o.data.isSubmitForm && o.data.settings.readOnly || "insert-row" === t.target.name || "insert-column" === t.target.name)) {
            var e = t.keyCode || t.which;
            if (46 == e && (deleteSelectedChartLayer(o), t.preventDefault()), o.focusing) {
                var n = t.key, i = t.ctrlKey, r = t.shiftKey, a = t.altKey, s = t.metaKey;
                if (i || s) {
                    var l = "all";
                    switch(r && (l = "text"), a && (l = "format"), e){
                        case 90:
                            o.undo();
                            t.preventDefault();
                            break;
                        case 83:
                            o.saveReportData();
                            t.preventDefault();
                            break;
                        case 89:
                            o.redo();
                            t.preventDefault();
                            break;
                        case 67:
                            copySelection.call(o);
                            t.preventDefault();
                            break;
                        case 88:
                            cutSelection.call(o);
                            t.preventDefault();
                            break;
                        case 85:
                            g.trigger("underline");
                            t.preventDefault();
                            break;
                        case 86:
                            pasteSelection.call(o, l);
                            t.preventDefault();
                            break;
                        case 37:
                            ml.call(o, r, "row-first");
                            t.preventDefault();
                            break;
                        case 38:
                            ml.call(o, r, "col-first");
                            t.preventDefault();
                            break;
                        case 39:
                            ml.call(o, r, "row-last");
                            t.preventDefault();
                            break;
                        case 40:
                            ml.call(o, r, "col-last");
                            t.preventDefault();
                            break;
                        case 32:
                            vl.call(o, !1, -1, p.selector.ci, !1);
                            t.preventDefault();
                            break;
                        case 66:
                            g.trigger("bold");
                            break;
                        case 73:
                            g.trigger("italic");
                    }
                } else {
                    switch(e){
                        case 32:
                            r && vl.call(o, !1, p.selector.ri, -1, !1);
                            break;
                        case 27:
                            d.hide();
                            clearSheetClipboard.call(o);
                            break;
                        case 37:
                            ml.call(o, r, "left");
                            t.preventDefault();
                            break;
                        case 38:
                            ml.call(o, r, "up");
                            t.preventDefault();
                            break;
                        case 39:
                            ml.call(o, r, "right");
                            t.preventDefault();
                            break;
                        case 40:
                            ml.call(o, r, "down");
                            t.preventDefault();
                            break;
                        case 9:
                            h.clear();
                            ml.call(o, !1, r ? "left" : "right");
                            t.preventDefault();
                            break;
                        case 13:
                            h.clear();
                            ml.call(o, !1, r ? "up" : "down");
                            o.selector.hideClipboard();
                            t.preventDefault();
                            break;
                        case 8:
                            Bc.call(o, "delete-cell-text");
                            t.preventDefault();
                    }
                    if ("Delete" === n) Bc.call(o, "delete-cell-text"), t.preventDefault();
                    else if (e >= 65 && e <= 90 || e >= 48 && e <= 57 || e >= 96 && e <= 105 || "=" === t.key) {
                        var c;
                        if (!0 === o.tableCellInput) null === (c = o.vmTextEditor) || void 0 === c || c.handleInput(t.key), xc.call(o, t.key, "input"), activateSelectedCell.call(o, {
                            source: "tableCellInput"
                        });
                    } else 113 === e && activateSelectedCell.call(o);
                }
            }
        }
    });
}
function Yc() {
    var t = this.verticalScrollbar.height();
    this.verticalScrollbar.bottom(t);
}
function Jc(t) {
    var e = this;
    if ("object" == L()(t)) {
        var n, i;
        if (t.style) yt()(n = Q()(t.style)).call(n, function(n) {
            e.rpbar.addStyle(n, t.style[n]);
        });
        if (t.clazz) yt()(i = t.clazz).call(i, function(t) {
            e.rpbar.addClass(t);
        });
    }
}
function Zc(t) {
    var e = this;
    return new (vt())(function(n) {
        var i, r = e.layerList, a = e.data, o = [], s = X()(i = []).call(i, T()(r), T()(e.table.cellLayerList));
        z()(function() {
            if (s && s.length > 0) {
                var e, i = t.getContext("2d"), r = window.devicePixelRatio || 1, l = hl(s);
                try {
                    for(l.s(); !(e = l.n()).done;){
                        var c = e.value;
                        !0 === c.isBackend || o.push(c.drawImage(i, r, 0, "", a.settings.downLoadImage, {
                            newLeft: -1,
                            newTop: -1
                        }));
                    }
                } catch (t) {
                    l.e(t);
                } finally{
                    l.f();
                }
            }
            0 == o.length ? n() : vt().all(o).then(function() {
                n();
            });
        }, 100);
    });
}
var $c = function() {
    return k()(function t(e, n) {
        var i = this;
        _()(this, t);
        var r = n.settings, a = r.view, o = r.showToolbar, s = r.showContextmenu, l = r.rpBar, c = r.readOnly, u = r.previousPage;
        this.el = Object(It.b)("div", "".concat(Ot.a, "-sheet"));
        this.layerList = [];
        this.cellLayerList = [];
        this.toolbar = new Toolbar(n, a.width, !o);
        this.clickCell = {
            ri: 0,
            ci: 0
        };
        !function(t) {
            return !!t && ("boolean" == typeof t && t || "object" == L()(t) && 1 == t.show);
        }(l) ? e.children(this.toolbar.el, this.el) : (this.rpbar = new RpBar(n, a.width), 1 == u && this.rpbar.addBackPreviousButton(), this.rpbar.change = function(t, e) {
            return Vc.call(i, t, e);
        }, e.children(this.toolbar.el, this.rpbar.el, this.el), Jc.call(this, l), this.rpbar.setRealPageSize(n.settings.pageSize));
        this.data = n;
        this.tableCellInput = !0;
        this.data.deleteEvent = function(t, e, n) {
            i.rowAndColDeleteHandler(t, e, n);
        };
        this.tableEl = Object(It.b)("canvas", "".concat(Ot.a, "-table"));
        console.log("data.rows.height", n.rows.height);
        console.log("data.cols.minWidth", n.rows.height);
        this.rowResizer = new Resizer(!1, n.rows.minRowResizerHeight);
        this.colResizer = new Resizer(!0, n.cols.minColResizerHeight);
        1 == n.settings.readOnly && (this.rowResizer.changeDisabled(), this.colResizer.changeDisabled());
        this.verticalScrollbar = new Scrollbar(!0);
        this.horizontalScrollbar = new Scrollbar(!1);
        this.editor = new Editor(Xi.c, function() {
            return i.getTableOffset();
        }, n.rows.height, c);
        this.findHighlight = new CellFindHighlightBoard(n);
        this.modalValidation = new ValidationCriteriaDialog;
        this.modalInput = new RepeatCountDialog;
        this.contextMenu = new ContextMenu(function() {
            return i.getTableOffset();
        }, !s);
        this.loopBlockMenu = new LoopBlockMenu(function() {
            return i.getTableOffset();
        }, !s);
        this.selector = new Selectors(n);
        this.overlayerCEl = Object(It.b)("div", "".concat(Ot.a, "-overlayer-content")).children(this.editor.el, this.selector.el, this.findHighlight.el);
        this.overlayerEl = Object(It.b)("div", "".concat(Ot.a, "-overlayer")).child(this.overlayerCEl);
        this.sortFilter = new SortFilter;
        this.el.children(this.tableEl, this.overlayerEl.el, this.rowResizer.el, this.colResizer.el, this.contextMenu.el, this.loopBlockMenu.el, this.modalValidation.el, this.modalInput.el, this.sortFilter.el);
        this.el.children(this.horizontalScrollbar.el, this.verticalScrollbar.el);
        this.table = new cn.a({
            toolbar: this.toolbar,
            rpbar: this.rpbar
        }, this.tableEl.el, n, this.layerList);
        var A = Object(Oa.b)(function() {
            refreshVerticalScrollbar(i);
        }, 360);
        this.tableEl.el.addEventListener("refreshScrollEvent", A);
        this.table.cellRenderEvent = function(t) {
            Rc.call(i, t);
        };
        Xc.call(this);
        refreshSheetLayout.call(this);
        vl.call(this, !1, 0, 0);
        this.onAddChart = function(t) {};
        this.onSelectChart = function(t, e) {};
        this.onClickChart = function(t) {};
        this.onChartDelete = function(t) {};
        this.addChart = function(t, e, n) {
            createChartAtSelection(i, t, e, n);
        };
        this.onUploadExcel = function(t) {};
        this.onExportExcelPage = function() {};
        this.onExportExcelAll = function() {};
        this.dbClickChart = function() {};
        this.selectedChartId = "";
        var h = this.data.settings.background;
        h && (h = pt()({}, h, {
            div: this.el,
            base: this.data.settings.domain
        }));
        this.background = new Background(h);
        this.table.setBackground(this.background);
        this.onSettingEvent = function() {};
        this.onValidate = function() {};
        this.onCellExpress = function() {};
        this.lineCellModal = new LineCellModal;
        this.lineCellModal.cellTextSetting = function(t, e) {
            i.setLineCellProperty(t, e);
        };
        this.getScreenInnerWidth = function() {};
        this.data.settings.readOnly ? this.UiView = new UiViewHost({
            data: n,
            sheet: this
        }) : this.uiDesign = new UiDesignHost({
            data: n,
            sheet: this
        });
    }, [
        {
            key: "setFillForm",
            value: function(t) {
                var e = this;
                if (1 == t.submitForm) {
                    if (this.data.settings.readOnly) this.data.isSubmitForm = t.submitForm, this.fillFormView = new FillFormView({
                        data: this.data,
                        sheet: this
                    });
                    else if (this.data.isSubmitForm = t.submitForm, this.fillFormDesign = new zs.a({
                        data: this.data,
                        sheet: this
                    }), !t.rows) return this.setFillFormLayout({
                        initLoad: !0
                    }), z()(function() {
                        e.renderTable();
                    }, 0), !0;
                }
                return !1;
            }
        },
        {
            key: "setFillFormLayout",
            value: function(t) {
                var e, n = t.layout, i = void 0 === n ? "horizontal" : n, r = t.isRender, a = void 0 !== r && r, o = t.initLoad, s = void 0 !== o && o, l = this.data;
                l.fillFormInfo.layout.direction = i;
                var c = l.rows.getData();
                if (c.len) {
                    for(var u = function(t) {
                        var e = t.rowsData, n = t.index, i = t.h;
                        e[n] ? e[n].height = i : e[n] = {
                            cells: {},
                            height: i
                        };
                    }, A = 0, h = c.len; A < h; A++)u("vertical" === i ? A > 0 && A % 2 == 0 ? {
                        rowsData: c,
                        index: A,
                        h: l.fillFormInfo.layout.height
                    } : {
                        rowsData: c,
                        index: A,
                        h: l.settings.row.height
                    } : {
                        rowsData: c,
                        index: A,
                        h: l.fillFormInfo.layout.height
                    });
                    l.rows.setData(c);
                }
                var d = l.cols.getData();
                if (d.len) {
                    for(var f = function(t) {
                        var e = t.colsData, n = t.index, i = t.w;
                        e[n] = {
                            width: i
                        };
                    }, p = 0, g = d.len; p < g; p++)f("horizontal" === i ? p > 0 && p % 2 == 0 ? {
                        colsData: d,
                        index: p,
                        w: l.fillFormInfo.layout.width
                    } : {
                        colsData: d,
                        index: p,
                        w: l.settings.col.width
                    } : {
                        colsData: d,
                        index: p,
                        w: l.fillFormInfo.layout.width
                    });
                    l.cols.setData(d);
                }
                a && this.renderTable();
                0 == s && (null === (e = this.fillFormDesign) || void 0 === e || e.setPageJson(l.rows.getData()));
                this.toolbar.reset();
            }
        },
        {
            key: "setBackground",
            value: function(t) {
                var e = pt()({
                    div: this.el,
                    base: this.data.settings.domain
                }, t);
                this.background.init(e);
                this.table.render();
            }
        },
        {
            key: "updateLayerList",
            value: function(t) {
                this.layerList = t;
            }
        },
        {
            key: "loadData",
            value: function(t) {
                var e, n, i, r, a, o, s, l, c, u = this, A = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.data.settings.readOnly && Object(Oa.s)() && t.printConfig && ("landscape" == t.printConfig.layout ? t.printConfig.width -= .06 * t.printConfig.width : t.printConfig.height -= .015 * t.printConfig.height);
                var h = this.selector;
                if (!this.setFillForm(t)) return this.clearLayer(), normalizeSheetData(t, this.data, this.layerList), updateSheetGridDimensions.call(this, t), this.data.setData(t), t.imgList && yt()(e = t.imgList).call(e, function(t) {
                    loadImageLayer(u, t);
                }), t.chartList && yt()(n = t.chartList).call(n, function(t) {
                    loadChartLayer(u, t);
                }), t.barcodeList && yt()(i = t.barcodeList).call(i, function(t) {
                    loadBarcodeLayer(u, t);
                }), t.qrcodeList && yt()(r = t.qrcodeList).call(r, function(t) {
                    loadQRCodeLayer(u, t);
                }), A || (this.handleLayerCellRange(t), this.setBackground(t.background)), this.handleReportWidth(t), updatePrintPaper(this), refreshSheetLayout.call(this, A), null === (a = this.fillFormView) || void 0 === a || a.setPageJson(t.rows), null === (o = this.fillFormDesign) || void 0 === o || o.setPageJson(t.rows), null === (s = this.vmTextEditor) || void 0 === s || s.handleHitTarget(h.indexes[0], h.indexes[1]), null === (l = document.querySelector("#toolbarViewBtn")) || void 0 === l || l.setAttribute("href", xs.data.settings.viewUrl), null === (c = this.UiView) || void 0 === c || c.setPageJson(t.rows), this;
            }
        },
        {
            key: "handleReportWidth",
            value: function(t) {
                console.log("data.printElWidth", t.printElWidth);
                console.log("this.data.settings.view.width()", this.data.settings.view.width());
                this.el.css("width", Number(t.printElWidth) + 100 + "px");
                this.data.printElWidth = t.printElWidth;
            }
        },
        {
            key: "handleLayerCellRange",
            value: function(t) {
                if (this.data.settings.readOnly) {
                    if (this.layerList && this.layerList.length > 0) {
                        var e, n = t.rows, i = this.getVirtualMap(n), r = hl(this.layerList);
                        try {
                            for(r.s(); !(e = r.n()).done;){
                                var a = e.value, o = a.getLayerId();
                                a.setVirtualCellRange(i[o]);
                            }
                        } catch (t) {
                            r.e(t);
                        } finally{
                            r.f();
                        }
                    }
                } else this.deleteVirtualCell(t.rows);
            }
        },
        {
            key: "getVirtualMap",
            value: function(t) {
                var e, n = {};
                return yt()(e = Q()(t)).call(e, function(e) {
                    if (t[e]) {
                        var i, r = t[e].cells;
                        if (r) yt()(i = Q()(r)).call(i, function(t) {
                            var i = r[t];
                            if (i) {
                                var a = i.virtual;
                                a && (n[a] || (n[a] = []), n[a].push([
                                    Number(e),
                                    Number(t)
                                ]));
                            }
                        });
                    }
                }), n;
            }
        },
        {
            key: "deleteVirtualCell",
            value: function(t) {
                var e, n = this.data;
                yt()(e = Q()(t)).call(e, function(e) {
                    if (t[e]) {
                        var i, r = t[e].cells;
                        if (r) yt()(i = Q()(r)).call(i, function(t) {
                            var i = r[t];
                            i && (!i.virtual || i.merge || i.style || 0 == i.style || n.removeCell(e, t));
                        });
                    }
                });
            }
        },
        {
            key: "removeExistLayer",
            value: function(t) {
                if (this.layerList && this.layerList.length > 0) {
                    for(var e = 0; e < this.layerList.length; e++)if (this.layerList[e].id == t) {
                        var n, i = window.document.getElementById(t);
                        i.parentNode.removeChild(i);
                        At()(n = this.layerList).call(n, e, 1);
                    }
                }
            }
        },
        {
            key: "freeze",
            value: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rgb(185, 185, 185)", n = this.data;
                if (t) {
                    var i = n.selector, r = i.ri, a = i.ci;
                    n.freezeLineColor = e;
                    n.setFreeze(r, a);
                } else n.setFreeze(0, 0);
                return refreshSheetLayout.call(this), this;
            }
        },
        {
            key: "custTip",
            value: function(t) {
                this.tip_obj = new ds.a(t);
                this.tip_obj.show(2e3);
            }
        },
        {
            key: "undo",
            value: function() {
                this.data.undo();
                refreshSheetLayout.call(this);
            }
        },
        {
            key: "redo",
            value: function() {
                this.data.redo();
                refreshSheetLayout.call(this);
            }
        },
        {
            key: "reload",
            value: function() {
                return refreshSheetLayout.call(this), this;
            }
        },
        {
            key: "renderTable",
            value: function() {
                refreshSheetLayout.call(this);
            }
        },
        {
            key: "getRect",
            value: function() {
                var t = this.data;
                return {
                    width: t.viewWidth(),
                    height: t.viewHeight()
                };
            }
        },
        {
            key: "getTableOffset",
            value: function() {
                var t = this.data, e = t.rows, n = t.cols, i = this.getRect(), r = i.width, a = i.height;
                return {
                    width: r - n.indexWidth,
                    height: a - (this.data.settings.readOnly ? 0 : e.height),
                    left: n.indexWidth,
                    top: this.data.settings.readOnly ? 0 : e.height
                };
            }
        },
        {
            key: "refreshSelectedChart",
            value: function(t) {
                var e, n = this, i = hl(this.layerList);
                try {
                    for(i.s(); !(e = i.n()).done;){
                        var r = e.value;
                        !0 === r.selected && "chart" === r.type && r.refresh(t).catch(function(t) {
                            n.custTip(t);
                        });
                    }
                } catch (t) {
                    i.e(t);
                } finally{
                    i.f();
                }
            }
        },
        {
            key: "updateSeletedChart",
            value: function(t, e) {
                var n, i = this, r = hl(this.layerList);
                try {
                    for(r.s(); !(n = r.n()).done;){
                        var a = n.value;
                        !0 === a.selected && "chart" === a.type && a.update(t, e).catch(function(t) {
                            i.custTip(t);
                        });
                    }
                } catch (t) {
                    r.e(t);
                } finally{
                    r.f();
                }
            }
        },
        {
            key: "updateChartById",
            value: function(t, e) {
                var n = this;
                t || (t = this.selectedChartId);
                var i, r = !1, a = hl(this.layerList);
                try {
                    var o = function() {
                        var a = i.value;
                        a.id === t && (r = !0, a.update(e).then(function() {
                            "chart" == a.type && a.addClickEvent(function(t) {
                                n.onClickChart(t);
                            });
                        }).catch(function(t) {
                            n.custTip(t);
                        }));
                    };
                    for(a.s(); !(i = a.n()).done;)o();
                } catch (t) {
                    a.e(t);
                } finally{
                    a.f();
                }
                if (!1 === r) {
                    var s = this.table.getCellLayerById(t);
                    if (s) {
                        var l = s.designRow, c = s.designCol, u = this.data.cellRect(l, c), A = u.width, h = u.height, d = A > h ? $()(h) : $()(A);
                        e.width && $()(e.width) > d && (e.width = d, this.custTip("宽度设置超出单元格,当前最大值:" + d));
                        e.height && $()(e.height) > d && (e.height = d, this.custTip("高度设置超出单元格,当前最大值:" + d));
                        s.update(e).then(function() {
                            n.data.addCellLayerConfig(l, c, e);
                            n.cellText(l, c, e.text || "");
                        }).catch(function(t) {
                            n.custTip(t);
                        });
                    }
                }
            }
        },
        {
            key: "updateChartBackground",
            value: function(t, e) {
                t || (t = this.selectedChartId);
                var n, i = hl(this.layerList);
                try {
                    for(i.s(); !(n = i.n()).done;){
                        var r = n.value;
                        r.id === t && r.updateBackground(e);
                    }
                } catch (t) {
                    i.e(t);
                } finally{
                    i.f();
                }
            }
        },
        {
            key: "refreshChartData",
            value: function(t, e) {
                t || (t = this.selectedChartId);
                var n, i = hl(this.layerList);
                try {
                    for(i.s(); !(n = i.n()).done;){
                        var r = n.value;
                        r.id === t && r.reloadData(e);
                    }
                } catch (t) {
                    i.e(t);
                } finally{
                    i.f();
                }
            }
        },
        {
            key: "updateLayerOffset",
            value: function(t, e) {
                t || (t = this.selectedChartId);
                var n, i = hl(this.layerList);
                try {
                    for(i.s(); !(n = i.n()).done;){
                        var r = n.value;
                        r.id === t && r.updateOffset.apply(r, T()(e));
                    }
                } catch (t) {
                    i.e(t);
                } finally{
                    i.f();
                }
            }
        },
        {
            key: "updateChartExtData",
            value: function(t, e) {
                var n, i = hl(this.layerList);
                try {
                    for(i.s(); !(n = i.n()).done;){
                        var r = n.value;
                        r.id === t && r.setChartExtData(e);
                    }
                } catch (t) {
                    i.e(t);
                } finally{
                    i.f();
                }
            }
        },
        {
            key: "getPrintCanvas",
            value: function(t) {
                return new fs.a(this.rpbar, this.data, "multi", !0).setExistWin(t).getSingleCanvasForMultiPage();
            }
        },
        {
            key: "getLayerBase64",
            value: function() {
                var t, e = [], n = hl(this.layerList);
                try {
                    for(n.s(); !(t = n.n()).done;){
                        var i = t.value;
                        e.push(i.getBase64(this.data.settings.downLoadImage));
                    }
                } catch (t) {
                    n.e(t);
                } finally{
                    n.f();
                }
                return vt().all(e);
            }
        },
        {
            key: "rowAndColDeleteHandler",
            value: function(t, e, n) {
                var i = this.layerList;
                if (i && i.length > 0) {
                    var r, a = hl(i);
                    try {
                        for(a.s(); !(r = a.n()).done;){
                            var o = r.value, s = Number(o.col), l = Number(o.row);
                            if ("row" == t) {
                                if (e < l) n > l - 1 && (n = l - 1), l -= n - e + 1, o.initRCPosition(l, s);
                            } else if ("column" == t) {
                                if (e < s) n > s - 1 && (n = s - 1), s -= n - e + 1, o.initRCPosition(l, s);
                            }
                        }
                    } catch (t) {
                        a.e(t);
                    } finally{
                        a.f();
                    }
                }
            }
        },
        {
            key: "addBarcode",
            value: function() {
                var t = this.selector.cellRect, e = t.left, n = t.top, i = t.ri, r = t.ci, a = new BarcodeLayer({
                    top: n,
                    left: e
                }).initRCPosition(i, r);
                a.focusLayer();
                registerLayer(this, a, !1);
                selectLayerById(this, a.id);
                a.resetLayerSize();
            }
        },
        {
            key: "addQrcode",
            value: function() {
                var t = this.selector.cellRect, e = t.left, n = t.top, i = t.ri, r = t.ci, a = new QRCodeLayer({
                    top: n,
                    left: e
                }).initRCPosition(i, r);
                a.focusLayer();
                registerLayer(this, a, !1);
                selectLayerById(this, a.id);
                a.resetLayerSize();
            }
        },
        {
            key: "cellExpressHandler",
            value: function() {
                var t = this.data.selector, e = t.ri, n = t.ci, i = this.data.getCell(e, n), r = "";
                i && (r = i.text);
                this.onCellExpress(r);
            }
        },
        {
            key: "cellLineHandler",
            value: function() {
                var t = "", e = "", n = this.data.selector, i = n.ri, r = n.ci, a = this.data.getCell(i, r);
                a && (t = a.text, e = a.lineStart);
                this.lineCellModal.openModal(t, e);
            }
        },
        {
            key: "setSelectCellExpress",
            value: function(t) {
                var e = this.data.selector, n = e.ri, i = e.ci;
                this.data.setCellText(n, i, t);
                this.table.render();
            }
        },
        {
            key: "setLineCellProperty",
            value: function(t, e) {
                var n = this.data.selector, i = n.ri, r = n.ci, a = this.data.getCell(i, r);
                (a || (a = {}), a.style || 0 == a.style) && !0 === function(t) {
                    var e = [
                        "align",
                        "strike",
                        "textwrap",
                        "underline",
                        "valign"
                    ], n = !1;
                    if (t) {
                        for(var i = Q()(t), r = 0; r < i.length; r++)if (H()(e).call(e, i[r]) >= 0) {
                            n = !0;
                            break;
                        }
                    }
                    return n;
                }(this.data.styles[a.style]) && delete a.style;
                t && 0 != t.length || (e = "");
                a.text = t;
                a.lineStart = e;
                this.data.setCustomCell(i, r, a);
                this.table.render();
            }
        },
        {
            key: "cellText",
            value: function(t, e, n) {
                if (!n) {
                    new RegExp("[A-Z]+").test(e) ? e = Object(Ba.c)(e) : new RegExp("[a-z]+").test(e) && (e = Object(Ba.c)(e.toUpperCase()));
                    var i = this.data.getCellOrMergeCell(t, e);
                    return i && i.text;
                }
                var r, a;
                this.data.setCellText(t, e, n);
                this.table.render();
                null === (r = this.vmTextEditor) || void 0 === r || r.reloadValue();
                null === (a = this.fillFormDesign) || void 0 === a || a.updateDefaultVal({
                    ri: t,
                    ci: e,
                    text: n
                });
            }
        },
        {
            key: "setSelectorProp",
            value: function(t) {
                var e = this, n = t.prop, i = void 0 === n ? {} : n, r = (t.reset, this.data), a = (this.table, this.selector, r.getSelectArea() || {
                    sri: 0,
                    eri: 0,
                    sci: 0,
                    eci: 0
                }), o = a.sri, s = a.eri, l = function(t, e) {
                    for(var n = e - t + 1, i = [], r = 0; r < n; r++)i.push(t + r);
                    return i;
                }, c = l(a.sci, a.eci), u = l(o, s), A = [];
                J()(u).call(u, function(t) {
                    J()(c).call(c, function(e) {
                        A.push([
                            t,
                            e
                        ]);
                    });
                });
                var h = Q()(i)[0];
                h && "decimalPlaces" === h && J()(A).call(A, function(t, n) {
                    var r = O()(t, 2), a = r[0], o = r[1];
                    e.cellProp(a, o, i, n == A.length - 1);
                });
            }
        },
        {
            key: "cellProp",
            value: function(t, e, n) {
                var i = this, r = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
                if (n) {
                    var a, o = this.data.getCell(t, e);
                    if (o || (o = {
                        text: ""
                    }), "string" == typeof n) return o[n];
                    if (yt()(a = Q()(n)).call(a, function(r) {
                        var a;
                        "display" == r && (i.clearLastCellDisplay(t, e), o.rendered = "", o.config = "", H()(a = [
                            "qrcode",
                            "img",
                            "barcode"
                        ]).call(a, n[r]) >= 0 && (o.display = n[r], activateSelectedLayer.call(i)));
                        "decimalPlaces" == r && (0 == (n[r] + "").length || i.data.setSelectedCellAttr("format", "number", function(t) {
                            return "number" != t && "usd" != t && "rmb" != t && "eur" != t && "percent" != t;
                        }));
                        o[r] = n[r];
                    }), "" == n.text && o.display && o.rendered) {
                        var s = document.getElementById(o.rendered);
                        s && s.remove();
                        var l = this.cellLayerList, c = bt()(l).call(l, function(t) {
                            return t.rendered === o.rendered;
                        });
                        -1 != c && At()(l).call(l, c, 1);
                        delete o.rendered;
                        delete o.display;
                        delete o.config;
                    }
                    this.data.setCustomCell(t, e, o);
                    r && this.table.render();
                }
                return "";
            }
        },
        {
            key: "clearCellFormat",
            value: function(t, e) {
                var n = this.data.getCell(t, e);
                n && n.display && (this.clearLastCellDisplay(t, e), n.rendered = "", n.display = "normal");
            }
        },
        {
            key: "clearLastCellDisplay",
            value: function(t, e) {
                var n;
                Bt()(n = this.table.cellLayerList).call(n, function(n) {
                    n.row == t && n.col == e && n.deleteCellLayer();
                });
            }
        },
        {
            key: "exportPdf",
            value: function(t) {
                this.addPageParam(t);
                this.data.saveAsPdf(this.rpbar, this.layerList, this.data.settings.pdfName, t);
            }
        },
        {
            key: "addPageParam",
            value: function(t) {
                var e = this.getPageInfo(), n = e.pageNo, i = e.pageSize;
                t.currentPageNo = n;
                t.currentPageSize = i;
            }
        },
        {
            key: "printByQuery",
            value: function(t, e) {
                this.addPageParam(t);
                "table" == e ? this.data.printPageTable("", this.layerList, t) : "export_img" == e ? this.data.exportAllAsImage("", this.layerList, t) : this.data.printPageAll(this.rpbar, this.layerList, t);
            }
        },
        {
            key: "updateEditor",
            value: function(t) {
                this.editor.updateProp(t);
            }
        },
        {
            key: "clearLayer",
            value: function() {
                !function(t) {
                    if (t && t.length > 0) {
                        var e, n = hl(t);
                        try {
                            for(n.s(); !(e = n.n()).done;){
                                var i = e.value.getLayerId(), r = document.getElementById(i);
                                r && r.parentNode.removeChild(r);
                            }
                        } catch (t) {
                            n.e(t);
                        } finally{
                            n.f();
                        }
                        t = [];
                    }
                }(this.table.cellLayerList);
            }
        },
        {
            key: "saveReportData",
            value: function() {
                var t = this.data;
                Hc.call(this).then(function(e) {
                    t.saveJsonData(e);
                });
            }
        },
        {
            key: "getReportSaveData",
            value: function() {
                var t = this.data;
                return Hc.call(this).then(function(e) {
                    return t.getReportSaveData(e);
                });
            }
        },
        {
            key: "getAllChartInfo",
            value: function() {
                var t, e = [], n = hl(this.layerList);
                try {
                    for(n.s(); !(t = n.n()).done;){
                        var i = t.value;
                        if ("chart" === i.type && !0 === i.exist) {
                            var r = i.getChartOptions(), a = {
                                id: r.id,
                                name: r.options.title.text
                            };
                            r.extData && (a.x = r.extData.axisX, a.y = r.extData.axisY, a.z = r.extData.series, a.db = r.extData.dbCode);
                            e.push(a);
                        }
                    }
                } catch (t) {
                    n.e(t);
                } finally{
                    n.f();
                }
                return console.log("options", e), e;
            }
        },
        {
            key: "getPageInfo",
            value: function() {
                return {
                    pageNo: this.rpbar.getPageNo(),
                    pageSize: this.data.getCurrentPageSize()
                };
            }
        },
        {
            key: "updateCellSize",
            value: function(t) {
                var e, n = t.ri, i = t.ci, r = t.width, a = t.height, o = this.data, s = this.table, l = this.selector;
                r && (o.cols.setWidth(i, r), resizeCellLayersForColumn.call(this, i));
                a && (o.rows.setHeight(n, a), resizeCellLayersForRow.call(this, n), syncMergedRowHeights.call(this, n));
                l.reset();
                s.render();
                null === (e = this.fillFormDesign) || void 0 === e || e.setPageJson(this.data.rows.getData());
            }
        },
        {
            key: "batchUpdateCellSize",
            value: function(t) {
                var e = this, n = t.width, i = t.height, r = this.data, a = (this.table, this.selector), o = r.getSelectArea();
                if (!1 === o) this.custTip("请先选择需要设置的区域");
                else {
                    var s = o.sri, l = o.eri, c = o.sci, u = o.eci;
                    if (n) {
                        for(var A = u - c + 1, h = [], d = 0; d < A; d++)h.push(c + d);
                        J()(h).call(h, function(t) {
                            r.cols.setWidth(t, n);
                            resizeCellLayersForColumn.call(e, t);
                        });
                    }
                    if (i) {
                        for(var f = l - s + 1, p = [], g = 0; g < f; g++)p.push(s + g);
                        J()(p).call(p, function(t) {
                            r.rows.setHeight(t, i);
                            resizeCellLayersForRow.call(e, t);
                            syncMergedRowHeights.call(e, t);
                        });
                    }
                }
                a.reset();
                this.renderTable();
            }
        },
        {
            key: "findReplace",
            value: function(t) {
                var e = this, n = t.findContent, i = void 0 === n ? "" : n, r = t.replaceTo, a = void 0 === r ? "" : r, o = t.isMatchCase, s = void 0 !== o && o, l = t.isExactMatch, c = void 0 !== l && l, u = t.type, A = void 0 === u ? 0 : u, h = this.data, d = this.findHighlight, f = h.rows, p = h.findInfo;
                return new (vt())(function(t, n) {
                    if (d.hide(), i) {
                        var r = function() {
                            var t = h.selector;
                            if (p.matchArr.length && null != (null == t ? void 0 : t.ci) && null != (null == t ? void 0 : t.ri)) {
                                var e;
                                if (p.selector) {
                                    if (p.selector.timestamp == t.timestamp) return null;
                                    p.selector = {
                                        ri: t.ri,
                                        ci: t.ci,
                                        timestamp: t.timestamp
                                    };
                                } else p.selector = {
                                    ri: t.ri,
                                    ci: t.ci,
                                    timestamp: t.timestamp
                                };
                                var n = bt()(e = p.matchArr).call(e, function(e) {
                                    return e.rIndex >= t.ri && e.cIndex >= t.ci;
                                });
                                return -1 != n ? n : null;
                            }
                        }, o = function(t, e) {
                            if (p.matchArr.length) {
                                var n = this.verticalScrollbar, i = this.horizontalScrollbar, r = this.data;
                                p.index < p.matchArr.length - 1 ? p.index++ : p.index = 0;
                                var a = p.matchArr[p.index], o = a.rIndex, s = a.cIndex, l = r.scroll, c = (l.ri, l.ci, l.x), u = l.y, h = r.cellRect(o, s), f = h.left, g = h.top, v = h.width, m = h.height, y = f + v, w = g + m, b = this.getTableOffset(), x = b.width, B = b.height, C = 0;
                                f >= c && g >= u && y <= c + x && w <= u + B ? C = 0 : (n.move({
                                    top: g - m
                                }), i.move({
                                    left: f - v
                                }), C = 100);
                                z()(function() {
                                    var e = r.scroll, n = (e.ri, e.ci, e.x), i = e.y, a = f - n, o = g - i, s = v, l = m;
                                    0 == a && (a += 1, s -= 1);
                                    0 == o && (o += 1, s -= 1);
                                    d.show({
                                        left: "".concat(a, "px"),
                                        top: "".concat(o, "px"),
                                        width: "".concat(s, "px"),
                                        height: "".concat(l, "px")
                                    });
                                    d.updateLocationRize({
                                        left: "".concat(a),
                                        top: "".concat(o),
                                        width: "".concat(s),
                                        height: "".concat(l)
                                    });
                                    t({
                                        type: A,
                                        matchNum: p.matchArr.length,
                                        matchIndex: p.index
                                    });
                                }, C);
                            } else t({
                                type: A,
                                matchNum: p.matchArr.length,
                                matchIndex: p.index
                            });
                        }, l = function(t) {
                            var e, n = t.matched, r = f.getData();
                            J()(e = _t()(r)).call(e, function(t) {
                                var e = O()(t, 2), r = e[0], a = e[1];
                                if (Object(Oa.q)(a)) {
                                    var o, l = a.cells;
                                    J()(o = _t()(l)).call(o, function(t) {
                                        var e, o, l = O()(t, 2), u = l[0], A = l[1], h = void 0 === A ? {} : A, d = h.text, f = h.display, p = void 0 === f ? "normal" : f, g = h.aggregate, v = h.direction;
                                        if (c && null != d) {
                                            if (G()(e = [
                                                "normal",
                                                "number",
                                                "text"
                                            ]).call(e, p) && !g && !v) if (s) {
                                                var m = d;
                                                "string" == typeof d && (m = at()(d).call(d));
                                                m == at()(i).call(i) && n({
                                                    cell: h,
                                                    row: a,
                                                    rIndex: r,
                                                    cIndex: u,
                                                    flag: 0
                                                });
                                            } else {
                                                var y, w, b, x = d;
                                                if ("string" == typeof d) x = at()(b = d.toUpperCase()).call(b);
                                                at()(y = x.toUpperCase()).call(y) == at()(w = i.toUpperCase()).call(w) && n({
                                                    cell: h,
                                                    row: a,
                                                    rIndex: r,
                                                    cIndex: u,
                                                    flag: 0
                                                });
                                            }
                                        } else if (null != d && G()(o = [
                                            "normal",
                                            "number",
                                            "text"
                                        ]).call(o, p) && !g && !v) {
                                            var B = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), C = new RegExp(B, "g".concat(s ? "" : "i"));
                                            C.test(h.text) && n({
                                                cell: h,
                                                row: a,
                                                rIndex: r,
                                                cIndex: u,
                                                reg: C,
                                                flag: 1
                                            });
                                        }
                                    });
                                }
                            });
                        };
                        if (A) {
                            var u = !1;
                            h.changeData(function() {
                                l({
                                    matched: function(t) {
                                        var e = t.cell, n = t.reg, i = t.flag;
                                        e.text = i ? e.text.replace(n, at()(a).call(a)) : at()(a).call(a);
                                        u = !0;
                                    }
                                });
                            });
                            u ? e.renderTable() : h.history.undoItems.pop();
                            d.hide();
                            t({
                                type: A,
                                findContent: i,
                                isReplace: u
                            });
                        } else if (p.matchArr.length && i === p.text && p.isMatchCase == s && p.isExactMatch == c) if (a && p.index >= 0) {
                            var g;
                            p.index = null !== (g = r()) && void 0 !== g ? g : p.index;
                            var v = p.matchArr[p.index];
                            if (v) {
                                var m = v.flag, y = v.reg, w = v.cell;
                                h.changeData(function() {
                                    var t;
                                    w.text = m ? w.text.replace(y, at()(a).call(a)) : at()(a).call(a);
                                    At()(t = p.matchArr).call(t, p.index, 1);
                                    p.index--;
                                });
                                e.renderTable();
                                p.matchArr.length ? o.call(e, t, n) : (d.hide(), t({
                                    type: A,
                                    matchNum: p.matchArr.length,
                                    matchIndex: p.index
                                }));
                            }
                        } else {
                            var b = r();
                            p.index = b ? b - 1 : p.index;
                            o.call(e, t, n);
                        }
                        else {
                            p.text = i;
                            p.isMatchCase = s;
                            p.isExactMatch = c;
                            p.matchArr = [];
                            p.index = -1;
                            p.selector = null;
                            l({
                                matched: function(t) {
                                    var e = t.cell, n = (t.row, t.rIndex), i = t.reg, r = t.flag, a = t.cIndex;
                                    p.matchArr.push({
                                        rIndex: n,
                                        cIndex: a,
                                        cell: e,
                                        reg: i,
                                        flag: r
                                    });
                                }
                            });
                            var x = r();
                            p.index = x ? x - 1 : -1;
                            o.call(e, t, n);
                        }
                    } else t({
                        type: A,
                        findContent: i
                    });
                });
            }
        },
        {
            key: "clearFindReplace",
            value: function(t) {
                var e = t.clear, n = void 0 === e ? "all" : e;
                "all" == n && this.findHighlight.hide();
                "all" != n && "info" != n || (this.data.findInfo = {
                    text: "",
                    index: -1,
                    matchArr: []
                });
            }
        },
        {
            key: "setBackend",
            value: function(t) {
                var e = this, n = t.url;
                n && (this.cancleBackend(), z()(function() {
                    mountImageFromSelection(e, {
                        src: n
                    }).layerMenu.itemClick("backend");
                }, 0));
            }
        },
        {
            key: "cancleBackend",
            value: function() {
                var t;
                if (null !== (t = this.layerList) && void 0 !== t && t.length && !this.insideLayerItem) {
                    var e, n = K()(e = this.layerList).call(e, function(t) {
                        return !0 === t.isBackend;
                    });
                    n && (this.insideLayerItem = n, n.isBackendImg && (this.insideLayerImg = n));
                }
                if (this.insideLayerItem) {
                    var i;
                    this.insideLayerItem.cancelBackend();
                    setBackendPrintMode(this, !1);
                    var r, a = this.insideLayerItem, o = a.id, s = a.el, l = bt()(i = this.layerList).call(i, function(t) {
                        return t.id === o;
                    });
                    if (-1 !== l) At()(r = this.layerList).call(r, l, 1);
                    this.insideLayerItem = null;
                    s.el.remove();
                }
                this.insideLayerImg && this.insideLayerImg.cancelBackendImg();
            }
        },
        {
            key: "getCanvas",
            value: function(t) {
                var e = this;
                t || (t = "image/png");
                var n = this.data.settings.pdfName || "test";
                return new (vt())(function(i) {
                    e.table.renderAllRange(e.layerList).then(function(r) {
                        r && e.custTip(r);
                        var a = e.table.el;
                        Zc.call(e, a).then(function() {
                            var r = e.data.printConfig, o = r.watermarkShow, s = r.watermarkColor, l = void 0 === s ? "#E71414" : s, c = r.watermarkText, u = void 0 === c ? "" : c, A = r.rotationAngle, h = r.fontsize, d = void 0 === h ? 20 : h;
                            o && u && Object(Oa.a)({
                                cxt: a.getContext("2d"),
                                text: u,
                                color: Object(Oa.n)(l, .5),
                                boxW: a.width,
                                boxH: a.height,
                                fontSize: d,
                                angle: A,
                                hSpacing: 200,
                                vSpacing: 150
                            });
                            var f = a.toDataURL(t);
                            function p() {
                                return p = B()(N().mark(function e() {
                                    var i, r;
                                    return N().wrap(function(e) {
                                        for(;;)switch(e.prev = e.next){
                                            case 0:
                                                r = function() {
                                                    var t = Object(It.b)("a").attr("download", n).attr("href", f);
                                                    document.body.appendChild(t.el);
                                                    t.el.click();
                                                    document.body.removeChild(t.el);
                                                };
                                                "function" == typeof window.showOpenFilePicker && enableSaveAsOpen ? (i = function() {
                                                    var t = B()(N().mark(function t(e, n, i) {
                                                        var a, o, s, l, c, u, A, h, d, f, p;
                                                        return N().wrap(function(t) {
                                                            for(;;)switch(t.prev = t.next){
                                                                case 0:
                                                                    for(t.prev = 0, a = atob(e.replace("data:image/png;base64,", "")), o = [], s = 0; s < a.length; s += 512){
                                                                        for(l = kt()(a).call(a, s, s + 512), c = new Array(l.length), u = 0; u < l.length; u++)c[u] = l.charCodeAt(u);
                                                                        A = new Uint8Array(c);
                                                                        o.push(A);
                                                                    }
                                                                    return h = new Blob(o, {
                                                                        type: i
                                                                    }), t.next = 7, window.showSaveFilePicker({
                                                                        suggestedName: "".concat(n, ".png")
                                                                    });
                                                                case 7:
                                                                    return d = t.sent, t.next = 10, d.createWritable();
                                                                case 10:
                                                                    return f = t.sent, t.next = 13, f.write(h);
                                                                case 13:
                                                                    return t.next = 15, f.close();
                                                                case 15:
                                                                    t.next = 21;
                                                                    break;
                                                                case 17:
                                                                    t.prev = 17;
                                                                    t.t0 = t.catch(0);
                                                                    (p = null === t.t0 || void 0 === t.t0 ? void 0 : t.t0.toString()) && -1 != H()(p).call(p, "The user aborted a request") || r();
                                                                case 21:
                                                                case "end":
                                                                    return t.stop();
                                                            }
                                                        }, t, null, [
                                                            [
                                                                0,
                                                                17
                                                            ]
                                                        ]);
                                                    }));
                                                    return function(e, n, i) {
                                                        return t.apply(this, arguments);
                                                    };
                                                }(), i(f, n, t)) : r();
                                            case 2:
                                            case "end":
                                                return e.stop();
                                        }
                                    }, e);
                                })), p.apply(this, arguments);
                            }
                            i();
                            f.length < 10 ? e.custTip("单元格无数据，无法导出图片！") : function() {
                                p.apply(this, arguments);
                            }();
                        });
                    });
                });
            }
        },
        {
            key: "updateTotalRecord",
            value: function(t) {
                var e;
                null === (e = this.fillFormView) || void 0 === e || e.updateTotalRecord(t);
                this.rpbar.updateTotalRecord(t);
            }
        },
        {
            key: "setCellExpContent",
            value: function(t) {
                var e = this.data, n = this.editor, i = e.expressionCellInfo;
                if (i) {
                    var r = i.text;
                    r = i.exp.replace(/\(.*\)/, "(".concat(t, ")"));
                    n.setText(r, r.length - 2);
                    i.text = r;
                    this.focusing = !0;
                } else console.log("没有激活的单元格表达式，所以传值无效~");
            }
        }
    ]);
}();

export { scrollHorizNearViewportEdge, positionEditorAtSelection, activateSelectedCell, activateSelectedLayer, selectLayerForCellRendering, scrollLayersWithSheet, scrollSheetVerticallyBy, scrollSheetHorizontallyBy, resizeCellLayersForColumn, resizeCellLayersForRow, resizeSheetRowHeight, resizeSheetColumnWidth, syncMergedRowHeights } from '../component/sheet-interaction-actions.js';
