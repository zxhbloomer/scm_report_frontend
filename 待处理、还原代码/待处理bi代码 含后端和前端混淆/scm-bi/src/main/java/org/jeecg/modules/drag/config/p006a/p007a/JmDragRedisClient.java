package org.jeecg.modules.drag.config.p006a.p007a;

import java.util.Map;

import jakarta.annotation.Resource;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.core.RedisTemplate;

/* compiled from: JmDragRedisClient.java */
@Configuration("JmDragRedisClientConfiguration")
/* renamed from: org.jeecg.modules.drag.config.a.a.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/a/a/a.class */
public class JmDragRedisClient {

    /* renamed from: a */
    @Resource(name = "jmDragRedisTemplate")
    private RedisTemplate<String, Object> redisTemplate;

    /* renamed from: a */
    public void sendMessage(String str, Map map) {
        map.put(CommonConstant.HANDLER_NAME, str);
        this.redisTemplate.convertAndSend(CommonConstant.DRAG_REDIS_TOPIC, map);
    }
}
