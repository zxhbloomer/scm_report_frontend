package org.jeecg.modules.jmreport.common.util;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Hashtable;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/* compiled from: ReflectHelper.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.l */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/l.class */
public class ReflectHelper {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(ReflectHelper.class);

    /* renamed from: b */
    private Class targetClass;

    /* renamed from: c */
    private Object targetObject;

    /* renamed from: d */
    private Hashtable<String, Method> getterMethods = null;

    /* renamed from: e */
    private Hashtable<String, Method> setterMethods = null;

    public ReflectHelper(Object obj) {
        this.targetObject = obj;
        initializeMethods();
    }

    /* renamed from: a */
    public void initializeMethods() {
        this.getterMethods = new Hashtable<>();
        this.setterMethods = new Hashtable<>();
        this.targetClass = this.targetObject.getClass();
        Method[] methods = this.targetClass.getMethods();
        Pattern compile = Pattern.compile("get(\\w+)");
        Pattern compile2 = Pattern.compile("set(\\w+)");
        for (Method method : methods) {
            String name = method.getName();
            if (Pattern.matches("get(\\w+)", name)) {
                this.getterMethods.put(compile.matcher(name).replaceAll("$1").toLowerCase(), method);
            } else if (Pattern.matches("set(\\w+)", name)) {
                this.setterMethods.put(compile2.matcher(name).replaceAll("$1").toLowerCase(), method);
            }
        }
    }

    /* renamed from: a */
    public boolean setFieldValue(String str, Object obj) {
        Method method = this.setterMethods.get(str.toLowerCase());
        if (method != null) {
            try {
                method.invoke(this.targetObject, obj);
                return true;
            } catch (Exception e) {
                log.error("invoke getter on " + str + " error: " + e.toString());
                return false;
            }
        }
        return false;
    }

    /* renamed from: a */
    public Object getFieldValue(String str) {
        Object obj = null;
        Method method = this.getterMethods.get(str.toLowerCase());
        if (method != null) {
            try {
                obj = method.invoke(this.targetObject, new Object[0]);
            } catch (Exception e) {
                log.error("invoke getter on " + str + " error: " + e.toString());
            }
        }
        return obj;
    }

    /* renamed from: a */
    public Object setFieldsFromMap(Map<String, Object> map) {
        if (map == null || map.keySet().size() <= 0) {
            return null;
        }
        for (Map.Entry<String, Object> entry : map.entrySet()) {
            setFieldValue(entry.getKey(), entry.getValue());
        }
        return this.targetObject;
    }

    /* renamed from: a */
    public static Object setFieldsForObject(Object obj, Map<String, Object> map) {
        new ReflectHelper(obj).setFieldsFromMap(map);
        return obj;
    }

    /* renamed from: a */
    public static <T> T createAndSetFields(Class<T> cls, Map<String, Object> map) {
        try {
            return (T) setFieldsForObject(cls.newInstance(), map);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    public static <T> List<T> createListFromMap(List<Map<String, Object>> list, Class<T> cls) {
        ArrayList arrayList = new ArrayList();
        if (list != null && list.size() > 0) {
            Iterator<Map<String, Object>> it = list.iterator();
            while (it.hasNext()) {
                arrayList.add(createAndSetFields((Class) cls, it.next()));
            }
        }
        return arrayList;
    }

    /* renamed from: b */
    public static Object getFieldByName(String str, Object obj) {
        try {
            return obj.getClass().getMethod("get" + str.substring(0, 1).toUpperCase() + str.substring(1), new Class[0]).invoke(obj, new Object[0]);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: a */
    public static String[] getFieldNames(Object obj) {
        Field[] declaredFields = obj.getClass().getDeclaredFields();
        String[] strArr = new String[declaredFields.length];
        for (int i = 0; i < declaredFields.length; i++) {
            strArr[i] = declaredFields[i].getName();
        }
        return strArr;
    }

    /* renamed from: b */
    public static List<Map> getFieldDetails(Object obj) {
        Field[] declaredFields = obj.getClass().getDeclaredFields();
        String[] strArr = new String[declaredFields.length];
        ArrayList arrayList = new ArrayList();
        for (int i = 0; i < declaredFields.length; i++) {
            HashMap hashMap = new HashMap(5);
            hashMap.put("type", declaredFields[i].getType().toString());
            hashMap.put("name", declaredFields[i].getName());
            hashMap.put("value", getFieldByName(declaredFields[i].getName(), obj));
            arrayList.add(hashMap);
        }
        return arrayList;
    }

    /* renamed from: c */
    public static Object[] getFieldValues(Object obj) {
        String[] m341a = getFieldNames(obj);
        Object[] objArr = new Object[m341a.length];
        for (int i = 0; i < m341a.length; i++) {
            objArr[i] = getFieldByName(m341a[i], obj);
        }
        return objArr;
    }
}
