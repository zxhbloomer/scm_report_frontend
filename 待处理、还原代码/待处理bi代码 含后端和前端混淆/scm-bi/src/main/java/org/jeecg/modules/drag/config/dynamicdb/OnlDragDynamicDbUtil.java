package org.jeecg.modules.drag.config.dynamicdb;

import com.zaxxer.hikari.HikariDataSource;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import javax.sql.DataSource;
import org.jeecg.modules.drag.dao.OnlDragDataSourceDao;
import org.jeecg.modules.drag.exception.DbConnectErrorException;
import org.jeecg.modules.drag.exception.DbConnectMoreErrorException;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.DynamicDataSourceVo;
import org.jeecg.modules.drag.util.DragRedisUtil;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.SqlInjectionUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/* compiled from: OnlDragDynamicDbUtil.java */
@Component("OnlDragDynamicDbUtil")
/* renamed from: org.jeecg.modules.drag.config.dynamicdb.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/dynamicdb/b.class */
public class OnlDragDynamicDbUtil {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(OnlDragDynamicDbUtil.class);

    @Autowired
    private OnlDragDataSourceConfig onlDragDataSourceConfig;

    @Autowired
    private OnlDragDataSourceDao onlDragDataSourceDao;

    @Autowired
    private DragRedisUtil redisUtil;

    /* renamed from: a */
    private HikariDataSource createHikariDataSource(DynamicDataSourceVo dynamicDataSourceVo) {
        HikariDataSource hikariDataSource = new HikariDataSource();
        String dbDriver = dynamicDataSourceVo.getDbDriver();
        String dbUrl = dynamicDataSourceVo.getDbUrl();
        String dbUsername = dynamicDataSourceVo.getDbUsername();
        String dbPassword = dynamicDataSourceVo.getDbPassword();
        hikariDataSource.setDriverClassName(dbDriver);
        hikariDataSource.setJdbcUrl(dbUrl);
        hikariDataSource.setUsername(dbUsername);
        hikariDataSource.setPassword(dbPassword);
        hikariDataSource.setAutoCommit(this.onlDragDataSourceConfig.getAutoCommit().booleanValue());
        hikariDataSource.setMaximumPoolSize(this.onlDragDataSourceConfig.getMaximumPoolSize().intValue());
        hikariDataSource.setMinimumIdle(this.onlDragDataSourceConfig.getMinimumIdle().intValue());
        hikariDataSource.setConnectionTimeout(this.onlDragDataSourceConfig.getConnectionTimeout().intValue());
        hikariDataSource.setIdleTimeout(this.onlDragDataSourceConfig.getIdleTimeout().intValue());
        hikariDataSource.setMaxLifetime(this.onlDragDataSourceConfig.getMaxLifetime().intValue());
        hikariDataSource.setPoolName(this.onlDragDataSourceConfig.getPoolName());
        log.debug("******************************************");
        log.debug("*                                        *");
        log.debug("*====【" + dynamicDataSourceVo.getDbName() + "】=====Hikari连接池已启用 ====*");
        log.debug("*                                        *");
        log.debug("******************************************");
        return hikariDataSource;
    }

    /* renamed from: a */
    public DataSource getDataSource(String str) {
        DataSource m164a = OnlDragDataSourceCachePool.getDataSourceById(str);
        if (m164a != null) {
            return m164a;
        }
        try {
            DynamicDataSourceVo dynamicDataSourceVo = new DynamicDataSourceVo(this.onlDragDataSourceDao.get(str));
            log.debug("------获取多数据源配置，BigscreenDynamicDataSourceVo：--------------" + dynamicDataSourceVo);
            if (dynamicDataSourceVo == null) {
                log.debug("------动态数据源连接不存在，dbId：--------------" + str);
                throw new DbConnectErrorException("动态数据源连接不存在，dbId：" + str);
            }
            HikariDataSource m167a = createHikariDataSource(dynamicDataSourceVo);
            log.debug("------获取数据源，dataSource：--------------" + m167a);
            if (m167a == null) {
                throw new DbConnectErrorException("动态数据源连接失败，dbId：" + str);
            }
            log.debug("--------getDbSourceByDbId------------------创建DB数据库连接-------------------");
            OnlDragDataSourceCachePool.addDataSource(str, m167a);
            return m167a;
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
            throw e;
        }
    }

