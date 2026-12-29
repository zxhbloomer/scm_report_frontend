package org.jeecg.modules.drag.p004b;

import java.io.IOException;
import org.apache.commons.io.IOUtils;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.jmreport.common.annotation.JimuNoLoginRequired;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: OnlDragMockController.java */
@RequestMapping({"/drag/mock"})
@RestController("onlDragMockController")
/* renamed from: org.jeecg.modules.drag.b.i */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/i.class */
public class OnlDragMockController {

    /* renamed from: a */
    private static final Logger f225a = LoggerFactory.getLogger(OnlDragMockController.class);

    /* renamed from: b */
    private final String f226b = "classpath:org/jeecg/modules/drag/config/json";

    @RequestMapping(value = {"/json/{filename}"}, method = {RequestMethod.GET})
    @JimuNoLoginRequired
    /* renamed from: a */
    public String m104a(@PathVariable("filename") String str) {
        return m105b("classpath:org/jeecg/modules/drag/config/json/" + str + ".json");
    }

    /* renamed from: b */
    private String m105b(String str) {
        String str2 = OnlDragConstant.f114v;
        try {
            str2 = IOUtils.toString(getClass().getClassLoader().getResourceAsStream(str.replace("classpath:", OnlDragConstant.f114v)), "UTF-8");
        } catch (IOException e) {
            f225a.error(e.getMessage(), e);
        }
        return str2;
    }
}
