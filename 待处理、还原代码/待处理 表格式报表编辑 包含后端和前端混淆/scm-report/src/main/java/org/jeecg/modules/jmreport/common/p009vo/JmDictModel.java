package org.jeecg.modules.jmreport.common.p009vo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import org.jeecg.modules.jmreport.common.constant.JmConst;

@JsonIgnoreProperties(ignoreUnknown = true)
/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/common/vo/JmDictModel.class */
public class JmDictModel implements Serializable {
    private static final long serialVersionUID = 1;
    private String value;
    private String text;
    private String dictCode;

    public JmDictModel setValue(String value) {
        this.value = value;
        return this;
    }

    public JmDictModel setText(String text) {
        this.text = text;
        return this;
    }

    public JmDictModel setDictCode(String dictCode) {
        this.dictCode = dictCode;
        return this;
    }

    public String toString() {
        return "JmDictModel(value=" + getValue() + ", text=" + getText() + ", dictCode=" + getDictCode() + JmConst.RIGHT_BRACKET;
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof JmDictModel)) {
            return false;
        }
        JmDictModel jmDictModel = (JmDictModel) o;
        if (!jmDictModel.canEqual(this)) {
            return false;
        }
        String value = getValue();
        String value2 = jmDictModel.getValue();
        if (value == null) {
            if (value2 != null) {
                return false;
            }
        } else if (!value.equals(value2)) {
            return false;
        }
        String text = getText();
        String text2 = jmDictModel.getText();
        if (text == null) {
            if (text2 != null) {
                return false;
            }
        } else if (!text.equals(text2)) {
            return false;
        }
        String dictCode = getDictCode();
        String dictCode2 = jmDictModel.getDictCode();
        return dictCode == null ? dictCode2 == null : dictCode.equals(dictCode2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof JmDictModel;
    }

    public int hashCode() {
        String value = getValue();
        int hashCode = (1 * 59) + (value == null ? 43 : value.hashCode());
        String text = getText();
        int hashCode2 = (hashCode * 59) + (text == null ? 43 : text.hashCode());
        String dictCode = getDictCode();
        return (hashCode2 * 59) + (dictCode == null ? 43 : dictCode.hashCode());
    }

    public JmDictModel() {
    }

    public JmDictModel(String value, String text) {
        this.value = value;
        this.text = text;
    }

    public String getValue() {
        return this.value;
    }

    public String getText() {
        return this.text;
    }

    public String getDictCode() {
        return this.dictCode;
    }

    public String getTitle() {
        return this.text;
    }
}
