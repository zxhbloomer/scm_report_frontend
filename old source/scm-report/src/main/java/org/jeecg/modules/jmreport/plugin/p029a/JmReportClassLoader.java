package org.jeecg.modules.jmreport.plugin.p029a;

import org.jeecg.modules.jmreport.plugin.utils.JmPackDecUtils;

/* compiled from: JmReportClassLoader.java */
/* renamed from: org.jeecg.modules.jmreport.plugin.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/plugin/a/a.class */
public class JmReportClassLoader extends ClassLoader {
    public JmReportClassLoader() {
        super(JmReportClassLoader.class.getClassLoader());
    }

    @Override // java.lang.ClassLoader
    protected Class<?> findClass(String className) throws ClassNotFoundException {
        if (className == null || !className.contains("@!@")) {
            return null;
        }
        String[] split = className.split("@!@");
//        String str = new String(Base64.decodeBase64("b3JnLmplZWNnLm1vZHVsZXMuam1yZXBvcnQu")) + new String(Base64.decodeBase64(split[0]));
        String str = "org.jeecg.modules.jmreport." + split[0];
        Class<?> findLoadedClass = findLoadedClass(str);
        if (findLoadedClass != null) {
            return findLoadedClass;
        }
//        byte[] m1497a = C0147a.m1497a(new String(Base64.decodeBase64(split[1])), C0147a.m1498b(new String(Base64.decodeBase64("am1yZXBvcnQuZGVzcmVwb3J0LmNsc3BzX3BlbQ=="))));
        byte[] m1497a = JmPackDecUtils.decryptTemplate(split[1], JmPackDecUtils.loadResourceAsBytes("jmreport.desreport.clsps_pem"));
        if (m1497a == null || m1497a.length == 0) {
            throw new ClassNotFoundException();
        }
        return defineClass(str, m1497a, 0, m1497a.length);
    }
}
