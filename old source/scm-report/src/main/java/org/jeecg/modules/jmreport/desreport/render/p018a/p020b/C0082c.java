package org.jeecg.modules.jmreport.desreport.render.p018a.p020b;

import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.model.RenderInfo;
import org.jeecg.modules.jmreport.desreport.render.handler.CellsRenderHandler;
import org.jeecg.modules.jmreport.desreport.render.utils.RegexMatches;
import org.jeecg.modules.jmreport.desreport.render.utils.RenderUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: FunctionRender.java */
@Component("functionRender")
/* renamed from: org.jeecg.modules.jmreport.desreport.render.a.b.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/a/b/c.class */
public class C0082c implements CellsRenderHandler {

    /* renamed from: a */
    private static final Logger f565a = LoggerFactory.getLogger(C0082c.class);

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public boolean mo742a(JSONObject jSONObject, String str) {
        return RenderUtil.m860a(str, ExpConstant.SCRIPT_FUNCTIONS).booleanValue();
    }

    @Override // org.jeecg.modules.jmreport.desreport.render.handler.InterfaceC0094b
    /* renamed from: a */
    public void mo743a(RenderInfo renderInfo, JSONObject jSONObject, String str) {
        jSONObject.put("text", m750a(str));
    }

    /* renamed from: a */
    private String m750a(String str) {
        String format;
        List<String> m812a = RegexMatches.m812a(str, RegexMatches.f598a);
        if (RenderUtil.m863b(str, ExpConstant.SCRIPT_FUNCTIONS).booleanValue()) {
            if (OkConvertUtils.isNotEmpty(m812a) && m812a.size() > 1) {
                String m802a = RegexMatches.m802a(str, 1);
                int i = 0;
                for (String str2 : m812a) {
                    if (i == 0) {
                        format = String.format(str2 + "%s?number", new Object[0]);
                    } else {
                        format = String.format(m802a + JmConst.DIAN + str2 + "%s?number", new Object[0]);
                    }
                    str = str.replace(str2, format);
                    i++;
                }
            } else {
                String m802a2 = RegexMatches.m802a(str, 2);
                str = str.replace(m802a2, m802a2);
            }
        } else {
            String m802a3 = RegexMatches.m802a(str, 1);
            List<String> m808d = RegexMatches.m808d(RegexMatches.m802a(str, 2));
            if (OkConvertUtils.isNotEmpty(m808d)) {
                str = String.format("${jeecg.%s(list,%s,'%s')}", m808d.get(1), m802a3, m808d.get(2));
            }
        }
        return str;
    }
}
