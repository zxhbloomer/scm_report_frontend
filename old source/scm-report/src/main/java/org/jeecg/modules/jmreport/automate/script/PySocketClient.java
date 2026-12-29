package org.jeecg.modules.jmreport.automate.script;

import com.alibaba.fastjson2.JSONObject;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintStream;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * PySocketClient 用于通过 Socket 与 Python 服务进行通信。
 * 使用指定的主机地址和端口号进行连接，并发送字符串数据。
 */
/* compiled from: PySocketClient.java */
/* renamed from: org.jeecg.modules.jmreport.automate.c.c */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/c/c.class */
public class PySocketClient {

    /**
     * 日志记录器
     */
    private static final Logger log = LoggerFactory.getLogger(PySocketClient.class);

    /**
     * 服务端主机地址
     */
    String serverHost;

    /**
     * 服务端端口号
     */
    int serverPort;

    /**
     * 构造函数，根据传入的主机地址和端口进行初始化。
     * @param host 主机地址
     * @param port 端口号
     */
    public PySocketClient(String host, Integer port) {
        this.serverHost = "127.0.0.1";
        this.serverPort = 7065;
        if (OkConvertUtils.isNotEmpty(host)) {
            this.serverHost = host;
        }
        if (OkConvertUtils.isNotEmpty(port) && port.intValue() > 0) {
            this.serverPort = port.intValue();
        }
    }

    /**
     * 发送字符串数据给远程 Python 服务并获取结果。
     * @param data 需要发送的字符串
     * @return 返回封装为 Result 对象的响应内容
     */
    public Result<?> m48a(String data) {
        try {
            Socket socket = new Socket(this.serverHost, this.serverPort);
            Throwable th = null;
            try {
                try {
                    PrintStream printStream = new PrintStream(socket.getOutputStream());
                    // 发送数据
                    printStream.print(data);
                    // 发送结束标志
                    printStream.print("over");

                    // 接收响应
                    BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8));
                    StringBuilder sb = new StringBuilder();
                    while (true) {
                        String readLine = bufferedReader.readLine();
                        if (readLine == null) {
                            break;
                        }
                        sb.append(readLine).append('\n');
                    }
                    System.out.println("接收数据：" + sb);
                    Result<?> result = (Result) JSONObject.parseObject(sb.toString(), Result.class);
                    if (socket != null) {
                        if (0 != 0) {
                            try {
                                socket.close();
                            } catch (Throwable th2) {
                                th.addSuppressed(th2);
                            }
                        } else {
                            socket.close();
                        }
                    }
                    return result;
                } finally {
                }
            } finally {
            }
        } catch (IOException e) {
            log.error(e.getMessage(), e);
            return Result.error("error");
        }
    }
}
