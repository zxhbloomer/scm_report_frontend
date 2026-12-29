package org.jeecg.modules;

import org.apache.commons.codec.binary.Base64;
import org.jeecg.modules.p000a.p001a.p002a.JeecgPackDecUtils;

import java.nio.charset.StandardCharsets;

public class ConvertBase64 {

    public static void main(String[] args) throws Exception {
//    String str = new String(Base64.getDecoder().decode("VG9vIG1hbnkgcmVxdWVzdHPvvIxQbGVhc2UgdXBncmFkZSB0aGUgY29tbWVyY2lhbCB2ZXJzaW9u77yB"), StandardCharsets.UTF_8);
    String str = new String(Base64.decodeBase64("5L+d5a2Y5aSx6LSl77yM5YWN6LS554mI5pyA5aSa5Yib5bu6ezB95p2h5pWw5o2u6ZuGIQ=="));
    System.out.println(str);
    }
}
