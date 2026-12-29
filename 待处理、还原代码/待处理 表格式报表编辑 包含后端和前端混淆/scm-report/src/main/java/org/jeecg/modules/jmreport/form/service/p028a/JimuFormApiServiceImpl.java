package org.jeecg.modules.jmreport.form.service.p028a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONObject;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.api.JmFormOptionsServiceI;
import org.jeecg.modules.jmreport.api.vo.DeptOptionsVO;
import org.jeecg.modules.jmreport.api.vo.OptionsResult;
import org.jeecg.modules.jmreport.api.vo.RoleOptionsVO;
import org.jeecg.modules.jmreport.api.vo.UserOptionsVO;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.SqlInjectionUtil;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDictItemDao;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDynamicDbUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.jeecg.modules.jmreport.form.service.IJimuFormApiService;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;

/* compiled from: JimuFormApiServiceImpl.java */
@Service("jimuFormApiService")
/* renamed from: org.jeecg.modules.jmreport.form.service.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/service/a/a.class */
public class JimuFormApiServiceImpl implements IJimuFormApiService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuFormApiServiceImpl.class);

    @Autowired
    private JimuReportDictItemDao reportDictItemDao;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired(required = false)
    JmFormOptionsServiceI jmFormOptionsService;

    @Autowired
    JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public List<JmDictModel> getDictList(String dictCode, String searchText, Integer pageNo, Integer pageSize, Boolean queryAll) {
        List<JmDictModel> m1468a;
        String m1157a = JmReportUtil.replaceDomainUrl(dictCode, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
        if (m1157a.startsWith("http")) {
            m1468a = m1469a(m1157a, searchText, pageNo, pageSize, queryAll.booleanValue());
        } else {
            m1468a = m1468a(dictCode, searchText, pageNo, pageSize, queryAll);
        }
        return m1468a;
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public List<Map<String, Object>> getTableDictList(String dictCode, String searchSql, Integer pageNo, Integer pageSize, Boolean queryAll) throws Exception {
        String[] split = dictCode.split(JmConst.COMMA);
        if (OkConvertUtils.isEmpty(split) || split.length < 4) {
            return Collections.emptyList();
        }
        String str = split[0];
        String str2 = split[1];
        String str3 = split[2];
        String str4 = split[3];
        SqlInjectionUtil.m125a(str2, str3, str4, searchSql);
        SqlInjectionUtil.m133a(str2, str3, str4);
        String format = String.format("select %s as value, %s as text from %s ", str3, str4, str2);
        HashMap hashMap = new HashMap();
        if (OkConvertUtils.isNotEmpty(searchSql)) {
            format = format + "where 1=1  and " + searchSql.toLowerCase().replaceAll("\\s*where\\s+", JmConst.STRING_EMPTY);
        }
        if (!queryAll.booleanValue()) {
            MiniDaoUtil.parseSqlFields(format);
            format = MiniDaoUtil.createPageSql(JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(str).getDbUrl(), format, pageNo.intValue(), pageSize.intValue());
        }
        return this.jmreportDynamicDbUtil.m1351b(str, format, (Map<String, Object>) hashMap);
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public OptionsResult<UserOptionsVO> getUserList(String username, String realname, Integer pageNo, Integer pageSize, String apiUrl, String ids, Boolean queryAll) {
        if (OkConvertUtils.isEmpty(apiUrl)) {
            return getJmFormOptionsService().getUserList(username, realname, pageNo, pageSize, ids, queryAll);
        }
        HashMap hashMap = new HashMap();
        hashMap.put("username", username);
        hashMap.put("realname", realname);
        hashMap.put("queryAll", queryAll);
        if (!queryAll.booleanValue()) {
            hashMap.put("pageNo", pageNo);
            hashMap.put("pageSize", pageSize);
        }
        hashMap.put("ids", ids);
        try {
            return (OptionsResult) JSON.parseObject(m1470a(hashMap, apiUrl), OptionsResult.class);
        } catch (Exception e) {
            log.error("报表API填报获取用户列表失败，原因：" + e.getMessage());
            return null;
        }
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public OptionsResult<RoleOptionsVO> getRoleList(String roleName, Integer pageNo, Integer pageSize, String apiUrl, String ids, Boolean queryAll) {
        if (OkConvertUtils.isEmpty(apiUrl)) {
            return getJmFormOptionsService().getRoleList(roleName, pageNo, pageSize, ids, queryAll);
        }
        HashMap hashMap = new HashMap();
        hashMap.put("roleName", roleName);
        hashMap.put("queryAll", queryAll);
        if (!queryAll.booleanValue()) {
            hashMap.put("pageNo", pageNo);
            hashMap.put("pageSize", pageSize);
        }
        hashMap.put("ids", ids);
        try {
            return (OptionsResult) JSON.parseObject(m1470a(hashMap, apiUrl), OptionsResult.class);
        } catch (Exception e) {
            log.error("报表API填报获取角色列表失败，原因：" + e.getMessage());
            return null;
        }
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public OptionsResult<DeptOptionsVO> getDepartmentList(String departName, String parentId, String apiUrl, String ids) {
        if (OkConvertUtils.isEmpty(apiUrl)) {
            return getJmFormOptionsService().getDepartmentList(departName, parentId, ids);
        }
        HashMap hashMap = new HashMap();
        hashMap.put("departName", departName);
        hashMap.put("parentId", parentId);
        hashMap.put("ids", ids);
        try {
            return (OptionsResult) JSON.parseObject(m1470a(hashMap, apiUrl), OptionsResult.class);
        } catch (Exception e) {
            log.error("报表API填报获取部门树失败，原因：" + e.getMessage());
            return null;
        }
    }

    @Override // org.jeecg.modules.jmreport.form.service.IJimuFormApiService
    public Map<String, Object> getPopupList(Integer pageNo, Integer pageSize, String apiUrl, String ids, Boolean queryAll) {
        HashMap hashMap = new HashMap();
        if (!queryAll.booleanValue()) {
            hashMap.put("pageNo", pageNo);
            hashMap.put("pageSize", pageSize);
        }
        hashMap.put("ids", ids);
        try {
//            return JSON.parseObject(m1470a(hashMap, apiUrl)).getInnerMap();
            JSONObject jsonObject = JSON.parseObject(m1470a(hashMap, apiUrl));
            return new HashMap<>(jsonObject);
        } catch (Exception e) {
            log.error("报表API填报获取popup列表失败，原因：" + e.getMessage());
            return null;
        }
    }

    /* renamed from: a */
    private List<JmDictModel> m1468a(String str, String str2, Integer num, Integer num2, Boolean bool) {
        if (OkConvertUtils.isNotEmpty(str2)) {
            str2 = "%" + str2 + "%";
        }
        if (bool.booleanValue()) {
            return this.reportDictItemDao.getDictListByCode(str, str2);
        }
        JmPage<?> m1144a = JmPageUtil.convertToJmPage(this.reportDictItemDao.getDictListByCode(str, str2, num.intValue(), num2.intValue()));
        if (!CollectionUtils.isEmpty(m1144a.getRecords())) {
//            return m1144a.getRecords();
            return (List<JmDictModel>) m1144a.getRecords();
        }
        return null;
    }

    /* renamed from: a */
    public List<JmDictModel> m1469a(String str, String str2, Integer num, Integer num2, boolean z) {
        HashMap hashMap = new HashMap();
        hashMap.put("searchText", str2);
        if (null != num) {
            hashMap.put("pageNo", num);
        }
        if (null != num2) {
            hashMap.put("pageSize", num2);
        }
        hashMap.put("queryAll", Boolean.valueOf(z));
        try {
            return JSON.parseArray(m1470a(hashMap, str), JmDictModel.class);
        } catch (Exception e) {
            log.error("报表API填报 获取数据失败，原因：" + e.getMessage());
            return null;
        }
    }

    /* renamed from: a */
    private String m1470a(Map<String, Object> map, String str) {
        String m1157a = JmReportUtil.replaceDomainUrl(str, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
        if (m1157a.contains("'")) {
            m1157a = m1157a.replace("'", JmConst.STRING_EMPTY);
        }
        StringBuilder sb = new StringBuilder(m1157a);
        for (String str2 : map.keySet()) {
            if (sb.toString().contains(JmConst.API_QUESTION_MARK)) {
                sb.append(JmConst.ALSO).append(str2).append("=").append(map.get(str2));
            } else {
                sb.append(JmConst.API_QUESTION_MARK).append(str2).append("=").append(map.get(str2));
            }
        }
        return JmReportUtil.getApiResponse(sb.toString(), (String) null);
    }

    private JmFormOptionsServiceI getJmFormOptionsService() {
        if (this.jmFormOptionsService == null) {
            this.jmFormOptionsService = new JmFormOptionsServiceI() { // from class: org.jeecg.modules.jmreport.form.service.a.a.1
                @Override // org.jeecg.modules.jmreport.api.JmFormOptionsServiceI
                public OptionsResult<UserOptionsVO> getUserList(String username, String realname, Integer pageNo, Integer pageSize, String ids, Boolean queryAll) {
                    return getUserList(username, realname, pageNo, pageSize, ids, queryAll);
                }

                @Override // org.jeecg.modules.jmreport.api.JmFormOptionsServiceI
                public OptionsResult<RoleOptionsVO> getRoleList(String roleName, Integer pageNo, Integer pageSize, String ids, Boolean queryAll) {
                    return getRoleList(roleName, pageNo, pageSize, ids, queryAll);
                }

                @Override // org.jeecg.modules.jmreport.api.JmFormOptionsServiceI
                public OptionsResult<DeptOptionsVO> getDepartmentList(String departName, String parentId, String ids) {
                    return getDepartmentList(departName, parentId, ids);
                }
            };
        }
        return this.jmFormOptionsService;
    }
}
