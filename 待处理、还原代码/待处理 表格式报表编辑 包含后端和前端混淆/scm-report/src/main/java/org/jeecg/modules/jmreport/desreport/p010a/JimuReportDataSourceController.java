package org.jeecg.modules.jmreport.desreport.p010a;

import com.alibaba.fastjson2.JSONObject;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDataSourceDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDb;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbService;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;

/* compiled from: JimuReportDataSourceController.java */
@RequestMapping({"/jmreport/source"})
@RestController("jimuReportDataSourceController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/c.class */
public class JimuReportDataSourceController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportDataSourceController.class);

    @Autowired
    private IJmReportDbService jmReportDbService;

    @Autowired
    JimuReportDataSourceDao jimuReportDataSourceDao;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @GetMapping({"/getJmReportSharedDbPageList"})
    /* renamed from: a */
    public Result<JmPage<JmReportDb>> getJmReportSharedDbPageList(@RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, @RequestParam(name = "name", required = false) String str, HttpServletRequest httpServletRequest) {
        Result<JmPage<JmReportDb>> result = new Result<>();
        result.setResult(this.jmReportDbService.getJmReportSharedDbPageList(num, num2, str));
        result.setSuccess(true);
        return result;
    }

    @PostMapping({"/linkJmReportShareDb"})
    /* renamed from: a */
    public Result<String> linkJmReportShareDb(@RequestBody JmReportDb jmReportDb) {
        Result<String> result = new Result<>();
        this.jmReportDbService.linkJmReportShareDb(jmReportDb);
        result.setSuccess(true);
        result.setMessage("保存共享数据集成功");
        return result;
    }

    @PostMapping({"/delShareDbByDbId"})
    /* renamed from: b */
    public Result<String> deleteShareDbByDbId(@RequestBody JmReportDb jmReportDb) {
        Result<String> result = new Result<>();
        this.jmReportDbService.delShareDbByDbId(jmReportDb);
        result.setSuccess(true);
        result.setMessage("共享数据集删除成功！");
        return result;
    }

    @PostMapping({"/unlinkDbByReportIdAndDbId"})
    /* renamed from: c */
    public Result<String> unlinkDbByReportIdAndDbId(@RequestBody JmReportDb jmReportDb) {
        Result<String> result = new Result<>();
        this.jmReportDbService.unlinkDbByReportIdAndDbId(jmReportDb);
        result.setSuccess(true);
        result.setMessage("数据集删除成功！");
        return result;
    }

    @PostMapping({"/datasource/files/add"})
    /* renamed from: a */
    public Result<?> addFilesDataSource(HttpServletRequest httpServletRequest) {
        MultipartFile file = ((MultipartHttpServletRequest) httpServletRequest).getFile("file");
        String parameter = httpServletRequest.getParameter(JmConst.Form_Constant.REPORT_ID);
        String parameter2 = httpServletRequest.getParameter("isSingle");
        return this.jmReportDbService.addFilesDsTable(parameter, file, OkConvertUtils.isNotEmpty(parameter2) && "true".equalsIgnoreCase(parameter2));
    }

    @GetMapping({"/datasource/files/get"})
    /* renamed from: a */
    public Result<?> getFileDataSource(@RequestParam(value = "reportId", required = true) String str) {
        if (OkConvertUtils.isEmpty(str)) {
            str = "shared";
        }
        return Result.OK(this.jimuReportDataSourceDao.getFileDataSource(str));
    }

    @DeleteMapping({"/datasource/files/del"})
    /* renamed from: a */
    public Result<?> deleteFilesDataSourceTable(@RequestParam(value = "reportId", required = true) String str, @RequestParam(value = "tableName", required = true) String str2) {
        return this.jmReportDbService.deleteFilesDsTable(str, str2);
    }

    @DeleteMapping({"/datasource/files/del/file"})
    /* renamed from: b */
    public Result<?> deleteFilesDataSourceFile(@RequestParam(value = "reportId", required = true) String str, @RequestParam(value = "fileName", required = true) String str2) {
        return this.jmReportDbService.deleteFilesDsFile(str, str2);
    }

    @GetMapping({"/datasource/files/preview"})
    /* renamed from: c */
    public Result<?> previewFilesDataSourceTable(@RequestParam(value = "reportId", required = false) String str, @RequestParam(value = "tableName", required = true) String str2) {
        return this.jmReportDbService.previewFilesDsTable(str, str2);
    }

    @PostMapping({"/dataset/files/single/save"})
    /* renamed from: a */
    public Result<?> saveSingleFilesDataset(HttpServletRequest httpServletRequest, @RequestBody JSONObject jSONObject) throws Exception {
        return this.jmReportDbService.saveSingleFilesDataset(jSONObject.getString("id"), jSONObject.getString(JmConst.Form_Constant.REPORT_ID), (JmreportDynamicDataSourceVo) jSONObject.getObject(JmConst.Form_Constant.DB_SOURCE, JmreportDynamicDataSourceVo.class), this.jimuTokenClient.getRoles(httpServletRequest));
    }

    @GetMapping({"/dataset/files/single/get"})
    /* renamed from: b */
    public Result<?> getSingleFilesDataset(@RequestParam(value = "id", required = false) String str) {
        return this.jmReportDbService.getSingleFilesDataset(str);
    }
}
