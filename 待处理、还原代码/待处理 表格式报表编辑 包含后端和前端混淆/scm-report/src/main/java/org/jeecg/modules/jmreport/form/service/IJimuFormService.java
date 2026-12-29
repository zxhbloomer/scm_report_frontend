package org.jeecg.modules.jmreport.form.service;

import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import org.jeecg.modules.jmreport.common.p009vo.Result;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/service/IJimuFormService.class */
public interface IJimuFormService {
    Result<?> submit(JSONObject jSONObject);

    void querySubmitData(JSONObject jSONObject, List<String> list);

    void initFormSetting(JSONObject jSONObject);

    boolean repeatCheck(String str, String str2, String str3, String str4);
}
