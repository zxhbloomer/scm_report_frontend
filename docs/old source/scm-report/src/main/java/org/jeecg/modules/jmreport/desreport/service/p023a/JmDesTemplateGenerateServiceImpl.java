package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.DesformConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbFieldDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDbParamDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.render.utils.ExcelColumn;
import org.jeecg.modules.jmreport.desreport.service.IJmDesTemplateGenerateService;
import org.jeecg.modules.jmreport.desreport.util.RestTemplateUtils;
import org.jeecg.modules.jmreport.desreport.util.TextHyphenationUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JmDesTemplateGenerateServiceImpl.java */
@Service("jmDesTemplateGenerateServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.h */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/h.class */
public class JmDesTemplateGenerateServiceImpl implements IJmDesTemplateGenerateService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JmDesTemplateGenerateServiceImpl.class);

    @Autowired
    private JimuReportDbDao reportDbDao;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JimuReportDbParamDao dbParamDao;

    @Autowired
    private JimuReportDao reportDao;

    @Autowired
    private JimuReportDbFieldDao dbFieldDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmDesTemplateGenerateService
    public Map<String, Object> generateTemplateByDesign(String deformIdUrl, String desformId, String desformCode, String body, String urlPrefix, Boolean regeneration) {
        JSONObject jSONObject;
        Object obj;
        if (null == body) {
            throw new JimuReportException("模板生成失败，原因：数据未找到");
        }
        JSONObject parseObject = JSONObject.parseObject(body);
        if (200 == parseObject.getInteger(DesformConstant.CODE).intValue() && null != (obj = (jSONObject = parseObject.getJSONObject(DesformConstant.RESULT)).get(DesformConstant.FIELDS))) {
            String valueOf = String.valueOf(SnowflakeIdWorker.generateId());
            String valueOf2 = String.valueOf(SnowflakeIdWorker.generateId());
            String string = jSONObject.getString(DesformConstant.DESFORM_NAME);
            ArrayList arrayList = new ArrayList();
            JSONArray parseArray = JSONArray.parseArray(obj.toString());
            String str = desformCode.substring(desformCode.lastIndexOf(CommonConstant.UNDERSCORE) + 1) + JmConst.MAIN_CODE;
            JimuReport m1047a = m1047a(desformCode);
            if (null != m1047a) {
                valueOf = m1047a.getId();
                if (regeneration.booleanValue()) {
                    m1048b(valueOf);
                }
            }
            String m1053c = m1053c(str);
            Map<String, Object> hashMap = new HashMap();
            if (null == m1047a || regeneration.booleanValue()) {
                hashMap = m1032a(parseArray, string, valueOf2, arrayList, m1053c, valueOf, desformCode, desformId, urlPrefix);
                m1038a(valueOf2, valueOf, arrayList, m1053c, deformIdUrl);
            } else {
                m1049a(parseArray, valueOf, m1053c, urlPrefix, desformId);
                hashMap.put(JmConst.EXCEL_CONFIG_ID, valueOf);
            }
            if (null == m1047a) {
                m1036a(valueOf, string, hashMap, desformId, desformCode);
                m1031a(valueOf, desformCode, desformId, urlPrefix);
            } else {
                m1037a(valueOf, hashMap, regeneration);
                m1031a(valueOf, desformCode, desformId, urlPrefix);
            }
            return hashMap;
        }
        return null;
    }

    /* renamed from: a */
    private void m1031a(String str, String str2, String str3, String str4) {
        String str5 = str4 + DesformConstant.DESFORM_QUERY_BY_CODE_DESFORM_CODE + str2;
        HashMap hashMap = new HashMap();
        hashMap.put("X-Access-Token", this.jimuTokenClient.getToken());
        JSONObject parseObject = JSONObject.parseObject((String) RestTemplateUtils.m1278a(str5, (Map<String, String>) hashMap, String.class, new Object[0]).getBody());
        if (parseObject.getBoolean(DesformConstant.SUCCESS).booleanValue()) {
            JSONObject jSONObject = parseObject.getJSONObject(DesformConstant.RESULT);
            JSONObject parseObject2 = JSONObject.parseObject(jSONObject.getString(DesformConstant.DESFORM_DESIGN_JSON));
            JSONObject jSONObject2 = parseObject2.getJSONObject("config");
            jSONObject2.put(DesformConstant.ALLOW_JM_REPORT, true);
            jSONObject2.put(DesformConstant.JM_REPORT_URL, "{{sysBasePath}}/jmreport/view/" + str);
            parseObject2.put("config", jSONObject2);
            Object obj = jSONObject.get(DesformConstant.UPDATE_COUNT);
            if (null == obj) {
                obj = 0;
            }
            jSONObject.put(DesformConstant.UPDATE_COUNT, Integer.valueOf(Integer.parseInt(obj.toString()) + 1));
            String str6 = str4 + DesformConstant.DESFORM_EDIT;
            HashMap hashMap2 = new HashMap();
            hashMap2.put(DesformConstant.DESFORM_DESIGN_JSON, JSON.toJSONString(parseObject2));
            hashMap2.put("id", str3);
            hashMap2.put(DesformConstant.UPDATE_COUNT, obj);
            RestTemplateUtils.m1297b(str6, hashMap, hashMap2, String.class, hashMap2);
        }
    }

    /* renamed from: a */
    private Map<String, Object> m1032a(JSONArray jSONArray, String str, String str2, List<JmReportDbField> list, String str3, String str4, String str5, String str6, String str7) {
        HashMap hashMap = new HashMap(5);
        ArrayList arrayList = new ArrayList();
        m1035a(arrayList);
        hashMap.put(JmConst.JSON_STYLES, arrayList);
        LinkedHashMap linkedHashMap = new LinkedHashMap(5);
        HashMap hashMap2 = new HashMap(5);
        HashMap hashMap3 = new HashMap(5);
        HashMap hashMap4 = new HashMap(5);
        ArrayList arrayList2 = new ArrayList();
        int[] iArr = DesformConstant.INTS_ONE_THREE;
        ExcelColumn excelColumn = new ExcelColumn();
        arrayList2.add(excelColumn.m796a(iArr[0] + 1) + "1:" + excelColumn.m796a(iArr[1] + 1) + 1);
        int i = 0;
        m1034a((Map<String, Map>) linkedHashMap, (Integer) 0);
        HashMap hashMap5 = new HashMap();
        hashMap5.put(JmConst.CELL_WIDTH, 40);
        hashMap2.put("0", hashMap5);
        HashMap hashMap6 = new HashMap(5);
        hashMap6.put(JmConst.JSON_MERGE, iArr);
        hashMap6.put("text", str);
        hashMap6.put(JmConst.CELL_STYLE, DesformConstant.INT_1);
        hashMap4.put("1", hashMap6);
        hashMap3.put(JmConst.JSON_CELLS, hashMap4);
        hashMap3.put("height", DesformConstant.INT_57);
        linkedHashMap.put(String.valueOf(0), hashMap3);
        HashMap hashMap7 = new HashMap();
        int i2 = 0;
        while (i2 < jSONArray.size()) {
            i++;
            m1034a(linkedHashMap, Integer.valueOf(i));
            HashMap hashMap8 = new HashMap(5);
            HashMap hashMap9 = new HashMap(5);
            m1042a(jSONArray, str2, list, i2, hashMap9, 1, str3, hashMap8, linkedHashMap, i, hashMap7);
            if (i2 == jSONArray.size() - 1) {
                break;
            }
            int i3 = i2 + 1;
            m1042a(jSONArray, str2, list, i3, hashMap9, Integer.valueOf(1 + 2), str3, hashMap8, linkedHashMap, i, hashMap7);
            HashMap hashMap10 = new HashMap();
            hashMap10.put(JmConst.CELL_WIDTH, DesformConstant.INT_120);
            hashMap2.put(String.valueOf(i3 + 1), hashMap10);
            i2 = i3 + 1;
        }
        m1040a(hashMap7, str6, str7, i, linkedHashMap, hashMap2, arrayList2, str4);
        Map<String, Object> m1033a = m1033a();
        hashMap.put(JmConst.JSON_ROWS, linkedHashMap);
        hashMap.put(JmConst.JSON_STYLES, arrayList);
        hashMap.put(JmConst.JSON_COLS, hashMap2);
        hashMap.put(JmConst.EXCEL_CONFIG_ID, str4);
        hashMap.put(JmConst.JSON_MERGES, arrayList2);
        hashMap.put(JmConst.JSON_PRINT_CONFIG, m1033a);
        return hashMap;
    }

    /* renamed from: a */
    private Map<String, Object> m1033a() {
        HashMap hashMap = new HashMap();
        hashMap.put("definition", 1);
        hashMap.put("height", 297);
        hashMap.put("isBackend", false);
        hashMap.put("layout", "portrait");
        hashMap.put("marginX", 10);
        hashMap.put("marginY", 10);
        hashMap.put("paper", "A4");
        hashMap.put("printCallBackUrl", JmConst.STRING_EMPTY);
        hashMap.put(JmConst.CELL_WIDTH, 210);
        return hashMap;
    }

    /* renamed from: a */
    private void m1034a(Map<String, Map> map, Integer num) {
        HashMap hashMap = new HashMap(5);
        HashMap hashMap2 = new HashMap(5);
        HashMap hashMap3 = new HashMap(5);
        hashMap2.put("text", JmConst.STRING_EMPTY);
        hashMap.put("0", hashMap2);
        hashMap3.put(JmConst.JSON_CELLS, hashMap);
        hashMap3.put("height", DesformConstant.INT_57);
        map.put(String.valueOf(num), hashMap3);
    }

    /* renamed from: a */
    private void m1035a(List<Map<String, Object>> list) {
        Map<String, Object> hashMap = new HashMap<>();
        HashMap hashMap2 = new HashMap(5);
        HashMap hashMap3 = new HashMap(5);
        hashMap3.put("name", JmConst.FONT_FAMILY);
        hashMap3.put(JmConst.SIZE, 10);
        hashMap.put(JmConst.FONT, hashMap3);
        String[] strArr = {"thin", "#bfbfbf"};
        hashMap2.put(JmConst.TOP, strArr);
        hashMap2.put("right", strArr);
        hashMap2.put(JmConst.BOTTOM, strArr);
        hashMap2.put(JmConst.LEFT, strArr);
        hashMap.put(JmConst.BORDER, hashMap2);
        hashMap.put(JmConst.BG_COLOR, "#FFFFFF");
        hashMap.put(JmConst.ALIGN, JmConst.CENTER);
        list.add(hashMap);
        Map<String, Object> hashMap4 = new HashMap<>(hashMap);
        hashMap4.remove(JmConst.BORDER);
        HashMap hashMap5 = new HashMap(5);
        hashMap5.put("name", JmConst.FONT_FAMILY);
        hashMap5.put(JmConst.SIZE, 18);
        hashMap5.put(JmConst.BOLD, true);
        hashMap4.put(JmConst.FONT, hashMap5);
        list.add(hashMap4);
        Map<String, Object> hashMap6 = new HashMap<>(hashMap);
        hashMap6.remove(JmConst.BORDER);
        list.add(hashMap6);
        Map<String, Object> hashMap7 = new HashMap<>(hashMap);
        HashMap hashMap8 = new HashMap(5);
        hashMap8.put(JmConst.BOTTOM, new String[]{"thin", "#000000"});
        hashMap7.put(JmConst.BORDER, hashMap8);
        hashMap7.put(JmConst.ALIGN, JmConst.LEFT);
        list.add(hashMap7);
        Map<String, Object> hashMap9 = new HashMap<>(hashMap);
        hashMap9.put(JmConst.BG_COLOR, "#5b9cd6");
        hashMap9.put(JmConst.COLOR, "#FFFFFF");
        list.add(hashMap9);
        Map<String, Object> hashMap10 = new HashMap<>(hashMap4);
        hashMap10.put(JmConst.ALIGN, JmConst.LEFT);
        list.add(hashMap10);
    }

    /* renamed from: a */
    private void m1036a(String str, String str2, Map<String, Object> map, String str3, String str4) {
        String username = this.jimuTokenClient.getUsername();
        JimuReport jimuReport = new JimuReport();
        String format = new SimpleDateFormat("yyyyMMddHHmmss").format(new Date());
        jimuReport.setId(str);
        jimuReport.setCode(str4);
        jimuReport.setViewCount(0L);
        jimuReport.setDelFlag(CommonConstant.ZERO);
        jimuReport.setTemplate(JmConst.TEMPLATE_FLAG_0);
        jimuReport.setName(str2 + format);
        jimuReport.setType(JmConst.JSON_PRINTINFO);
        jimuReport.setCreateBy(username);
        jimuReport.setJsonStrJson(JSON.parseObject(JSON.toJSONString(map)));
        Date date = new Date();
        jimuReport.setCreateTime(date);
        jimuReport.setUpdateTime(date);
        this.reportDao.insert(jimuReport);
    }

    /* renamed from: a */
    private void m1037a(String str, Map<String, Object> map, Boolean bool) {
        String username = this.jimuTokenClient.getUsername();
        JimuReport jimuReport = new JimuReport();
        jimuReport.setId(str);
        if (bool.booleanValue()) {
            jimuReport.setJsonStrJson(JSON.parseObject(JSON.toJSONString(map)));
        }
        Date date = new Date();
        jimuReport.setUpdateBy(username);
        jimuReport.setUpdateTime(date);
        this.reportDao.update(jimuReport);
    }

    /* renamed from: a */
    private void m1038a(String str, String str2, List<JmReportDbField> list, String str3, String str4) {
        JmReportDb jmReportDb = new JmReportDb();
        jmReportDb.setId(str);
        jmReportDb.setJimuReportId(str2);
        jmReportDb.setDbCode(str3);
        jmReportDb.setDbChName(str3);
        jmReportDb.setApiMethod("0");
        jmReportDb.setDbType("1");
        jmReportDb.setIsPage("0");
        jmReportDb.setIsList("0");
        jmReportDb.setApiUrl(str4);
        this.reportDbDao.insert(jmReportDb);
        if (null != list && list.size() > 0) {
            for (JmReportDbField jmReportDbField : list) {
                jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                this.dbFieldDao.insert(jmReportDbField);
            }
        }
        this.dbParamDao.insert(new JmReportDbParam(String.valueOf(SnowflakeIdWorker.generateId()), str, "token", "授权标识", JmConst.STRING_EMPTY, 0));
        this.dbParamDao.insert(new JmReportDbParam(String.valueOf(SnowflakeIdWorker.generateId()), str, "id", "编号", JmConst.STRING_EMPTY, 0));
    }

    /* renamed from: a */
    private void m1039a(String str, String str2, List<JmReportDbField> list, String str3, String str4, String str5, String str6) {
        JmReportDb jmReportDb = new JmReportDb();
        jmReportDb.setId(str);
        jmReportDb.setJimuReportId(str2);
        jmReportDb.setDbCode(str3);
        jmReportDb.setDbChName(str3);
        jmReportDb.setApiMethod("0");
        jmReportDb.setDbType("1");
        jmReportDb.setIsPage(str5);
        jmReportDb.setIsList(str6);
        jmReportDb.setApiUrl(str4);
        this.reportDbDao.insert(jmReportDb);
        if (null != list && list.size() > 0) {
            for (JmReportDbField jmReportDbField : list) {
                jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                this.dbFieldDao.insert(jmReportDbField);
            }
        }
        this.dbParamDao.insert(new JmReportDbParam(String.valueOf(SnowflakeIdWorker.generateId()), str, "id", "主表编号", JmConst.STRING_EMPTY, 1));
    }

    /* renamed from: a */
    private void m1040a(Map<String, Object> map, String str, String str2, int i, Map<String, Map> map2, Map<String, Map> map3, List<String> list, String str3) {
        String string;
        String m1053c;
        ArrayList arrayList = new ArrayList();
        if (null != map && map.size() > 0) {
            Iterator<String> it = map.keySet().iterator();
            while (it.hasNext()) {
                Object obj = map.get(it.next());
                if (null != obj) {
                    String l = SnowflakeIdWorker.generateId().toString();
                    JSONObject parseObject = JSONObject.parseObject(obj.toString());
                    LinkedList linkedList = new LinkedList();
                    LinkedList linkedList2 = new LinkedList();
                    LinkedList linkedList3 = new LinkedList();
                    ArrayList arrayList2 = new ArrayList();
                    if (parseObject.containsKey(DesformConstant.CHILDREN)) {
                        String string2 = parseObject.getString("name");
                        m1041a(parseObject.getJSONArray(DesformConstant.CHILDREN), linkedList, linkedList2, l, arrayList2, linkedList3);
                        string = parseObject.getString(DesformConstant.MODEL);
                        m1053c = m1053c(string.substring(string.lastIndexOf(CommonConstant.UNDERSCORE) + 1) + JmConst.SUB_CODE);
                        i = m1043a(map2, Integer.valueOf(i), Integer.valueOf(arrayList2.size() - 1), linkedList, linkedList2, list, string2, map3, m1053c, linkedList3).intValue();
                    } else {
                        string = parseObject.getJSONObject(DesformConstant.OPTIONS).getString(DesformConstant.SOURCE_CODE);
                        m1053c = m1053c(string.substring(string.lastIndexOf(CommonConstant.UNDERSCORE) + 1) + JmConst.SUB_CODE);
                        JSONObject m1046a = m1046a(string, str2);
                        String string3 = m1046a.getString(DesformConstant.DESFORM_NAME);
                        Object obj2 = m1046a.get(DesformConstant.FIELDS);
                        if (null != obj2) {
                            m1041a(JSONArray.parseArray(obj2.toString()), linkedList, linkedList2, l, arrayList2, linkedList3);
                            i = m1043a(map2, Integer.valueOf(i), Integer.valueOf(arrayList2.size() - 1), linkedList, linkedList2, list, string3, map3, m1053c, linkedList3).intValue();
                        }
                    }
                    if (!arrayList.contains(m1053c)) {
                        m1039a(l, str3, arrayList2, m1053c, str2 + DesformConstant.DESFORM_API_V2_DATA2.replace("${mainId}", str).replace("${subCode}", string), "1", "1");
                    }
                    arrayList.add(m1053c);
                    linkedList.clear();
                    linkedList2.clear();
                    linkedList3.clear();
                }
            }
        }
    }

    /* renamed from: a */
    private void m1041a(JSONArray jSONArray, List<String> list, List<String> list2, String str, List<JmReportDbField> list3, List<String> list4) {
        for (int i = 0; i < jSONArray.size(); i++) {
            JSONObject jSONObject = jSONArray.getJSONObject(i);
            String string = jSONObject.getString("name");
            String string2 = jSONObject.getString(DesformConstant.MODEL);
            String string3 = jSONObject.getString("type");
            list.add(string);
            list2.add(string2);
            list4.add(string3);
            JmReportDbField jmReportDbField = new JmReportDbField();
            jmReportDbField.setJimuReportDbId(str);
            jmReportDbField.setFieldName(string2);
            jmReportDbField.setFieldText(string);
            list3.add(jmReportDbField);
        }
    }

    /* renamed from: a */
    private void m1042a(JSONArray jSONArray, String str, List<JmReportDbField> list, int i, Map<String, Object> map, Integer num, String str2, Map<String, Object> map2, Map<String, Map> map3, int i2, Map<String, Object> map4) {
        String string = jSONArray.getJSONObject(i).getString("name");
        String string2 = jSONArray.getJSONObject(i).getString(DesformConstant.MODEL);
        String string3 = jSONArray.getJSONObject(i).getString("type");
        if (DesformConstant.SUB_TABLE_DESIGN.equals(string3)) {
            map4.put(string2, jSONArray.getJSONObject(i));
        }
        if (DesformConstant.LINK_RECORD.equals(string3) && DesformConstant.MANY.equals(jSONArray.getJSONObject(i).getJSONObject(DesformConstant.OPTIONS).getString(DesformConstant.SHOW_MODE))) {
            map4.put(string2, jSONArray.getJSONObject(i));
        }
        JmReportDbField jmReportDbField = new JmReportDbField();
        jmReportDbField.setJimuReportDbId(str);
        jmReportDbField.setFieldName(string2);
        jmReportDbField.setFieldText(string);
        list.add(jmReportDbField);
        HashMap hashMap = new HashMap(5);
        hashMap.put("text", string + ":");
        hashMap.put(JmConst.CELL_STYLE, DesformConstant.INT_2);
        map.put(String.valueOf(num), hashMap);
        HashMap hashMap2 = new HashMap(5);
        if (string2.contains("-")) {
            string2 = TextHyphenationUtil.m1323a(string2);
        }
        hashMap2.put("text", ExpConstant.DOLLAR_PLACEHOLDER + str2 + JmConst.DIAN + string2 + "}");
        hashMap2.put(JmConst.CELL_STYLE, DesformConstant.INT_3);
        if (DesformConstant.HAND_SIGN.equals(string3) || DesformConstant.IMGUPLOAD.equals(string3)) {
            hashMap2.put(JmConst.CELL_DISPLAY, CommonConstant.IMG);
        }
        map.put(String.valueOf(num.intValue() + 1), hashMap2);
        map2.put(JmConst.JSON_CELLS, map);
        map2.put("height", DesformConstant.INT_40);
        map3.put(String.valueOf(i2), map2);
    }

    /* renamed from: a */
    private Integer m1043a(Map<String, Map> map, Integer num, Integer num2, List<String> list, List<String> list2, List<String> list3, String str, Map<String, Map> map2, String str2, List<String> list4) {
        map.put(String.valueOf(num), null);
        Integer valueOf = Integer.valueOf(num.intValue() + 1);
        m1034a(map, valueOf);
        int[] iArr = {0, num2.intValue()};
        ExcelColumn excelColumn = new ExcelColumn();
        list3.add(excelColumn.m796a(iArr[0] + 1) + valueOf + ":" + excelColumn.m796a(iArr[1] + 1) + valueOf);
        HashMap hashMap = new HashMap(5);
        HashMap hashMap2 = new HashMap();
        hashMap.put(JmConst.JSON_MERGE, iArr);
        hashMap.put("text", str);
        hashMap.put(JmConst.CELL_STYLE, DesformConstant.INT_5);
        hashMap2.put("1", hashMap);
        HashMap hashMap3 = new HashMap(5);
        hashMap3.put(JmConst.JSON_CELLS, hashMap2);
        hashMap3.put("height", DesformConstant.INT_57);
        map.put(String.valueOf(valueOf), hashMap3);
        Integer valueOf2 = Integer.valueOf(valueOf.intValue() + 1);
        m1034a(map, valueOf2);
        int i = 1;
        HashMap hashMap4 = new HashMap(5);
        for (int i2 = 0; i2 < list.size(); i2++) {
            m1044a(Integer.valueOf(i), list.get(i2), hashMap4);
            if (map2.containsKey(String.valueOf(i2 + 1))) {
                HashMap hashMap5 = new HashMap();
                hashMap5.put(JmConst.CELL_WIDTH, DesformConstant.INT_120);
                map2.put(String.valueOf(i2 + 1), hashMap5);
            }
            i++;
        }
        HashMap hashMap6 = new HashMap(5);
        hashMap6.put(JmConst.JSON_CELLS, hashMap4);
        hashMap6.put("height", DesformConstant.INT_40);
        map.put(String.valueOf(valueOf2), hashMap6);
        Integer valueOf3 = Integer.valueOf(valueOf2.intValue() + 1);
        m1034a(map, valueOf3);
        int i3 = 1;
        HashMap hashMap7 = new HashMap();
        for (int i4 = 0; i4 < list2.size(); i4++) {
            String str3 = list2.get(i4);
            String str4 = "text";
            if (list4.size() >= i4) {
                str4 = list4.get(i4);
            }
            m1045a(Integer.valueOf(i3), str3, hashMap7, str2, str4);
            i3++;
        }
        HashMap hashMap8 = new HashMap();
        hashMap8.put(JmConst.JSON_CELLS, hashMap7);
        hashMap8.put("height", DesformConstant.INT_40);
        map.put(String.valueOf(valueOf3), hashMap8);
        Integer valueOf4 = Integer.valueOf(valueOf3.intValue() + 1);
        map.put(String.valueOf(valueOf4), null);
        return valueOf4;
    }

    /* renamed from: a */
    public void m1044a(Integer num, String str, Map<String, Object> map) {
        HashMap hashMap = new HashMap(5);
        hashMap.put("text", str);
        hashMap.put(JmConst.CELL_STYLE, DesformConstant.INT_4);
        map.put(String.valueOf(num), hashMap);
    }

    /* renamed from: a */
    public void m1045a(Integer num, String str, Map<String, Object> map, String str2, String str3) {
        HashMap hashMap = new HashMap(5);
        if (str.contains("-")) {
            str = str.replaceAll("-", CommonConstant.UNDERSCORE);
        }
        hashMap.put("text", ExpConstant.HASH_PLACEHOLDER + str2 + JmConst.DIAN + str + "}");
        hashMap.put(JmConst.CELL_STYLE, DesformConstant.INT_0);
        if (DesformConstant.HAND_SIGN.equals(str3) || DesformConstant.IMGUPLOAD.equals(str3)) {
            hashMap.put(JmConst.CELL_DISPLAY, CommonConstant.IMG);
        }
        map.put(String.valueOf(num), hashMap);
    }

    /* renamed from: a */
    private JSONObject m1046a(String str, String str2) {
        HashMap hashMap = new HashMap();
        hashMap.put("X-Access-Token", this.jimuTokenClient.getToken());
        String str3 = (String) RestTemplateUtils.m1278a(str2 + DesformConstant.DESFORM_API_FIELDS + str, (Map<String, String>) hashMap, String.class, new Object[0]).getBody();
        if (OkConvertUtils.isEmpty(str3)) {
            return null;
        }
        return JSONObject.parseObject(str3).getJSONObject(DesformConstant.RESULT);
    }

    /* renamed from: a */
    private JimuReport m1047a(String str) {
        return this.reportDbDao.getReportByCode(str);
    }

    /* renamed from: b */
    private void m1048b(String str) {
        List<JmReportDb> selectList = this.reportDbDao.selectList(str);
        if (null != selectList && selectList.size() > 0) {
            Iterator<JmReportDb> it = selectList.iterator();
            while (it.hasNext()) {
                String id = it.next().getId();
                this.dbFieldDao.deleteByReportId(id);
                this.dbParamDao.deleteByReportId(id);
                this.reportDbDao.deleteById(id);
            }
        }
    }

    /* renamed from: a */
    private void m1049a(JSONArray jSONArray, String str, String str2, String str3, String str4) {
        String m1050b = m1050b(str, str2);
        ArrayList arrayList = new ArrayList();
        for (int i = 0; i < jSONArray.size(); i++) {
            String string = jSONArray.getJSONObject(i).getString("name");
            String string2 = jSONArray.getJSONObject(i).getString(DesformConstant.MODEL);
            String string3 = jSONArray.getJSONObject(i).getString("type");
            m1051a(m1050b, string, string2);
            if ((DesformConstant.SUB_TABLE_DESIGN.equals(string3) || DesformConstant.LINK_RECORD.equals(string3)) && (!DesformConstant.LINK_RECORD.equals(string3) || DesformConstant.MANY.equals(jSONArray.getJSONObject(i).getJSONObject(DesformConstant.OPTIONS).getString(DesformConstant.SHOW_MODE)))) {
                JSONObject jSONObject = jSONArray.getJSONObject(i);
                if (jSONObject.containsKey(DesformConstant.CHILDREN)) {
                    JSONArray jSONArray2 = jSONObject.getJSONArray(DesformConstant.CHILDREN);
                    String string4 = jSONObject.getString(DesformConstant.MODEL);
                    String m1053c = m1053c(string4.substring(string4.lastIndexOf(CommonConstant.UNDERSCORE) + 1) + JmConst.SUB_CODE);
                    if (!arrayList.contains(m1053c)) {
                        m1052a(jSONArray2, str, m1053c, str3, str4, string4);
                    }
                    arrayList.add(m1053c);
                } else {
                    String string5 = jSONObject.getJSONObject(DesformConstant.OPTIONS).getString(DesformConstant.SOURCE_CODE);
                    Object obj = m1046a(string5, str3).get(DesformConstant.FIELDS);
                    if (null != obj) {
                        JSONArray parseArray = JSONArray.parseArray(obj.toString());
                        String m1053c2 = m1053c(string5.substring(string5.lastIndexOf(CommonConstant.UNDERSCORE) + 1) + JmConst.SUB_CODE);
                        if (!arrayList.contains(m1053c2)) {
                            m1052a(parseArray, str, m1053c2, str3, str4, string5);
                        }
                        arrayList.add(m1053c2);
                    }
                }
            }
        }
    }

    /* renamed from: b */
    private String m1050b(String str, String str2) {
        JmReportDb reportDb = this.reportDbDao.getReportDb(str, str2);
        if (null == reportDb && str2.startsWith(DesformConstant.GEN)) {
            reportDb = m1054b(str, str2, str2.replace(DesformConstant.GEN, JmConst.STRING_EMPTY));
        }
        if (null != reportDb) {
            String id = reportDb.getId();
            this.dbFieldDao.deleteByReportId(id);
            return id;
        }
        return JmConst.STRING_EMPTY;
    }

    /* renamed from: a */
    private void m1051a(String str, String str2, String str3) {
        JmReportDbField jmReportDbField = new JmReportDbField();
        jmReportDbField.setJimuReportDbId(str);
        jmReportDbField.setFieldName(str3);
        jmReportDbField.setFieldText(str2);
        jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
        this.dbFieldDao.insert(jmReportDbField);
    }

    /* renamed from: a */
    private void m1052a(JSONArray jSONArray, String str, String str2, String str3, String str4, String str5) {
        String m1050b = m1050b(str, str2);
        if (OkConvertUtils.isNotEmpty(m1050b)) {
            for (int i = 0; i < jSONArray.size(); i++) {
                if (OkConvertUtils.isNotEmpty(m1050b)) {
                    JSONObject jSONObject = jSONArray.getJSONObject(i);
                    String string = jSONObject.getString("name");
                    String string2 = jSONObject.getString(DesformConstant.MODEL);
                    JmReportDbField jmReportDbField = new JmReportDbField();
                    jmReportDbField.setJimuReportDbId(m1050b);
                    jmReportDbField.setFieldName(string2);
                    jmReportDbField.setFieldText(string);
                    jmReportDbField.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                    this.dbFieldDao.insert(jmReportDbField);
                }
            }
            return;
        }
        String valueOf = String.valueOf(SnowflakeIdWorker.generateId());
        ArrayList arrayList = new ArrayList();
        jSONArray.forEach(obj -> {
            JSONObject parseObject = JSON.parseObject(obj.toString());
            String string3 = parseObject.getString("name");
            String string4 = parseObject.getString(DesformConstant.MODEL);
            JmReportDbField jmReportDbField2 = new JmReportDbField();
            jmReportDbField2.setJimuReportDbId(valueOf);
            jmReportDbField2.setFieldName(string4);
            jmReportDbField2.setFieldText(string3);
            jmReportDbField2.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            arrayList.add(jmReportDbField2);
        });
        m1039a(valueOf, str, arrayList, str2, str3 + DesformConstant.DESFORM_API_V2_DATA2.replace("${mainId}", str4).replace("${subCode}", str5), "1", "1");
    }

    /* renamed from: c */
    private static String m1053c(String str) {
        if (Character.isDigit(str.charAt(0))) {
            str = DesformConstant.GEN + str;
        }
        return str;
    }

    /* renamed from: b */
    private JmReportDb m1054b(String str, String str2, String str3) {
        JmReportDb reportDb = this.reportDbDao.getReportDb(str, str3);
        if (null != reportDb) {
            JmReportDb jmReportDb = new JmReportDb();
            jmReportDb.setId(reportDb.getId());
            jmReportDb.setDbCode(str2);
            jmReportDb.setDbChName(str2);
            this.reportDbDao.update(jmReportDb);
            return reportDb;
        }
        return null;
    }
}
