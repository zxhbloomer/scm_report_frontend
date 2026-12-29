import '../jmsheet/module-1355.js';
import * as normalizer from '../jmsheet/module-20.js';
import MergeCellModal from './MergeCellModal.vue';
import ViewToolbarSettingsModal from './ViewToolbarSettingsModal.vue';

const uiDesignOptions =  {
    name: "uiDesign",
    components: {
        mergeCellModal: MergeCellModal,
        ViewToolbarSettingsModal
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
