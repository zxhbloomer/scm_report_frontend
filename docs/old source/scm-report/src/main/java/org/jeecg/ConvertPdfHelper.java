package org.jeecg;

import org.jeecg.modules.jmreport.plugin.utils.JmPackDecUtils;
import org.jeecg.modules.jmreport.plugin.utils.JmPackIoUtils;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.security.KeyFactory;
import java.security.spec.X509EncodedKeySpec;

public class ConvertPdfHelper {

    public static void main(String[] args) throws Exception {
        String key = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.pass_pem";
        String key2 = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.clsps_pem";
        String jmreport_desreport_template_components_bar_ph_setting = "D:\\2025_project\\10_all_project_develop\\99_report\\report\\193\\report\\scm-report\\src\\main\\resources\\META-INF\\.templates\\jmreport.desreport.template.components.bar_ph_setting";
//        String file = "F:\\00Project\\00_2023project\\10_wms\\02_后端\\src\\wms\\wms-report-190\\src\\main\\resources\\ftl\\jmreport.desreport.index";
        decryptFtl(key2, jmreport_desreport_template_components_bar_ph_setting    ,"JimuReportPdfHelper.class"                    );
    }

    public static void decryptFtl(String keyPath, String _filePath, String filename) throws Exception {
        System.out.println("Decrypting: " + _filePath);
        byte[] keyBytes = JmPackIoUtils.readFileToBytes(new File(keyPath));
        byte[] fileBytes = JmPackIoUtils.readFileToBytes(new File(_filePath));
        KeyFactory keyFactory = KeyFactory.getInstance("RSA");
        // TODO: 解密看看能否导出文件
        byte[] _bytes = JmPackDecUtils.decryptWithKey(fileBytes, keyFactory, keyFactory.generatePublic(new X509EncodedKeySpec(keyBytes)));

        // 将二进制数据写入文件
        try (FileOutputStream fileOutputStream = new FileOutputStream(filename)) {
            fileOutputStream.write(_bytes);
            fileOutputStream.flush();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
