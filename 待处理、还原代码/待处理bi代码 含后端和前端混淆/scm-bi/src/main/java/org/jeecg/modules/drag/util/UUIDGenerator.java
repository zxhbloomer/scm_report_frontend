package org.jeecg.modules.drag.util;

import java.net.InetAddress;

/* compiled from: UUIDGenerator.java */
/* renamed from: org.jeecg.modules.drag.util.m */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/m.class */
public class UUIDGenerator {

    /* renamed from: a */
    private static final int f394a;

    /* renamed from: b */
    private static short f395b;

    /* renamed from: c */
    private static final int f396c;

    /* renamed from: a */
    public static String m533a() {
        return new StringBuilder(32).append(m534a(getIp())).append(m534a(getJvm())).append(m535a(getHiTime())).append(m534a(getLoTime())).append(m535a(getCount())).toString();
    }

    static {
        int i;
        try {
            i = m536a(InetAddress.getLocalHost().getAddress());
        } catch (Exception e) {
            i = 0;
        }
        f394a = i;
        f395b = (short) 0;
        f396c = (int) (System.currentTimeMillis() >>> 8);
    }

    /* renamed from: a */
    private static final String m534a(int i) {
        String hexString = Integer.toHexString(i);
        StringBuilder sb = new StringBuilder("00000000");
        sb.replace(8 - hexString.length(), 8, hexString);
        return sb.toString();
    }

    /* renamed from: a */
    private static final String m535a(short s) {
        String hexString = Integer.toHexString(s);
        StringBuilder sb = new StringBuilder("0000");
        sb.replace(4 - hexString.length(), 4, hexString);
        return sb.toString();
    }

    private static final int getJvm() {
        return f396c;
    }

    private static final short getCount() {
        short s;
        synchronized (UUIDGenerator.class) {
            if (f395b < 0) {
                f395b = (short) 0;
            }
            s = f395b;
            f395b = (short) (s + 1);
        }
        return s;
    }

    private static final int getIp() {
        return f394a;
    }

    private static final short getHiTime() {
        return (short) (System.currentTimeMillis() >>> 32);
    }

    private static final int getLoTime() {
        return (int) System.currentTimeMillis();
    }

    /* renamed from: a */
    private static final int m536a(byte[] bArr) {
        int i = 0;
        for (int i2 = 0; i2 < 4; i2++) {
            i = ((i << 8) - (-128)) + bArr[i2];
        }
        return i;
    }
}
