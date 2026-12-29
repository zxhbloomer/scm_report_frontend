package org.jeecg.modules.drag.service.p011a;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import javax.sql.DataSource;
import org.apache.commons.lang.StringUtils;
import org.jeecg.modules.drag.config.page.DragPage;
import org.jeecg.modules.drag.dao.OnlDragDataSourceDao;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.p014vo.DynamicDataSourceVo;
import org.jeecg.modules.drag.service.IOnlDragDataSourceService;
import org.jeecg.modules.drag.util.DesUtils;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.jeecg.modules.drag.util.p012a.DragSqlUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: OnlDragDataSourceServiceImpl.java */
@Service("onlDragDataSourceServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.c */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/c.class */
public class OnlDragDataSourceServiceImpl implements IOnlDragDataSourceService {

    /* renamed from: a */
    private static final Logger f309a = LoggerFactory.getLogger(OnlDragDataSourceServiceImpl.class);

    @Autowired
    OnlDragDataSourceDao onlDragDataSourceDao;

    @Autowired
    private DataSource dataSource;

    /* renamed from: b */
    private static String f310b;

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public DragPage<OnlDragDataSource> pageList(OnlDragDataSource onlDragDataSource, Integer pageNo, Integer pageSize) {
        return new DragPage<>(this.onlDragDataSourceDao.getAll(onlDragDataSource, pageNo, pageSize));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public void save(OnlDragDataSource onlDragDataSource) {
        onlDragDataSource.setConnectTimes(0);
        onlDragDataSource.setType(OnlDragConstant.DRAG);
        if (StringUtils.isNotBlank(onlDragDataSource.getDbPassword())) {
            onlDragDataSource.setDbPassword(OnlDragConstant.JIMU_REPORT + DesUtils.m374c(onlDragDataSource.getDbPassword()));
        }
        this.onlDragDataSourceDao.insert(onlDragDataSource);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public void updateById(OnlDragDataSource onlDragDataSource) {
        if (StringUtils.isNotBlank(onlDragDataSource.getDbPassword())) {
            onlDragDataSource.setDbPassword(OnlDragConstant.JIMU_REPORT + DesUtils.m374c(onlDragDataSource.getDbPassword()));
        }
        this.onlDragDataSourceDao.update(onlDragDataSource);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public void removeById(String id) {
        this.onlDragDataSourceDao.deleteById(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public void removeByIds(List<String> ids) {
        for (int i = 0; i < ids.size(); i++) {
            this.onlDragDataSourceDao.deleteById(ids.get(i));
        }
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public OnlDragDataSource getById(String id) {
        OnlDragDataSource onlDragDataSource = this.onlDragDataSourceDao.get(id);
        String dbPassword = onlDragDataSource.getDbPassword();
        if (dbPassword.startsWith(OnlDragConstant.JIMU_REPORT)) {
            onlDragDataSource.setDbPassword(DesUtils.m375d(dbPassword.replace(OnlDragConstant.JIMU_REPORT, OnlDragConstant.f114v)));
        }
        return onlDragDataSource;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public List<OnlDragDataSource> getAll(OnlDragDataSource onlDragDataSource) {
        return this.onlDragDataSourceDao.getAll(onlDragDataSource);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public DynamicDataSourceVo getDynamicDbSourceById(String id) {
        return new DynamicDataSourceVo(this.onlDragDataSourceDao.get(id));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public Integer count(OnlDragDataSource onlDragDataSource) {
        return this.onlDragDataSourceDao.count(onlDragDataSource);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public int getTableNum() {
        int i = 0;
        try {
            if (OkConvertUtils.isEmptyObject((Object) f310b)) {
                Connection connection = this.dataSource.getConnection();
                f310b = DragSqlUtils.m290f(connection.getMetaData().getURL());
                connection.close();
            }
            List<Map<String, Object>> allTable = this.onlDragDataSourceDao.getAllTable(f310b);
            if (allTable != null && allTable.size() > 0) {
                i = allTable.size();
            }
        } catch (SQLException e) {
            f309a.error(e.getMessage(), e);
        } catch (Exception e2) {
            f309a.error(e2.getMessage(), e2);
        }
        return i;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragDataSourceService
    public OnlDragDataSource getByReportId(String reportId) {
        return this.onlDragDataSourceDao.getByReportId(reportId);
    }
}
