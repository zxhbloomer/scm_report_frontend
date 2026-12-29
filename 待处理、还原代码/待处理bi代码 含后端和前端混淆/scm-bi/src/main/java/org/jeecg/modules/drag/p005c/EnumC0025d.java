package org.jeecg.modules.drag.p005c;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/* compiled from: DragInterceptUrlsEnum.java */
/* renamed from: org.jeecg.modules.drag.c.d */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/c/d.class */
public enum EnumC0025d {
    ADD_DATASOURCE_URL("/drag/onlDragDataSource/add", "新建数据源"),
    ADD_DATASET_URL("/drag/onlDragDatasetHead/add", "新建数据集"),
    ADD_DRAG_URL("/drag/page/add", "新建仪表盘"),
    SAVE_DRAG_URL("/drag/page/edit", "保存仪表盘"),
    COPY_DRAG_URL("/drag/page/copyPage", "复制仪表盘");


    /* renamed from: f */
    private String f278f;

    /* renamed from: g */
    private String f279g;

    public String getUrl() {
        return this.f278f;
    }

    public void setUrl(String url) {
        this.f278f = url;
    }

    public String getTitle() {
        return this.f279g;
    }

    public void setTitle(String title) {
        this.f279g = title;
    }

    EnumC0025d(String str, String str2) {
        this.f278f = str;
        this.f279g = str2;
    }

    /* renamed from: b */
    public static List<String> m145b() {
        return (List) Arrays.stream(values()).map((v0) -> {
            return v0.getUrl();
        }).collect(Collectors.toList());
    }
}
