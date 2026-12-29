package org.jeecg.modules.drag.config.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import jakarta.annotation.PostConstruct;
import jakarta.websocket.OnClose;
import jakarta.websocket.OnError;
import jakarta.websocket.OnMessage;
import jakarta.websocket.OnOpen;
import jakarta.websocket.Session;
import jakarta.websocket.server.PathParam;
import jakarta.websocket.server.ServerEndpoint;
import org.jeecg.modules.drag.config.p006a.p007a.JmDragRedisClient;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.stereotype.Component;
import org.springframework.util.ErrorHandler;

@ServerEndpoint("/websocket/drag/{chartId}")
@Component("dragWebSocket")
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/websocket/DragWebSocket.class */
public class DragWebSocket {
    private static final Logger log = LoggerFactory.getLogger(DragWebSocket.class);
    private static ConcurrentHashMap<String, Session> sessionPool = new ConcurrentHashMap<>();
    public static final String REDIS_TOPIC_NAME = "dragSocketHandler";
    private static JmDragRedisClient jmDragRedisClient;

    @Autowired
    private void setJeecgRedisClient(JmDragRedisClient jmDragRedisClient2) {
        jmDragRedisClient = jmDragRedisClient2;
    }

    @OnOpen
    public void onOpen(Session session, @PathParam("chartId") String chartId) {
        try {
            sessionPool.put(chartId, session);
            log.debug("【仪表盘 WebSocket】有新的连接，总数为:" + sessionPool.size());
        } catch (Exception e) {
        }
    }

    @OnClose
    public void onClose(@PathParam("chartId") String chartId) {
        try {
            sessionPool.remove(chartId);
            log.debug("【仪表盘 WebSocket】连接断开，总数为:" + sessionPool.size());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void pushMessage(String chartId, String message) {
        for (Map.Entry<String, Session> entry : sessionPool.entrySet()) {
            if (entry.getKey().contains(chartId)) {
                Session value = entry.getValue();
                try {
                    synchronized (value) {
                        log.debug("【仪表盘 WebSocket】推送单人消息:" + message);
                        value.getBasicRemote().sendText(message);
                    }
                } catch (Exception e) {
                    log.error(e.getMessage(), e);
                }
            }
        }
    }

    @OnMessage
    public void onMessage(String message) {
        if (!"ping".equals(message) && !OnlDragConstant.f175aE.equals(message)) {
            log.debug("【仪表盘 WebSocket】收到客户端消息:" + message);
        } else {
            log.debug("【仪表盘 WebSocket】收到客户端消息:" + message);
        }
    }

    @OnError
    public void onError(Session session, Throwable t) {
        log.warn("【仪表盘 WebSocket】消息出现错误");
        t.printStackTrace();
    }

    public void sendMessage(String chartId, String message) {
        HashMap hashMap = new HashMap();
        hashMap.put("chartId", chartId);
        hashMap.put("message", message);
        jmDragRedisClient.sendMessage(REDIS_TOPIC_NAME, hashMap);
    }

    @ConditionalOnBean({RedisMessageListenerContainer.class})
    @Component(DragWebSocket.REDIS_TOPIC_NAME)
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/websocket/DragWebSocket$RedisSocketHandler.class */
    class RedisSocketHandler implements MessageListener {

        @Autowired
        private RedisMessageListenerContainer container;
        private final DragWebSocket dragWebSocket;

        public RedisSocketHandler(DragWebSocket dragWebSocket) {
            this.dragWebSocket = dragWebSocket;
        }

        /* renamed from: org.jeecg.modules.drag.config.websocket.DragWebSocket$RedisSocketHandler$1 */
        /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/websocket/DragWebSocket$RedisSocketHandler$1.class */
        class C00331 implements ErrorHandler {
            C00331() {
            }

            public void handleError(Throwable t) {
                DragWebSocket.log.warn("消息监听器中的错误: " + t.getMessage());
            }
        }

        @PostConstruct
        public void subscribeToChannel() {
            this.container.addMessageListener(this, new ChannelTopic(CommonConstant.DRAG_REDIS_TOPIC));
            this.container.setErrorHandler(new ErrorHandler() { // from class: org.jeecg.modules.drag.config.websocket.DragWebSocket.RedisSocketHandler.1
                void C00331() {
                }

                public void handleError(Throwable t) {
                    DragWebSocket.log.warn("消息监听器中的错误: " + t.getMessage());
                }
            });
        }

        public void onMessage(Message messageObj, byte[] bytes) {
            String str = new String(messageObj.getBody(), StandardCharsets.UTF_8);
            try {
                ObjectMapper objectMapper = new ObjectMapper();
                if (OkConvertUtils.isNotEmptyObject(messageObj)) {
                    Object[] objArr = (Object[]) objectMapper.readValue(str, Object[].class);
                    if (OkConvertUtils.isNotEmptyObject(objArr)) {
                        Map map = (Map) objectMapper.convertValue(objArr[1], HashMap.class);
                        this.dragWebSocket.pushMessage(map.get("chartId").toString(), map.get("message").toString());
                    }
                }
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        }
    }
}
