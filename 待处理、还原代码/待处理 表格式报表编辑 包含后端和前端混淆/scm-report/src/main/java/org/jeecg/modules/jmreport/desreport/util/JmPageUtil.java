package org.jeecg.modules.jmreport.desreport.util;

import org.jeecg.modules.jmreport.desreport.model.JmPage;
import org.jeecgframework.minidao.pojo.MiniDaoPage;

/* compiled from: JmPageUtil.java */
/* renamed from: org.jeecg.modules.jmreport.desreport.util.g */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/g.class */
public class JmPageUtil {
    /* renamed from: a */
    public static JmPage<?> convertToJmPage(MiniDaoPage<?> miniDaoPage) {
        JmPage<?> jmPage = new JmPage<>();
        jmPage.setPageNo(miniDaoPage.getPage());
        jmPage.setPageSize(miniDaoPage.getRows());
        jmPage.setPages(miniDaoPage.getPages());
        jmPage.setRecords(miniDaoPage.getResults());
        jmPage.setTotal(miniDaoPage.getTotal());
        return jmPage;
    }
}
