package org.jeecg.modules.jmreport.common.util.storage;

import io.minio.BucketExistsArgs;
import io.minio.GetObjectArgs;
import io.minio.GetObjectResponse;
import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MakeBucketArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.RemoveObjectArgs;
import java.io.InputStream;
import java.net.URLDecoder;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: MinioUtil.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.a.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/a/a.class */
public class MinioUtil {

    /* renamed from: b */
    private static String minioUrl;

    /* renamed from: c */
    private static String minioName;

    /* renamed from: d */
    private static String minioPass;

    /* renamed from: e */
    private static String bucketName;

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(MinioUtil.class);

    /* renamed from: f */
    private static MinioClient minioClient = null;

    public static void setMinioUrl(String minioUrl) {
        MinioUtil.minioUrl = minioUrl;
    }

    public static void setMinioName(String minioName) {
        MinioUtil.minioName = minioName;
    }

    public static void setMinioPass(String minioPass) {
        MinioUtil.minioPass = minioPass;
    }

    public static void setBucketName(String bucketName) {
        MinioUtil.bucketName = bucketName;
    }

    public static String getMinioUrl() {
        return minioUrl;
    }

    public static String getBucketName() {
        return bucketName;
    }

    /* renamed from: a */
    public static String uploadMultipartFileToMinio(MultipartFile multipartFile, String str, String str2) {
        String str3 = JmConst.STRING_EMPTY;
        String m216c = CommonUtils.removeSpecialCharacters(str);
        String str4 = bucketName;
        if (OkConvertUtils.isNotEmpty(str2)) {
            str4 = str2;
        }
        try {
            createMinioClient(minioUrl, minioName, minioPass);
            if (!minioClient.bucketExists(BucketExistsArgs.builder().bucket(str4).build())) {
                minioClient.makeBucket(MakeBucketArgs.builder().bucket(str4).build());
            }
            InputStream inputStream = multipartFile.getInputStream();
            String originalFilename = multipartFile.getOriginalFilename();
            if (JmConst.STRING_EMPTY.equals(originalFilename)) {
                originalFilename = multipartFile.getName();
            }
            String m210a = CommonUtils.sanitizeFileName(originalFilename);
            String str5 = m216c + "/" + m210a.substring(0, m210a.lastIndexOf(JmConst.DIAN)) + CommonConstant.UNDERSCORE + System.currentTimeMillis() + m210a.substring(m210a.indexOf(JmConst.DIAN));
            if (str5.startsWith("/")) {
                str5 = str5.substring(1);
            }
            minioClient.putObject(PutObjectArgs.builder().object(str5).bucket(str4).contentType("application/octet-stream").stream(inputStream, inputStream.available(), -1L).build());
            inputStream.close();
            str3 = minioUrl + str4 + "/" + str5;
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        return str3;
    }

    /* renamed from: a */
    public static String uploadMultipartFileToMinio(MultipartFile multipartFile, String str) {
        return uploadMultipartFileToMinio(multipartFile, str, (String) null);
    }

    /* renamed from: a */
    public static InputStream getObjectFromMinio(String str, String str2) {
        GetObjectResponse getObjectResponse = null;
        try {
            createMinioClient(minioUrl, minioName, minioPass);
            getObjectResponse = minioClient.getObject(GetObjectArgs.builder().object(str2).bucket(str).build());
        } catch (Exception e) {
            log.error("文件获取失败" + e.getMessage(), e);
        }
        return getObjectResponse;
    }

    /* renamed from: b */
    public static void removeObject(String str, String str2) {
        try {
            createMinioClient(minioUrl, minioName, minioPass);
            minioClient.removeObject(RemoveObjectArgs.builder().object(str2).bucket(str).build());
        } catch (Exception e) {
            log.error("文件删除失败" + e.getMessage(), e);
        }
    }

    /* renamed from: a */
    public static String getPresignedUrl(String str, String str2, Integer num) {
        createMinioClient(minioUrl, minioName, minioPass);
        try {
            return URLDecoder.decode(minioClient.getPresignedObjectUrl(GetPresignedObjectUrlArgs.builder().object(str2).bucket(str).expiry(num.intValue()).build()), "UTF-8");
        } catch (Exception e) {
            log.error("文件路径获取失败" + e.getMessage(), e);
            return null;
        }
    }

    /* renamed from: a */
    private static MinioClient createMinioClient(String str, String str2, String str3) {
        if (minioClient == null) {
            try {
                minioClient = MinioClient.builder().endpoint(str).credentials(str2, str3).build();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        return minioClient;
    }

    /* renamed from: a */
    public static String uploadToMinio(InputStream inputStream, String str) throws Exception {
        createMinioClient(minioUrl, minioName, minioPass);
        if (!minioClient.bucketExists(BucketExistsArgs.builder().bucket(bucketName).build())) {
            minioClient.makeBucket(MakeBucketArgs.builder().bucket(bucketName).build());
        }
        minioClient.putObject(PutObjectArgs.builder().object(str).bucket(bucketName).contentType("application/octet-stream").stream(inputStream, inputStream.available(), -1L).build());
        inputStream.close();
        return minioUrl + bucketName + "/" + str;
    }
}
