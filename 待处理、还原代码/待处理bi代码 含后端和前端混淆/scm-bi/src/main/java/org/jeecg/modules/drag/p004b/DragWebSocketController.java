package org.jeecg.modules.drag.p004b;

import com.alibaba.fastjson2.JSONObject;
import org.jeecg.modules.drag.config.common.Result;
import org.jeecg.modules.drag.config.websocket.DragChannelWebSocket;
import org.jeecg.modules.drag.config.websocket.DragWebSocket;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.Md5Util;
import org.jeecg.modules.jmreport.config.client.JmReportTokenClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/* compiled from: DragWebSocketController.java */
@RequestMapping({"/drag/websocket"})
@RestController("dragWebSocketController")
/* renamed from: org.jeecg.modules.drag.b.b */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/b/b.class */
public class DragWebSocketController {

    @Autowired
    private DragWebSocket webSocket;

    @Autowired
    private DragChannelWebSocket channelSocket;

    @Autowired
    @Lazy
    private JmReportTokenClient onlDragTokenClient;

    @PostMapping({"/sendData"})
    /* renamed from: a */
    public Result<String> m34a(@RequestParam(name = "chartId", required = false) String str, @RequestParam(name = "data", required = false) String str2) {
        Result<String> result = new Result<>();
        JSONObject jSONObject = new JSONObject();
        jSONObject.put("chartId", str);
        jSONObject.put("result", str2);
        this.webSocket.sendMessage(str, jSONObject.toJSONString());
        result.setResult("单发");
        return result;
    }

    @PostMapping({"/sendBtnData"})
    /* renamed from: a */
    public Result<String> m35a(@RequestBody JSONObject jSONObject) {
        Result<String> result = new Result<>();
        String m430a = Md5Util.m430a(this.onlDragTokenClient.getToken(), "UTF-8");
        JSONObject jSONObject2 = new JSONObject();
        jSONObject2.put("CMD", OnlDragConstant.DRAG);
        jSONObject2.put("result", jSONObject);
        this.channelSocket.sendMessage(m430a, jSONObject2.toJSONString());
        result.setResult("单发");
        return result;
    }
}
