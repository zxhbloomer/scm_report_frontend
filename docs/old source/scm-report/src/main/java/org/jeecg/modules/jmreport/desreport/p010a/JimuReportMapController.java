package org.jeecg.modules.jmreport.desreport.p010a;

import java.util.Date;
import jakarta.servlet.http.HttpServletRequest;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.entity.JmReportMap;
import org.jeecg.modules.jmreport.desreport.service.IJmReportMapService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: JimuReportMapController.java */
@RequestMapping({"/jmreport/map"})
@RestController("jimuReportMapController")
/* renamed from: org.jeecg.modules.jmreport.desreport.a.g */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/a/g.class */
public class JimuReportMapController {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportMapController.class);

    @Autowired
    private IJmReportMapService jmReportMapService;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @GetMapping({"/mapList"})
    /* renamed from: a */
    public Result<?> listMaps(HttpServletRequest httpServletRequest, @RequestParam(name = "label", required = false) String str, @RequestParam(name = "name", required = false) String str2, @RequestParam(name = "current", defaultValue = "1") Integer num, @RequestParam(name = "size", defaultValue = "10") Integer num2) {
        this.jimuTokenClient.getUsername(httpServletRequest);
        JmReportMap jmReportMap = new JmReportMap();
        jmReportMap.setDelFlag(CommonConstant.ZERO.toString());
        if (OkConvertUtils.isNotEmpty(str)) {
            jmReportMap.setLabel(str);
        }
        if (OkConvertUtils.isNotEmpty(str2)) {
            jmReportMap.setName(str2);
        }
        return Result.OK(this.jmReportMapService.queryPageList(jmReportMap, num, num2));
    }

    @PostMapping({"/addMapData"})
    /* renamed from: a */
    public Result<?> addMap(HttpServletRequest httpServletRequest, @RequestBody JmReportMap jmReportMap) {
        try {
            String username = this.jimuTokenClient.getUsername(httpServletRequest);
            jmReportMap.setDelFlag(CommonConstant.ZERO.toString());
            jmReportMap.setCreateBy(username);
            jmReportMap.setCreateTime(new Date());
            jmReportMap.setUpdateTime(new Date());
            this.jmReportMapService.saveMapSource(jmReportMap);
            return Result.OK("添加成功！", true);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(403, "操作失败");
        }
    }

    @PostMapping({"/delMapSource"})
    /* renamed from: b */
    public Result<?> deleteMap(HttpServletRequest httpServletRequest, @RequestBody JmReportMap jmReportMap) {
        this.jmReportMapService.removeById(jmReportMap.getId());
        return Result.OK("删除成功！", true);
    }

    @PostMapping({"/queryMapByCode"})
    /* renamed from: c */
    public Result<?> getMapByCode(HttpServletRequest httpServletRequest, @RequestBody JmReportMap jmReportMap) {
        return Result.OK(this.jmReportMapService.queryMapByCode(jmReportMap.getName(), CommonConstant.ZERO.toString(), jmReportMap.getMapType(), jmReportMap.getLabel()));
    }
}
