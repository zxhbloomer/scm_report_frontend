package org.jeecg.modules.jmreport.desreport.service.p023a;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import javax.sql.DataSource;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.dao.JimuReportDataSourceDao;
import org.jeecg.modules.jmreport.desreport.entity.JmReportDataSource;
import org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService;
import org.jeecg.modules.jmreport.dyndb.JmreportDataSourceCachePool;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.jeecg.modules.jmreport.dyndb.util.LocalCache;
import org.jeecgframework.minidao.util.SnowflakeIdWorker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: JmReportDbSourceServiceImpl.java */
@Service("jmReportDbSourceServiceImpl")
/* renamed from: org.jeecg.modules.jmreport.desreport.service.a.l */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/service/a/l.class */
public class JmReportDbSourceServiceImpl implements IJmReportDbSourceService {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JmReportDbSourceServiceImpl.class);

    @Autowired
    private JimuReportDataSourceDao dataSourceDao;

    @Autowired
    private JmReportBaseConfig jmBaseConfig;

    @Autowired
    private JmReportTokenClient jimuTokenClient;

    @Autowired
    private LocalCache localCache;

    @Autowired
    private DataSource dataSource;

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public JmReportDataSource selectById(String id) {
        return this.dataSourceDao.get(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public Integer excelQueryCode(String dbKey) {
        return this.dataSourceDao.excelQueryId(dbKey);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public List<JmReportDataSource> querySourceList(String createBy, String tenantId) {
        return this.dataSourceDao.selectListByUser(createBy, tenantId, JmConst.DATA_SOURCE_DB_TYPE_FILES);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public boolean isNoSql(String dbKey) throws Exception {
        return isHave(JmConst.NO_SQL, getByDbKey(dbKey).getDbType());
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public boolean isFileDataSource(String dbKey) throws Exception {
        return JmConst.DATA_SOURCE_DB_TYPE_FILES.equals(getByDbKey(dbKey).getDbType());
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public boolean isHave(String[] strs, String dbType) {
        for (String str : strs) {
            if (OkConvertUtils.isNotEmpty(dbType) && dbType.contains(str)) {
                return true;
            }
        }
        return false;
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public JmreportDynamicDataSourceVo getByDbKey(String dbKey) throws Exception {
        return new JmreportDynamicDataSourceVo(this.dataSourceDao.get(dbKey));
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public JmReportDataSource getById(String dbSourceId) {
        return this.dataSourceDao.get(dbSourceId);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public void saveOrUpdate(JmReportDataSource sysDataSource) {
        if (OkConvertUtils.isNotEmpty(sysDataSource.getId())) {
            this.dataSourceDao.update(sysDataSource);
            return;
        }
        sysDataSource.setId(String.valueOf(SnowflakeIdWorker.generateId()));
        sysDataSource.setType(JmConst.DB_SOURCE_TYPE_REPORT);
        this.dataSourceDao.insert(sysDataSource);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public void removeById(String id) {
        this.dataSourceDao.deleteById(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public void updateConnectTimes(String id, Integer connectTimes) {
        this.dataSourceDao.updateConnectTimes(id, connectTimes);
        JmreportDataSourceCachePool.m1338b(id);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public String getDbKey(String dbKey, String username) {
        return this.dataSourceDao.getDbKey(dbKey, username);
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public synchronized void verifyConnectNumber() {
        if (this.jmBaseConfig.getFirewall() != null ? this.jmBaseConfig.getFirewall().getDataSourceSafe().booleanValue() : false) {
            String str = JmConst.STRING_EMPTY;
            Object obj = null;
            if (JmConst.SAAS_MODE_CREATED.equals(this.jmBaseConfig.getSaasMode())) {
                str = CommonConstant.DATASOURCE_TEST + this.jimuTokenClient.getUsername();
                obj = this.localCache.m1389a(str);
            } else if (JmConst.SAAS_MODE_TENANT.equals(this.jmBaseConfig.getSaasMode())) {
                str = CommonConstant.DATASOURCE_TEST + this.jimuTokenClient.getTenantId();
                obj = this.localCache.m1389a(str);
            }
            if (null != obj && Integer.parseInt(obj.toString()) >= 5) {
                throw new JimuReportException("一天内测试连接次数超过5次，禁止测试连接");
            }
            if (null == obj) {
                this.localCache.m1388a(str, 1, DateUtils.MILLISECONDS_IN_A_DAY);
            } else {
                this.localCache.m1388a(str, Integer.valueOf(Integer.parseInt(obj.toString()) + 1), DateUtils.MILLISECONDS_IN_A_DAY);
            }
        }
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public Integer getCount() {
        return this.dataSourceDao.getCount();
    }

    @Override // org.jeecg.modules.jmreport.desreport.service.IJmReportDbSourceService
    public int getTableNum() throws SQLException {
        List<Map<String, Object>> allTable;
        int i = 0;
        Connection connection = this.dataSource.getConnection();
        try {
            try {
                String m1410f = JmreportSqlUtils.m1410f(connection.getMetaData().getURL());
                if (OkConvertUtils.isNotEmpty(m1410f) && (allTable = this.dataSourceDao.getAllTable(m1410f)) != null && allTable.size() > 0) {
                    i = allTable.size();
                }
            } catch (Exception e) {
                log.error(e.getMessage(), e);
                connection.close();
            }
            return i;
        } finally {
            connection.close();
        }
    }
}
