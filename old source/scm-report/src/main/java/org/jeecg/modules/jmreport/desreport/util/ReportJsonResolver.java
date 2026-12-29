package org.jeecg.modules.jmreport.desreport.util;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import freemarker.cache.StringTemplateLoader;
import freemarker.core.TemplateClassResolver;
import freemarker.template.Configuration;
import freemarker.template.Template;
import freemarker.template.TemplateException;
import java.io.IOException;
import java.io.StringWriter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.desreport.model.ReportRow;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: ReportJsonResolver.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.p */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/p.class */
public class ReportJsonResolver {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(ReportJsonResolver.class);

    /* renamed from: b */
    private static final String f703b = "<#list";

    /* renamed from: c */
    private static final String f704c = "</#list>";

    /* renamed from: d */
    private String f705d;

    /* renamed from: e */
    private String f706e;

    /* renamed from: f */
    private boolean f707f;

    /* renamed from: g */
    private Object f708g;

    /* renamed from: h */
    private List<String> f709h;

    /* renamed from: i */
    private List<String> f710i;

    /* renamed from: j */
    private List<String> f711j;

    /* renamed from: k */
    private List<String> f712k;

    /* renamed from: l */
    private List<ReportRow> f713l;

    public void setTemplateName(String templateName) {
        this.f705d = templateName;
    }

    public void setJsonStr(String jsonStr) {
        this.f706e = jsonStr;
    }

    public void setCircle(boolean circle) {
        this.f707f = circle;
    }

    public void setModel(Object model) {
        this.f708g = model;
    }

    public void setCircleList(List<String> circleList) {
        this.f709h = circleList;
    }

    public void setCircleDiffList(List<String> circleDiffList) {
        this.f710i = circleDiffList;
    }

    public void setCircleEndList(List<String> circleEndList) {
        this.f711j = circleEndList;
    }

    public void setRowKeyList(List<String> rowKeyList) {
        this.f712k = rowKeyList;
    }

