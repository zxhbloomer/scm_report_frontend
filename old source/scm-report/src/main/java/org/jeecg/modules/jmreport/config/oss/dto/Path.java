package org.jeecg.modules.jmreport.config.oss.dto;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/config/oss/dto/Path.class */
public class Path {
    private String upload = "/opt/jimu";
    private String webapp = "/opt/webapp";

    public String getUpload() {
        return this.upload;
    }

    public void setUpload(String upload) {
        this.upload = upload;
    }

    public String getWebapp() {
        return this.webapp;
    }

    public void setWebapp(String webapp) {
        this.webapp = webapp;
    }
}
