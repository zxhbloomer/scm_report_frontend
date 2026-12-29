package org.jeecg.modules.jmreport.api.data;

import java.util.List;
import org.jeecg.modules.jmreport.api.vo.SubmitData;
import org.jeecg.modules.jmreport.common.p009vo.Result;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/data/ISubmitHandler.class */
public interface ISubmitHandler {
    Result<List<String>> doSubmit(SubmitData submitData);

    Result<SubmitData> queryByIds(List<String> list);

    default boolean repeatCheck(String field, String value, String dataId) {
        return true;
    }
}