    /* renamed from: b */
    private void closeDataSource(String str) {
        DataSource m168a = getDataSource(str);
        if (m168a != null) {
            try {
                if (!m168a.getConnection().isClosed()) {
                    m168a.getConnection().commit();
                    m168a.getConnection().close();
                    m168a.getConnection().close();
                }
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }

    /* renamed from: c */
    private JdbcTemplate getJdbcTemplate(String str) {
        String format = String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, str);
        if (this.redisUtil.hasKey(format)) {
            int m445a = OkConvertUtils.parseObjectToIntOrDefault(this.redisUtil.getValue(format), 0);
            log.warn("------数据源已连接错误次数connectTimes：{}--------------", Integer.valueOf(m445a));
            if (m445a > 3) {
                log.error("------数据源已连接错误3次以上,请检查,dbId:--------------" + str);
                throw new DbConnectMoreErrorException("数据源已连接错误3次以上,请检查,dbId:" + str);
            }
        }
        DataSource m168a = getDataSource(str);
        if (m168a == null) {
            throw new DbConnectErrorException("数据源配置错误，请检查连接！");
        }
        JdbcTemplate jdbcTemplate = new JdbcTemplate(m168a);
        jdbcTemplate.setQueryTimeout(10);
        return jdbcTemplate;
    }

    /* renamed from: a */
    public List<Map<String, Object>> queryForList(String str, String str2, Object... objArr) {
        List<Map<String, Object>> queryForList;
        SqlInjectionUtil.m516b(str2);
        log.debug("拖拽sql查询 BigscreenDynamicDbUtil.findList：dbId=>\r\n" + str);
        try {
            JdbcTemplate m170c = getJdbcTemplate(str);
            log.debug("------拖拽queryForList将要执行的sql-----:" + str2);
            if (OkConvertUtils.isEmptyObject(objArr)) {
                queryForList = m170c.queryForList(str2);
            } else {
                queryForList = m170c.queryForList(str2, objArr);
            }
            String format = String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, str);
            if (this.redisUtil.hasKey(format)) {
                this.redisUtil.deleteKeys(format);
            }
            return queryForList;
        } catch (Exception e) {
            log.debug("拖拽sql:findList：exception=>\r\n" + e.getMessage());
            if ((e instanceof DbConnectErrorException) || (e instanceof CannotGetJdbcConnectionException)) {
                log.debug("拖拽sql:连接异常，小于三次，增加连接次数");
                String format2 = String.format(OnlDragConstant.DRAG_ERROR_DBCONN_S, str);
                if (this.redisUtil.hasKey(format2)) {
                    this.redisUtil.incrementValue(format2, 1L);
                } else {
                    this.redisUtil.setValue(format2, (Object) 1);
                }
                OnlDragDataSourceCachePool.removeDataSource(str);
            } else if (e instanceof DbConnectMoreErrorException) {
                log.debug("拖拽sql:超过三次异常");
                throw e;
            }
            throw e;
        }
    }

    /* renamed from: a */
    public Object queryForObject(String str, String str2, Map<String, Object>... mapArr) {
        SqlInjectionUtil.m516b(str2);
        List<Map<String, Object>> m171a = queryForList(str, str2, (Object[]) mapArr);
        if (OkConvertUtils.isEmptyObject(m171a)) {
            log.error("Except one, but not find actually");
        }
        if (m171a.size() > 1) {
            log.error("Except one, but more than one actually");
        }
        return m171a.get(0);
    }
}
