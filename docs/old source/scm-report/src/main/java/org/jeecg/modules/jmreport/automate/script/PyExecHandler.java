package org.jeecg.modules.jmreport.automate.script;

import org.apache.commons.io.FilenameUtils;
import org.jeecg.modules.jmreport.automate.conf.JimuRepAutomateConfigBean;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.expetion.JimuReportException;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.FileUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.*;
import java.net.URISyntaxException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.OpenOption;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/* compiled from: PyExecHandler.java */
@Component("pyExecHandler")
/* renamed from: org.jeecg.modules.jmreport.automate.c.b */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/c/b.class */
public class PyExecHandler implements DisposableBean {

    /**
     * Python脚本执行后终止分隔符
     */
    private static final String endDelimiter = "$JM$END$";

    /**
     * 临时脚本存放目录
     */
    private static final String tempDir = "/tmp/.scr/";

    @Autowired
    JimuRepAutomateConfigBean automateConfigBean;

    /* renamed from: a */
    private static final Logger log = LoggerFactory.getLogger(PyExecHandler.class);

    /**
     * 用于维护Python客户端连接的Map
     */
    private static final Map<String, PySocketClient> socketClientMap = new ConcurrentHashMap();

    /**
     * 可信的脚本文件列表
     */
    private static final List<String> scriptFileNames = new ArrayList();

    static {
        scriptFileNames.add("auto_export.py");
        scriptFileNames.add("group_render.py");
        scriptFileNames.add("group_render_socket.py");
        scriptFileNames.add("linux_printer.py");
        scriptFileNames.add("win_printer.py");
    }

    /**
     * 将传入的脚本名称集合转换为脚本名与路径的Map
     * @param strArr 脚本名称可变参数
     * @return key为脚本名称，value为脚本路径
     */
    public Map<String, String> buildScriptMap(String... strArr) {
        HashMap hashMap = new HashMap();
        if (null == strArr) {
            return hashMap;
        }
        for (String str : strArr) {
            hashMap.put(str, resolveScriptPath(str));
        }
        return hashMap;
    }

    /**
     * 根据脚本名称获取脚本在本地的路径
     * @param scriptName 脚本名称
     * @return 脚本路径
     */
    public String resolveScriptPath(String scriptName) {
        URL resource = getClass().getResource("/script/" + scriptName);
        if (null == resource) {
            throw new RuntimeException("您目前无法使用该功能");
        }
        String path = ((URL) Objects.requireNonNull(resource)).getPath();
        if (null == path || path.isEmpty()) {
            throw new RuntimeException("您目前无法使用该功能");
        }
        if (path.trim().startsWith("file:") && path.contains("jar!")) {
            path = System.getProperty("user.dir") + tempDir + scriptName;
            if (!new File(path).exists()) {
                try {
                    FileUtils.saveInputStreamToFile(getClass().getResourceAsStream("/script/" + scriptName), path);
                } catch (IOException e) {
                    throw new RuntimeException(e);
                }
            }
        } else {
            try {
                File file = new File(resource.toURI());
                if (file.exists()) {
                    path = file.getAbsolutePath();
                }
            } catch (URISyntaxException e2) {
                throw new RuntimeException(e2);
            }
        }
        return path;
    }

    /**
     * 销毁PyExecHandler时，清理临时目录
     */
    public void destroy() {
        FileUtils.isBlankOrDeleteFile(System.getProperty("user.dir") + tempDir);
    }

    /**
     * 获取或初始化一个PySocketClient
     * @param script 脚本路径
     * @param host   主机地址
     * @param port   端口号
     * @return 返回PySocketClient对象
     */
    public PySocketClient m42a(String script, String host, int port) {
        PySocketClient pySocketClient;
        if (socketClientMap.containsKey(script)) {
            pySocketClient = socketClientMap.get(script);
        } else {
            new Thread(() -> {
                Result<?> m43a = m43a(script, (String[]) new ArrayList(Arrays.asList("-h", host, "-p", port + JmConst.STRING_EMPTY)).toArray(new String[0]));
                if (!m43a.isSuccess() && m43a.getCode().intValue() != 48 && m43a.getCode().intValue() != 98) {
                    socketClientMap.remove(script);
                }
            }).start();
            pySocketClient = new PySocketClient(host, Integer.valueOf(port));
            socketClientMap.put(script, pySocketClient);
            int i2 = 0;
            while (i2 <= 10) {
                try {
                    Thread.sleep(500L);
                    i2++;
                    if (pySocketClient.m48a("ConnTest").isSuccess()) {
                    }
                } catch (InterruptedException e) {
                }
            }
            socketClientMap.remove(script);
            throw new JimuReportException("初始化python服务失败，请检查python环境。");
        }
        return pySocketClient;
    }

