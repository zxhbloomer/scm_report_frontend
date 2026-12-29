package org.jeecg.modules.jmreport.desreport.model;

import org.jeecg.modules.jmreport.common.constant.JmConst;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/model/FilesDsTable.class */
public class FilesDsTable {
    String name;
    String fileName;

    public void setName(String name) {
        this.name = name;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof FilesDsTable)) {
            return false;
        }
        FilesDsTable filesDsTable = (FilesDsTable) o;
        if (!filesDsTable.canEqual(this)) {
            return false;
        }
        String name = getName();
        String name2 = filesDsTable.getName();
        if (name == null) {
            if (name2 != null) {
                return false;
            }
        } else if (!name.equals(name2)) {
            return false;
        }
        String fileName = getFileName();
        String fileName2 = filesDsTable.getFileName();
        return fileName == null ? fileName2 == null : fileName.equals(fileName2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof FilesDsTable;
    }

    public int hashCode() {
        String name = getName();
        int hashCode = (1 * 59) + (name == null ? 43 : name.hashCode());
        String fileName = getFileName();
        return (hashCode * 59) + (fileName == null ? 43 : fileName.hashCode());
    }

    public String toString() {
        return "FilesDsTable(name=" + getName() + ", fileName=" + getFileName() + JmConst.RIGHT_BRACKET;
    }

    public String getName() {
        return this.name;
    }

    public String getFileName() {
        return this.fileName;
    }
}
