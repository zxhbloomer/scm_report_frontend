package org.jeecg.modules.jmreport.desreport.service;

import java.util.List;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDictItem;
import org.jeecg.modules.jmreport.desreport.model.JmPage;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJimuReportDictItemService.class */
public interface IJimuReportDictItemService {
    List<JimuReportDictItem> selectItemsByMainId(String str);

    JmPage<JimuReportDictItem> queryPageList(JimuReportDictItem jimuReportDictItem, Integer num, Integer num2);

    void save(JimuReportDictItem jimuReportDictItem);

    JimuReportDictItem getById(String str);

    int updateById(JimuReportDictItem jimuReportDictItem);

    void removeByIds(List<String> list);

    Integer removeById(String str);

    int count(JimuReportDictItem jimuReportDictItem);
}
