package org.jeecg.modules.p000a.p001a.p002a;

import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.ParameterizedType;
import java.lang.reflect.Type;
import org.apache.commons.codec.binary.Base64;

/* compiled from: JeecgClassLoader.java */
/* renamed from: org.jeecg.modules.a.a.a.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/a/a/a/b.class */
public class JeecgClassLoader extends ClassLoader {
    public JeecgClassLoader() {
        super(JeecgClassLoader.class.getClassLoader());
    }

    @Override // java.lang.ClassLoader
    protected Class<?> findClass(String className) throws ClassNotFoundException {
        if (className == null || !className.contains("@!@")) {
            return null;
        }
        String[] split = className.split("@!@");
        if (split.length != 3) {
            throw new ClassNotFoundException(className);
        }
        String className2 = new String(Base64.decodeBase64(split[0]));
        Class<?> findLoadedClass = findLoadedClass(className2);
        if (findLoadedClass != null) {
            return findLoadedClass;
        }
        byte[] m7a = JeecgPackDecUtils.decryptData(new String(Base64.decodeBase64(split[1])), JeecgPackDecUtils.loadResourceData(split[2]));
        if (m7a == null || m7a.length == 0) {
            throw new ClassNotFoundException();
        }
        return defineClass(className2, m7a, 0, m7a.length);
    }

    /* renamed from: a */
    void m4a(Class<?> cls) {
        for (Constructor<?> constructor : cls.getConstructors()) {
            StringBuilder sb = new StringBuilder();
            sb.append("\t- ");
            Type[] genericParameterTypes = constructor.getGenericParameterTypes();
            for (int i = 0; i < genericParameterTypes.length; i++) {
                if (i > 0) {
                    sb.append(", ");
                }
                sb.append(((ParameterizedType) genericParameterTypes[i]).getRawType().getTypeName());
            }
        }
        for (Field field : cls.getDeclaredFields()) {
        }
        for (Method method : cls.getMethods()) {
        }
    }
}
