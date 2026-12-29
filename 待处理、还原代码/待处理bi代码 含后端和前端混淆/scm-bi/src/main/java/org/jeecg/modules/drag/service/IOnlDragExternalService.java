package org.jeecg.modules.drag.service;

import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.p014vo.DragDictModel;
import org.jeecg.modules.drag.p014vo.DragLogDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IOnlDragExternalService.class */
public interface IOnlDragExternalService {
    public static final Logger logger = LoggerFactory.getLogger(IOnlDragExternalService.class);

    default Map<String, List<DragDictModel>> getManyDictItems(List<String> codeList, List<JSONObject> tableDictList) {
        return null;
    }

    default List<DragDictModel> getDictItems(String dictCode) {
        return null;
    }

    default void addLog(DragLogDTO dto) {
    }

    default void addLog(String logMsg, int logType, int operateType) {
    }

    default List<DragDictModel> getTableDictItems(String dictTable, String dictText, String dictCode) {
        return null;
    }
}
