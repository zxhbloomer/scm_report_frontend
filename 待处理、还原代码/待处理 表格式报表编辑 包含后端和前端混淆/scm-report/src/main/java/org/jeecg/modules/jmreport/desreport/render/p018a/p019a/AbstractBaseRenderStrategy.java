package org.jeecg.modules.jmreport.desreport.render.p018a.p019a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;

import java.util.*;

import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.BaseRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.CellsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.RowRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.handler.RowsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.p021b.GroupColumn;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.jeecg.modules.jmreport.desreport.render.utils.ReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

/* compiled from: AbstractBaseRenderStrategy.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/a/a.class */
public abstract class AbstractBaseRenderStrategy implements BaseRenderHandler {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(AbstractBaseRenderStrategy.class);

    @Autowired
    Map<String, CellsRenderHandler> cellsRenderHandlerMap;

    @Autowired
    Map<String, RowRenderHandler> rowRenderHandlerMap;

    @Autowired
    Map<String, RowsRenderHandler> rowsRenderHandlerMap;

    /* renamed from: b */
    private final ThreadLocal<JimuReport> jimuReportThreadLocal = ThreadLocal.withInitial(() -> {
        return null;
    });

    /* renamed from: c */
    private final ThreadLocal<Map<String, Object>> dataListThreadLocal = new ThreadLocal<>();

    /* renamed from: d */
    private final ThreadLocal<JSONObject> jsonObjectThreadLocal = ThreadLocal.withInitial(() -> {
        return new JSONObject(new LinkedHashMap());
    });

    /* renamed from: e */
    private final ThreadLocal<JSONArray> loopBlockListThreadLocal = new ThreadLocal<>();

    /* renamed from: f */
    private final ThreadLocal<JSONArray> qrCodeListThreadLocal = new ThreadLocal<>();

    /* renamed from: g */
    private final ThreadLocal<JSONArray> chartListThreadLocal = new ThreadLocal<>();

    /* renamed from: h */
    private final ThreadLocal<JSONArray> imgListThreadLocal = new ThreadLocal<>();

    /* renamed from: i */
    private final ThreadLocal<JSONObject> rowsThreadLocal = ThreadLocal.withInitial(() -> {
        return new JSONObject(new LinkedHashMap());
    });

    /* renamed from: j */
    private final ThreadLocal<JSONObject> colsThreadLocal = new ThreadLocal<>();

    /* renamed from: k */
    private final ThreadLocal<Integer> tagCountThreadLocal = ThreadLocal.withInitial(() -> {
        return 0;
    });

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0090a
    /* renamed from: a */
    public abstract boolean handleRender(RenderInfo renderInfo);

    public JimuReport getJimuReport() {
        return this.jimuReportThreadLocal.get();
    }

    public void setJimuReport(JimuReport jimuReport) {
        this.jimuReportThreadLocal.set(jimuReport);
    }

    public Map<String, Object> getDataList() {
        return this.dataListThreadLocal.get();
    }

    public void setDataList(Map<String, Object> dataList) {
        this.dataListThreadLocal.set(dataList);
    }

    public JSONObject getJsonObject() {
        return this.jsonObjectThreadLocal.get();
    }

    public void setJsonObject(JSONObject jsonObject) {
        this.jsonObjectThreadLocal.set(jsonObject);
    }

    public JSONArray getLoopBlockList() {
        return this.loopBlockListThreadLocal.get();
    }

    public void setLoopBlockList(JSONArray loopBlockList) {
        this.loopBlockListThreadLocal.set(loopBlockList);
    }

    public JSONArray getQrCodeList() {
        return this.qrCodeListThreadLocal.get();
    }

    public void setQrCodeList(JSONArray qrCodeList) {
        this.qrCodeListThreadLocal.set(qrCodeList);
    }

    public JSONArray getChartList() {
        return this.chartListThreadLocal.get();
    }

    public void setChartList(JSONArray chartList) {
        this.chartListThreadLocal.set(chartList);
    }

