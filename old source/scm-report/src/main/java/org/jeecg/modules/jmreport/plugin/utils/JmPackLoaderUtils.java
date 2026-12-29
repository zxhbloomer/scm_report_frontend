package org.jeecg.modules.jmreport.plugin.utils;

import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.plugin.p029a.JmReportClassLoader;

/* compiled from: JmPackLoaderUtils.java */
/* renamed from: org.jeecg.modules.jmreport.plugin.utils.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/plugin/utils/c.class */
public class JmPackLoaderUtils {

    /* renamed from: b */
    private final ClassLoader classLoader = new JmReportClassLoader();

    /* renamed from: a */
    private static final Log log = LogFactory.getLog(JmPackLoaderUtils.class);

    /* renamed from: c */
    private static final JmPackLoaderUtils instance = new JmPackLoaderUtils();

    private JmPackLoaderUtils() {
    }

    public static JmPackLoaderUtils getInstance() {
        return instance;
    }

    /* renamed from: a */
    public Object invokeMethod(String str, String str2, String str3, Object... objArr) {
        try {
            Class<?> loadClass = this.classLoader.loadClass(str2 + "@!@" + str);
            Method method = findMethod(loadClass, str3, objArr);
            if (null != method) {
                return method.invoke(loadClass.newInstance(), objArr);
            }
            throw new NoSuchMethodException(str2 + JmConst.DIAN + str3);
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw new RuntimeException(e);
        }
    }

    /* renamed from: a */
    private Method findMethod(Class cls, String str, Object[] objArr) {
        List list = (List) Arrays.stream(cls.getMethods()).filter(method -> {
            return method.getName().equalsIgnoreCase(str);
        }).filter(method2 -> {
            Class<?>[] parameterTypes = method2.getParameterTypes();
            if (objArr.length == parameterTypes.length) {
                boolean z = true;
                int i = 0;
                while (true) {
                    if (i >= objArr.length) {
                        break;
                    }
                    if (parameterTypes[i].isAssignableFrom(objArr[i].getClass())) {
                        i++;
                    } else {
                        z = false;
                        break;
                    }
                }
                return z;
            }
            return false;
        }).collect(Collectors.toList());
        if (!list.isEmpty()) {
            return (Method) list.get(0);
        }
        return null;
    }
}
