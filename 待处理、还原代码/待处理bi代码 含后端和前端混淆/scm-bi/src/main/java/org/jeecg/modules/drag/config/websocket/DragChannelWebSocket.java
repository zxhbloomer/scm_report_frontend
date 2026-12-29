package org.jeecg.modules.drag.config.websocket;

import com.alibaba.fastjson2.JSONObject;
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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.stereotype.Component;

@ServerEndpoint("/dragChannelSocket/{token}")
@Component("dragChannelSocket")
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/websocket/DragChannelWebSocket.class */
public class DragChannelWebSocket {
    private static final Logger log = LoggerFactory.getLogger(DragChannelWebSocket.class);
    private static ConcurrentHashMap<String, Session> sessionPool = new ConcurrentHashMap<>();
    public static final String REDIS_TOPIC_NAME = "dragChannelHandler";
    private static JmDragRedisClient jeecgRedisClient;

    @Autowired
    private void setJeecgRedisClient(JmDragRedisClient jeecgRedisClient2) {
        jeecgRedisClient = jeecgRedisClient2;
    }

    @OnOpen
    public void onOpen(Session session, @PathParam("token") String token) {
        try {
            sessionPool.put(token, session);
            log.debug("【仪表盘 WebSocket】有新的连接，总数为:" + sessionPool.size());
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("event", "connect");
            synchronized (session) {
                session.getBasicRemote().sendText(jSONObject.toJSONString());
            }
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
        }
    }

    @OnClose
    public void onClose(@PathParam("token") String token) {
        try {
            sessionPool.remove(token);
            log.debug("【仪表盘 WebSocket】连接断开，总数为:" + sessionPool.size());
        } catch (Exception e) {
            log.warn(e.getMessage(), e);
        }
    }

    @OnMessage
    public void onMessage(String message, @PathParam("token") String token) {
        if (!"ping".equals(message) && !OnlDragConstant.f175aE.equals(message)) {
            log.debug("【仪表盘 WebSocket】收到客户端消息:" + message);
        } else {
            sendMessage(token, "ping");
            log.debug("【仪表盘 WebSocket】收到客户端消息:" + message);
        }
    }

    public void pushMessage(String token, String message) {
        for (Map.Entry<String, Session> entry : sessionPool.entrySet()) {
            if (entry.getKey().contains(token)) {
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

    @OnError
    public void onError(Session session, Throwable t) {
        log.warn("【仪表盘 WebSocket】消息出现错误");
        t.printStackTrace();
    }

    public void sendMessage(String token, String message) {
        HashMap hashMap = new HashMap();
        hashMap.put("token", token);
        hashMap.put("message", message);
        jeecgRedisClient.sendMessage(REDIS_TOPIC_NAME, hashMap);
    }

    @ConditionalOnBean({RedisMessageListenerContainer.class})
    @Component(DragChannelWebSocket.REDIS_TOPIC_NAME)
    /* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/websocket/DragChannelWebSocket$DragChannelHandler.class */
    class DragChannelHandler implements MessageListener {

        @Autowired
        private RedisMessageListenerContainer redisMessageListenerContainer;
        private final DragChannelWebSocket dragChannelWebSocket;

        public DragChannelHandler(DragChannelWebSocket dragSocket) {
            this.dragChannelWebSocket = dragSocket;
        }

        @PostConstruct
        public void subscribeToChannel() {
            this.redisMessageListenerContainer.addMessageListener(this, new ChannelTopic(CommonConstant.DRAG_REDIS_TOPIC));
        }

        public void onMessage(Message messageObj, byte[] bytes) {
            String str = new String(messageObj.getBody(), StandardCharsets.UTF_8);
            try {
                ObjectMapper objectMapper = new ObjectMapper();
                Map map = (Map) objectMapper.convertValue(((Object[]) objectMapper.readValue(str, Object[].class))[1], HashMap.class);
                this.dragChannelWebSocket.pushMessage(map.get("token").toString(), map.get("message").toString());
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        }
    }
}
