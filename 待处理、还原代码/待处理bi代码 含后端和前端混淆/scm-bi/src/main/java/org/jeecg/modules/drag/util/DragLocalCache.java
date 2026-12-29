package org.jeecg.modules.drag.util;

import java.io.Serializable;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Component;

/* compiled from: DragLocalCache.java */
@Component("dragLocalCache")
/* renamed from: org.jeecg.modules.drag.util.e */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/e.class */
public class DragLocalCache implements Serializable {

    /* renamed from: a */
    private Map<String, a> f371a = new ConcurrentHashMap(5);

    /* compiled from: DragLocalCache.java */
    /* renamed from: org.jeecg.modules.drag.util.e$a */
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/e$a.class */
    static class a {

        /* renamed from: a */
        private long f372a;

        /* renamed from: b */
        private Object f373b;

        /* compiled from: DragLocalCache.java */
        /* renamed from: org.jeecg.modules.drag.util.e$a$a */
        /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/e$a$a.class */
        public static class C0064a {

            /* renamed from: a */
            private long f374a;

            /* renamed from: b */
            private Object f375b;

            C0064a() {
            }

            /* renamed from: a */
            public C0064a m388a(long j) {
                this.f374a = j;
                return this;
            }

            /* renamed from: a */
            public C0064a m389a(Object obj) {
                this.f375b = obj;
                return this;
            }

            /* renamed from: a */
            public a m390a() {
                return new a(this.f374a, this.f375b);
            }

            public String toString() {
                return "DragLocalCache.CacheEntry.CacheEntryBuilder(expireTime=" + this.f374a + ", value=" + this.f375b + ")";
            }
        }

        a(long j, Object obj) {
            this.f372a = j;
            this.f373b = obj;
        }

        /* renamed from: a */
        public static C0064a m381a() {
            return new C0064a();
        }

        /* renamed from: a */
        public void m384a(long j) {
            this.f372a = j;
        }

        /* renamed from: a */
        public void m385a(Object obj) {
            this.f373b = obj;
        }

        public boolean equals(Object o) {
            if (o == this) {
                return true;
            }
            if (!(o instanceof a)) {
                return false;
            }
            a aVar = (a) o;
            if (!aVar.m386b(this) || m382b() != aVar.m382b()) {
                return false;
            }
            Object m383c = m383c();
            Object m383c2 = aVar.m383c();
            return m383c == null ? m383c2 == null : m383c.equals(m383c2);
        }

        /* renamed from: b */
        protected boolean m386b(Object obj) {
            return obj instanceof a;
        }

        public int hashCode() {
            long m382b = m382b();
            int i = (1 * 59) + ((int) ((m382b >>> 32) ^ m382b));
            Object m383c = m383c();
            return (i * 59) + (m383c == null ? 43 : m383c.hashCode());
        }

        public String toString() {
            return "DragLocalCache.CacheEntry(expireTime=" + m382b() + ", value=" + m383c() + ")";
        }

        /* renamed from: b */
        public long m382b() {
            return this.f372a;
        }

        /* renamed from: c */
        public Object m383c() {
            return this.f373b;
        }
    }

    /* renamed from: a */
    public void m377a(String str, Object obj) {
        this.f371a.put(str, a.m381a().m388a(0L).m389a(obj).m390a());
    }

    /* renamed from: a */
    public void m378a(String str, int i) {
        a aVar = this.f371a.get(str);
        aVar.m385a(Integer.valueOf(OkConvertUtils.parseObjectToIntOrDefault(aVar.m383c(), 0) + i));
        this.f371a.put(str, aVar);
    }

    /* renamed from: a */
    public void m379a(String str, Object obj, long j) {
        this.f371a.put(str, a.m381a().m388a(System.currentTimeMillis() + j).m389a(obj).m390a());
    }

    /* renamed from: a */
    public Object m380a(String str) {
        a aVar = this.f371a.get(str);
        if (aVar == null) {
            return null;
        }
        long m382b = aVar.m382b();
        if (m382b == 0 || m382b >= System.currentTimeMillis()) {
            return aVar.f373b;
        }
        this.f371a.remove(str);
        return null;
    }
}
