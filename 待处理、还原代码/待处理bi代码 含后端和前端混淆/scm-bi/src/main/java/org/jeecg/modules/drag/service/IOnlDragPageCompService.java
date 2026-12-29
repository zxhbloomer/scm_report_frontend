package org.jeecg.modules.drag.service;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.entity.OnlDragPageComp;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IOnlDragPageCompService.class */
public interface IOnlDragPageCompService {
    void addOnlPageComp(OnlDragPageComp onlDragPageComp);

    void deleteOnlPageComp(OnlDragPageComp onlDragPageComp);

    List<OnlDragPageComp> queryByPageId(String str);

    OnlDragPageComp getById(String str);

    void updateById(OnlDragPageComp onlDragPageComp);

    void deleteById(String str);

    OnlDragPageComp copyById(String str);

    List<String> createDefChart(String str, String str2);

    void replaceConfigValue(OnlDragPageComp onlDragPageComp, Map<String, String> map, Map<String, String> map2, Map<String, String> map3, Map<String, String> map4, Map<String, String> map5);
}
