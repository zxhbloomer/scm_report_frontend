package org.jeecg.modules.jmreport.desreport.service.p023a;

import java.sql.Connection;
import java.sql.SQLException;
import javax.sql.DataSource;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDataSourceDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportAsyncService;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceUtils;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/* compiled from: JimuReportAsyncServiceImpl.java */
@Service("jimuReportAsyncService")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/a.class */
public class JimuReportAsyncServiceImpl implements IJimuReportAsyncService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuReportAsyncServiceImpl.class);

    @Autowired
    private JimuReportDataSourceDao dataSourceDao;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJimuReportAsyncService
    @Async("jmReportTaskExecutor")
    public void testConnect(JdbcTemplate jdbcTemplate, String id) {
        JmReportDataSource jmReportDataSource;
        Connection connection = null;
        boolean z = false;
        if (jdbcTemplate != null) {
            DataSource dataSource = jdbcTemplate.getDataSource();
            try {
                if (dataSource != null) {
                    try {
                        connection = DataSourceUtils.getConnection(dataSource);
                        if (connection != null) {
                            z = true;
                            try {
                                connection.close();
                            } catch (SQLException e) {
                                e.printStackTrace();
                            }
                        }
                    } catch (Exception e2) {
                        log.warn("多数据源执行sql异常后，测试连接失败!");
                        if (connection != null) {
                            z = true;
                            try {
                                connection.close();
                            } catch (SQLException e3) {
                                e3.printStackTrace();
                            }
                        }
                    }
                }
                if (z || (jmReportDataSource = this.dataSourceDao.get(id)) == null) {
                    return;
                }
                Integer connectTimes = jmReportDataSource.getConnectTimes();
                this.dataSourceDao.updateConnectTimes(id, connectTimes == null ? 1 : Integer.valueOf(connectTimes.intValue() + 1));
                JmreportDataSourceCachePool.m1338b(id);
            } catch (Throwable th) {
                if (connection != null) {
                    try {
                        connection.close();
                    } catch (SQLException e4) {
                        e4.printStackTrace();
                    }
                }
                throw th;
            }
        }
    }
}