    public void setRowContentList(List<ReportRow> rowContentList) {
        this.f713l = rowContentList;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof ReportJsonResolver)) {
            return false;
        }
        ReportJsonResolver reportJsonResolver = (ReportJsonResolver) o;
        if (!reportJsonResolver.m1274c(this) || m1273b() != reportJsonResolver.m1273b()) {
            return false;
        }
        String templateName = getTemplateName();
        String templateName2 = reportJsonResolver.getTemplateName();
        if (templateName == null) {
            if (templateName2 != null) {
                return false;
            }
        } else if (!templateName.equals(templateName2)) {
            return false;
        }
        String jsonStr = getJsonStr();
        String jsonStr2 = reportJsonResolver.getJsonStr();
        if (jsonStr == null) {
            if (jsonStr2 != null) {
                return false;
            }
        } else if (!jsonStr.equals(jsonStr2)) {
            return false;
        }
        Object model = getModel();
        Object model2 = reportJsonResolver.getModel();
        if (model == null) {
            if (model2 != null) {
                return false;
            }
        } else if (!model.equals(model2)) {
            return false;
        }
        List<String> circleList = getCircleList();
        List<String> circleList2 = reportJsonResolver.getCircleList();
        if (circleList == null) {
            if (circleList2 != null) {
                return false;
            }
        } else if (!circleList.equals(circleList2)) {
            return false;
        }
        List<String> circleDiffList = getCircleDiffList();
        List<String> circleDiffList2 = reportJsonResolver.getCircleDiffList();
        if (circleDiffList == null) {
            if (circleDiffList2 != null) {
                return false;
            }
        } else if (!circleDiffList.equals(circleDiffList2)) {
            return false;
        }
        List<String> circleEndList = getCircleEndList();
        List<String> circleEndList2 = reportJsonResolver.getCircleEndList();
        if (circleEndList == null) {
            if (circleEndList2 != null) {
                return false;
            }
        } else if (!circleEndList.equals(circleEndList2)) {
            return false;
        }
        List<String> rowKeyList = getRowKeyList();
        List<String> rowKeyList2 = reportJsonResolver.getRowKeyList();
        if (rowKeyList == null) {
            if (rowKeyList2 != null) {
                return false;
            }
        } else if (!rowKeyList.equals(rowKeyList2)) {
            return false;
        }
        List<ReportRow> rowContentList = getRowContentList();
        List<ReportRow> rowContentList2 = reportJsonResolver.getRowContentList();
        return rowContentList == null ? rowContentList2 == null : rowContentList.equals(rowContentList2);
    }

    /* renamed from: c */
    protected boolean m1274c(Object obj) {
        return obj instanceof ReportJsonResolver;
    }

    public int hashCode() {
        int i = (1 * 59) + (m1273b() ? 79 : 97);
        String templateName = getTemplateName();
        int hashCode = (i * 59) + (templateName == null ? 43 : templateName.hashCode());
        String jsonStr = getJsonStr();
        int hashCode2 = (hashCode * 59) + (jsonStr == null ? 43 : jsonStr.hashCode());
        Object model = getModel();
        int hashCode3 = (hashCode2 * 59) + (model == null ? 43 : model.hashCode());
        List<String> circleList = getCircleList();
        int hashCode4 = (hashCode3 * 59) + (circleList == null ? 43 : circleList.hashCode());
        List<String> circleDiffList = getCircleDiffList();
        int hashCode5 = (hashCode4 * 59) + (circleDiffList == null ? 43 : circleDiffList.hashCode());
        List<String> circleEndList = getCircleEndList();
        int hashCode6 = (hashCode5 * 59) + (circleEndList == null ? 43 : circleEndList.hashCode());
        List<String> rowKeyList = getRowKeyList();
        int hashCode7 = (hashCode6 * 59) + (rowKeyList == null ? 43 : rowKeyList.hashCode());
        List<ReportRow> rowContentList = getRowContentList();
        return (hashCode7 * 59) + (rowContentList == null ? 43 : rowContentList.hashCode());
    }

    public String toString() {
        return "ReportJsonResolver(templateName=" + getTemplateName() + ", jsonStr=" + getJsonStr() + ", circle=" + m1273b() + ", model=" + getModel() + ", circleList=" + getCircleList() + ", circleDiffList=" + getCircleDiffList() + ", circleEndList=" + getCircleEndList() + ", rowKeyList=" + getRowKeyList() + ", rowContentList=" + getRowContentList() + JmConst.RIGHT_BRACKET;
    }

    public String getTemplateName() {
        return this.f705d;
    }

    public String getJsonStr() {
        return this.f706e;
    }

    /* renamed from: b */
    public boolean m1273b() {
        return this.f707f;
    }

    public Object getModel() {
        return this.f708g;
    }

    public List<String> getCircleList() {
        return this.f709h;
    }

    public List<String> getCircleDiffList() {
        return this.f710i;
    }

    public List<String> getCircleEndList() {
        return this.f711j;
    }

    public List<String> getRowKeyList() {
        return this.f712k;
    }

    public List<ReportRow> getRowContentList() {
        return this.f713l;
    }

    public ReportJsonResolver() {
    }

    public ReportJsonResolver(String str, String str2, boolean z) {
        this.f705d = str;
        this.f706e = str2;
        this.f707f = z;
        this.f709h = new ArrayList();
        this.f712k = new ArrayList();
        this.f713l = new ArrayList();
        this.f711j = new ArrayList();
        this.f710i = new ArrayList();
        m1270a();
    }

    public ReportJsonResolver(String str, String str2) {
        this(str, str2, str2.indexOf(f703b) >= 0);
    }

    /* renamed from: a */
    public void m1270a() {
        if (this.f707f) {
            JSONObject jSONObject = JSON.parseObject(this.f706e).getJSONObject(JmConst.JSON_ROWS);
            for (String str : jSONObject.keySet()) {
                String string = jSONObject.getString(str);
                if (string.indexOf(f703b) > 0) {
                    this.f709h.add(str);
                }
                if (string.indexOf(f704c) >= 0) {
                    this.f711j.add(str);
                }
                this.f712k.add(str);
                if ("len".equals(str)) {
                    this.f713l.add(new ReportRow(str, Integer.valueOf(jSONObject.getIntValue(str))));
                } else {
                    this.f713l.add(new ReportRow(str, jSONObject.getJSONObject(str)));
                }
            }
        }
    }

    /* renamed from: a */
    public JSONObject m1271a(Object obj) throws IOException, TemplateException {
        Configuration configuration = getConfiguration();
        JSONObject jSONObject = new JSONObject(new LinkedHashMap());
        jSONObject.put(JmConst.JSON_ROWS, this.f713l);
        Template template = new Template("circle", jSONObject.toJSONString(), configuration);
        StringWriter stringWriter = new StringWriter();
        template.process(obj, stringWriter);
        List<ReportRow> parseArray = JSONArray.parseArray(JSON.parseObject(stringWriter.toString()).getString(JmConst.JSON_ROWS), ReportRow.class);
        JSONObject jSONObject2 = new JSONObject(new LinkedHashMap());
        int i = -1;
        int i2 = 0;
        for (ReportRow reportRow : parseArray) {
            String index = reportRow.getIndex();
            if ("len".equals(index)) {
                jSONObject2.put(index, reportRow.getContent());
            } else {
                int parseInt = Integer.parseInt(index);
                if (this.f711j.indexOf(index) >= 0) {
                    i2--;
                } else if (this.f709h.indexOf(index) >= 0) {
                    if (this.f710i.indexOf(index) < 0) {
                        i2--;
                        this.f710i.add(index);
                    }
                    i = parseInt + 1;
                } else {
                    jSONObject2.put((parseInt + i2) + JmConst.STRING_EMPTY, reportRow.getContent());
                    if (i == parseInt) {
                        i2++;
                    }
                }
            }
        }
        return jSONObject2;
    }

    /* renamed from: b */
    public String m1272b(Object obj) throws IOException, TemplateException {
        Template template = new Template(this.f705d, this.f706e, getConfiguration());
        StringWriter stringWriter = new StringWriter();
        template.process(obj, stringWriter);
        JSONObject parseObject = JSON.parseObject(stringWriter.toString());
        if (this.f707f) {
            parseObject.put(JmConst.JSON_ROWS, m1271a(obj));
        }
        return parseObject.toJSONString();
    }

    private Configuration getConfiguration() {
        Configuration configuration = new Configuration(Configuration.VERSION_2_3_28);
        configuration.setTemplateLoader(new StringTemplateLoader());
        configuration.setNewBuiltinClassResolver(TemplateClassResolver.SAFER_RESOLVER);
        configuration.setDefaultEncoding("UTF-8");
        return configuration;
    }
}
