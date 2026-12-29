package org.jeecg.modules.jmreport.desreport.service;

import org.springframework.jdbc.core.JdbcTemplate;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/IJimuReportAsyncService.class */
public interface IJimuReportAsyncService {
    void testConnect(JdbcTemplate jdbcTemplate, String str);
}
