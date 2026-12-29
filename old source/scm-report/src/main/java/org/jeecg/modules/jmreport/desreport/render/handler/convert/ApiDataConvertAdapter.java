package org.jeecg.modules.jmreport.desreport.render.handler.convert;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/render/handler/convert/ApiDataConvertAdapter.class */
public interface ApiDataConvertAdapter {
    default String getData(JSONObject jsonObject) {
        if (jsonObject.containsKey(JmConst.JSON_DATA)) {
            return jsonObject.get(JmConst.JSON_DATA).toString();
        }
        return JmConst.STRING_EMPTY;
    }

    default String getLinks(JSONObject jsonObject) {
        if (jsonObject.containsKey(JmConst.JSON_LINKS)) {
            return jsonObject.get(JmConst.JSON_LINKS).toString();
        }
        return JmConst.STRING_EMPTY;
    }

    default String getTotal(JSONObject jsonObject) {
        if (jsonObject.get(JmConst.JSON_TOTAL) != null) {
            return jsonObject.get(JmConst.JSON_TOTAL).toString();
        }
        return "0";
    }

    default String getCount(JSONObject jsonObject) {
        if (jsonObject.get(JmConst.JSON_COUNT) != null) {
            return jsonObject.get(JmConst.JSON_COUNT).toString();
        }
        return "0";
    }
}
