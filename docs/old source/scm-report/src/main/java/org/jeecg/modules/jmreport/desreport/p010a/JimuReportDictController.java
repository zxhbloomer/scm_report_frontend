package org.jeecg.modules.jmreport.desreport.p010a;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportDict;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportDictService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: JimuReportDictController.java */
@RequestMapping({"/jmreport/dict"})
@RestController("jimuReportDictController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.d */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/d.class */
public class JimuReportDictController {

    @Autowired
    private IJimuReportDictService dictService;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @GetMapping({"/list"})
    /* renamed from: a */
    public Result<JmPage<JimuReportDict>> listDicts(JimuReportDict jimuReportDict, @RequestParam(name = "pageNo", defaultValue = "1") Integer num, @RequestParam(name = "pageSize", defaultValue = "10") Integer num2, HttpServletRequest httpServletRequest) {
        Result<JmPage<JimuReportDict>> result = new Result<>();
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReportDict.setCreateBy(OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT));
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReportDict.setTenantId(OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
        }
        jimuReportDict.setDelFlag(CommonConstant.ZERO);
        JmPage<JimuReportDict> queryPageList = this.dictService.queryPageList(jimuReportDict, num, num2);
        result.setSuccess(true);
        result.setResult(queryPageList);
        return result;
    }

    @PostMapping({"/add"})
    /* renamed from: a */
    public Result<JimuReportDict> addDict(@RequestBody JimuReportDict jimuReportDict, HttpServletRequest httpServletRequest) {
        Result<JimuReportDict> result = new Result<>();
        String username = this.jimuTokenClient.getUsername(httpServletRequest);
        if (this.dictService.getDictCount(jimuReportDict.getDictCode()).intValue() > 0) {
            result.setSuccess(false);
            result.setMessage("字典编码已存在！");
            return result;
        }
        jimuReportDict.setCreateTime(new Date());
        jimuReportDict.setDelFlag(CommonConstant.ZERO);
        jimuReportDict.setCreateBy(username);
        jimuReportDict.setType(CommonConstant.ZERO);
        this.dictService.save(jimuReportDict);
        result.setSuccess(true);
        result.success("保存成功！");
        return result;
    }

    @PostMapping({"/edit"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: a */
    public Result<JimuReportDict> editDict(@RequestBody JimuReportDict jimuReportDict) {
        Result<JimuReportDict> result = new Result<>();
        JimuReportDict byId = this.dictService.getById(jimuReportDict.getId());
        if (this.dictService.getEditDictCount(jimuReportDict.getDictCode(), jimuReportDict.getId()).intValue() > 0) {
            result.setSuccess(false);
            result.setMessage("字典编码已存在！");
            return result;
        }
        if (byId == null) {
            result.error500("未找到对应实体");
        } else {
            jimuReportDict.setType(CommonConstant.ZERO);
            jimuReportDict.setUpdateTime(new Date());
            if (this.dictService.updateById(jimuReportDict).intValue() > 0) {
                result.success("编辑成功!");
            }
        }
        return result;
    }

    @DeleteMapping({"/delete"})
    /* renamed from: a */
    public Result<JimuReportDict> deleteDict(@RequestParam(name = "id") String str) {
        Result<JimuReportDict> result = new Result<>();
        if (this.dictService.updateDictDelFlag(CommonConstant.ONE, str) > 0) {
            result.success("删除成功!");
        } else {
            result.error500("删除失败!");
        }
        return result;
    }

    @DeleteMapping({"/thoroughDelete"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: b */
    public Result<?> thoroughDeleteDict(@RequestParam(name = "id") String str) {
        try {
            this.dictService.deleteOneDictPhysically(str);
            return Result.OK("删除成功!", null);
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("删除失败!");
        }
    }

    @DeleteMapping({"/deleteBatch"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: c */
    public Result<JimuReportDict> deleteBatchDicts(@RequestParam(name = "ids") String str) {
        Result<JimuReportDict> result = new Result<>();
        if (OkConvertUtils.isEmpty(str)) {
            result.error500("参数不识别！");
        } else {
            this.dictService.updateDelFlagByIds(str);
            result.success("删除成功!");
        }
        return result;
    }

    @GetMapping({"/refleshCache"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: a */
    public Result<String> refreshCache(HttpServletRequest httpServletRequest) {
        new Result();
        this.jimuTokenClient.getUsername(httpServletRequest);
        return Result.OK("刷新缓存成功!");
    }

    @GetMapping({"/deleteList"})
    /* renamed from: b */
    public Result<List<JimuReportDict>> listDeletedDicts(HttpServletRequest httpServletRequest) {
        String str = JmConst.STRING_EMPTY;
        Result<List<JimuReportDict>> result = new Result<>();
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            str = OkConvertUtils.getString(this.jimuTokenClient.getUsername(httpServletRequest), JmConst.SAAS_NOT_GET_USERACCOUNT);
        }
        String str2 = JmConst.STRING_EMPTY;
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            str2 = OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT);
        }
        List<JimuReportDict> queryDeleteList = this.dictService.queryDeleteList(str, str2);
        result.setSuccess(true);
        result.setResult(queryDeleteList);
        return result;
    }

    @PostMapping({"/back"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: b */
    public Result<?> revertDict(@RequestBody JimuReportDict jimuReportDict) {
        try {
            this.dictService.updateDictDelFlag(CommonConstant.ZERO, jimuReportDict.getId());
            return Result.OK("取回成功!", null);
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("操作失败!");
        }
    }

    @PostMapping({"/batchRevert"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: d */
    public Result<?> batchRevertDicts(@RequestParam(name = "ids") String str) {
        try {
            this.dictService.updateBatchDictDelFlag(Arrays.asList(str.split(JmConst.COMMA)));
            return Result.OK("取回成功!", null);
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("操作失败!");
        }
    }

    @DeleteMapping({"/batchRealDelete"})
    @CacheEvict(value = {CommonConstant.JMREPORT_CACHE_DICT, CommonConstant.JMREPORT_CACHE_DICTTXT}, allEntries = true)
    /* renamed from: e */
    public Result<?> batchRealDeleteDicts(@RequestParam(name = "ids") String str) {
        try {
            this.dictService.batchRealDelete(Arrays.asList(str.split(JmConst.COMMA)));
            return Result.OK("批量删除成功!", null);
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("操作失败!");
        }
    }
}
