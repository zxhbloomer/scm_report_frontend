package org.jeecg.modules.jmreport.common.util.storage;

import com.aliyun.oss.ClientConfiguration;
import com.aliyun.oss.OSSClient;
import com.aliyun.oss.common.auth.DefaultCredentialProvider;
import com.aliyun.oss.model.CannedAccessControlList;
import com.aliyun.oss.model.PutObjectResult;
import java.io.BufferedInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLDecoder;
import java.util.Date;
import java.util.UUID;
import org.apache.commons.fileupload.FileItemStream;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

/* compiled from: OssBootUtil.java */
/* renamed from: org.jeecg.modules.jmreport.common.util.a.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/util/a/b.class */
public class OssBootUtil {

    /* renamed from: b */
    private static String endPoint;

    /* renamed from: c */
    private static String accessKeyId;

    /* renamed from: d */
    private static String accessKeySecret;

    /* renamed from: e */
    private static String bucketName;

    /* renamed from: f */
    private static String staticDomain;

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(OssBootUtil.class);

    /* renamed from: g */
    private static OSSClient ossClient = null;

    public static void setEndPoint(String endPoint) {
        OssBootUtil.endPoint = endPoint;
    }

    public static void setAccessKeyId(String accessKeyId) {
        OssBootUtil.accessKeyId = accessKeyId;
    }

    public static void setAccessKeySecret(String accessKeySecret) {
        OssBootUtil.accessKeySecret = accessKeySecret;
    }

    public static void setBucketName(String bucketName) {
        OssBootUtil.bucketName = bucketName;
    }

    public static void setStaticDomain(String staticDomain) {
        OssBootUtil.staticDomain = staticDomain;
    }

    public static String getStaticDomain() {
        return staticDomain;
    }

    public static String getEndPoint() {
        return endPoint;
    }

    public static String getAccessKeyId() {
        return accessKeyId;
    }

    public static String getAccessKeySecret() {
        return accessKeySecret;
    }

    public static String getBucketName() {
        return bucketName;
    }

    public static OSSClient getOssClient() {
        return ossClient;
    }

