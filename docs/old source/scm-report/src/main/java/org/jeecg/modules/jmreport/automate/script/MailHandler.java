package org.jeecg.modules.jmreport.automate.script;

import java.util.Date;
import java.util.Properties;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import org.jeecg.modules.jmreport.automate.conf.JimuMailConfigBean;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.p009vo.Result;
import org.jeecg.modules.jmreport.common.util.JimuSpringContextUtils;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/* compiled from: MailHandler.java */
@Component("mailHandler")
/* renamed from: org.jeecg.modules.jmreport.automate.c.a */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/automate/c/a.class */
public class MailHandler {

    /* renamed from: b */
    private static final Logger log = LoggerFactory.getLogger(MailHandler.class);

    /* 邮箱配置Bean */
    JimuMailConfigBean jimuMailConfigBean;

    /**
     * 初始化邮件配置Bean。
     */
    public void initMailConfig() {
        if (null == this.jimuMailConfigBean) {
            this.jimuMailConfigBean = (JimuMailConfigBean) JimuSpringContextUtils.getBean(JimuMailConfigBean.class);
        }
    }

    /**
     * 发送邮件方法
     * @param recipients 收件人列表
     * @param subject 邮件标题
     * @param content 邮件正文
     * @return 返回发送结果
     */
    public Result<?> sendMail(String recipients, String subject, String content) {
        if (null == recipients || null == content) {
            return Result.error("接收人或内容为空");
        }
        initMailConfig();
        if (null == this.jimuMailConfigBean || this.jimuMailConfigBean.getEnabled() == null || !this.jimuMailConfigBean.getEnabled().booleanValue()) {
            return Result.error("邮箱发送已关闭，如使用开启配置");
        }
        Properties properties = new Properties();
        properties.setProperty("mail.transport.protocol", "smtp");
        properties.setProperty("mail.smtp.host", this.jimuMailConfigBean.getHost());
        properties.setProperty("mail.smtp.auth", "true");
        Session defaultInstance = Session.getDefaultInstance(properties);
        try {
            MimeMessage m39a = createMimeMessage(defaultInstance, recipients, subject, content);
            Transport transport = defaultInstance.getTransport();
            transport.connect(this.jimuMailConfigBean.getUsername(), this.jimuMailConfigBean.getPassword());
            transport.sendMessage(m39a, m39a.getAllRecipients());
            transport.close();
            return Result.OK("发送成功");
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            return Result.error(e.getMessage());
        }
    }

    /**
     * 构造MimeMessage对象
     * @param session 邮件会话
     * @param recipients 收件人列表
     * @param subject 邮件标题
     * @param content 邮件正文
     * @return MimeMessage 对象
     * @throws Exception 异常
     */
    private MimeMessage createMimeMessage(Session session, String recipients, String subject, String content) throws Exception {
        MimeMessage mimeMessage = new MimeMessage(session);
        mimeMessage.setFrom(new InternetAddress(this.jimuMailConfigBean.getUsername(), this.jimuMailConfigBean.getSender(), "UTF-8"));
        if (OkConvertUtils.isNotEmpty(recipients) && recipients.contains("，")) {
            recipients = recipients.replaceAll("，", JmConst.COMMA);
        }
        for (String str4 : recipients.split(JmConst.COMMA)) {
            if (OkConvertUtils.isNotEmpty(str4)) {
                mimeMessage.addRecipient(MimeMessage.RecipientType.TO, new InternetAddress(str4, str4, "UTF-8"));
            }
        }
        mimeMessage.setSubject(subject, "UTF-8");
        mimeMessage.setContent(content, "text/html;charset=UTF-8");
        mimeMessage.setSentDate(new Date());
        mimeMessage.saveChanges();
        return mimeMessage;
    }
}
