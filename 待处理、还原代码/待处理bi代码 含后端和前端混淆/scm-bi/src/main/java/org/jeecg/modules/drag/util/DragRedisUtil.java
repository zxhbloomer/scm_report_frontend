package org.jeecg.modules.drag.util;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

/* compiled from: DragRedisUtil.java */
@Component("dragRedisUtil")
/* renamed from: org.jeecg.modules.drag.util.f */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/util/f.class */
public class DragRedisUtil {

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    /* renamed from: a */
    public boolean setExpire(String str, long j) {
        if (j > 0) {
            try {
                this.redisTemplate.expire(str, j, TimeUnit.SECONDS);
                return true;
            } catch (Exception e) {
                e.printStackTrace();
                return false;
            }
        }
        return true;
    }

    /* renamed from: a */
    public long getExpire(String str) {
        return this.redisTemplate.getExpire(str, TimeUnit.SECONDS).longValue();
    }

    /* renamed from: b */
    public boolean hasKey(String str) {
        try {
            return this.redisTemplate.hasKey(str).booleanValue();
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public void deleteKeys(String... strArr) {
        if (strArr != null && strArr.length > 0) {
            if (strArr.length == 1) {
                this.redisTemplate.delete(strArr[0]);
            } else {
                this.redisTemplate.delete(Arrays.asList(strArr));
            }
        }
    }

    /* renamed from: c */
    public Object getValue(String str) {
        if (str == null) {
            return null;
        }
        return this.redisTemplate.opsForValue().get(str);
    }

    /* renamed from: a */
    public boolean setValue(String str, Object obj) {
        try {
            this.redisTemplate.opsForValue().set(str, obj);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean setValueWithExpire(String str, Object obj, long j) {
        try {
            if (j > 0) {
                this.redisTemplate.opsForValue().set(str, obj, j, TimeUnit.SECONDS);
                return true;
            }
            setValue(str, obj);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: b */
    public long incrementValue(String str, long j) {
        if (j < 0) {
            throw new RuntimeException("递增因子必须大于0");
        }
        return this.redisTemplate.opsForValue().increment(str, j).longValue();
    }

    /* renamed from: c */
    public long decrementValue(String str, long j) {
        if (j < 0) {
            throw new RuntimeException("递减因子必须大于0");
        }
        return this.redisTemplate.opsForValue().increment(str, -j).longValue();
    }

    /* renamed from: a */
    public Object getHashValue(String str, String str2) {
        return this.redisTemplate.opsForHash().get(str, str2);
    }

    /* renamed from: d */
    public Map<Object, Object> getHashEntries(String str) {
        return this.redisTemplate.opsForHash().entries(str);
    }

    /* renamed from: a */
    public boolean setHashValues(String str, Map<String, Object> map) {
        try {
            this.redisTemplate.opsForHash().putAll(str, map);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean setHashValuesWithExpire(String str, Map<String, Object> map, long j) {
        try {
            this.redisTemplate.opsForHash().putAll(str, map);
            if (j > 0) {
                setExpire(str, j);
                return true;
            }
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean setHashValue(String str, String str2, Object obj) {
        try {
            this.redisTemplate.opsForHash().put(str, str2, obj);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean setHashValueWithExpire(String str, String str2, Object obj, long j) {
        try {
            this.redisTemplate.opsForHash().put(str, str2, obj);
            if (j > 0) {
                setExpire(str, j);
                return true;
            }
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public void deleteHashValues(String str, Object... objArr) {
        this.redisTemplate.opsForHash().delete(str, objArr);
    }

    /* renamed from: b */
    public boolean hasHashKey(String str, String str2) {
        return this.redisTemplate.opsForHash().hasKey(str, str2).booleanValue();
    }

    /* renamed from: a */
    public double incrementHashValue(String str, String str2, double d) {
        return this.redisTemplate.opsForHash().increment(str, str2, d).doubleValue();
    }

    /* renamed from: b */
    public double decrementHashValue(String str, String str2, double d) {
        return this.redisTemplate.opsForHash().increment(str, str2, -d).doubleValue();
    }

    /* renamed from: e */
    public Set<Object> getSetMembers(String str) {
        try {
            return this.redisTemplate.opsForSet().members(str);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: b */
    public boolean isMemberOfSet(String str, Object obj) {
        try {
            return this.redisTemplate.opsForSet().isMember(str, obj).booleanValue();
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: b */
    public long addSetMembers(String str, Object... objArr) {
        try {
            return this.redisTemplate.opsForSet().add(str, objArr).longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: a */
    public long addSetMembersWithExpire(String str, long j, Object... objArr) {
        try {
            Long add = this.redisTemplate.opsForSet().add(str, objArr);
            if (j > 0) {
                setExpire(str, j);
            }
            return add.longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: f */
    public long getSetSize(String str) {
        try {
            return this.redisTemplate.opsForSet().size(str).longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: c */
    public long removeSetMembers(String str, Object... objArr) {
        try {
            return this.redisTemplate.opsForSet().remove(str, objArr).longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: a */
    public List<Object> getListRange(String str, long j, long j2) {
        try {
            return this.redisTemplate.opsForList().range(str, j, j2);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: g */
    public long getListSize(String str) {
        try {
            return this.redisTemplate.opsForList().size(str).longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: d */
    public Object getListElement(String str, long j) {
        try {
            return this.redisTemplate.opsForList().index(str, j);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    /* renamed from: c */
    public boolean rightPushToList(String str, Object obj) {
        try {
            this.redisTemplate.opsForList().rightPush(str, obj);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: b */
    public boolean rightPushToListWithExpire(String str, Object obj, long j) {
        try {
            this.redisTemplate.opsForList().rightPush(str, obj);
            if (j > 0) {
                setExpire(str, j);
                return true;
            }
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean rightPushAllToList(String str, List<Object> list) {
        try {
            this.redisTemplate.opsForList().rightPushAll(str, list);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean rightPushAllToListWithExpire(String str, List<Object> list, long j) {
        try {
            this.redisTemplate.opsForList().rightPushAll(str, list);
            if (j > 0) {
                setExpire(str, j);
                return true;
            }
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: a */
    public boolean setListElement(String str, long j, Object obj) {
        try {
            this.redisTemplate.opsForList().set(str, j, obj);
            return true;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    /* renamed from: b */
    public long removeListElements(String str, long j, Object obj) {
        try {
            return this.redisTemplate.opsForList().remove(str, j, obj).longValue();
        } catch (Exception e) {
            e.printStackTrace();
            return 0L;
        }
    }

    /* renamed from: i */
//    private Set<String> m425i(String str) {
//        String str2 = str + C0009f.f201m;
//        try {
//            return (Set) this.redisTemplate.execute(redisConnection -> {
//                HashSet hashSet = new HashSet();
//                Cursor scan = redisConnection.scan(ScanOptions.scanOptions().match(str2).count(2147483647L).build());
//                while (scan.hasNext()) {
//                    hashSet.add(new String((byte[]) scan.next()));
//                }
//                return hashSet;
//            });
//        } catch (Throwable th) {
//            th.printStackTrace();
//            return null;
//        }
//    }

    /* renamed from: h */
//    public void m426h(String str) {
//        try {
//            this.redisTemplate.delete(m425i(str));
//        } catch (Throwable th) {
//            th.printStackTrace();
//        }
//    }
}
