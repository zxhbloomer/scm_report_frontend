package org.jeecg.modules.drag.config.page;

import java.util.List;
import org.jeecgframework.minidao.pojo.MiniDaoPage;

/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/page/DragPage.class */
public class DragPage<T> {
    private int pageNo;
    private int pageSize;
    private int total;
    private int pages;
    private List<?> records;

    public int getPageSize() {
        return this.pageSize;
    }

    public void setPageSize(int pageSize) {
        this.pageSize = pageSize;
    }

    public int getPageNo() {
        return this.pageNo;
    }

    public void setPageNo(int pageNo) {
        this.pageNo = pageNo;
    }

    public int getTotal() {
        return this.total;
    }

    public int getPages() {
        return this.pages;
    }

    public void setPages(int pages) {
        this.pages = pages;
    }

    public List<?> getRecords() {
        return this.records;
    }

    public void setRecords(List<?> records) {
        this.records = records;
    }

    public void setTotal(int total) {
        this.total = total;
        this.pages = (total / this.pageSize) + (total % this.pageSize > 0 ? 1 : 0);
    }

    public DragPage() {
    }

    public DragPage(MiniDaoPage<T> page) {
        if (page != null) {
            this.pageNo = page.getRows();
            this.pageSize = page.getRows();
            this.pages = page.getPages();
            this.records = page.getResults();
            this.total = page.getTotal();
        }
    }
}
