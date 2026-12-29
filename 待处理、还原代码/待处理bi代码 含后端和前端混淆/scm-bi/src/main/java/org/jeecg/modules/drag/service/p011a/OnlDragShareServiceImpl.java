package org.jeecg.modules.drag.service.p011a;

import cn.hutool.core.util.RandomUtil;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.commons.lang3.StringUtils;
import org.jeecg.modules.drag.dao.OnlDragPageDao;
import org.jeecg.modules.drag.dao.OnlDragShareDao;
import org.jeecg.modules.drag.entity.OnlDragPage;
import org.jeecg.modules.drag.entity.OnlDragShare;
import org.jeecg.modules.drag.p003a.CommonConstant;
import org.jeecg.modules.drag.p003a.OnlDragConstant;
import org.jeecg.modules.drag.service.IOnlDragShareService;
import org.jeecg.modules.drag.util.OkConvertUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/* compiled from: OnlDragShareServiceImpl.java */
@Service("onlDragShareServiceImpl")
/* renamed from: org.jeecg.modules.drag.service.a.i */
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/service/a/i.class */
public class OnlDragShareServiceImpl implements IOnlDragShareService {

    @Autowired
    private OnlDragShareDao onlDragShareDao;

    @Autowired
    private OnlDragPageDao onlDragPageDao;

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public void save(OnlDragShare onlDragShare) {
        this.onlDragShareDao.insert(m207b(onlDragShare));
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public void updateByPageId(OnlDragShare onlDragShare) {
        this.onlDragShareDao.updateByDragId(m207b(onlDragShare));
    }

    /* renamed from: b */
    private static OnlDragShare m207b(OnlDragShare onlDragShare) {
        String previewUrl = onlDragShare.getPreviewUrl();
        String previewLockStatus = onlDragShare.getPreviewLockStatus();
        String shareToken = onlDragShare.getShareToken();
        if (StringUtils.isNotBlank(previewUrl)) {
            if ("1".equals(shareToken)) {
                String randomString = RandomUtil.randomString(32);
                previewUrl = previewUrl + "?shareToken=" + randomString;
                onlDragShare.setShareToken(randomString);
            } else {
                onlDragShare.setShareToken(null);
            }
            onlDragShare.setPreviewUrl(previewUrl);
        }
        if (StringUtils.isNotBlank(previewLockStatus) && previewLockStatus.equalsIgnoreCase("1")) {
            onlDragShare.setPreviewLock(RandomUtil.randomString("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 4));
        }
        onlDragShare.setLastUpdateTime(new Date());
        return onlDragShare;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public void removeById(String id) {
        this.onlDragShareDao.deleteById(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public OnlDragShare getByPageId(String id) {
        return this.onlDragShareDao.getByDragId(id);
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public Map<String, Object> verifyShareToken(String id, HttpServletRequest request) {
        HashMap hashMap = new HashMap(2);
        String parameter = request.getParameter("shareToken");
        boolean z = true;
        String str = null;
        String str2 = null;
        OnlDragShare byDragId = this.onlDragShareDao.getByDragId(id);
        OnlDragPage onlDragPage = this.onlDragPageDao.get(id);
        if (OkConvertUtils.isNotEmptyObject(byDragId)) {
            String status = byDragId.getStatus();
            String previewLockStatus = byDragId.getPreviewLockStatus();
            String shareToken = byDragId.getShareToken();
            if (StringUtils.isNotBlank(shareToken) && !shareToken.equalsIgnoreCase(parameter)) {
                str = "分享shareToken错误!";
                z = false;
            }
            OnlDragShare m208a = m208a(byDragId);
            if (!"0".equalsIgnoreCase(status)) {
                str = "分享链接已过期!";
                z = false;
            }
            if (z && "1".equalsIgnoreCase(previewLockStatus)) {
                hashMap.put("previewLock", m208a.getPreviewLock());
            }
            str2 = onlDragPage.getStyle();
        } else {
            str = OkConvertUtils.isEmptyObject(onlDragPage) ? "分享链接不存在!" : "分享链接失效!";
            z = false;
        }
        hashMap.put("effectiveToken", Boolean.valueOf(z));
        hashMap.put(CommonConstant.ERROR_MSG, str);
        hashMap.put("pageStyle", OkConvertUtils.trimOrDefault(str2, OnlDragConstant.f167aw));
        return hashMap;
    }

    @Override // org.jeecg.modules.drag.service.IOnlDragShareService
    public Map<String, Object> verifyPage(String id, HttpServletRequest request) {
        HashMap hashMap = new HashMap(2);
        if (OkConvertUtils.isEmptyObject(this.onlDragPageDao.get(id))) {
            hashMap.put(CommonConstant.ERROR_MSG, "分享链接不存在!");
            hashMap.put("pageStyle", OnlDragConstant.f167aw);
        }
        return hashMap;
    }

    /* renamed from: a */
    public OnlDragShare m208a(OnlDragShare onlDragShare) {
        Date lastUpdateTime = onlDragShare.getLastUpdateTime();
        String termOfValidity = onlDragShare.getTermOfValidity();
        String status = onlDragShare.getStatus();
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(lastUpdateTime);
        if (CommonConstant.f29x.equals(termOfValidity)) {
            calendar.add(5, 7);
        } else if ("1".equals(termOfValidity)) {
            calendar.add(5, 1);
        } else {
            return onlDragShare;
        }
        if (!new Date().before(calendar.getTime()) && "0".equalsIgnoreCase(status)) {
            onlDragShare.setStatus("1");
            this.onlDragShareDao.updateByDragId(onlDragShare);
            return onlDragShare;
        }
        return onlDragShare;
    }
}
