package org.jeecg.modules.drag.service.p011a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.drag.dao.OnlDragDataSourceDao;
import org.jeecg.modules.drag.service.IOnlDragExternalService;
import org.jeecg.modules.drag.service.IOnlDragSqlService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.DragLocalCache;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.SqlInjectionUtil;
import org.jeecg.modules.drag.util.p012a.SqlFiledResolutionUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;

/* compiled from: OnlDragSqlServiceImpl.java */
@Service("onlDragSqlServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.j */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/j.class */
public class OnlDragSqlServiceImpl implements IOnlDragSqlService {

    /* renamed from: a */
    private static final Logger f314a = LoggerFactory.getLogger(OnlDragSqlServiceImpl.class);

    @Autowired
    private OnlDragDataSourceDao onlDragDatasourceDao;

    @Autowired
    @Lazy
    private IOnlDragExternalService onlDragExternalService;

    @Autowired
    private DragLocalCache localCache;

    /* renamed from: b */
    private final long f315b = 86400000;

    @Override // org.jeecg.modules.drag.service.IOnlDragSqlService
    public Map<String, Object> querySqlData(String tableName, String compName, JSONObject condition, JSONObject config, Boolean isView) throws Exception {
        try {
            Object m380a = this.localCache.m380a(OkConvertUtils.trimOrDefault(config.getString("compId"), tableName));
            String m518d = SqlInjectionUtil.m518d(tableName);
            List<Map<String, String>> list = null;
            if (OkConvertUtils.isEmptyObject(m380a)) {
                list = this.onlDragDatasourceDao.getOnlineTable();
                m518d = SqlInjectionUtil.m519a(tableName, list);
            }
            return handleOnlineForm(m518d, compName, condition, config, list, isView);
        } catch (Exception e) {
            f314a.error(e.getMessage(), e);
            throw new Exception(e.getMessage());
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragSqlService
    public Map<String, Object> handleOnlineForm(String tableName, String compName, JSONObject condition, JSONObject config, List<Map<String, String>> onlineTables, Boolean isView) {
        HashMap hashMap = new HashMap(3);
        String m452a = OkConvertUtils.trimOrDefault(config.getString("compId"), tableName);
        Object m380a = this.localCache.m380a(m452a);
        Map<String, Object> m239a = CommonUtil.m239a(condition);
        Map<String, Object> m240a = CommonUtil.m240a(config, condition);
        boolean m438d = OkConvertUtils.isNotEmptyObject(m380a);
        List<String> list = null;
        if (!m438d) {
            Iterator it = ((List) onlineTables.stream().filter(map -> {
                if (map.containsKey("table_name")) {
                    return tableName.equalsIgnoreCase((String) map.get("table_name"));
                }
                return false;
            }).collect(Collectors.toList())).iterator();
            while (it.hasNext()) {
                list = this.onlDragDatasourceDao.getOnlineTableByHeadId((String) ((Map) it.next()).get("id"));
            }
        }
        Map<String, Object> m303a = SqlFiledResolutionUtils.m303a(m240a, list, Boolean.valueOf(m438d));
        Map<String, Object> m303a2 = SqlFiledResolutionUtils.m303a(m239a, list, Boolean.valueOf(m438d));
        if (isView.booleanValue()) {
            this.localCache.m379a(m452a, true, 86400000L);
        }
        List<Map<String, Object>> selectListBySql = this.onlDragDatasourceDao.selectListBySql(tableName, m303a, m303a2);
        List<Map<String, Object>> m238a = CommonUtil.m238a(config, selectListBySql, compName);
        hashMap.put("rawData", selectListBySql);
        hashMap.put("chartData", m238a);
        try {
            JSONArray jSONArray = config.getJSONArray("name");
            JSONArray jSONArray2 = config.getJSONArray("type");
            if (!CollectionUtils.isEmpty(jSONArray2)) {
                jSONArray.addAll(jSONArray2);
            }
            ArrayList arrayList = new ArrayList(5);
            ArrayList arrayList2 = new ArrayList(5);
            jSONArray.forEach(obj -> {
                JSONObject parseObject = JSONObject.parseObject(obj.toString());
                String string = parseObject.getString("dictField");
                String string2 = parseObject.getString("dictTable");
                String string3 = parseObject.getString("dictText");
                if (StringUtils.isNotBlank(string2) && StringUtils.isNotBlank(string3)) {
                    arrayList2.add(parseObject);
                } else if (StringUtils.isNotBlank(string)) {
                    arrayList.add(string);
                }
            });
            if (!CollectionUtils.isEmpty(arrayList) || !CollectionUtils.isEmpty(arrayList2)) {
                hashMap.put("dictOptions", this.onlDragExternalService.getManyDictItems(arrayList, arrayList2));
            }
        } catch (Exception e) {
            f314a.error(e.getMessage(), e);
        }
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragSqlService
    public Map<String, Object> getTableTotalData(String tableName, JSONObject condition, JSONObject config, Boolean isView) {
        HashMap hashMap = new HashMap(3);
        try {
            String m452a = OkConvertUtils.trimOrDefault(config.getString("compId"), tableName);
            Object m380a = this.localCache.m380a(m452a);
            String m518d = SqlInjectionUtil.m518d(tableName);
            List<Map<String, String>> list = null;
            if (OkConvertUtils.isEmptyObject(m380a)) {
                list = this.onlDragDatasourceDao.getOnlineTable();
                m518d = SqlInjectionUtil.m519a(tableName, list);
            }
            SqlInjectionUtil.m512a(m518d, (String) null);
            Map<String, Object> m239a = CommonUtil.m239a(condition);
            Map<String, Object> m241b = CommonUtil.m241b(config, condition);
            List<String> list2 = null;
            boolean m438d = OkConvertUtils.isNotEmptyObject(m380a);
            if (!m438d) {
                Iterator it = ((List) list.stream().filter(map -> {
                    if (map.containsKey("table_name")) {
                        return tableName.equalsIgnoreCase((String) map.get("table_name"));
                    }
                    return false;
                }).collect(Collectors.toList())).iterator();
                while (it.hasNext()) {
                    list2 = this.onlDragDatasourceDao.getOnlineTableByHeadId((String) ((Map) it.next()).get("id"));
                }
            }
            Map<String, Object> m303a = SqlFiledResolutionUtils.m303a(m239a, list2, Boolean.valueOf(m438d));
            Map<String, Object> m303a2 = SqlFiledResolutionUtils.m303a(m241b, list2, Boolean.valueOf(m438d));
            if (isView.booleanValue()) {
                this.localCache.m379a(m452a, true, 86400000L);
            }
            hashMap.put("rawData", this.onlDragDatasourceDao.selectTableBySql(tableName, m303a2, m303a));
        } catch (Exception e) {
            f314a.error(e.getMessage(), e);
        }
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragSqlService
    public Map<String, Object> getRawTableData(String tableName, JSONObject config, JSONArray condition) {
        HashMap hashMap = new HashMap(3);
        SqlInjectionUtil.m518d(tableName);
        if (condition != null && condition.size() > 0) {
            condition.forEach(obj -> {
                JSONObject jSONObject = (JSONObject) JSON.toJSON(obj);
                jSONObject.put(SqlInjectionUtil.m520e(jSONObject.getString("field")), jSONObject.get("fieldValue"));
            });
        }
        hashMap.put("rawData", this.onlDragDatasourceDao.selectRawTableList(tableName, condition));
        return hashMap;
    }
}