    /**
     * 将 MultipartFile 上传至OSS，返回可访问的URL
     * @param multipartFile
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: a */
    public static String uploadMultipartFile(MultipartFile multipartFile, String str, String str2) {
        String str3;
        initOssClient(endPoint, accessKeyId, accessKeySecret);
        StringBuilder sb = new StringBuilder();
        String str4 = bucketName;
        if (OkConvertUtils.isNotEmpty(str2)) {
            str4 = str2;
        }
        try {
            if (!ossClient.doesBucketExist(str4)) {
                ossClient.createBucket(str4);
            }
            String originalFilename = multipartFile.getOriginalFilename();
            if (JmConst.STRING_EMPTY == originalFilename) {
                originalFilename = multipartFile.getName();
            }
            String m210a = CommonUtils.sanitizeFileName(originalFilename);
            String str5 = m210a.substring(0, m210a.lastIndexOf(JmConst.DIAN)) + CommonConstant.UNDERSCORE + System.currentTimeMillis() + m210a.substring(m210a.indexOf(JmConst.DIAN));
            if (!str.endsWith("/")) {
                str = str.concat("/");
            }
            StringBuilder append = sb.append(CommonUtils.removeSpecialCharacters(str) + str5);
            if (OkConvertUtils.isNotEmpty(staticDomain) && staticDomain.toLowerCase().startsWith("http")) {
                str3 = staticDomain + "/" + ((Object) append);
            } else {
                str3 = "https://" + str4 + JmConst.DIAN + endPoint + "/" + ((Object) append);
            }
            if (ossClient.putObject(str4, append.toString(), multipartFile.getInputStream()) != null) {
            }
            return str3;
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    /**
     * 将 MultipartFile 上传至指定OSS路径，返回URL
     * @param multipartFile
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String uploadMultipartFilePath(MultipartFile multipartFile, String str) {
        return uploadMultipartFile(multipartFile, str, (String) null);
    }

    /**
     * 将 FileItemStream 上传至OSS，返回可访问的URL
     * @param fileItemStream
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String uploadFileItemStream(FileItemStream fileItemStream, String str) {
        String str2;
        initOssClient(endPoint, accessKeyId, accessKeySecret);
        StringBuilder sb = new StringBuilder();
        try {
            String str3 = UUID.randomUUID().toString().replace("-", JmConst.STRING_EMPTY) + fileItemStream.getName().substring(fileItemStream.getName().lastIndexOf(46));
            if (!str.endsWith("/")) {
                str = str.concat("/");
            }
            StringBuilder append = sb.append(CommonUtils.removeSpecialCharacters(str) + str3);
            if (OkConvertUtils.isNotEmpty(staticDomain) && staticDomain.toLowerCase().startsWith("http")) {
                str2 = staticDomain + "/" + ((Object) append);
            } else {
                str2 = "https://" + bucketName + JmConst.DIAN + endPoint + "/" + ((Object) append);
            }
            PutObjectResult putObject = ossClient.putObject(bucketName, append.toString(), fileItemStream.openStream());
            ossClient.setBucketAcl(bucketName, CannedAccessControlList.PublicRead);
            if (putObject != null) {
            }
            return str2;
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    /**
     * 根据文件URL删除OSS上的文件（默认Bucket）
     * @param str
     */
    /* renamed from: a */
    public static void deleteFileByUrl(String str) {
        deleteFileByUrlAndBucket(str, (String) null);
    }

    /**
     * 根据文件URL及指定Bucket删除OSS上的文件
     * @param str
     * @param str2
     */
    /* renamed from: a */
    public static void deleteFileByUrlAndBucket(String str, String str2) {
        String str3;
        String str4 = bucketName;
        if (OkConvertUtils.isNotEmpty(str2)) {
            str4 = str2;
        }
        if (OkConvertUtils.isNotEmpty(staticDomain) && staticDomain.toLowerCase().startsWith("http")) {
            str3 = staticDomain + "/";
        } else {
            str3 = "https://" + str4 + JmConst.DIAN + endPoint + "/";
        }
        ossClient.deleteObject(str4, str.replace(str3, JmConst.STRING_EMPTY));
    }

    /**
     * 根据文件Key删除OSS上的文件
     * @param str
     */
    /* renamed from: b */
    public static void deleteFileByKey(String str) {
        ossClient.deleteObject(bucketName, str);
    }

    /**
     * 根据文件Key获取OSS文件的输入流
     * @param str
     * @param str2
     * @return
     */
    /* renamed from: b */
    public static InputStream getInputStreamByKey(String str, String str2) {
        BufferedInputStream bufferedInputStream = null;
        try {
            String str3 = bucketName;
            if (OkConvertUtils.isNotEmpty(str2)) {
                str3 = str2;
            }
            initOssClient(endPoint, accessKeyId, accessKeySecret);
            bufferedInputStream = new BufferedInputStream(ossClient.getObject(str3, str).getObjectContent());
        } catch (Exception e) {
            log.error("文件获取失败" + e.getMessage());
        }
        return bufferedInputStream;
    }

    /**
     * 获取默认Bucket下文件Key的输入流
     * @param str
     * @return
     */
    /* renamed from: c */
    public static InputStream getInputStreamDefault(String str) {
        return getInputStreamByKey(str, null);
    }

    /**
     * 生成带过期时间的OSS文件访问URL
     * @param str
     * @param str2
     * @param date
     * @return
     */
    /* renamed from: a */
    public static String generatePresignedUrl(String str, String str2, Date date) {
        initOssClient(endPoint, accessKeyId, accessKeySecret);
        try {
            if (ossClient.doesObjectExist(str, str2)) {
                return URLDecoder.decode(ossClient.generatePresignedUrl(str, str2, date).toString(), "UTF-8");
            }
            return null;
        } catch (Exception e) {
            log.error("文件路径获取失败" + e.getMessage());
            return null;
        }
    }

    /**
     * 初始化并获取 OSSClient 实例
     * @param str
     * @param str2
     * @param str3
     * @return
     */
    /* renamed from: a */
    private static OSSClient initOssClient(String str, String str2, String str3) {
        if (ossClient == null) {
            ossClient = new OSSClient(str, new DefaultCredentialProvider(str2, str3), new ClientConfiguration());
        }
        return ossClient;
    }

    /**
     * 将输入流上传为OSS文件，返回可访问的URL
     * @param inputStream
     * @param str
     * @return
     */
    /* renamed from: a */
    public static String uploadStreamAsFile(InputStream inputStream, String str) {
        String str2;
        initOssClient(endPoint, accessKeyId, accessKeySecret);
        if (!OkConvertUtils.isNotEmpty(staticDomain) || !staticDomain.toLowerCase().startsWith("http")) {
            str2 = "https://" + bucketName + JmConst.DIAN + endPoint + "/" + str;
        } else {
            str2 = staticDomain + "/" + str;
        }
        PutObjectResult putObject = ossClient.putObject(bucketName, str.toString(), inputStream);
        ossClient.setBucketAcl(bucketName, CannedAccessControlList.PublicRead);
        if (putObject != null) {
        }
        return str2;
    }
}
