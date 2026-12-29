package org.jeecg.modules.drag.service.p011a;

import com.alibaba.fastjson2.JSONArray;
import com.alibaba.fastjson2.JSONObject;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.drag.dao.OnlDragPageCompDao;
import org.jeecg.modules.drag.dao.OnlDragPageDao;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecg.modules.drag.entity.OnlDragPageComp;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragPageCompService;
import org.jeecg.modules.drag.util.UUIDGenerator;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/* compiled from: OnlDragPageCompServiceImpl.java */
@Service("onlDragPageCompServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.g */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/g.class */
public class OnlDragPageCompServiceImpl implements IOnlDragPageCompService {

    /* renamed from: a */
    private static final Logger f312a = LoggerFactory.getLogger(OnlDragPageCompServiceImpl.class);

    @Autowired
    private OnlDragPageCompDao onlDragPageCompDao;

    @Autowired
    private OnlDragPageDao onlDragPageDao;

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public void addOnlPageComp(OnlDragPageComp onlDragPageComp) {
        this.onlDragPageCompDao.insert(onlDragPageComp);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    @Transactional(rollbackFor = {Exception.class})
    public void deleteOnlPageComp(OnlDragPageComp onlDragPageComp) {
        if (onlDragPageComp != null) {
            OnlDragPage onlDragPage = this.onlDragPageDao.get(onlDragPageComp.getPageId());
            String id = onlDragPageComp.getId();
            JSONArray parseArray = JSONArray.parseArray(onlDragPage.getTemplate());
            for (int i = 0; i < parseArray.size(); i++) {
                if (id.equals(parseArray.getJSONObject(i).getString("pageCompId"))) {
                    this.onlDragPageCompDao.deleteById(id);
                    parseArray.remove(i);
                }
            }
            onlDragPage.setTemplate(parseArray.toJSONString());
            onlDragPage.setUpdateCount(null);
            this.onlDragPageDao.update(onlDragPage);
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public List<OnlDragPageComp> queryByPageId(String pageId) {
        return this.onlDragPageCompDao.queryByPageId(pageId);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public OnlDragPageComp getById(String id) {
        return this.onlDragPageCompDao.get(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public void updateById(OnlDragPageComp onlDragPageComp) {
        this.onlDragPageCompDao.update(onlDragPageComp);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public void deleteById(String id) {
        this.onlDragPageCompDao.deleteById(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public OnlDragPageComp copyById(String id) {
        OnlDragPageComp onlDragPageComp = new OnlDragPageComp();
        OnlDragPageComp onlDragPageComp2 = this.onlDragPageCompDao.get(id);
        if (onlDragPageComp2 == null) {
            return null;
        }
        BeanUtils.copyProperties(onlDragPageComp2, onlDragPageComp);
        onlDragPageComp.setId(null);
        this.onlDragPageCompDao.insert(onlDragPageComp);
        return onlDragPageComp;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    @Transactional(rollbackFor = {Exception.class})
    public List<String> createDefChart(String name, String code) {
        ArrayList arrayList = new ArrayList(2);
        this.onlDragPageCompDao.queryByIds(new String[]{"763678099293241344", "763699587304030208"}).stream().forEach(_onlDragPageComp -> {
            OnlDragPageComp onlDragPageComp = new OnlDragPageComp();
            JSONObject parseObject = JSONObject.parseObject(_onlDragPageComp.getConfig());
            parseObject.put("id", UUIDGenerator.m533a());
            JSONObject jSONObject = parseObject.getJSONObject("config");
            jSONObject.put("formId", code);
            jSONObject.put("formName", name);
            jSONObject.put("tableName", code);
            onlDragPageComp.setComponent(_onlDragPageComp.getComponent());
            onlDragPageComp.setConfig(parseObject.toJSONString());
            this.onlDragPageCompDao.insert(onlDragPageComp);
            arrayList.add(onlDragPageComp.getId());
        });
        return arrayList;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragPageCompService
    public void replaceConfigValue(OnlDragPageComp onlDragPageComp, Map<String, String> formCodeMap, Map<String, String> formIdMap, Map<String, String> dragIdMap, Map<String, String> viewIdMap, Map<String, String> bpmIdMap) {
        JSONObject jSONObject;
        String component = onlDragPageComp.getComponent();
        JSONObject parseObject = JSONObject.parseObject(onlDragPageComp.getConfig());
        JSONObject jSONObject2 = parseObject.getJSONObject("config");
        if (jSONObject2 != null && !jSONObject2.isEmpty()) {
            if ("JCustomButton".equals(component)) {
                JSONArray jSONArray = jSONObject2.getJSONArray("chartData");
                if (jSONArray != null && jSONArray.size() > 0) {
                    for (int i = 0; i < jSONArray.size(); i++) {
                        JSONObject jSONObject3 = (JSONObject) jSONArray.get(i);
                        String string = jSONObject3.getString("operationType");
                        if ("1".equals(string) || OnlDragConstant.NUMBER_2.equals(string)) {
                            JSONObject jSONObject4 = jSONObject3.getJSONObject("worksheet");
                            if (jSONObject4 != null) {
                                String string2 = jSONObject4.getString("key");
                                if (StringUtils.isNotBlank(string2) && formCodeMap.containsKey(string2)) {
                                    jSONObject4.put("key", formCodeMap.get(string2));
                                    jSONObject4.put("value", formCodeMap.get(string2));
                                }
                                String string3 = jSONObject3.getString("view");
                                if (StringUtils.isNotBlank(string3) && viewIdMap.containsKey(string3)) {
                                    jSONObject4.put("view", viewIdMap.get(string3));
                                }
                            }
                        } else if ("3".equals(string)) {
                            JSONObject jSONObject5 = jSONObject3.getJSONObject("customPage");
                            if (jSONObject5 != null) {
                                String string4 = jSONObject5.getString("key");
                                if (StringUtils.isNotBlank(string4) && dragIdMap.containsKey(string4)) {
                                    jSONObject5.put("key", dragIdMap.get(string4));
                                    jSONObject5.put("value", dragIdMap.get(string4));
                                }
                            }
                        } else if ("6".equals(string) && (jSONObject = jSONObject3.getJSONObject("bizFlow")) != null) {
                            String string5 = jSONObject.getString("key");
                            if (StringUtils.isNotBlank(string5) && bpmIdMap.containsKey(string5)) {
                                jSONObject.put("key", bpmIdMap.get(string5));
                                jSONObject.put("value", bpmIdMap.get(string5));
                            }
                        }
                    }
                }
            } else if ("JCarousel".equals(component)) {
                JSONObject jSONObject6 = jSONObject2.getJSONObject("worksheet");
                if (jSONObject6 != null) {
                    String string6 = jSONObject6.getString("key");
                    if (StringUtils.isNotBlank(string6) && formCodeMap.containsKey(string6)) {
                        jSONObject6.put("key", formCodeMap.get(string6));
                        jSONObject6.put("value", formCodeMap.get(string6));
                    }
                }
            } else {
                String string7 = jSONObject2.getString("formId");
                String string8 = jSONObject2.getString("appId");
                String string9 = jSONObject2.getString("tableName");
                if (StringUtils.isNotBlank(string7) && formCodeMap.containsKey(string7)) {
                    jSONObject2.put("formId", formCodeMap.get(string7));
                    jSONObject2.put("tableName", formCodeMap.get(string9));
                }
                if (StringUtils.isNotBlank(string8)) {
                }
            }
            parseObject.put("config", jSONObject2);
            onlDragPageComp.setConfig(parseObject.toJSONString());
        }
        this.onlDragPageCompDao.update(onlDragPageComp);
    }
}