    public JSONArray getImgList() {
        return this.imgListThreadLocal.get();
    }

    public void setImgList(JSONArray imgList) {
        this.imgListThreadLocal.set(imgList);
    }

    public JSONObject getRows() {
        return this.rowsThreadLocal.get();
    }

    public void setRows(JSONObject rows) {
        this.rowsThreadLocal.set(rows);
    }

    public JSONObject getCols() {
        return this.colsThreadLocal.get();
    }

    public void setCols(JSONObject cols) {
        this.colsThreadLocal.set(cols);
    }

    public Integer getTagCount() {
        return this.tagCountThreadLocal.get();
    }

    public void setTagCount(Integer tagCount) {
        this.tagCountThreadLocal.set(tagCount);
    }

    /* renamed from: a */
    public boolean isStrategyMatch(Class cls, RenderInfo renderInfo) {
        String strategyName = renderInfo.getStrategyName();
        if (OkConvertUtils.isNotEmpty(strategyName)) {
            return cls.getSimpleName().equals(strategyName);
        }
        return false;
    }

    /* renamed from: d */
    private void setMerges(RenderInfo renderInfo) {
        JSONArray jSONArray = getJsonObject().getJSONArray(JmConst.JSON_MERGES);
        if (OkConvertUtils.isEmpty(jSONArray)) {
            jSONArray = new JSONArray();
        }
        renderInfo.setMerges(jSONArray);
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0090a
    /* renamed from: b */
    public void initializeRenderInfo(RenderInfo renderInfo) {
        setJimuReport(renderInfo.getReport());
        setDataList(getJimuReport().getDataList());
        setJsonObject(getJimuReport().getJsonStrJson());
        setRows(getJsonObject().getJSONObject(JmConst.JSON_ROWS));
        initializeRows();
        setCols(getJsonObject().getJSONObject(JmConst.JSON_COLS));
        setLoopBlockList(getJsonObject().getJSONArray(JmConst.JSON_LOOP));
        setQrCodeList(getJsonObject().getJSONArray("qrcodeList"));
        setChartList(getJsonObject().getJSONArray("chartList"));
        setImgList(getJsonObject().getJSONArray("imgList"));
        List<GroupColumn> m841e = RenderUtil.m841e(getRows());
        setTagCount(RenderUtil.m842f(getRows()));
        List<GroupColumn> m906a = ReportUtil.m906a(getRows());
        renderInfo.setGroupRightColumns(m841e);
        renderInfo.setGroupColumnList(m906a);
        renderInfo.setLoopBlockList(getLoopBlockList());
        renderInfo.setCols(getCols());
        setMerges(renderInfo);
    }

    /* renamed from: a */
    private void initializeRows() {
        JSONObject jSONObject = new JSONObject(new LinkedHashMap());
        if (OkConvertUtils.isNotEmpty(getRows())) {
            ArrayList arrayList = new ArrayList();
            for (Map.Entry entry : getRows().entrySet()) {
                if (entry.getValue() instanceof JSONObject) {
                    Object key = entry.getKey();
                    if (OkConvertUtils.isNotEmpty(key)) {
                        arrayList.add(Integer.valueOf(Integer.parseInt(key.toString())));
                    }
                }
            }
            if (OkConvertUtils.isNotEmpty(arrayList)) {
                Integer num = (Integer) Collections.max(arrayList);
                if (OkConvertUtils.isNotEmpty(num)) {
                    for (int i = 0; i <= num.intValue(); i++) {
                        if (!arrayList.contains(Integer.valueOf(i))) {
                            jSONObject.put(i + JmConst.STRING_EMPTY, new JSONObject());
                        } else {
                            jSONObject.put(i + JmConst.STRING_EMPTY, getRows().getJSONObject(i + JmConst.STRING_EMPTY));
                        }
                    }
                    Integer integer = getRows().getInteger("len");
                    if (OkConvertUtils.isNotEmpty(integer)) {
                        getRows().put("len", integer);
                    }
                }
                setRows(jSONObject);
            }
        }
    }
}
