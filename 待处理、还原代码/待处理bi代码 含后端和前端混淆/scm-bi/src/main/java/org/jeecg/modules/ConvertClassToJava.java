package org.jeecg.modules;

import org.apache.commons.codec.binary.Base64;
import org.jeecg.modules.drag.p004b.JeecgPackLoaderUtils;
import org.jeecg.modules.jmreport.plugin.utils.JmPackDecUtils;
import org.jeecg.modules.jmreport.plugin.utils.JmPackIoUtils;
import org.jeecg.modules.p000a.p001a.p002a.JeecgPackDecUtils;
import org.springframework.http.ResponseEntity;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.security.KeyFactory;
import java.security.spec.X509EncodedKeySpec;
import java.util.List;

public class ConvertClassToJava {

    public static void main(String[] args) throws Exception {
//         org.jeecg.modules.drag.util.kJcl
//        JeecgPackLoaderUtils.invokeMethod("YzI4OTFmNDZiYWIwZTYzOWFkMzUzZjg0NjJjNzJkMWU=",
//                "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmtKY2w=", "a", Void.TYPE, null);

//        package org.jeecg.modules.drag.util.DataSetUtilJcl
//        JeecgPackLoaderUtils.invokeMethod("ODMzMmUzODNmNzk0MjVjZDViMmYxOWJkMzZjMjM2NjA=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLkRhdGFTZXRVdGlsSmNs", "a", String.class, null);

//        org.jeecg.modules.drag.util.RestTemplateUtils
//        JeecgPackLoaderUtils.invokeMethod("ZjU2NzI5YmU3N2ViZjlmZjFjY2UxNTU4YmRkZWZhNDg=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmpKY2w=", "a", ResponseEntity.class, null);

//        org.jeecg.modules.drag.util.dJcl
//        JeecgPackLoaderUtils.invokeMethod("ZGNmZjBkOTkzNGI0OTMxODc3MjIzNTJjN2YzNmYzZGE=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmRKY2w=", "a", String.class, null);
//        org.jeecg.modules.drag.util.p012a.cJcl
//        JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", List.class, null);

//        JeecgPackLoaderUtils.invokeMethod("MzYxMzc0ZGRjYjIzNjMwMmY4ZTgyOGRlNzJmODUyY2E=", "b3JnLmplZWNnLm1vZHVsZXMuZHJhZy51dGlsLmEuY0pjbA==", "a", List.class, null);
        System.out.println("DONE");
        String fileName_key = "361374ddcb236302f8e828de72f852ca";
//        String fileName1 = "010447548b8c2fb46857f4b15a438ffe";
//        String fileName2 = "02e42c219f29113e0656dcf4481c32e1";
//        String fileName3 = "03e90ffc44168d18e5ccc83e13aeb728";
//        String fileName4 = "1d0666fe0d21869da2ca21ad5aca2135";
//        String fileName5 = "1e9b04ebe0b6c4372c7552c90cd823a1";
//        String fileName6 = "2a368b2f4c0b797a460cc366a37c9a88";
//        String fileName7 = "33f7e2d078338071e47926d3d072e734";
//        String fileName8 = "3fe87e00346322ac246600c2bc053417";
//        String fileName9 = "610d78b4ddc8001dd9c294e88ef4e786";
//        String fileName10 = "65b700f24bf0198a773200100e6a7f23";
//        String fileName11 = "6b801ac20742d3bd225c130338650808";
//        String fileName12 = "8332e383f79425cd5b2f19bd36c23660";
//        String fileName13 = "878c3653c04de4f202ae5d8847e7de02";
//        String fileName14 = "8c5527bdc740afa897e12908b44798e3";
//        String fileName15 = "8eb141e55c6a186011c53aab699cff5b";
//        String fileName16 = "b8d05c988c5cee03b744dca7ec90098e";
//        String fileName17 = "c2891f46bab0e639ad353f8462c72d1e";
        String fileName18 = "d074ce7cc238b23b5fc21cfc7e5cfcd6";
//        String fileName19 = "db8bbb62747933e70d18035f7922e070";
//        String fileName20 = "dcff0d9934b493187722352c7f36f3da";
//        String fileName21 = "e111fb5411f01ce5d972ed4b45a93228";
//        String fileName22 = "edf7bfac6928d3e5a2a0de06992156df";
//        String fileName23 = "ee48ae54a1ee544db9effa7284b6b130";
//        String fileName24 = "f56729be77ebf9ff1cce1558bddefa48";

//        byte[] m7a_fileName1  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName1 ));
//        byte[] m7a_fileName2  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName2 ));
//        byte[] m7a_fileName3  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName3 ));
//        byte[] m7a_fileName4  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName4 ));
//        byte[] m7a_fileName5  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName5 ));
//        byte[] m7a_fileName6  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName6 ));
//        byte[] m7a_fileName7  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName7 ));
//        byte[] m7a_fileName8  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName8 ));
//        byte[] m7a_fileName9  = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName9 ));
//        byte[] m7a_fileName10 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName10));
//        byte[] m7a_fileName11 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName11));
//        byte[] m7a_fileName12 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName12));
//        byte[] m7a_fileName13 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName13));
//        byte[] m7a_fileName14 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName14));
//        byte[] m7a_fileName15 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName15));
//        byte[] m7a_fileName16 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName16));
//        byte[] m7a_fileName17 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName17));
        byte[] m7a_fileName18 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName18));
//        byte[] m7a_fileName19 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName19));
//        byte[] m7a_fileName20 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName20));
//        byte[] m7a_fileName21 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName21));
//        byte[] m7a_fileName22 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName22));
//        byte[] m7a_fileName23 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName23));
//        byte[] m7a_fileName24 = JeecgPackDecUtils.decryptData(fileName_key, JeecgPackDecUtils.loadResourceData(fileName24));

//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName1.txt"), m7a_fileName1  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName2.txt"), m7a_fileName2  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName3.txt"), m7a_fileName3  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName4.txt"), m7a_fileName4  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName5.txt"), m7a_fileName5  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName6.txt"), m7a_fileName6  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName7.txt"), m7a_fileName7  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName8.txt"), m7a_fileName8  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName9.txt"), m7a_fileName9  );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName10.txt"), m7a_fileName10 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName11.txt"), m7a_fileName11 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName12.txt"), m7a_fileName12 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName13.txt"), m7a_fileName13 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName14.txt"), m7a_fileName14 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName15.txt"), m7a_fileName15 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName16.txt"), m7a_fileName16 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName17.txt"), m7a_fileName17 );
        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName18.txt"), m7a_fileName18 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName19.txt"), m7a_fileName19 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName20.txt"), m7a_fileName20 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName21.txt"), m7a_fileName21 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName22.txt"), m7a_fileName22 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName23.txt"), m7a_fileName23 );
//        java.nio.file.Files.write(java.nio.file.Paths.get("m7a_fileName24.txt"), m7a_fileName24 );

        System.out.println("DONE");
    }

}
