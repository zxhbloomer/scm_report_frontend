package org.jeecg.modules.jmreport.dyndb.util;

import java.io.Serializable;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.springframework.stereotype.Component;

@Component
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/util/LocalCache.class */
public class LocalCache implements Serializable {

    /* renamed from: a */
    private Map<String, C0137a> f797a = new ConcurrentHashMap(5);

    /* renamed from: org.jeecg.modules.jmreport.dyndb.util.LocalCache$a */
    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/util/LocalCache$a.class */
    static class C0137a {

        /* renamed from: a */
        private long f798a;

        /* renamed from: b */
        private Object f799b;

        /* renamed from: org.jeecg.modules.jmreport.dyndb.util.LocalCache$a$a */
        /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/dyndb/util/LocalCache$a$a.class */
        public static class a {

            /* renamed from: a */
            private long f800a;

            /* renamed from: b */
            private Object f801b;

            a() {
            }

            /* renamed from: a */
            public a m1397a(long j) {
                this.f800a = j;
                return this;
            }

            /* renamed from: a */
            public a m1398a(Object obj) {
                this.f801b = obj;
                return this;
            }

            /* renamed from: a */
            public C0137a m1399a() {
                return new C0137a(this.f800a, this.f801b);
            }

            public String toString() {
                return "LocalCache.CacheEntry.CacheEntryBuilder(expireTime=" + this.f800a + ", value=" + this.f801b + JmConst.RIGHT_BRACKET;
            }
        }

        C0137a(long j, Object obj) {
            this.f798a = j;
            this.f799b = obj;
        }

        /* renamed from: a */
        public static a m1390a() {
            return new a();
        }

        /* renamed from: a */
        public void m1393a(long j) {
            this.f798a = j;
        }

        /* renamed from: a */
        public void m1394a(Object obj) {
            this.f799b = obj;
        }

        public boolean equals(Object o) {
            if (o == this) {
                return true;
            }
            if (!(o instanceof C0137a)) {
                return false;
            }
            C0137a c0137a = (C0137a) o;
            if (!c0137a.m1395b(this) || m1391b() != c0137a.m1391b()) {
                return false;
            }
            Object m1392c = m1392c();
            Object m1392c2 = c0137a.m1392c();
            return m1392c == null ? m1392c2 == null : m1392c.equals(m1392c2);
        }

        /* renamed from: b */
        protected boolean m1395b(Object obj) {
            return obj instanceof C0137a;
        }

        public int hashCode() {
            long m1391b = m1391b();
            int i = (1 * 59) + ((int) ((m1391b >>> 32) ^ m1391b));
            Object m1392c = m1392c();
            return (i * 59) + (m1392c == null ? 43 : m1392c.hashCode());
        }

        public String toString() {
            return "LocalCache.CacheEntry(expireTime=" + m1391b() + ", value=" + m1392c() + JmConst.RIGHT_BRACKET;
        }

        /* renamed from: b */
        public long m1391b() {
            return this.f798a;
        }

        /* renamed from: c */
        public Object m1392c() {
            return this.f799b;
        }
    }

    /* renamed from: a */
    public void m1386a(String str, Object obj) {
        this.f797a.put(str, C0137a.m1390a().m1397a(0L).m1398a(obj).m1399a());
    }

    /* renamed from: a */
    public void m1387a(String str, int i) {
        C0137a c0137a = this.f797a.get(str);
        c0137a.m1394a(Integer.valueOf(OkConvertUtils.getInt(c0137a.m1392c(), 0) + i));
        this.f797a.put(str, c0137a);
    }

    /* renamed from: a */
    public void m1388a(String str, Object obj, long j) {
        this.f797a.put(str, C0137a.m1390a().m1397a(System.currentTimeMillis() + j).m1398a(obj).m1399a());
    }

    /* renamed from: a */
    public Object m1389a(String str) {
        C0137a c0137a = this.f797a.get(str);
        if (c0137a == null) {
            return null;
        }
        long m1391b = c0137a.m1391b();
        if (m1391b == 0 || m1391b >= System.currentTimeMillis()) {
            return c0137a.f799b;
        }
        this.f797a.remove(str);
        return null;
    }
}
