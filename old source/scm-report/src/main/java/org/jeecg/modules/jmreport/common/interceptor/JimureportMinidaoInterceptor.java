package org.jeecg.modules.jmreport.common.interceptor;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.JmReportBaseConfig;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.jeecg.modules.jmreport.desreport.service.IJimuReportShareService;
import org.jeecgframework.minidao.aspect.EmptyInterceptor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: JimureportMinidaoInterceptor.java */
@Component("jimureportMinidaoInterceptor")
/* renamed from: org.jeecg.modules.jmreport.common.interceptor.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/interceptor/a.class */
public class JimureportMinidaoInterceptor implements EmptyInterceptor {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimureportMinidaoInterceptor.class);

    /* renamed from: b */
    private JmReportTokenClient jmReportTokenClient;

    /* renamed from: c */
    private JmReportBaseConfig jmReportBaseConfig;

    /* renamed from: d */
    private IJimuReportShareService iJimuReportShareService;

    public boolean onInsert(Field[] fields, Object obj) {
        HashMap hashMap = new HashMap(5);
        for (Field field : fields) {
            String name = field.getName();
            if (this.jmReportTokenClient == null) {
                try {
                    this.jmReportTokenClient = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
                } catch (Exception e) {
                }
            }
            if (this.jmReportTokenClient != null) {
                try {
                    String username = this.jmReportTokenClient.getUsername();
                    if (OkConvertUtils.isNotEmpty(username) && JmConst.CREATE_BY.equals(name)) {
                        hashMap.put(JmConst.CREATE_BY, username);
                    }
                    if (JmConst.TENANT_ID.equals(name)) {
                        String tenantId = this.jmReportTokenClient.getTenantId();
                        if (OkConvertUtils.isNotEmpty(tenantId)) {
                            if (field.getType().equals(String.class)) {
                                hashMap.put(JmConst.TENANT_ID, tenantId);
                            } else {
                                hashMap.put(JmConst.TENANT_ID, Integer.valueOf(OkConvertUtils.getInt(tenantId, 0)));
                            }
                        }
                    }
                } catch (Exception e2) {
                }
            }
            if (JmConst.CREATE_TIME.equals(name)) {
                hashMap.put(JmConst.CREATE_TIME, new Date());
            }
        }
        try {
            setFieldsFromMap(hashMap, obj);
            return false;
        } catch (Exception e3) {
            e3.printStackTrace();
            return false;
        }
    }

    public boolean onUpdate(Field[] fields, Object obj) {
        HashMap hashMap = new HashMap(5);
        for (Field field : fields) {
            String name = field.getName();
            if (this.jmReportTokenClient == null) {
                try {
                    this.jmReportTokenClient = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
                } catch (Exception e) {
                }
            }
            if (this.jmReportTokenClient != null) {
                try {
                    String username = this.jmReportTokenClient.getUsername();
                    if (OkConvertUtils.isNotEmpty(username) && JmConst.UPDATE_BY.equals(name)) {
                        hashMap.put(JmConst.UPDATE_BY, username);
                    }
                    String tenantId = this.jmReportTokenClient.getTenantId();
                    if (OkConvertUtils.isNotEmpty(tenantId)) {
                        if (field.getType().equals(String.class)) {
                            hashMap.put(JmConst.TENANT_ID, tenantId);
                        } else {
                            hashMap.put(JmConst.TENANT_ID, Integer.valueOf(OkConvertUtils.getInt(tenantId, 0)));
                        }
                    }
                } catch (Exception e2) {
                }
            }
            if (JmConst.UPDATE_TIME.equals(name)) {
                hashMap.put(JmConst.UPDATE_TIME, new Date());
            }
        }
        try {
            setFieldsFromMap(hashMap, obj);
            return false;
        } catch (Exception e3) {
            e3.printStackTrace();
            return false;
        }
    }

    public boolean onSelect(Field[] fields, Object obj) {
        return true;
    }

    /* renamed from: a */
    private void setDefaultFieldValues(Field[] fieldArr, Object obj, String str) {
        HashMap hashMap = new HashMap(5);
        for (Field field : fieldArr) {
            String name = field.getName();
            if (this.jmReportTokenClient == null) {
                try {
                    this.jmReportTokenClient = (JmReportTokenClient) JimuSpringContextUtils.getBean(JmReportTokenClient.class);
                } catch (Exception e) {
                }
            }
            if (this.jmReportTokenClient != null) {
                try {
                    if (JmConst.SAAS_MODE_CREATED.equals(str)) {
                        String string = OkConvertUtils.getString(this.jmReportTokenClient.getUsername(), JmConst.SAAS_NOT_GET_USERACCOUNT);
                        if (JmConst.CREATE_BY.equals(name)) {
                            hashMap.put(JmConst.CREATE_BY, string);
                        }
                    }
                    if (JmConst.SAAS_MODE_TENANT.equals(str) && JmConst.TENANT_ID.equals(name)) {
                        hashMap.put(JmConst.TENANT_ID, OkConvertUtils.getString(this.jmReportTokenClient.getTenantId(), JmConst.SAAS_NOT_GET_TENANT));
                    }
                } catch (Exception e2) {
                }
            }
        }
        try {
            setFieldsFromMap(hashMap, obj);
        } catch (Exception e3) {
            e3.printStackTrace();
        }
    }

    /* renamed from: a */
    private static void setFieldsFromMap(Map<Object, Object> map, Object obj) throws Exception {
        Class<?> cls = obj.getClass();
        Method[] declaredMethods = cls.getDeclaredMethods();
        for (Field field : cls.getDeclaredFields()) {
            String simpleName = field.getType().getSimpleName();
            String name = field.getName();
            String m71a = generateSetterName(name);
            if (containsMethod(declaredMethods, m71a) && map.containsKey(name)) {
                Object obj2 = map.get(name);
                field.setAccessible(true);
                Object obj3 = field.get(obj);
                Method method = cls.getMethod(m71a, field.getType());
                if (null != obj2 && (obj3 == null || JmConst.STRING_EMPTY.equals(obj3.toString()))) {
                    if (JmConst.WIDGET_TYPE_STRING.equals(simpleName)) {
                        method.invoke(obj, String.valueOf(obj2));
                    } else if ("Double".equals(simpleName)) {
                        method.invoke(obj, (Double) obj2);
                    } else if ("int".equals(simpleName) || "integer".equalsIgnoreCase(simpleName)) {
//                        method.invoke(obj, Integer.valueOf(Integer.valueOf((String) obj2).intValue()));
                        Integer _int = Integer.valueOf(obj2.toString());
                        method.invoke(obj, _int);
                    } else {
                        method.invoke(obj, obj2);
                    }
                }
            }
        }
    }

    /* renamed from: a */
    private static String generateSetterName(String str) {
        if (null == str || JmConst.STRING_EMPTY.equals(str)) {
            return null;
        }
        return "set" + str.substring(0, 1).toUpperCase() + str.substring(1);
    }

    /* renamed from: a */
    private static boolean containsMethod(Method[] methodArr, String str) {
        if (null != methodArr) {
            for (Method method : methodArr) {
                if (str.equals(method.getName())) {
                    return true;
                }
            }
            return false;
        }
        return false;
    }
}
