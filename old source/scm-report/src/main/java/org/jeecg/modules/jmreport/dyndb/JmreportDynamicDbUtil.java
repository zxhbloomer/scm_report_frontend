package org.jeecg.modules.jmreport.dyndb;

import com.alibaba.druid.pool.DruidDataSource;
import com.alibaba.fastjson2.JSON;
import com.zaxxer.hikari.HikariDataSource;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import javax.sql.DataSource;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuDbConnectException;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.ReflectHelper;
import org.jeecg.modules.jmreport.common.util.DateUtils;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.common.util.SqlInjectionUtil;
import org.jeecg.modules.jmreport.config.JimuReportHikariDataSourceConfig;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportAsyncService;
import org.jeecg.modules.jmreport.dyndb.p024vo.JmreportDynamicDataSourceVo;
import org.jeecg.modules.jmreport.dyndb.util.JmreportFreemarkerParseFactory;
import org.jeecg.modules.jmreport.dyndb.util.JmreportSqlUtils;
import org.jeecgframework.minidao.util.MiniDaoUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.CallableStatementCallback;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceUtils;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Component;

/* compiled from: JmreportDynamicDbUtil.java */
@Component("JmreportDynamicDbUtil")
/* renamed from: org.jeecg.modules.jmreport.dyndb.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/a.class */
public class JmreportDynamicDbUtil {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JmreportDynamicDbUtil.class);

    @Autowired
    private JimuReportHikariDataSourceConfig hikariDataSourceConfig;

    @Autowired
    private IJimuReportAsyncService jimuReportAsyncService;

    @Deprecated
    /* renamed from: a */
    private DruidDataSource m1339a(JmreportDynamicDataSourceVo jmreportDynamicDataSourceVo) {
        DruidDataSource druidDataSource = new DruidDataSource();
        String dbDriver = jmreportDynamicDataSourceVo.getDbDriver();
        String dbUrl = jmreportDynamicDataSourceVo.getDbUrl();
        String dbUsername = jmreportDynamicDataSourceVo.getDbUsername();
        String dbPassword = jmreportDynamicDataSourceVo.getDbPassword();
        druidDataSource.setDriverClassName(dbDriver);
        druidDataSource.setUrl(JmreportSqlUtils.m1412h(dbUrl));
        druidDataSource.setTestWhileIdle(true);
        druidDataSource.setTestOnBorrow(false);
        druidDataSource.setTestOnReturn(false);
        druidDataSource.setBreakAfterAcquireFailure(true);
        druidDataSource.setLoginTimeout(OkConvertUtils.getInt(Integer.valueOf(this.hikariDataSourceConfig.getConnectionTimeout().intValue() / JmConst.NUMBER_1000), 60));
        druidDataSource.setConnectionErrorRetryAttempts(0);
        druidDataSource.setUsername(dbUsername);
        druidDataSource.setMaxWait(DateUtils.MILLISECONDS_IN_A_MINUTE);
        druidDataSource.setPassword(dbPassword);
        return druidDataSource;
    }

    /* renamed from: b */
    private HikariDataSource m1340b(JmreportDynamicDataSourceVo jmreportDynamicDataSourceVo) {
        HikariDataSource hikariDataSource = new HikariDataSource();
        String dbDriver = jmreportDynamicDataSourceVo.getDbDriver();
        String dbUrl = jmreportDynamicDataSourceVo.getDbUrl();
        String dbUsername = jmreportDynamicDataSourceVo.getDbUsername();
        String dbPassword = jmreportDynamicDataSourceVo.getDbPassword();
        hikariDataSource.setDriverClassName(dbDriver);
        hikariDataSource.setJdbcUrl(JmreportSqlUtils.m1412h(dbUrl));
        hikariDataSource.setUsername(dbUsername);
        hikariDataSource.setPassword(dbPassword);
        hikariDataSource.setAutoCommit(this.hikariDataSourceConfig.getAutoCommit().booleanValue());
        hikariDataSource.setMaximumPoolSize(this.hikariDataSourceConfig.getMaximumPoolSize().intValue());
        hikariDataSource.setMinimumIdle(this.hikariDataSourceConfig.getMinimumIdle().intValue());
        hikariDataSource.setConnectionTimeout(this.hikariDataSourceConfig.getConnectionTimeout().intValue());
        hikariDataSource.setIdleTimeout(this.hikariDataSourceConfig.getIdleTimeout().intValue());
        hikariDataSource.setMaxLifetime(this.hikariDataSourceConfig.getMaxLifetime().intValue());
        hikariDataSource.setPoolName(this.hikariDataSourceConfig.getPoolName());
        hikariDataSource.setConnectionTestQuery(this.hikariDataSourceConfig.getConnectionTestQuery());
        return hikariDataSource;
    }

    /* renamed from: a */
    public DataSource m1341a(String str) {
        DataSource m1336a = JmreportDataSourceCachePool.m1336a(str);
        if (m1336a != null) {
            return m1336a;
        }
        try {
            JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(str);
            if (cacheDynamicDataSourceModel == null) {
                throw new JimuDbConnectException("动态数据源连接不存在，dbKey：" + str);
            }
            if (cacheDynamicDataSourceModel.getConnectTimes().intValue() > 5) {
                throw new JimuDbConnectException("数据源已连接错误5次以上,请检查,dbKey:" + str);
            }
            HikariDataSource m1340b = m1340b(cacheDynamicDataSourceModel);
            if (m1340b != null) {
                JmreportDataSourceCachePool.m1337a(str, m1340b);
                return m1340b;
            }
            throw new JimuDbConnectException("动态数据源连接失败，dbKey：" + str);
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
            return m1336a;
        }
    }

    /* renamed from: c */
    private void m1342c(String str) {
        DataSource m1341a = m1341a(str);
        if (m1341a != null) {
            try {
                if (!m1341a.getConnection().isClosed()) {
                    m1341a.getConnection().commit();
                    m1341a.getConnection().close();
                    m1341a.getConnection().close();
                }
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }

    /* renamed from: d */
    private JdbcTemplate m1343d(String str) {
        DataSource m1341a = m1341a(str);
        if (m1341a == null) {
            throw new JimuDbConnectException("数据源配置错误，请检查连接！");
        }
        JdbcTemplate jdbcTemplate = new JdbcTemplate(m1341a);
        jdbcTemplate.setQueryTimeout(OkConvertUtils.getInt(Integer.valueOf(this.hikariDataSourceConfig.getConnectionTimeout().intValue() / JmConst.NUMBER_1000), 60));
        return jdbcTemplate;
    }

    /* renamed from: a */
    private int m1344a(String str, String str2, Object... objArr) {
        int update;
        try {
            JdbcTemplate m1343d = m1343d(str);
            if (OkConvertUtils.isEmpty(objArr)) {
                update = m1343d.update(str2);
            } else {
                update = m1343d.update(str2, objArr);
            }
            return update;
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(null, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: a */
    public int m1345a(String str, String str2, HashMap<String, Object> hashMap) {
        JdbcTemplate jdbcTemplate = null;
        try {
            jdbcTemplate = m1343d(str);
            return new NamedParameterJdbcTemplate(jdbcTemplate.getDataSource()).update(JmreportFreemarkerParseFactory.m1401a(str2, hashMap), hashMap);
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(jdbcTemplate, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: a */
    public int m1346a(String str, String str2, HashMap<String, Object> hashMap, String str3) {
        try {
            JdbcTemplate m1343d = m1343d(str);
            String m1401a = JmreportFreemarkerParseFactory.m1401a(str2, hashMap);
            NamedParameterJdbcTemplate namedParameterJdbcTemplate = new NamedParameterJdbcTemplate(m1343d.getDataSource());
            GeneratedKeyHolder generatedKeyHolder = new GeneratedKeyHolder();
            int update = namedParameterJdbcTemplate.update(m1401a, new MapSqlParameterSource(hashMap), generatedKeyHolder, new String[]{str3});
            if (update > 0 && !hashMap.containsKey(str3)) {
                Map keys = generatedKeyHolder.getKeys();
                if (null == keys) {
                    throw new JimuReportException("获取自增主键值失败");
                }
                Object obj = keys.get(str3);
                if (obj == null) {
                    obj = keys.get("GENERATED_KEY");
                    if (obj == null) {
                        throw new JimuReportException("获取自增主键值失败");
                    }
                }
                hashMap.put(str3, obj);
            }
            return update;
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(null, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: a */
    public Object m1347a(String str, String str2, Map<String, Object> map) {
        SqlInjectionUtil.specialFilterContentForOnlineReport(str2);
        List<Map<String, Object>> m1351b = m1351b(str, str2, map);
        if (OkConvertUtils.isEmpty(m1351b)) {
            log.error("Except one, but not find actually");
        }
        if (m1351b.size() > 1) {
            log.error("Except one, but more than one actually");
        }
        return m1351b.get(0);
    }

    /* renamed from: b */
    private Object m1348b(String str, String str2, HashMap<String, Object> hashMap) {
        List<Map<String, Object>> m1352c = m1352c(str, str2, hashMap);
        if (OkConvertUtils.isEmpty(m1352c)) {
            log.error("Except one, but not find actually");
        }
        if (m1352c.size() > 1) {
            log.error("Except one, but more than one actually");
        }
        return m1352c.get(0);
    }

    /* renamed from: a */
    private <T> Object m1349a(String str, String str2, Class<T> cls, Map<String, Object> map) {
        return ReflectHelper.createAndSetFields((Class) cls, (Map<String, Object>) m1347a(str, str2, map));
    }

    /* renamed from: a */
    private <T> Object m1350a(String str, String str2, Class<T> cls, HashMap<String, Object> hashMap) {
        return ReflectHelper.createAndSetFields((Class) cls, (Map<String, Object>) m1348b(str, str2, hashMap));
    }

    /* renamed from: b */
    public List<Map<String, Object>> m1351b(String str, String str2, Map<String, Object> map) {
        List<Map<String, Object>> queryForList;
        SqlInjectionUtil.specialFilterContentForOnlineReport(str2);
        try {
            JdbcTemplate m1343d = m1343d(str);
            if (OkConvertUtils.isEmpty(map)) {
                queryForList = m1343d.queryForList(str2);
            } else {
                queryForList = new NamedParameterJdbcTemplate(m1343d.getDataSource()).queryForList(str2, map);
            }
            return queryForList;
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(null, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: c */
    private List<Map<String, Object>> m1352c(String str, String str2, HashMap<String, Object> hashMap) {
        JdbcTemplate jdbcTemplate = null;
        try {
            jdbcTemplate = m1343d(str);
            return new NamedParameterJdbcTemplate(jdbcTemplate.getDataSource()).queryForList(JmreportFreemarkerParseFactory.m1401a(str2, hashMap), hashMap);
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(jdbcTemplate, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: a */
    public <T> List<T> m1353a(String str, String str2, Class<T> cls, Object... objArr) {
        List<T> queryForList;
        try {
            JdbcTemplate m1343d = m1343d(str);
            if (OkConvertUtils.isEmpty(objArr)) {
                queryForList = m1343d.queryForList(str2, cls);
            } else {
                queryForList = m1343d.queryForList(str2, cls, objArr);
            }
            return queryForList;
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(null, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: b */
    private <T> List<T> m1354b(String str, String str2, Class<T> cls, HashMap<String, Object> hashMap) {
        JdbcTemplate jdbcTemplate = null;
        try {
            jdbcTemplate = m1343d(str);
            return new NamedParameterJdbcTemplate(jdbcTemplate.getDataSource()).queryForList(JmreportFreemarkerParseFactory.m1401a(str2, hashMap), hashMap, cls);
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(jdbcTemplate, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: b */
    private <T> List<T> m1355b(String str, String str2, Class<T> cls, Map<String, Object> map) {
        return ReflectHelper.createListFromMap(m1351b(str, str2, map), cls);
    }

    /* renamed from: c */
    private <T> List<T> m1356c(String str, String str2, Class<T> cls, HashMap<String, Object> hashMap) {
        return ReflectHelper.createListFromMap(m1352c(str, str2, hashMap), cls);
    }

    /* renamed from: c */
    public <T> List<Map<String, Object>> m1357c(final String str, String str2, Map<String, Object> map) {
        SqlInjectionUtil.specialFilterContentForOnlineReport(str2);
        JdbcTemplate jdbcTemplate = null;
        try {
            if (OkConvertUtils.isEmpty(str)) {
                jdbcTemplate = (JdbcTemplate) JimuSpringContextUtils.getApplicationContext().getBean(JdbcTemplate.class);
            } else {
                jdbcTemplate = m1343d(str);
            }
            final JdbcTemplate jdbcTemplate2 = jdbcTemplate;
            Map<String, Object> m1358a = m1358a(str2, map);
            String obj = m1358a.get("sql").toString();
            final Object obj2 = m1358a.get("paramsList");
            return (List) jdbcTemplate.execute(obj, new CallableStatementCallback<List<Map<String, Object>>>() { // from class: org.jeecg.modules.jmreport.dyndb.a.1
                /* renamed from: a, reason: merged with bridge method [inline-methods] */
                public List<Map<String, Object>> doInCallableStatement(CallableStatement callableStatement) throws SQLException, DataAccessException {
                    ArrayList arrayList = new ArrayList();
                    JmreportDynamicDataSourceVo cacheDynamicDataSourceModel = null;
                    try {
                        cacheDynamicDataSourceModel = JmreportDataSourceCachePool.getCacheDynamicDataSourceModel(str);
                    } catch (Exception e) {
                        throw new RuntimeException(e);
                    }
                    String str3 = JmConst.STRING_EMPTY;
                    if (OkConvertUtils.isNotEmpty(str)) {
                        str3 = MiniDaoUtil.getDbType(cacheDynamicDataSourceModel.getDbUrl());
                    } else {
                        Connection connection = null;
                        DataSource dataSource = null;
                        try {
                            dataSource = jdbcTemplate2.getDataSource();
                            if (null != dataSource) {
                                connection = dataSource.getConnection();
                                str3 = connection.getMetaData().getURL();
                            }
                            if (null != connection) {
                                DataSourceUtils.releaseConnection(connection, dataSource);
                            }
                        } catch (Throwable th) {
                            if (null != connection) {
                                DataSourceUtils.releaseConnection(connection, dataSource);
                            }
                            throw th;
                        }
                    }
                    int i = 0;
                    if (OkConvertUtils.isNotEmpty(obj2)) {
                        Iterator it = ((List) JSON.parseObject(JSON.toJSONString(obj2), List.class)).iterator();
                        while (it.hasNext()) {
                            i++;
                            callableStatement.setObject(i, it.next());
                        }
                    }
                    if (str3.toLowerCase().contains("oracle")) {
                        callableStatement.registerOutParameter(i + 1, -10);
                        callableStatement.execute();
                        ResultSet resultSet = (ResultSet) callableStatement.getObject(i + 1);
                        while (resultSet.next()) {
                            LinkedHashMap linkedHashMap = new LinkedHashMap(5);
                            ResultSetMetaData metaData = resultSet.getMetaData();
                            for (int i2 = 1; i2 <= metaData.getColumnCount(); i2++) {
                                linkedHashMap.put(metaData.getColumnLabel(i2), resultSet.getString(metaData.getColumnLabel(i2)));
                            }
                            arrayList.add(linkedHashMap);
                        }
                        return arrayList;
                    }
                    ResultSet executeQuery = callableStatement.executeQuery();
                    while (executeQuery.next()) {
                        LinkedHashMap linkedHashMap2 = new LinkedHashMap(5);
                        ResultSetMetaData metaData2 = executeQuery.getMetaData();
                        for (int i3 = 1; i3 <= metaData2.getColumnCount(); i3++) {
                            linkedHashMap2.put(metaData2.getColumnLabel(i3), executeQuery.getString(metaData2.getColumnLabel(i3)));
                        }
                        arrayList.add(linkedHashMap2);
                    }
                    return arrayList;
                }
            });
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(jdbcTemplate, str);
            log.error(e.getMessage(), e);
            if (e.getMessage().contains(JmConst.BAD_SQL_GRAMMAR)) {
                throw new JimuReportException(1001, "SQL语法错误,请查看后台日志");
            }
            throw new JimuReportException(1001, e.getMessage());
        }
    }

    /* renamed from: a */
    private Map<String, Object> m1358a(String str, Map<String, Object> map) {
        String replace;
        ArrayList arrayList = new ArrayList();
        Matcher matcher = Pattern.compile("\\s*:[0-9a-zA-Z.]*\\s*").matcher(str);
        while (matcher.find()) {
            String trim = matcher.group().trim();
            if (trim.contains(":sqlParamsMap.")) {
                replace = trim.replace(":sqlParamsMap.", JmConst.STRING_EMPTY);
            } else {
                replace = trim.replace(":", JmConst.STRING_EMPTY);
            }
            String str2 = replace;
            List list = (List) map.entrySet().stream().filter(entry -> {
                return str2.equals(entry.getKey());
            }).map((v0) -> {
                return v0.getValue();
            }).collect(Collectors.toList());
            if (OkConvertUtils.isNotEmpty(list)) {
                arrayList.add(list.get(0));
                str = str.replaceFirst(trim, JmConst.API_QUESTION_MARK);
            }
        }
        HashMap hashMap = new HashMap();
        hashMap.put("sql", str);
        hashMap.put("paramsList", arrayList);
        return hashMap;
    }

    /* renamed from: b */
    public String m1359b(String str) {
        DataSource m1341a = m1341a(str);
        if (m1341a == null) {
            throw new JimuDbConnectException("数据源配置错误，请检查连接！");
        }
        Connection connection = null;
        try {
            try {
                connection = m1341a.getConnection();
                String catalog = connection.getCatalog();
                if (null != connection) {
                    try {
                        connection.close();
                    } catch (SQLException e) {
                        throw new RuntimeException(e);
                    }
                }
                return catalog;
            } catch (Throwable th) {
                if (null != connection) {
                    try {
                        connection.close();
                    } catch (SQLException e2) {
                        throw new RuntimeException(e2);
                    }
                }
                throw th;
            }
        } catch (SQLException e3) {
            throw new RuntimeException(e3);
        }
    }

    /* renamed from: d */
    public List<Map<String, Object>> m1360d(String str, String str2, Map<String, Object> map) {
        List<Map<String, Object>> queryForList;
        try {
            JdbcTemplate m1343d = m1343d(str);
            if (OkConvertUtils.isEmpty(map)) {
                queryForList = m1343d.queryForList(str2);
            } else {
                queryForList = new NamedParameterJdbcTemplate(m1343d.getDataSource()).queryForList(str2, map);
            }
            return queryForList;
        } catch (Exception e) {
            this.jimuReportAsyncService.testConnect(null, str);
            log.error(e.getMessage(), e);
            throw e;
        }
    }
}
