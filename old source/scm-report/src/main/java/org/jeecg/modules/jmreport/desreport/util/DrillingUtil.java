package org.jeecg.modules.jmreport.desreport.util;

import com.alibaba.fastjson2.JSONObject;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;

/* compiled from: DrillingUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/b.class */
public class DrillingUtil {

    /* renamed from: a */
    public static final String JIMU_ROW_ID = "jimu_row_id";

    /* renamed from: b */
    private static final Pattern VARIABLE_PATTERN = Pattern.compile("[\\$]\\s*\\{\\s*\\w+\\.");

    /* renamed from: a */
    public static List<Map<String, Object>> addJimuRowId(List<Map<String, Object>> list) {
        list.forEach(map -> {
            map.put(JIMU_ROW_ID, String.valueOf(SnowflakeIdWorker.generateId()));
        });
        return list;
    }

    /* renamed from: a */
    public static String extractVariableName(String str) {
        Matcher matcher = VARIABLE_PATTERN.matcher(str);
        if (matcher.find()) {
            return matcher.group();
        }
        return JmConst.STRING_EMPTY;
    }

    public static void setJimuRowId(JSONObject currentRow) {
        if (currentRow.containsKey(JmConst.JSON_CELLS)) {
            JSONObject jSONObject = currentRow.getJSONObject(JmConst.JSON_CELLS);
            Iterator it = jSONObject.entrySet().iterator();
            while (it.hasNext()) {
                JSONObject jSONObject2 = jSONObject.getJSONObject((String) ((Map.Entry) it.next()).getKey());
                if (OkConvertUtils.isNotEmpty(jSONObject2) && jSONObject2.containsKey("text")) {
                    String m1128a = extractVariableName(jSONObject2.getString("text"));
                    if (OkConvertUtils.isNotEmpty(m1128a)) {
                        Iterator it2 = jSONObject.entrySet().iterator();
                        while (it2.hasNext()) {
                            jSONObject.getJSONObject((String) ((Map.Entry) it2.next()).getKey()).put(JIMU_ROW_ID, m1128a + JIMU_ROW_ID + "}");
                        }
                        return;
                    }
                }
            }
        }
    }
}
