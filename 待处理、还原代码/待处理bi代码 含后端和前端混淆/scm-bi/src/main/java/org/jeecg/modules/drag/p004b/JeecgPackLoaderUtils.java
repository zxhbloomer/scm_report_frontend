package org.jeecg.modules.drag.p004b;

import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.jeecg.modules.p000a.p001a.p002a.JeecgClassLoader;
import org.jeecg.modules.p000a.p001a.p002a.JeecgPackDecUtils;
import org.springframework.beans.BeanUtils;

/* compiled from: JeecgPackLoaderUtils.java */
/* renamed from: org.jeecg.modules.drag.b.c */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/c.class */
public class JeecgPackLoaderUtils {

    /* renamed from: a */
    private static final Log log = LogFactory.getLog(JeecgPackLoaderUtils.class);

    /* renamed from: b */
    private static final Map<String, Class<?>> classCacheMap = new ConcurrentHashMap();

    /* renamed from: c */
    private static final ClassLoader customClassLoader = new JeecgClassLoader();

    public static String getClassPassFileName() {
        return "d074ce7cc238b23b5fc21cfc7e5cfcd6";
    }

    public static String getFtlPassFileName() {
        return "3fe87e00346322ac246600c2bc053417";
    }

    /**
     * 解密字符串
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String decryptString(String str) {
        return JeecgPackDecUtils.decodeAndInclude(str, getFtlPassFileName());
    }

    /**
     * 调用方法
     * @param classNam
     * @param methodName
     * @param methodKey
     * @param returnType
     * @param instance
     * @param args
     * @return
     */
    /* renamed from: a */
    public static Object invokeMethod(String classNam, String methodName, String methodKey, Class<?> returnType, Object instance, Object... args) {
        Object invoke;
        try {
            Class m39a = loadClass(classNam, methodName);
            Method m38a = findMethod(m39a, methodKey, args, returnType);
            if (null != m38a) {
                m38a.toString();
                if (null == instance) {
                    invoke = m38a.invoke(m39a.newInstance(), args);
                } else {
                    Object newInstance = m39a.newInstance();
                    BeanUtils.copyProperties(instance, newInstance);
                    invoke = m38a.invoke(newInstance, args);
                    BeanUtils.copyProperties(newInstance, instance);
                }
                return invoke;
            }
            throw new NoSuchMethodException(m39a.getName() + "#" + methodKey);
        } catch (InvocationTargetException e) {
            Throwable targetException = e.getTargetException();
            log.error(targetException.getMessage(), targetException);
            throw new RuntimeException(targetException);
        } catch (Exception e2) {
            log.error(e2.getMessage(), e2);
            throw new RuntimeException(e2);
        }
    }

    /**
     * 查找方法
     * @param targetClass
     * @param methodName
     * @param args
     * @param returnType
     * @return
     */
    /* renamed from: a */
    private static Method findMethod(Class targetClass, String methodName, Object[] args, Class<?> returnType) {
        Method method;
        if (null == args) {
            args = new Object[0];
        }
        Object[] objArr2 = args;
        List<Method> list = (List) Arrays.stream(targetClass.getDeclaredMethods()).filter(method2 -> {
            return method2.getName().equalsIgnoreCase(methodName);
        }).filter(method3 -> {
            return null == returnType || method3.getReturnType().equals(returnType);
        }).filter(method4 -> {
            Class<?>[] parameterTypes = method4.getParameterTypes();
            if (objArr2.length == parameterTypes.length) {
                boolean z = true;
                int i = 0;
                while (true) {
                    if (i >= objArr2.length) {
                        break;
                    }
                    Class<?> cls3 = parameterTypes[i];
                    Object obj = objArr2[i];
                    if (null == obj || isCompatible(obj.getClass(), cls3)) {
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
            ArrayList arrayList = new ArrayList();
            if (list.size() > 1) {
                for (Method method5 : list) {
                    boolean z = true;
                    int i = 0;
                    while (true) {
                        if (i >= objArr2.length) {
                            break;
                        }
                        Class<?> cls3 = method5.getParameterTypes()[i];
                        Object obj = objArr2[i];
                        if (null == obj || cls3.equals(obj.getClass())) {
                            i++;
                        } else {
                            z = false;
                            break;
                        }
                    }
                    if (z) {
                        arrayList.add(method5);
                    }
                }
            }
            if (list.size() == 1) {
                method = (Method) list.get(0);
            } else {
                if (arrayList.size() > 1) {
                    log.error("【警告】反射匹配方法异常，匹配出多个! 数量 = " + list.size());
                }
                method = (Method) arrayList.get(0);
            }
            if (Modifier.isPrivate(method.getModifiers())) {
                method.setAccessible(true);
            }
            return method;
        }
        return null;
    }

    /**
     * 加载类
     * @param str
     * @param str2
     * @return
     * @throws ClassNotFoundException
     */
    /* renamed from: a */
    private static Class loadClass(String str, String str2) throws ClassNotFoundException {
        Class<?> loadClass;
        if (classCacheMap.containsKey(str2)) {
            loadClass = classCacheMap.get(str2);
        } else {
            loadClass = customClassLoader.loadClass(str2 + "@!@" + str + "@!@" + getClassPassFileName());
            classCacheMap.put(str2, loadClass);
        }
        return loadClass;
    }

    /**
     * 判断类型是否兼容
     * @param cls
     * @param cls2
     * @return
     */
    /* renamed from: a */
    private static boolean isCompatible(Class<?> cls, Class<?> cls2) {
        if (cls.equals(cls2)) {
            return true;
        }
        if (cls.isPrimitive() || cls2.isPrimitive()) {
            return getWrapperClass(cls).equals(getWrapperClass(cls2));
        }
        return cls.isAssignableFrom(cls2) || cls2.isAssignableFrom(cls);
    }

    /**
     * 获取包装类
     * @param cls
     * @return
     */
    /* renamed from: a */
    private static Class<?> getWrapperClass(Class<?> cls) {
        if (cls == Integer.TYPE) {
            return Integer.class;
        }
        if (cls == Character.TYPE) {
            return Character.class;
        }
        if (cls == Boolean.TYPE) {
            return Boolean.class;
        }
        if (cls == Float.TYPE) {
            return Float.class;
        }
        if (cls == Double.TYPE) {
            return Double.class;
        }
        if (cls == Long.TYPE) {
            return Long.class;
        }
        if (cls == Byte.TYPE) {
            return Byte.class;
        }
        if (cls == Short.TYPE) {
            return Short.class;
        }
        return cls;
    }
}
