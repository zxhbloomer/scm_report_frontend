package org.jeecg.modules.drag.service.p011a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;
import org.apache.commons.lang.StringUtils;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.OnlDragPageCompDao;
import org.jeecg.modules.drag.dao.OnlDragPageDao;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecg.modules.drag.entity.OnlDragPageComp;
import org.jeecg.modules.drag.exception.OnlDragException;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragPageService;
import org.jeecg.modules.drag.util.CommonUtil;
import org.jeecg.modules.drag.util.DragRedisUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;

/* compiled from: OnlDragPageServiceImpl.java */
@Service("onlDragPageServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.h */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/h.class */
public class OnlDragPageServiceImpl implements IOnlDragPageService {

    /* renamed from: a */
    private static final Logger f313a = LoggerFactory.getLogger(OnlDragPageServiceImpl.class);

    @Autowired
    private OnlDragPageDao onlDragPageDao;

    @Autowired
    private OnlDragPageCompDao onlDragPageCompDao;

    @Autowired
    private DragRedisUtil redisUtil;

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public OnlDragPage addOnlPage(OnlDragPage onlDragPage) {
        JSONArray parseArray = JSONArray.parseArray(onlDragPage.getTemplate());
        if (parseArray != null) {
            CommonUtil.m231a(parseArray, (String) null);
            onlDragPage.setTemplate(parseArray.toJSONString());
        }
        onlDragPage.setIzTemplate("0");
        if (OkConvertUtils.isEmptyObject((Object) onlDragPage.getType())) {
            onlDragPage.setType("0");
        }
        onlDragPage.setVisitsNum(0);
        this.onlDragPageDao.insert(onlDragPage);
        onlDragPage.setPath(String.format(OnlDragConstant.PATH, onlDragPage.getId()));
        this.onlDragPageDao.update(onlDragPage);
        return onlDragPage;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Cacheable(value = {OnlDragConstant.f171aA}, key = "#id", unless = "#result == null")
    public OnlDragPage getOneOnlPage(String id) {
        OnlDragPage byId = getById(id);
        if (byId == null) {
            return null;
        }
        JSONArray parseArray = JSONArray.parseArray(byId.getTemplate());
//        if (parseArray != null) {
//            C0046a.m232a(parseArray, (Map<String, Object>) this.onlDragPageCompDao.queryByPageId(id).stream().collect(Collectors.toMap((v0) -> {
//                return v0.getId();
//            }, onlDragPageComp -> {
//                return onlDragPageComp.getConfig() != null ? onlDragPageComp.getConfig() : "{}";
//            })));
//            byId.setTemplate(parseArray.toJSONString());
//        }
        if (parseArray != null) {
            Map<String, Object> configMap = this.onlDragPageCompDao.queryByPageId(id).stream()
                    .collect(Collectors.toMap(
                            onlDragPageComp -> onlDragPageComp.getId(),
                            onlDragPageComp -> (Object) (onlDragPageComp.getConfig() != null ? onlDragPageComp.getConfig() : "{}")
                    ));
            CommonUtil.m232a(parseArray, configMap);
            byId.setTemplate(parseArray.toJSONString());
        }
        return byId;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    @CacheEvict(value = {OnlDragConstant.f171aA}, key = "#id")
    public void deleteOne(String id) {
        this.onlDragPageDao.deleteById(id);
        List list = (List) this.onlDragPageCompDao.queryByPageId(id).stream().map((v0) -> {
            return v0.getId();
        }).collect(Collectors.toList());
        for (int i = 0; i < list.size(); i++) {
            this.onlDragPageCompDao.deleteById((String) list.get(i));
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    @CacheEvict(value = {OnlDragConstant.f171aA}, key = "#onlDragPage.id")
    public boolean editOnlPageById(OnlDragPage onlDragPage) {
        String template = onlDragPage.getTemplate();
        if (StringUtils.isNotBlank(template)) {
            List list = (List) this.onlDragPageCompDao.queryByPageId(onlDragPage.getId()).stream().map((v0) -> {
                return v0.getId();
            }).collect(Collectors.toList());
            for (int i = 0; i < list.size(); i++) {
                this.onlDragPageCompDao.deleteById((String) list.get(i));
            }
            JSONArray parseArray = JSONArray.parseArray(template);
            if (parseArray != null) {
                m203a(parseArray, onlDragPage.getId());
                onlDragPage.setTemplate(parseArray.toJSONString());
            }
        }
        onlDragPage.setPath(String.format(OnlDragConstant.PATH, onlDragPage.getId()));
        int update = this.onlDragPageDao.update(onlDragPage);
        if (update != 0) {
            return update == 1;
        }
        String format = String.format("drag:cache:page::%s", onlDragPage.getId());
        if (this.redisUtil.hasKey(format)) {
            this.redisUtil.deleteKeys(format);
        }
        throw new OnlDragException("仪表盘内容不是最新，请刷新后操作~");
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    public OnlDragPage copyPage(OnlDragPage onlDragPage) {
        String str;
        OnlDragPage onlDragPage2 = new OnlDragPage();
        String format = String.format("%04d", Integer.valueOf(new Random().nextInt(9999)));
        String name = onlDragPage.getName();
        if (onlDragPage.getName().indexOf(OnlDragConstant.f169ay) == -1) {
            str = name + OnlDragConstant.f169ay + format;
        } else {
            int length = name.length();
            if (name.indexOf(OnlDragConstant.f169ay) > 0) {
                length = name.indexOf(OnlDragConstant.f169ay);
            }
            str = name.substring(0, length) + OnlDragConstant.f169ay + format;
        }
        BeanUtils.copyProperties(onlDragPage, onlDragPage2);
        onlDragPage2.setId(null);
        onlDragPage2.setName(str);
        onlDragPage2.setProtectionCode(null);
        onlDragPage2.setIzTemplate("0");
        onlDragPage2.setCreateTime(new Date());
        onlDragPage2.setVisitsNum(0);
        this.onlDragPageDao.insert(onlDragPage2);
        m202a(onlDragPage2);
        onlDragPage2.setPath(String.format(OnlDragConstant.PATH, onlDragPage2.getId()));
        this.onlDragPageDao.update(onlDragPage2);
        return onlDragPage2;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    public OnlDragPage backupsPage(String id, String backupKey) {
        OnlDragPage onlDragPage = this.onlDragPageDao.get(id);
        if (onlDragPage != null) {
            String m245a = CommonUtil.m245a(id, backupKey);
            String m245a2 = CommonUtil.m245a(onlDragPage.getLowAppId(), backupKey);
            OnlDragPage onlDragPage2 = new OnlDragPage();
            BeanUtils.copyProperties(onlDragPage, onlDragPage2);
            onlDragPage2.setId(m245a);
            onlDragPage2.setLowAppId(m245a2);
            this.onlDragPageDao.insert(onlDragPage2);
            m202a(onlDragPage2);
            onlDragPage2.setPath(String.format(OnlDragConstant.PATH, onlDragPage2.getId()));
            this.onlDragPageDao.update(onlDragPage2);
            return onlDragPage2;
        }
        return null;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    @CacheEvict(value = {OnlDragConstant.f171aA}, allEntries = true)
    public void revertPage(String id, String backupKey) {
        String m247b = CommonUtil.m247b(id, backupKey);
        deleteOne(m247b);
        OnlDragPage onlDragPage = this.onlDragPageDao.get(id);
        if (onlDragPage != null) {
            OnlDragPage onlDragPage2 = new OnlDragPage();
            BeanUtils.copyProperties(onlDragPage, onlDragPage2);
            onlDragPage2.setId(m247b);
            onlDragPage2.setLowAppId(CommonUtil.m247b(onlDragPage.getLowAppId(), backupKey));
            this.onlDragPageDao.insert(onlDragPage2);
            m202a(onlDragPage2);
            onlDragPage2.setPath(String.format(OnlDragConstant.PATH, onlDragPage2.getId()));
            this.onlDragPageDao.update(onlDragPage2);
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public void replacePageValue(String id, Map<String, String> formCodeMap, Map<String, String> formIdMap, Map<String, String> dragIdMap, Map<String, String> viewIdMap, Map<String, String> bpmIdMap) {
        OnlDragPage onlDragPage = this.onlDragPageDao.get(id);
        JSONArray parseArray = JSONArray.parseArray(onlDragPage.getTemplate());
        if (parseArray != null && parseArray.size() > 0) {
            parseArray.forEach(obj -> {
                OnlDragPageComp onlDragPageComp;
                JSONObject jSONObject;
                String string = ((JSONObject) obj).getString("pageCompId");
                if (org.apache.commons.lang3.StringUtils.isNotBlank(string) && (onlDragPageComp = this.onlDragPageCompDao.get(string)) != null) {
                    String component = onlDragPageComp.getComponent();
                    JSONObject parseObject = JSONObject.parseObject(onlDragPageComp.getConfig());
                    if ("JCustomButton".equals(component)) {
                        JSONArray jSONArray = parseObject.getJSONArray("chartData");
                        if (jSONArray != null && jSONArray.size() > 0) {
                            for (int i = 0; i < jSONArray.size(); i++) {
                                JSONObject jSONObject2 = (JSONObject) jSONArray.get(i);
                                String string2 = jSONObject2.getString("operationType");
                                if ("1".equals(string2) || OnlDragConstant.NUMBER_2.equals(string2)) {
                                    JSONObject jSONObject3 = jSONObject2.getJSONObject("worksheet");
                                    if (jSONObject3 != null) {
                                        String string3 = jSONObject3.getString("key");
                                        if (org.apache.commons.lang3.StringUtils.isNotBlank(string3) && formCodeMap.containsKey(string3)) {
                                            jSONObject3.put("key", formCodeMap.get(string3));
                                            jSONObject3.put("value", formCodeMap.get(string3));
                                        }
                                        String string4 = jSONObject2.getString("view");
                                        if (org.apache.commons.lang3.StringUtils.isNotBlank(string4) && viewIdMap.containsKey(string4)) {
                                            jSONObject3.put("view", viewIdMap.get(string4));
                                        }
                                    }
                                } else if ("3".equals(string2)) {
                                    JSONObject jSONObject4 = jSONObject2.getJSONObject("customPage");
                                    if (jSONObject4 != null) {
                                        String string5 = jSONObject4.getString("key");
                                        if (org.apache.commons.lang3.StringUtils.isNotBlank(string5) && dragIdMap.containsKey(string5)) {
                                            jSONObject4.put("key", dragIdMap.get(string5));
                                            jSONObject4.put("value", dragIdMap.get(string5));
                                        }
                                    }
                                } else if ("6".equals(string2) && (jSONObject = jSONObject2.getJSONObject("bizFlow")) != null) {
                                    String string6 = jSONObject.getString("key");
                                    if (org.apache.commons.lang3.StringUtils.isNotBlank(string6) && bpmIdMap.containsKey(string6)) {
                                        jSONObject.put("key", bpmIdMap.get(string6));
                                        jSONObject.put("value", bpmIdMap.get(string6));
                                    }
                                }
                            }
                        }
                    } else if ("JCarousel".equals(component)) {
                        JSONObject jSONObject5 = parseObject.getJSONObject("worksheet");
                        if (jSONObject5 != null) {
                            String string7 = jSONObject5.getString("key");
                            if (org.apache.commons.lang3.StringUtils.isNotBlank(string7) && formCodeMap.containsKey(string7)) {
                                jSONObject5.put("key", formCodeMap.get(string7));
                                jSONObject5.put("value", formCodeMap.get(string7));
                            }
                        }
                    } else {
                        String string8 = parseObject.getString("formId");
                        String string9 = parseObject.getString("appId");
                        String string10 = parseObject.getString("appType");
                        Object string11 = parseObject.getString("tableName");
                        if (org.apache.commons.lang3.StringUtils.isNotBlank(string8) && formCodeMap.containsKey(string8)) {
                            parseObject.put("formId", formCodeMap.get(string8));
                            parseObject.put("tableName", formCodeMap.get(string11));
                        }
                        if (org.apache.commons.lang3.StringUtils.isNotBlank(string10) && org.apache.commons.lang3.StringUtils.isNotBlank(string9) && string10.equals("current")) {
                            parseObject.put("appId", onlDragPage.getLowAppId());
                        }
                    }
                    onlDragPageComp.setConfig(parseObject.toJSONString());
                    this.onlDragPageCompDao.update(onlDragPageComp);
                }
            });
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public void updateVisitsNum(String id, Integer increaseCount) {
        OnlDragPage byIdForVisitsNum = getByIdForVisitsNum(id);
        if (null != byIdForVisitsNum) {
            byIdForVisitsNum.setVisitsNum(Integer.valueOf(increaseCount.intValue() + OkConvertUtils.parseObjectToIntOrDefault(byIdForVisitsNum.getVisitsNum(), 0)));
            this.onlDragPageDao.updateVisitsNum(byIdForVisitsNum);
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public void removeOne(String id) {
        OnlDragPage onlDragPage = new OnlDragPage();
        onlDragPage.setDelFlag(CommonConstant.f12g);
        onlDragPage.setId(id);
        this.onlDragPageDao.update(onlDragPage);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public void recoveryDelete(String id) {
        OnlDragPage onlDragPage = new OnlDragPage();
        onlDragPage.setDelFlag(CommonConstant.f13h);
        onlDragPage.setId(id);
        this.onlDragPageDao.update(onlDragPage);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    public void clearRecovery(OnlDragPage onlDragPage) {
        List<String> queryIdList = this.onlDragPageDao.queryIdList(onlDragPage);
        if (!CollectionUtils.isEmpty(queryIdList)) {
            this.onlDragPageCompDao.deleteByPageIds(queryIdList);
            this.onlDragPageDao.deleteByIds(queryIdList);
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public Map<String, Integer> getCount() {
        HashMap hashMap = new HashMap(4);
        Integer countByStyle = this.onlDragPageDao.countByStyle(OnlDragConstant.f167aw);
        Integer countByStyle2 = this.onlDragPageDao.countByStyle(OnlDragConstant.f168ax);
        hashMap.put("pageNum", countByStyle);
        hashMap.put("bigScreenNum", countByStyle2);
        return hashMap;
    }

    /* renamed from: a */
    private List<OnlDragPageComp> m202a(OnlDragPage onlDragPage) {
        ArrayList arrayList = new ArrayList();
        JSONArray parseArray = JSONArray.parseArray(onlDragPage.getTemplate());
        if (parseArray != null) {
            parseArray.forEach(obj -> {
                JSONObject jSONObject = (JSONObject) obj;
                OnlDragPageComp onlDragPageComp = this.onlDragPageCompDao.get(jSONObject.getString("pageCompId"));
                if (onlDragPageComp != null) {
                    onlDragPageComp.setId(null);
                    onlDragPageComp.setPageId(onlDragPage.getId());
                    onlDragPageComp.setCreateTime(new Date());
                    this.onlDragPageCompDao.insert(onlDragPageComp);
                    jSONObject.put("pageCompId", onlDragPageComp.getId());
                }
            });
            onlDragPage.setTemplate(parseArray.toJSONString());
            return arrayList;
        }
        return null;
    }

    /* renamed from: a */
    public void m203a(JSONArray jSONArray, String str) {
        for (int i = 0; i < jSONArray.size(); i++) {
            JSONObject jSONObject = jSONArray.getJSONObject(i);
            OnlDragPageComp onlDragPageComp = new OnlDragPageComp();
            onlDragPageComp.setComponent(jSONObject.getString("component"));
            onlDragPageComp.setConfig(jSONObject.containsKey("config") ? jSONObject.getString("config") : OnlDragConstant.f114v);
            onlDragPageComp.setPageId(str);
            this.onlDragPageCompDao.insert(onlDragPageComp);
            jSONObject.put("pageCompId", onlDragPageComp.getId());
            if (jSONObject.containsKey("config")) {
                jSONObject.remove("config");
            }
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public DragPage<OnlDragPage> pageList(OnlDragPage onlDragPage, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.onlDragPageDao.pageList(onlDragPage, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public OnlDragPage getById(String id) {
        return this.onlDragPageDao.get(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public OnlDragPage getByIdForVisitsNum(String id) {
        return this.onlDragPageDao.getByIdForVisitsNum(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public Map getShareInfo(String id, String type) {
        HashMap hashMap = new HashMap(2);
        OnlDragPage onlDragPage = this.onlDragPageDao.get(id);
        hashMap.put("title", onlDragPage.getName());
        hashMap.put("path", onlDragPage.getPath());
        hashMap.put("shareInfo", null);
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public OnlDragPage getPageById(String id) {
        return this.onlDragPageDao.getById(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    public Integer count() {
        return this.onlDragPageDao.count();
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageService
    @Transactional(rollbackFor = {Exception.class})
    @CacheEvict(value = {OnlDragConstant.f171aA}, key = "#onlDragPage.id")
    public void saveCompToPage(OnlDragPage onlDragPage) {
        this.onlDragPageDao.update(onlDragPage);
    }
}
