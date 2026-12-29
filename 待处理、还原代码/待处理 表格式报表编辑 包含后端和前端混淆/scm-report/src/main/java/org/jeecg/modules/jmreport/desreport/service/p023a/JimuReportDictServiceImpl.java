package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.SqlInjectionUtil;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDictDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDictItemDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDict;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.JmReportUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDynamicDbUtil;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

/* compiled from: JimuReportDictServiceImpl.java */
@Service("jimuDictServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/d.class */
public class JimuReportDictServiceImpl implements IJimuReportDictService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportDictServiceImpl.class);

    @Autowired
    private JimuReportDictDao reportDictDao;

    @Autowired
    private JimuReportDictItemDao reportDictItemDao;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JmreportDynamicDbUtil jmreportDynamicDbUtil;

    @Autowired
    private JimuReportDao reportDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    @Cacheable(value = {CommonConstant.JMREPORT_CACHE_DICT}, key = "#code", condition = "#key != null", unless = "#result == null || #result.size()==0")
    public List<JmDictModel> queryDictItemsByCode(String code) {
        return this.reportDictDao.queryDictItemsByCode(code);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    @Cacheable(value = {CommonConstant.JMREPORT_CACHE_DICTTXT}, key = "#code+':'+#key", condition = "#key != null", unless = "#result == null")
    public String queryDictTextByKey(String code, String key) {
        return this.reportDictDao.queryDictTextByKey(code, key);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public Integer getDictCount(String dictCode) {
        return this.reportDictDao.getDictCount(dictCode);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public Integer getEditDictCount(String dictCode, String id) {
        return this.reportDictDao.getEditDictCount(dictCode, id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public List<JimuReportDict> queryDeleteList(String username, String tenantId) {
        return this.reportDictDao.queryDeleteList(username, tenantId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public int updateDictDelFlag(Integer delFlag, String id) {
        return this.reportDictDao.updateDictDelFlag(delFlag, id).intValue();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public void deleteOneDictPhysically(String id) {
        this.reportDictDao.deleteById(id);
        this.reportDictItemDao.deleteByDictId(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public JmPage<JimuReportDict> queryPageList(JimuReportDict report, Integer pageNo, Integer pageSize) {
        if (OkConvertUtils.isNotEmpty(report.getDictName())) {
            report.setDictName("%" + report.getDictName() + "%");
        }
        if (OkConvertUtils.isNotEmpty(report.getDictCode())) {
            report.setDictCode("%" + report.getDictCode() + "%");
        }
        report.setDelFlag(CommonConstant.ZERO);
//        return C0120g.m1144a(this.reportDictDao.getAll(report, pageNo.intValue(), pageSize.intValue()));
        return (JmPage<JimuReportDict>) JmPageUtil.convertToJmPage(this.reportDictDao.getAll(report, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public void save(JimuReportDict reportDict) {
        reportDict.setId(String.valueOf(SnowflakeIdWorker.generateId()));
        this.reportDictDao.insert(reportDict);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public JimuReportDict getById(String id) {
        return this.reportDictDao.get(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public Integer updateById(JimuReportDict reportDict) {
        return Integer.valueOf(this.reportDictDao.update(reportDict));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public void updateDelFlagByIds(String ids) {
        this.reportDictDao.updateDelFlagByIds(Arrays.asList(ids.split(JmConst.COMMA)));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public JimuReportDict getByCode(String code) {
        return this.reportDictDao.getByCode(code);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public int updateBatchDictDelFlag(List<String> ids) {
        return this.reportDictDao.updateBatchDictDelFlag(ids);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public void batchRealDelete(List<String> ids) {
        this.reportDictDao.deleteBatchById(ids);
        this.reportDictItemDao.deleteBatchByDictId(ids);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    @Cacheable(value = {CommonConstant.JMREPORT_CACHE_DICT}, key = "#dictCode", condition = "#key != null", unless = "#result == null || #result.size()==0")
    public List<JmDictModel> queryDictListByCode(String dictCode, String fieldName, String text, String dbSource, String extJson, Integer pageNo, boolean queryAll) throws Exception {
        List<JmDictModel> list = null;
        if (dictCode != null && !JmConst.STRING_EMPTY.equals(dictCode)) {
            String dictCode2 = JmReportUtil.replaceDomainUrl(dictCode, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
            if (dictCode2.contains("http")) {
                list = m924a(dictCode2, fieldName, text, pageNo, Integer.valueOf(JmReportUtil.getPageSize(extJson)), queryAll, false);
            } else if (dictCode2.toLowerCase().indexOf(JmConst.SQL_SELECT) >= 0 && dictCode2.toLowerCase().indexOf(JmConst.SQL_FROM) >= 0) {
                if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(dbSource)) {
                    throw new JimuReportException("安全模式下，字典查询不允许使用平台数据源（请配置数据源）！");
                }
                String dictCode3 = JmReportUtil.m1196l(dictCode2);
                SqlInjectionUtil.specialFilterContentForOnlineReport(dictCode3);
                String dictCode4 = "SELECT  dict.text,dict.value FROM (" + dictCode3 + ") dict";
                HashMap hashMap = new HashMap(5);
                if (OkConvertUtils.isNotEmpty(text)) {
                    hashMap.put("dictText", "%" + text + "%");
                    if (OkConvertUtils.isNotEmpty(dbSource)) {
                        dictCode4 = dictCode4 + " WHERE  dict.text like :dictText";
                    } else {
                        dictCode4 = dictCode4 + " WHERE  dict.text like :sqlParamsMap.dictText";
                    }
                }
                int m1203n = JmReportUtil.getPageSize(extJson);
                list = OkConvertUtils.isNotEmpty(dbSource) ? JmReportUtil.convertToDictModel(this.jmreportDynamicDbUtil.m1351b(dbSource, MiniDaoUtil.createPageSql(JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(dbSource).getDbUrl(), dictCode4, pageNo.intValue(), m1203n), (Map<String, Object>) hashMap)) : this.reportDao.queryDictBySqlPage(dictCode4, pageNo.intValue(), m1203n, hashMap).getResults();
            } else {
                list = queryDictItemsByCode(dictCode2);
            }
        }
        return list;
    }

    /* renamed from: a */
    public List<JmDictModel> m924a(String str, String str2, String str3, Integer num, Integer num2, boolean z, boolean z2) {
        String str4;
        String str5;
        String m1157a = JmReportUtil.replaceDomainUrl(str, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
        if (m1157a.contains("'")) {
            m1157a = m1157a.replace("'", JmConst.STRING_EMPTY);
        }
        String str6 = "pageNo=" + num + "&pageSize=" + num2 + "&queryAll=" + z;
        if (z2) {
            str4 = str6 + "&initValue=" + OkConvertUtils.getString(str3, JmConst.STRING_EMPTY);
        } else {
            str4 = str6 + "&searchText=" + OkConvertUtils.getString(str3, JmConst.STRING_EMPTY);
        }
        if (m1157a.contains(JmConst.API_QUESTION_MARK)) {
            str5 = m1157a + JmConst.ALSO + str4;
        } else {
            str5 = m1157a + JmConst.API_QUESTION_MARK + str4;
        }
        if (str2 != null && !JmConst.STRING_EMPTY.equals(str2)) {
            if (str5.contains(JmConst.API_QUESTION_MARK)) {
                str5 = str5 + JmConst.ALSO + JmConst.DICT_CODE + "=" + str2;
            } else {
                str5 = str5 + JmConst.API_QUESTION_MARK + JmConst.DICT_CODE + "=" + str2;
            }
        }
        try {
            JSONArray parseArray = JSON.parseArray(JmReportUtil.getApiResponse(str5, (String) null));
            ArrayList arrayList = new ArrayList();
            for (int i = 0; i < parseArray.size(); i++) {
                JSONObject jSONObject = parseArray.getJSONObject(i);
                Object obj = jSONObject.get("text");
                Object obj2 = jSONObject.get("value");
                if (OkConvertUtils.isEmpty(obj) || OkConvertUtils.isEmpty(obj2)) {
                    return null;
                }
                JmDictModel jmDictModel = new JmDictModel();
                jmDictModel.setText(obj.toString());
                jmDictModel.setValue(obj2.toString());
                arrayList.add(jmDictModel);
            }
            return arrayList;
        } catch (Exception e) {
            return null;
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public List<JmDictModel> queryTableDictItemsByCode(String table, String text, String code) {
        SqlInjectionUtil.specialFilterContentForOnlineReport(table);
        return this.reportDictDao.queryTableDictItemsByCode(table, text, code);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public Map<String, List<JmDictModel>> getManyDictItems(List<String> dictCodeList) {
        List<JmDictModel> queryDictItemsByCodeList = this.reportDictDao.queryDictItemsByCodeList(dictCodeList);
        HashMap hashMap = new HashMap(5);
        for (JmDictModel jmDictModel : queryDictItemsByCodeList) {
            ((List) hashMap.computeIfAbsent(jmDictModel.getDictCode(), str -> {
                return new ArrayList();
            })).add(new JmDictModel(jmDictModel.getValue(), jmDictModel.getText()));
        }
        return hashMap;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService
    public List<JmDictModel> queryDictListByInitValue(String dictCode, String fieldName, String text, String dbSource) {
        List<JmDictModel> list = null;
        if (dictCode != null && !JmConst.STRING_EMPTY.equals(dictCode)) {
            String dictCode2 = JmReportUtil.replaceDomainUrl(dictCode, this.jimuTokenClient.getUserInfo(this.jimuTokenClient.getToken()), this.jmBaseConfig.getApiBasePath());
            if (dictCode2.contains("http")) {
                list = m924a(dictCode2, fieldName, text, 1, 100, true, true);
            } else if (dictCode2.toLowerCase().indexOf(JmConst.SQL_SELECT) >= 0 && dictCode2.toLowerCase().indexOf(JmConst.SQL_FROM) >= 0) {
                if ((this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) && OkConvertUtils.isEmpty(dbSource)) {
                    throw new JimuReportException("安全模式下，字典查询不允许使用平台数据源（请配置数据源）！");
                }
                String dictCode3 = JmReportUtil.m1196l(dictCode2);
                SqlInjectionUtil.specialFilterContentForOnlineReport(dictCode3);
                String str = "SELECT dict.text,dict.value FROM (" + dictCode3 + ") dict";
                HashMap hashMap = new HashMap(5);
                if (OkConvertUtils.isEmpty(text)) {
                    return null;
                }
                hashMap.put("dictText", Arrays.asList(text.split(JmConst.COMMA)));
                list = OkConvertUtils.isNotEmpty(dbSource) ? JmReportUtil.convertToDictModel(this.jmreportDynamicDbUtil.m1351b(dbSource, str + " WHERE  dict.value in( :dictText)", (Map<String, Object>) hashMap)) : this.reportDao.queryInitValueDict(str + " WHERE  dict.value in( :sqlParamsMap.dictText)", hashMap).getResults();
            }
        }
        return list;
    }
}
