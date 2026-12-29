package org.jeecg.modules.jmreport.desreport.handlers;

import java.io.File;
import java.io.IOException;
import org.apache.commons.io.FilenameUtils;
import org.jeecg.modules.jmreport.common.constant.ExpConstant;
import org.jeecg.modules.jmreport.common.constant.CommonConstant;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.util.CommonUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.config.oss.JmReportUploadConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.util.FileCopyUtils;
import org.springframework.web.multipart.MultipartFile;

@Component("jimuFileUploadHandler")
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/handlers/JimuFileUploadHandler.class */
public class JimuFileUploadHandler {

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(JimuFileUploadHandler.class);

    @Autowired
    private JmReportUploadConfig jimuReportUploadConfig;

    /* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/handlers/JimuFileUploadHandler$NamesakeStrategy.class */
    public enum NamesakeStrategy {
        RENAME_TIMESTAMP,
        RENAME_COUNT,
        COVER
    }

    /* renamed from: a */
    public String uploadFileWithDefaultStrategy(MultipartFile multipartFile, String str) {
        return uploadFile(multipartFile, str, NamesakeStrategy.RENAME_TIMESTAMP);
    }

    /* renamed from: a */
    public String uploadFile(MultipartFile multipartFile, String str, NamesakeStrategy namesakeStrategy) {
        String str2;
        boolean z = str.contains("../") || str.contains("..\\");
        if (OkConvertUtils.isNotEmpty(str) && z) {
            throw new JimuReportException("上传目录bizPath，格式非法！");
        }
        try {
            String upload = this.jimuReportUploadConfig.getPath().getUpload();
            if (null == namesakeStrategy) {
                namesakeStrategy = NamesakeStrategy.RENAME_TIMESTAMP;
            }
            File file = new File(upload + File.separator + str + File.separator);
            if (!file.exists()) {
                file.mkdirs();
            }
            String originalFilename = multipartFile.getOriginalFilename();
            if (NamesakeStrategy.RENAME_TIMESTAMP.equals(namesakeStrategy)) {
                if (OkConvertUtils.isNotEmpty(originalFilename) && originalFilename.contains(JmConst.DIAN)) {
                    originalFilename = originalFilename.substring(0, originalFilename.lastIndexOf(JmConst.DIAN)) + CommonConstant.UNDERSCORE + System.currentTimeMillis() + originalFilename.substring(originalFilename.indexOf(JmConst.DIAN));
                } else {
                    originalFilename = originalFilename + CommonConstant.UNDERSCORE + System.currentTimeMillis();
                }
            } else if (NamesakeStrategy.RENAME_COUNT.equals(namesakeStrategy)) {
                if (OkConvertUtils.isEmpty(originalFilename)) {
                    originalFilename = "JmUpFile";
                }
                try {
                    originalFilename = getUniqueFileName(new File(file, originalFilename)).getName();
                } catch (Exception e) {
                    log.error(e.getMessage());
                }
            }
            if (OkConvertUtils.isEmpty(originalFilename)) {
                throw new JimuReportException("上传文件失败,文件名为空！");
            }
            String m210a = CommonUtils.sanitizeFileName(originalFilename);
            while (m210a.startsWith(JmConst.DIAN)) {
                m210a = m210a.substring(1);
            }
            FileCopyUtils.copy(multipartFile.getBytes(), new File(file.getPath() + File.separator + m210a));
            if (OkConvertUtils.isNotEmpty(str)) {
                str2 = str + File.separator + m210a;
            } else {
                str2 = m210a;
            }
            if (str2.contains(ExpConstant.BACKSLASH)) {
                str2 = str2.replace(ExpConstant.BACKSLASH, "/");
            }
            return str2;
        } catch (IOException e2) {
            log.error(e2.getMessage(), e2);
            throw new JimuReportException("文件上传失败");
        }
    }

    /* renamed from: a */
    public static File getUniqueFileName(File file) {
        File file2;
        if (!file.exists()) {
            return file;
        }
        File file3 = new File(file.getAbsolutePath());
        File parentFile = file3.getParentFile();
        int i = 1;
        String extension = FilenameUtils.getExtension(file3.getName());
        String baseName = FilenameUtils.getBaseName(file3.getName());
        do {
            int i2 = i;
            i++;
            file2 = new File(parentFile, baseName + CommonConstant.UNDERSCORE + i2 + JmConst.DIAN + extension);
        } while (file2.exists());
        return file2;
    }
}
