package org.jeecg.modules.drag.service;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.entity.OnlDragDatasetHead;
import org.jeecg.modules.drag.entity.OnlDragDatasetItem;
import org.jeecg.modules.drag.entity.OnlDragDatasetParam;
import org.jeecg.modules.drag.p014vo.DragDictModel;
import org.jeecg.modules.drag.p014vo.OnlDragDatasetHeadPage;
import org.jeecg.modules.drag.p014vo.OnlDragDatasetVo;
import org.jeecg.modules.drag.p014vo.OnlDragLoginUserVo;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/IOnlDragDatasetHeadService.class */
public interface IOnlDragDatasetHeadService {
    Result saveDataSetGroup(OnlDragDatasetHead onlDragDatasetHead);

    Result updateDataSetGroup(OnlDragDatasetHead onlDragDatasetHead);

    Result saveDragDatasetHead(OnlDragDatasetHead onlDragDatasetHead, List<OnlDragDatasetItem> list, List<OnlDragDatasetParam> list2);

    Result updateDragDatasetHead(OnlDragDatasetHead onlDragDatasetHead, List<OnlDragDatasetItem> list, List<OnlDragDatasetParam> list2);

    Result delDragDataSetHeadGroup(String str);

    Result delDragDataSetHead(String str);

    DragPage<OnlDragDatasetHead> pageList(OnlDragDatasetHead onlDragDatasetHead, Integer num, Integer num2);

    OnlDragDatasetHeadPage queryById(String str);

    Map<String, Object> getChartData(String str, String str2);

    Map<String, Object> parseSql(String str, String str2, Object obj);

    List<Map<String, Object>> queryFieldByApi(String str, String str2, Object obj, String str3);

    Map<String, Object> getSqlData(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Object obj, String str);

    Map<String, Object> getJsonData(OnlDragDatasetHeadPage onlDragDatasetHeadPage);

    Map<String, Object> getApiData(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Object obj, String str);

    Map<String, Object> getMapDataByCode(String str, String str2);

    OnlDragDatasetHead getById(String str);

    List<OnlDragDatasetHead> getlist(OnlDragDatasetHead onlDragDatasetHead);

    List<OnlDragDatasetHead> queryToplist(OnlDragDatasetHead onlDragDatasetHead);

    Map<String, Object> getTotalData(String str, String str2, JSONObject jSONObject, JSONObject jSONObject2, OnlDragLoginUserVo onlDragLoginUserVo, Boolean bool) throws Exception;

    Map<String, Object> getRawTableData(String str, JSONObject jSONObject, JSONArray jSONArray);

    Map<String, Object> getTableTotalData(String str, String str2, JSONObject jSONObject, JSONObject jSONObject2, OnlDragLoginUserVo onlDragLoginUserVo, Boolean bool);

    Integer count(OnlDragDatasetHead onlDragDatasetHead);

    Map<String, Object> parseFileSql(OnlDragDatasetVo onlDragDatasetVo);

    Map<String, Object> getFileData(OnlDragDatasetHeadPage onlDragDatasetHeadPage, Object obj, String str);

    List<OnlDragDatasetHead> getByDbId(String str);

    OnlDragDatasetHead getDbSetByCodeAndDb(String str, String str2);

    Map<String, List<DragDictModel>> getManyDictItems(List<String> list);

    Map<String, Object> getTotalDataByCompId(JSONObject jSONObject, OnlDragLoginUserVo onlDragLoginUserVo) throws Exception;
}
