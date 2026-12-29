package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportCategoryDao;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDao;
import org.jeecg.modules.jmreport.desreport.entity.JimuReport;
import org.jeecg.modules.jmreport.desreport.entity.JimuReportCategory;
import org.jeecg.modules.jmreport.desreport.model.JmMoVeFilesVo;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.model.TreeModel;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;

/* compiled from: JimuReportCategoryServiceImpl.java */
@Service("jimuReportCategoryServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/b.class */
public class JimuReportCategoryServiceImpl implements IJimuReportCategoryService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportCategoryServiceImpl.class);

    @Autowired
    private JimuReportCategoryDao categoryDao;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JimuReportDao jimuReportDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public List<TreeModel> queryList(JimuReportCategory category) {
        ArrayList arrayList = new ArrayList();
        this.categoryDao.queryList(category).forEach(jimuReportCategory -> {
            arrayList.add(new TreeModel(jimuReportCategory.getId(), jimuReportCategory.getParentId(), jimuReportCategory.getId(), jimuReportCategory.getName(), jimuReportCategory.getIzLeaf(), jimuReportCategory.getSortNo()));
        });
        return arrayList;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public void save(JimuReportCategory reportCategory) {
        String username = this.jimuTokenClient.getUsername();
        String tenantId = this.jimuTokenClient.getTenantId();
        reportCategory.setCreateBy(username);
        reportCategory.setTenantId(tenantId);
        reportCategory.setCreateTime(new Date());
        reportCategory.setDelFlag(CommonConstant.ZERO);
        reportCategory.setIzLeaf(CommonConstant.ONE);
        reportCategory.setSourceType(JmConst.DB_SOURCE_TYPE_REPORT);
        if (OkConvertUtils.isNotEmpty(reportCategory.getParentId())) {
            String parentId = reportCategory.getParentId();
            if (this.categoryDao.count(parentId) > 0) {
                JimuReportCategory jimuReportCategory = new JimuReportCategory();
                jimuReportCategory.setId(parentId);
                jimuReportCategory.setIzLeaf(CommonConstant.ZERO);
                this.categoryDao.update(jimuReportCategory);
            }
        }
        this.categoryDao.insert(reportCategory);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public void updateById(JimuReportCategory reportCategory, String parentId) {
        m920b(reportCategory.getParentId());
        this.categoryDao.update(reportCategory);
        m918a(parentId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public JimuReportCategory updateDelFlag(Integer delFlag, String id) {
        JimuReportCategory jimuReportCategory = this.categoryDao.get(id);
        if (null == jimuReportCategory) {
            throw new JimuReportException("修改失败,未找到该文件夹！");
        }
        JimuReportCategory jimuReportCategory2 = new JimuReportCategory();
        jimuReportCategory2.setId(id);
        jimuReportCategory2.setDelFlag(delFlag);
        if (OkConvertUtils.isNotEmpty(jimuReportCategory.getParentId()) && this.categoryDao.count(jimuReportCategory.getParentId()) == 0) {
            jimuReportCategory2.setParentId("0");
        }
        this.categoryDao.update(jimuReportCategory2);
        if (CommonConstant.ZERO.equals(delFlag)) {
            m920b(jimuReportCategory.getParentId());
        } else {
            m918a(jimuReportCategory.getParentId());
        }
        m916a(delFlag, this.categoryDao.selectIdsByParentId(jimuReportCategory.getId()));
        return jimuReportCategory;
    }

    /* renamed from: a */
    private void m916a(Integer num, List<String> list) {
        if (!CollectionUtils.isEmpty(list)) {
            for (String str : list) {
                JimuReportCategory jimuReportCategory = new JimuReportCategory();
                jimuReportCategory.setId(str);
                if (CommonConstant.ONE.equals(num)) {
                    num = 2;
                }
                jimuReportCategory.setDelFlag(num);
                this.categoryDao.update(jimuReportCategory);
                List<String> selectIdsByParentId = this.categoryDao.selectIdsByParentId(str);
                if (!CollectionUtils.isEmpty(list)) {
                    m916a(num, selectIdsByParentId);
                }
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public JimuReportCategory getById(String id) {
        return this.categoryDao.get(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public void completelyDeleteById(String id) {
        JimuReportCategory jimuReportCategory = this.categoryDao.get(id);
        if (null == jimuReportCategory) {
            throw new JimuReportException("删除失败,未找到该文件夹！");
        }
        m918a(jimuReportCategory.getParentId());
        this.categoryDao.completelyDeleteByCategoryId(id);
        this.categoryDao.delete(id);
        m917a(jimuReportCategory);
    }

    /* renamed from: a */
    private void m917a(JimuReportCategory jimuReportCategory) {
        if (null != jimuReportCategory) {
            List<String> idsByParentId = this.categoryDao.getIdsByParentId(jimuReportCategory.getId());
            if (!CollectionUtils.isEmpty(idsByParentId)) {
                this.categoryDao.deleteBatch(idsByParentId);
                this.categoryDao.completelyDeleteByCategoryIds(idsByParentId);
                for (int i = 0; i < idsByParentId.size(); i++) {
                    m917a(getById(idsByParentId.get(i)));
                }
            }
        }
    }

    /* renamed from: a */
    private void m918a(String str) {
        if (OkConvertUtils.isNotEmpty(str) && this.categoryDao.countByParentId(str) == 0) {
            JimuReportCategory jimuReportCategory = new JimuReportCategory();
            jimuReportCategory.setId(str);
            jimuReportCategory.setIzLeaf(CommonConstant.ONE);
            this.categoryDao.update(jimuReportCategory);
        }
    }

    /* renamed from: b */
    private void m919b(JimuReportCategory jimuReportCategory) {
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            String username = this.jimuTokenClient.getUsername();
            if (OkConvertUtils.isEmpty(username) || !username.equals(jimuReportCategory.getCreateBy())) {
                throw new JimuReportException("开启了Saas模式：用户只能看自己的数据！");
            }
            return;
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            String tenantId = this.jimuTokenClient.getTenantId();
            if (OkConvertUtils.isEmpty(tenantId) || !tenantId.equals(jimuReportCategory.getTenantId())) {
                throw new JimuReportException("开启了Saas模式：用户只能看自己租户下的数据！");
            }
        }
    }

    /* renamed from: b */
    private void m920b(String str) {
        JimuReportCategory jimuReportCategory;
        if (OkConvertUtils.isNotEmpty(str) && null != (jimuReportCategory = this.categoryDao.get(str)) && CommonConstant.ONE.equals(jimuReportCategory.getIzLeaf())) {
            JimuReportCategory jimuReportCategory2 = new JimuReportCategory();
            jimuReportCategory2.setId(str);
            jimuReportCategory2.setIzLeaf(CommonConstant.ZERO);
            this.categoryDao.update(jimuReportCategory2);
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public Result<JmPage<JimuReport>> queryRecycleBin(String reportType, String name, HttpServletRequest request, Integer pageNo, Integer pageSize) {
        JimuReport jimuReport = new JimuReport();
        if (OkConvertUtils.isNotEmpty(name)) {
            jimuReport.setName("%" + name + "%");
        }
        if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReport.setCreateBy(OkConvertUtils.getString(this.jimuTokenClient.getUsername(request), JmConst.SAAS_NOT_GET_USERACCOUNT));
        }
        if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
            jimuReport.setTenantId(OkConvertUtils.getString(this.jimuTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
        }
//        return Result.m350OK(C0120g.m1144a(this.categoryDao.queryRecycleBin(jimuReport, pageNo.intValue(), pageSize.intValue())));
        return Result.OK((JmPage<JimuReport>) JmPageUtil.convertToJmPage(this.categoryDao.queryRecycleBin(jimuReport, pageNo.intValue(), pageSize.intValue())));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public void updateJmTypeByCategoryId(JimuReport report) {
        this.categoryDao.updateJmTypeByCategoryId(report.getId(), report.getType());
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public void batchMoveFilesAndFolder(JmMoVeFilesVo filesVo) {
        List<JimuReport> jimuReportList = filesVo.getJimuReportList();
        ArrayList arrayList = new ArrayList();
        ArrayList<String> arrayList2 = new ArrayList();
        String toParentId = filesVo.getToParentId();
        for (JimuReport jimuReport : jimuReportList) {
            if (JmConst.DB_SOURCE_TYPE_REPORT.equals(jimuReport.getType())) {
                if (!jimuReport.getId().equals(toParentId)) {
                    arrayList2.add(jimuReport.getId());
                }
            } else {
                arrayList.add(jimuReport.getId());
            }
        }
        if (!CollectionUtils.isEmpty(arrayList)) {
            this.categoryDao.batchMoveFiles(arrayList, toParentId);
        }
        if (!CollectionUtils.isEmpty(arrayList2)) {
            String formParentId = filesVo.getFormParentId();
            for (String str : arrayList2) {
                JimuReportCategory jimuReportCategory = new JimuReportCategory();
                jimuReportCategory.setId(str);
                jimuReportCategory.setParentId(toParentId);
                updateById(jimuReportCategory, formParentId);
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public Integer getMinSortByParentId(String parentId, String categoryId) {
        List results = this.categoryDao.getMinSortByParentId(parentId, categoryId, 1, 1).getResults();
        if (!CollectionUtils.isEmpty(results)) {
            if (null == results.get(0) || null == ((JimuReportCategory) results.get(0)).getSortNo()) {
                this.categoryDao.updateSort(parentId, 0);
                return 0;
            }
            return ((JimuReportCategory) results.get(0)).getSortNo();
        }
        return 0;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    @Transactional(rollbackFor = {Exception.class})
    public void folderSort(JSONObject jsonObject) {
        int m921a;
        String string = jsonObject.getString("dragstartData");
        String string2 = jsonObject.getString("updateSort");
        Object obj = jsonObject.get("type");
        if (obj != null && OkConvertUtils.isNotEmpty(string2) && OkConvertUtils.isNotEmpty(string)) {
            int parseInt = Integer.parseInt(obj.toString());
            JSONObject parseObject = JSONObject.parseObject(string);
            String string3 = parseObject.getString("id");
            JimuReportCategory jimuReportCategory = this.categoryDao.get(string3);
            if (null == jimuReportCategory) {
                throw new JimuReportException("移动的数据不存在！");
            }
            String str = "0";
            if (parseObject.containsKey("parentId")) {
                str = OkConvertUtils.getString(parseObject.getString("parentId"), "0");
            }
            JimuReportCategory jimuReportCategory2 = new JimuReportCategory();
            jimuReportCategory2.setId(string3);
            jimuReportCategory2.setUpdateTime(new Date());
            if (parseInt == 0) {
                m921a = getMinSortByParentId(str, JmConst.STRING_EMPTY).intValue();
            } else {
                m921a = m921a(string2, string3);
            }
            jimuReportCategory2.setParentId(str);
            jimuReportCategory2.setSortNo(Integer.valueOf(m921a));
            updateById(jimuReportCategory2, jimuReportCategory.getParentId());
        }
    }

    /* renamed from: a */
    private int m921a(String str, String str2) {
        int i = 0;
        JSONArray parseArray = JSONArray.parseArray(str);
        for (int i2 = 0; i2 < parseArray.size(); i2++) {
            String string = parseArray.getJSONObject(i2).getString("id");
            Integer integer = parseArray.getJSONObject(i2).getInteger("sortNo");
            if (string.equals(str2)) {
                i = integer.intValue();
            } else {
                this.categoryDao.updateSort(string, integer.intValue());
            }
        }
        return i;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportCategoryService
    public Long queryReportCount(String categoryId) {
        Long selectCountByCategoryId = this.jimuReportDao.selectCountByCategoryId(categoryId);
        List<String> selectIdsByParentId = this.categoryDao.selectIdsByParentId(categoryId);
        HashMap hashMap = new HashMap();
        hashMap.put("reportCount", selectCountByCategoryId);
        m922a(selectIdsByParentId, hashMap);
        return (Long) hashMap.get("reportCount");
    }

    /* renamed from: a */
    private void m922a(List<String> list, Map<String, Long> map) {
        if (!CollectionUtils.isEmpty(list)) {
            for (String str : list) {
                Long selectCountByCategoryId = this.jimuReportDao.selectCountByCategoryId(str);
                if (map.containsKey("reportCount")) {
                    if (null != selectCountByCategoryId) {
                        map.put("reportCount", Long.valueOf(map.get("reportCount").longValue() + selectCountByCategoryId.longValue()));
                    }
                } else {
                    map.put("reportCount", Long.valueOf(null != selectCountByCategoryId ? selectCountByCategoryId.longValue() : 0L));
                }
                List<String> selectIdsByParentId = this.categoryDao.selectIdsByParentId(str);
                if (!CollectionUtils.isEmpty(selectIdsByParentId)) {
                    m922a(selectIdsByParentId, map);
                }
            }
        }
    }
}
