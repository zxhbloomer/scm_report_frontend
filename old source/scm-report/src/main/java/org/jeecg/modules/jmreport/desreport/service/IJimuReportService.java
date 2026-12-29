package org.jeecg.modules.jmreport.desreport.service;

import com.alibaba.fastjson2.JSONObject;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbField;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDbParam;
import org.jeecg.modules.jmreport.desreport.model.JmExpression;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.model.QueryVO;
import org.springframework.web.multipart.MultipartFile;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJimuReportService.class */
public interface IJimuReportService {
    Map<String, Object> getDataById(JimuReport jimuReport, JSONObject jSONObject, boolean z, List<String> list) throws Exception;

    Map<Integer, Map> importExcel(MultipartFile multipartFile) throws IOException;

    @Deprecated
    boolean excelQueryName(JimuReport jimuReport);

    void reportCopy(JimuReport jimuReport);

    List<JmReportDbParam> queryReportParam(String str);

    List<QueryVO> getReportQueryInfo(String str, String str2) throws Exception;

    Result<JmPage<JimuReport>> excelQuery(String str, String str2, HttpServletRequest httpServletRequest, Integer num, Integer num2, Boolean bool);

    Result<JmPage<JimuReport>> excelQueryByTemplate(String str, String str2, HttpServletRequest httpServletRequest, Integer num, Integer num2, Boolean bool);

    List<JmDictModel> getDictListByCode(JmReportDbField jmReportDbField, String str);

    JSONObject addChart(String str);

    JimuReport excelCreate(JimuReport jimuReport);

    Result<JimuReport> show(String str, String str2, List<String> list) throws Exception;

    JimuReport saveReport(JSONObject jSONObject, HttpServletRequest httpServletRequest);

    void replaceDbCode(JmReportDb jmReportDb, List<Map<String, Object>> list);

    List<JimuReport> getReportByUser(String str, String str2);

    JSONObject getCharData(String str, String str2, String str3, String str4);

    JimuReport getById(String str);

    Integer updateById(JimuReport jimuReport);

    int updateViewCount(String str);

    String getBaseSql(JmReportDb jmReportDb, JSONObject jSONObject, Map<String, Object> map, String str);

    List<JmDictModel> queryQueryDictList(JmReportDb jmReportDb, JmReportDbField jmReportDbField, String str, String str2, Integer num) throws Exception;

    String getReportConfigSqlString(String str);

    String getDbSql(JmReportDb jmReportDb, JSONObject jSONObject, JSONObject jSONObject2, List<JmExpression> list, String str, Map<String, Object> map, String str2) throws Exception;

    JSONObject getApiRequestParams(JmReportDb jmReportDb, Map<String, JSONObject> map, String str, String str2);

    Map getApiData(JmReportDb jmReportDb, String str, JSONObject jSONObject);

    String getExportReportConfigJsonString(String str) throws Exception;

    void importReportJson(MultipartFile multipartFile, String str) throws Exception;

    void deleteById(String str);

    List<Map<String, Object>> generateTestData(String str);

    Integer getCount();

    Integer getSubmitFormCount();

    boolean izAllowDesignAndView(HttpServletRequest httpServletRequest);

    boolean izAllowView(HttpServletRequest httpServletRequest);

    void clearRecycleBin(HttpServletRequest httpServletRequest);

    JimuReport editEnhance(JSONObject jSONObject);

    void updateNameById(JimuReport jimuReport);
}
