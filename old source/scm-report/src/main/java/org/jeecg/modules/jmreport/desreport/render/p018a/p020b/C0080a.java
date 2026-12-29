package org.jeecg.modules.jmreport.desreport.render.p018a.p020b;

import com.alibaba.fastjson2.JSONObject;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.model.ReportDbInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.CellsRenderHandler;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/* compiled from: ApiDataRender.java */
@Component("apiDataRender")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.b.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/b/a.class */
public class C0080a implements CellsRenderHandler {

    /* renamed from: a */
    private static final Logger f561a = LoggerFactory.getLogger(C0080a.class);

    /* renamed from: b */
    private static final Pattern f562b = Pattern.compile("api\\((.*?)\\)");

    /* renamed from: c */
    private static final Pattern f563c = Pattern.compile("(\\w+)=\\$\\{((\\w+)\\.(\\w+)?)}");

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public boolean mo742a(JSONObject jSONObject, String str) {
        return null != str && jSONObject.containsKey(JmConst.JSON_CELL_DYNAMIC_DATA_TYPE) && jSONObject.getString(JmConst.JSON_CELL_DYNAMIC_DATA_TYPE).equals("api");
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public void mo743a(RenderInfo renderInfo, JSONObject jSONObject, String str) {
    }

    /* JADX WARN: Multi-variable type inference failed */
    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public Map mo744a(RenderInfo renderInfo, JSONObject jSONObject, Integer num, JSONObject jSONObject2, JSONObject jSONObject3, String str, String str2, Map map) {
        String string = jSONObject3.getString("text");
        if (OkConvertUtils.isEmpty(string) || !string.trim().matches("(http|https)://[\\w\\S.-:?=${}&]+")) {
            return null;
        }
        String str3 = string;
        if (str3.contains(ExpConstant.DOLLAR_PLACEHOLDER)) {
            Map<String, Object> dataList = renderInfo.getReport().getDataList();
            Matcher matcher = f563c.matcher(str3);
            while (matcher.find()) {
                if (matcher.groupCount() >= 4) {
                    String group = matcher.group(1);
                    String group2 = matcher.group(3);
                    String group3 = matcher.group(4);
                    if (dataList.containsKey(group2)) {
                        Object obj = dataList.get(group2);
                        if (obj instanceof ReportDbInfo) {
                            str3 = matcher.replaceFirst(Matcher.quoteReplacement((String) ((ReportDbInfo) obj).getList().stream().filter((v0) -> {
                                return Objects.nonNull(v0);
                            }).filter(map2 -> {
                                return map2.containsKey(group3) && OkConvertUtils.isNotEmpty(map2.get(group3));
                            }).map(map3 -> {
                                return group + "=" + map3.get(group3);
                            }).collect(Collectors.joining(JmConst.ALSO))));
                            matcher = f563c.matcher(str3);
                        }
                    }
                }
            }
        }
        HttpServletRequest httpServletRequest = JimuSpringContextUtils.getHttpServletRequest();
        String parameter = httpServletRequest.getParameter("token");
        if (OkConvertUtils.isEmpty(parameter)) {
            parameter = httpServletRequest.getHeader("token");
        }
        Map hashMap = new HashMap(5);
        if (OkConvertUtils.isNotEmpty(parameter)) {
            hashMap = this.jimuTokenClient.getUserInfo(parameter);
        }
        String m1160b = JmReportUtil.getApiResponse(JmReportUtil.encodeUrlParams(JmReportUtil.replaceDomainUrl(str3, (Map<String, Object>) hashMap, this.jmBaseConfig.getApiBasePath())).replaceAll("\\$\\{.*\\}", JmConst.STRING_EMPTY), parameter);
        if (OkConvertUtils.isNotEmpty(m1160b)) {
        }
        jSONObject3.put("text", m1160b);
        return null;
    }
}
