package org.jeecg.modules.drag.config.p006a.p008b;

import com.fasterxml.jackson.annotation.JsonAutoDetect;
import com.fasterxml.jackson.annotation.PropertyAccessor;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.Jackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

/* compiled from: JmDragRedisConfig.java */
@Configuration("JmDragRedisConfig")
/* renamed from: org.jeecg.modules.drag.config.a.b.a */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/config/a/b/a.class */
public class JmDragRedisConfig {

    /* renamed from: a */
    private static final Logger f293a = LoggerFactory.getLogger(JmDragRedisConfig.class);

    @Bean({"jmDragRedisTemplate"})
    /* renamed from: a */
    public RedisTemplate<String, Object> m154a(RedisConnectionFactory redisConnectionFactory) {
        Jackson2JsonRedisSerializer m155a = m155a();
        RedisTemplate<String, Object> redisTemplate = new RedisTemplate<>();
        redisTemplate.setConnectionFactory(redisConnectionFactory);
        StringRedisSerializer stringRedisSerializer = new StringRedisSerializer();
        redisTemplate.setKeySerializer(stringRedisSerializer);
        redisTemplate.setValueSerializer(m155a);
        redisTemplate.setHashKeySerializer(stringRedisSerializer);
        redisTemplate.setHashValueSerializer(m155a);
        redisTemplate.afterPropertiesSet();
        return redisTemplate;
    }

    /* renamed from: a */
    private Jackson2JsonRedisSerializer m155a() {
        Jackson2JsonRedisSerializer jackson2JsonRedisSerializer = new Jackson2JsonRedisSerializer(Object.class);
        ObjectMapper objectMapper = new ObjectMapper();
        objectMapper.setVisibility(PropertyAccessor.ALL, JsonAutoDetect.Visibility.ANY);
        objectMapper.enableDefaultTyping(ObjectMapper.DefaultTyping.NON_FINAL);
        jackson2JsonRedisSerializer.setObjectMapper(objectMapper);
        return jackson2JsonRedisSerializer;
    }
}
