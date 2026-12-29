package org.jeecg.modules.drag.p014vo;

import org.apache.commons.lang.StringUtils;
import org.jeecg.modules.drag.entity.OnlDragDataSource;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.DesUtils;
import org.jeecg.modules.drag.util.Md5Util;
import org.springframework.beans.BeanUtils;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/DynamicDataSourceVo.class */
public class DynamicDataSourceVo {

    /* renamed from: id */
    private String f402id;
    private String dbType;
    private String dbDriver;
    private String dbUrl;
    private String dbName;
    private String dbUsername;
    private String dbPassword;

    public void setId(String id) {
        this.f402id = id;
    }

    public void setDbType(String dbType) {
        this.dbType = dbType;
    }

    public void setDbDriver(String dbDriver) {
        this.dbDriver = dbDriver;
    }

    public void setDbUrl(String dbUrl) {
        this.dbUrl = dbUrl;
    }

    public void setDbName(String dbName) {
        this.dbName = dbName;
    }

    public void setDbUsername(String dbUsername) {
        this.dbUsername = dbUsername;
    }

    public void setDbPassword(String dbPassword) {
        this.dbPassword = dbPassword;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof DynamicDataSourceVo)) {
            return false;
        }
        DynamicDataSourceVo dynamicDataSourceVo = (DynamicDataSourceVo) o;
        if (!dynamicDataSourceVo.canEqual(this)) {
            return false;
        }
        String id = getId();
        String id2 = dynamicDataSourceVo.getId();
        if (id == null) {
            if (id2 != null) {
                return false;
            }
        } else if (!id.equals(id2)) {
            return false;
        }
        String dbType = getDbType();
        String dbType2 = dynamicDataSourceVo.getDbType();
        if (dbType == null) {
            if (dbType2 != null) {
                return false;
            }
        } else if (!dbType.equals(dbType2)) {
            return false;
        }
        String dbDriver = getDbDriver();
        String dbDriver2 = dynamicDataSourceVo.getDbDriver();
        if (dbDriver == null) {
            if (dbDriver2 != null) {
                return false;
            }
        } else if (!dbDriver.equals(dbDriver2)) {
            return false;
        }
        String dbUrl = getDbUrl();
        String dbUrl2 = dynamicDataSourceVo.getDbUrl();
        if (dbUrl == null) {
            if (dbUrl2 != null) {
                return false;
            }
        } else if (!dbUrl.equals(dbUrl2)) {
            return false;
        }
        String dbName = getDbName();
        String dbName2 = dynamicDataSourceVo.getDbName();
        if (dbName == null) {
            if (dbName2 != null) {
                return false;
            }
        } else if (!dbName.equals(dbName2)) {
            return false;
        }
        String dbUsername = getDbUsername();
        String dbUsername2 = dynamicDataSourceVo.getDbUsername();
        if (dbUsername == null) {
            if (dbUsername2 != null) {
                return false;
            }
        } else if (!dbUsername.equals(dbUsername2)) {
            return false;
        }
        String dbPassword = getDbPassword();
        String dbPassword2 = dynamicDataSourceVo.getDbPassword();
        return dbPassword == null ? dbPassword2 == null : dbPassword.equals(dbPassword2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof DynamicDataSourceVo;
    }

    public int hashCode() {
        String id = getId();
        int hashCode = (1 * 59) + (id == null ? 43 : id.hashCode());
        String dbType = getDbType();
        int hashCode2 = (hashCode * 59) + (dbType == null ? 43 : dbType.hashCode());
        String dbDriver = getDbDriver();
        int hashCode3 = (hashCode2 * 59) + (dbDriver == null ? 43 : dbDriver.hashCode());
        String dbUrl = getDbUrl();
        int hashCode4 = (hashCode3 * 59) + (dbUrl == null ? 43 : dbUrl.hashCode());
        String dbName = getDbName();
        int hashCode5 = (hashCode4 * 59) + (dbName == null ? 43 : dbName.hashCode());
        String dbUsername = getDbUsername();
        int hashCode6 = (hashCode5 * 59) + (dbUsername == null ? 43 : dbUsername.hashCode());
        String dbPassword = getDbPassword();
        return (hashCode6 * 59) + (dbPassword == null ? 43 : dbPassword.hashCode());
    }

    public DynamicDataSourceVo() {
    }

    public DynamicDataSourceVo(OnlDragDataSource dbSource) {
        if (dbSource != null) {
            String dbPassword = dbSource.getDbPassword();
            if (StringUtils.isNotBlank(dbPassword) && dbPassword.startsWith(OnlDragConstant.JIMU_REPORT)) {
                dbSource.setDbPassword(DesUtils.m375d(dbSource.getDbPassword().replace(OnlDragConstant.JIMU_REPORT, OnlDragConstant.f114v)));
            }
            BeanUtils.copyProperties(dbSource, this);
        }
    }

    public String getId() {
        return this.f402id;
    }

    public String getDbType() {
        return this.dbType;
    }

    public String getDbDriver() {
        return this.dbDriver;
    }

    public String getDbUrl() {
        return this.dbUrl;
    }

    public String getDbName() {
        return this.dbName;
    }

    public String getDbUsername() {
        return this.dbUsername;
    }

    public String getDbPassword() {
        return this.dbPassword;
    }

    public String toString() {
        return Md5Util.m430a(getDbUsername() + getDbType() + getDbDriver() + getDbUrl() + getDbPassword(), "utf-8");
    }
}
