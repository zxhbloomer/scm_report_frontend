package org.jeecg.modules.jmreport.desreport.service.p023a;

import com.alibaba.fastjson2.JSONObject;
import java.io.File;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportMapDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportMap;
import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecg.modules.jmreport.desreport.service.IJmReportMapService;
import org.jeecg.modules.jmreport.desreport.util.JmPageUtil;
import org.jeecg.modules.jmreport.desreport.util.JsonUtil;
import org.jeecg.modules.jmreport.desreport.util.RestTemplateUtils;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

/* compiled from: JmReportMapServiceImpl.java */
@Service("jmReportMapServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.n */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/n.class */
public class JmReportMapServiceImpl implements IJmReportMapService {

    @Autowired
    private JimuReportMapDao jimuReportMapDao;

    @Autowired
    private JmReportUploadConfig jimuReportUploadConfig;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportMapService
    public void saveMapSource(JmReportMap jmReportMap) {
        if (OkConvertUtils.isNotEmpty(jmReportMap.getId())) {
            this.jimuReportMapDao.update(jmReportMap);
        } else {
            jmReportMap.setId(String.valueOf(SnowflakeIdWorker.generateId()));
            this.jimuReportMapDao.insert(jmReportMap);
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportMapService
    public JmPage<JmReportMap> queryPageList(JmReportMap map, Integer pageNo, Integer pageSize) {
//        return C0120g.m1144a(this.jimuReportMapDao.getAll(map, pageNo.intValue(), pageSize.intValue()));
        return (JmPage<JmReportMap>) JmPageUtil.convertToJmPage(this.jimuReportMapDao.getAll(map, pageNo.intValue(), pageSize.intValue()));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportMapService
    public void removeById(String id) {
        this.jimuReportMapDao.deleteById(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportMapService
    public JmReportMap queryMapByCode(String name, String delFlag, String mapType, String label) {
        String str;
        String str2 = this.jimuReportUploadConfig.getPath().getUpload() + File.separator + JmConst.MAP_LOCAL_JSON_PATH;
        String m1213a = new JsonUtil().m1213a(str2, name + ".json");
        if (OkConvertUtils.isEmpty(m1213a)) {
            if ("3".equals(mapType)) {
                str = JmConst.MAP_URL + name;
            } else {
                str = JmConst.MAP_URL + name + "_full";
            }
            try {
                String str3 = (String) RestTemplateUtils.m1275a(str, String.class).getBody();
                JmReportMap jmReportMap = new JmReportMap();
                jmReportMap.setId(String.valueOf(SnowflakeIdWorker.generateId()));
                jmReportMap.setName(name);
                jmReportMap.setLabel(label);
                jmReportMap.setData(str3);
                jmReportMap.setDelFlag(CommonConstant.ZERO.toString());
                JsonUtil.m1212a(JSONObject.toJSONString(jmReportMap), str2, name + ".json");
                return jmReportMap;
            } catch (HttpClientErrorException e) {
                return this.jimuReportMapDao.queryMapByCode(name, delFlag);
            }
        }
        return (JmReportMap) JSONObject.parseObject(m1213a).toJavaObject(JmReportMap.class);
    }
}
