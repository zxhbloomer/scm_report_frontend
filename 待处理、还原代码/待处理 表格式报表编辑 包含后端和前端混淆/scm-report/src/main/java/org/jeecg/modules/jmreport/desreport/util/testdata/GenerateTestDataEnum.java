package org.jeecg.modules.jmreport.desreport.util.testdata;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/util/testdata/GenerateTestDataEnum.class */
public enum GenerateTestDataEnum {
    ID("编码", "id"),
    EMAIL("邮箱", "email"),
    PHONE("手机号", "phone"),
    SEX("性别", "sex"),
    AGE("年龄", "age"),
    ADDRESS("住址", "address"),
    PASSWORD("密码", "password");


    /* renamed from: h */
    private String text;

    /* renamed from: i */
    private String f729i;

    public String getText() {
        return this.text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getValue() {
        return this.f729i;
    }

    public void setValue(String value) {
        this.f729i = value;
    }

    GenerateTestDataEnum(String text, String value) {
        this.text = text;
        this.f729i = value;
    }

    /* renamed from: b */
    public static Object m1326b(String str) {
        if (EMAIL.f729i.equals(str)) {
            return GenerateTestDataUtil.getRandomQQEmail();
        }
        if (AGE.f729i.equals(str)) {
            return Integer.valueOf(GenerateTestDataUtil.m1329a(20, 100));
        }
        if (PHONE.f729i.equals(str)) {
            return GenerateTestDataUtil.getRandomPhone();
        }
        if (SEX.f729i.equals(str)) {
            return GenerateTestDataUtil.getRandomSex();
        }
        if (ADDRESS.f729i.equals(str)) {
            return GenerateTestDataUtil.getRandomAddress();
        }
        if (PASSWORD.f729i.equals(str)) {
            return GenerateTestDataUtil.m1334c(10);
        }
        if (ID.f729i.equals(str)) {
            return GenerateTestDataUtil.m1333b(11);
        }
        return null;
    }
}
