import '../jmsheet/module-1355.js';
import * as normalizer from '../jmsheet/module-20.js';
import MergeCellModal from './merge-cell-modal.js';
import viewToolbarSettingsModalOptions from './view-toolbar-settings-modal-options.js';

const uiDesignOptions =  {
    name: "uiDesign",
    components: {
        mergeCellModal: MergeCellModal,
        ViewToolbarSettingsModal: normalizer.a(viewToolbarSettingsModalOptions, function() {
            var t = this, e = t.$createElement, n = t._self._c || e;
            return n("div", [
                n("Modal", {
                    attrs: {
                        with: 650,
                        title: "预览工具条设置"
                    },
                    on: {
                        "on-ok": t.handleOk,
                        "on-cancel": t.handleCancel
                    },
                    model: {
                        value: t.show,
                        callback: function(e) {
                            t.show = e;
                        },
                        expression: "show"
                    }
                }, [
                    n("div", {
                        staticClass: "content"
                    }, [
                        n("div", {
                            staticClass: "operation"
                        }, [
                            n("Checkbox", {
                                model: {
                                    value: t.showToolbar,
                                    callback: function(e) {
                                        t.showToolbar = e;
                                    },
                                    expression: "showToolbar"
                                }
                            }, [
                                t._v("显示工具栏")
                            ]),
                            t._v(" "),
                            n("Button", {
                                attrs: {
                                    size: "small"
                                },
                                on: {
                                    click: t.handleRecover
                                }
                            }, [
                                t._v("恢复默认")
                            ])
                        ], 1),
                        t._v(" "),
                        n("div", {
                            staticClass: "selectedArea"
                        }, [
                            n("ul"),
                            t._v(" "),
                            n("Button", {
                                attrs: {
                                    size: "small"
                                },
                                on: {
                                    click: t.handClear
                                }
                            }, [
                                t._v("清空")
                            ])
                        ], 1),
                        t._v(" "),
                        n("ul", {
                            staticClass: "chooseArea"
                        }, t._l(t.all, function(e, i) {
                            return n("li", {
                                key: i,
                                class: {
                                    selected: t.selected.includes(e.key)
                                },
                                on: {
                                    click: function(n) {
                                        return t.handleClick(e, i);
                                    }
                                }
                            }, [
                                n("SvgIcon", {
                                    staticClass: "success",
                                    attrs: {
                                        name: "success"
                                    }
                                }),
                                t._v(" "),
                                n("SvgIcon", {
                                    attrs: {
                                        name: e.key
                                    }
                                }),
                                n("span", [
                                    t._v(t._s(e.text))
                                ])
                            ], 1);
                        }), 0)
                    ])
                ])
            ], 1);
        }, [], !1, null, "633840da", null).exports
    },
    data: function() {
        return {
            mergeCellModal: {
                show: !1
            },
            viewToolbarSettingsModal: {
                show: !1
            }
        };
    },
    methods: {
        mergeCellModalShow: function(t) {
            var e = t.data, n = e.selector.range, i = n.sri, r = n.sci, a = n.eci, o = n.eri;
            if (i == o && r == a) ;
            else {
                for(var s = !1, l = i; l <= o; l++)for(var c = r; c <= a; c++){
                    var u = e.getCell(l, c);
                    if (null != (null == u ? void 0 : u.text)) {
                        if (l != i || c != r) {
                            s = !0;
                            break;
                        }
                        !0;
                    }
                }
                if (s) null == localStorage.getItem(ke.i) ? this.mergeCellModal.show = !0 : e.merge();
                else e.merge();
            }
        },
        showViewToolbarSettingsModal: function() {
            this.viewToolbarSettingsModal.show = !0;
        }
    }
};

export default normalizer.a(uiDesignOptions, function() {
    var t = this, e = t.$createElement, n = t._self._c || e;
    return n("div", {
        staticClass: "uiDesign"
    }, [
        t.mergeCellModal.show ? n("mergeCellModal", {
            on: {
                close: function() {
                    return t.mergeCellModal.show = !1;
                }
            }
        }) : t._e(),
        t._v(" "),
        t.viewToolbarSettingsModal.show ? n("ViewToolbarSettingsModal", {
            on: {
                close: function() {
                    return t.viewToolbarSettingsModal.show = !1;
                }
            }
        }) : t._e()
    ], 1);
}, [], !1, null, "06fca9e1", null).exports;