    /* renamed from: a */
    public Result<?> m43a(String str, String[] strArr) {
//        String pyPath = this.automateConfigBean.getPyPath();
//        if (StringUtils.isEmpty(pyPath)) {
//            if (System.getProperty("os.name").toLowerCase().startsWith("windows")) {
//                pyPath = "python.exe";
//            } else {
//                pyPath = "python";
//            }
//        }
//        if (StringUtils.isEmpty(str)) {
//            throw new RuntimeException("脚本目录不能为空");
//        }
//        if (!m44c(str)) {
//            throw new RuntimeException("脚本文件不可信");
//        }
//        try {
//            String m207a = C0031d.m207a(new String[]{pyPath, str}, strArr);
//            if (m207a.contains(f31b)) {
//                String substring = m207a.substring(m207a.indexOf(f31b) + f31b.length(), m207a.lastIndexOf(f31b));
//                Result<?> result = (Result) JSONObject.parseObject(substring, Result.class);
//                if (!result.isSuccess()) {
//                    f30a.error("执行脚本失败:" + substring);
//                }
//                return result;
//            }
//            f30a.error("执行脚本失败:" + m207a);
//            return Result.error("script exec fail");
//        } catch (IOException e) {
//            f30a.error(e.getMessage(), e);
//            return Result.error("启动Python引擎失败,请确保python环境正确安装。");
//        }
        return null;
    }

    /**
     * 校验脚本路径的可信度
     * @param scriptPath 脚本路径
     * @return 是否可信
     */
    private boolean isScriptPathTrusted(String scriptPath) {
        try {
            String name = FilenameUtils.getName(scriptPath);
            String m45b = getScriptResourceHash("/script/" + name);
            String m46a = readInputStreamToString(Files.newInputStream(new File(scriptPath).toPath(), new OpenOption[0]));
            if (scriptFileNames.contains(name)) {
                if (m45b.equals(m46a)) {
                    return true;
                }
            }
            return false;
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    /**
     * 读取classpath下的脚本，并生成哈希值
     * @param resourcePath 资源路径
     * @return 哈希值字符串
     */
    public static String getScriptResourceHash(String resourcePath) {
        if (null == PyExecHandler.class.getResource(resourcePath)) {
            throw new RuntimeException("您目前无法使用该功能");
        }
        try {
            InputStream resourceAsStream = PyExecHandler.class.getResourceAsStream(resourcePath);
            Throwable th = null;
            try {
                try {
                    String m46a = readInputStreamToString(resourceAsStream);
                    if (resourceAsStream != null) {
                        if (0 != 0) {
                            try {
                                resourceAsStream.close();
                            } catch (Throwable th2) {
                                th.addSuppressed(th2);
                            }
                        } else {
                            resourceAsStream.close();
                        }
                    }
                    return m46a;
                } finally {
                }
            } finally {
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }

    /**
     * 从输入流读取字符串内容。
     * @param inputStream 输入流
     * @return 读取的字符串
     * @throws IOException 异常
     */
    private static String readInputStreamToString(InputStream inputStream) throws IOException {
        StringBuilder sb = new StringBuilder();
        try {
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));
            Throwable th = null;
            while (true) {
                try {
                    try {
                        String readLine = bufferedReader.readLine();
                        if (readLine == null) {
                            break;
                        }
                        sb.append(readLine).append(System.lineSeparator());
                    } finally {
                    }
                } finally {
                }
            }
            if (bufferedReader != null) {
                if (0 != 0) {
                    try {
                        bufferedReader.close();
                    } catch (Throwable th2) {
                        th.addSuppressed(th2);
                    }
                } else {
                    bufferedReader.close();
                }
            }
            return sb.toString();
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return JmConst.STRING_EMPTY;
        }
    }
}
