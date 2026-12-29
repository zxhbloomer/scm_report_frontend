package org.jeecg.modules.jmreport.desreport.express.p015a.p016a;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import jakarta.annotation.PostConstruct;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;
import org.jeecg.modules.jmreport.desreport.express.Script;
import org.jeecg.modules.jmreport.desreport.express.enhance.p017a.CustomExpress;
import org.jeecg.modules.jmreport.desreport.express.p015a.AbstractJmExpressSupport;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.stereotype.Component;
import org.springframework.util.ReflectionUtils;

/* compiled from: CellMoreArgumentSupport.java */
@Component("cellMoreArgumentSupport")
/* renamed from: org.jeecg.modules.jmreport.desreport.express.a.a.e */
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/desreport/express/a/a/e.class */
public class CellMoreArgumentSupport extends AbstractJmExpressSupport {

    @Autowired
    private ApplicationContext applicationContext;

    /* renamed from: b */
    public static List<String> customExpressions = new ArrayList(5);

    /* renamed from: c */
    public static final String[] predefinedFunctions = {"concat", JmConst.COLOR, "CONCAT", "COLOR", "ceil", "CEIL", "floor", "FLOOR", "round", "ROUND", "cnmoney", "CNMONEY", "date_str", "DATE_STR", "round", "ROUND"};

    @Override // org.jeecg.modules.jmreport.desreport.express.p015a.AbstractC0062a
    /* renamed from: a */
    public void processScript(Script script) {
        boolean z = false;
        String text = script.getText();
        ArrayList<String> arrayList = new ArrayList();
        arrayList.addAll(Arrays.asList(predefinedFunctions));
        if (customExpressions != null && customExpressions.size() > 0) {
            arrayList.addAll(customExpressions);
        }
        for (String str : arrayList) {
            if (text.contains(str) && text.contains(JmConst.COMMA)) {
                String replace = text.replace("=" + str + "(", JmConst.STRING_EMPTY).replace(JmConst.RIGHT_BRACKET, JmConst.STRING_EMPTY);
                script.setExpression(text.replace("=", JmConst.STRING_EMPTY));
                String[] split = replace.split(JmConst.COMMA);
                HashMap hashMap = new HashMap(5);
                Pattern compile = Pattern.compile("^[A-Z]+[0-9]+$");
                for (String str2 : split) {
                    Matcher matcher = compile.matcher(str2);
                    if (matcher.find()) {
                        hashMap.put(matcher.group(0), JmConst.STRING_EMPTY);
                    }
                }
                if (OkConvertUtils.isNotEmpty(hashMap)) {
                    z = true;
                    script.setEnv(hashMap);
                }
            }
            script.setInit(z);
            if (!z && this.abstractJmExpressSupport != null) {
                this.abstractJmExpressSupport.processScript(script);
            }
        }
    }

    @PostConstruct
    /* renamed from: a */
    public void initializeCustomExpressions() {
        Object invokeMethod;
        for (Object obj : this.applicationContext.getBeansWithAnnotation(CustomExpress.class).values()) {
            for (Method method : obj.getClass().getDeclaredMethods()) {
                if (method.getName().equalsIgnoreCase("getName") && (invokeMethod = ReflectionUtils.invokeMethod(method, obj)) != null && !customExpressions.contains(invokeMethod)) {
                    customExpressions.add(invokeMethod.toString());
                }
            }
        }
    }
}
