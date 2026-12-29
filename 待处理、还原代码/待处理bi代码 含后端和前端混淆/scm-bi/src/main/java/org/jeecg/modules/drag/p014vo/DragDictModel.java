package org.jeecg.modules.drag.p014vo;

import com.alibaba.fastjson2.JSONObject;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;

@JsonIgnoreProperties(ignoreUnknown = true)
/* loaded from: jimubi-spring-boot-starter-1.9.3.jar:org/jeecg/modules/drag/vo/DragDictModel.class */
public class DragDictModel implements Serializable {
    private static final long serialVersionUID = 1;
    private String value;
    private String text;
    private String color;
    private JSONObject jsonObject;

    public DragDictModel setValue(String value) {
        this.value = value;
        return this;
    }

    public DragDictModel setText(String text) {
        this.text = text;
        return this;
    }

    public DragDictModel setColor(String color) {
        this.color = color;
        return this;
    }

    public DragDictModel setJsonObject(JSONObject jsonObject) {
        this.jsonObject = jsonObject;
        return this;
    }

    public String toString() {
        return "DragDictModel(value=" + getValue() + ", text=" + getText() + ", color=" + getColor() + ", jsonObject=" + getJsonObject() + ")";
    }

    public boolean equals(Object o) {
        if (o == this) {
            return true;
        }
        if (!(o instanceof DragDictModel)) {
            return false;
        }
        DragDictModel dragDictModel = (DragDictModel) o;
        if (!dragDictModel.canEqual(this)) {
            return false;
        }
        String value = getValue();
        String value2 = dragDictModel.getValue();
        if (value == null) {
            if (value2 != null) {
                return false;
            }
        } else if (!value.equals(value2)) {
            return false;
        }
        String text = getText();
        String text2 = dragDictModel.getText();
        if (text == null) {
            if (text2 != null) {
                return false;
            }
        } else if (!text.equals(text2)) {
            return false;
        }
        String color = getColor();
        String color2 = dragDictModel.getColor();
        if (color == null) {
            if (color2 != null) {
                return false;
            }
        } else if (!color.equals(color2)) {
            return false;
        }
        JSONObject jsonObject = getJsonObject();
        JSONObject jsonObject2 = dragDictModel.getJsonObject();
        return jsonObject == null ? jsonObject2 == null : jsonObject.equals(jsonObject2);
    }

    protected boolean canEqual(Object other) {
        return other instanceof DragDictModel;
    }

    public int hashCode() {
        String value = getValue();
        int hashCode = (1 * 59) + (value == null ? 43 : value.hashCode());
        String text = getText();
        int hashCode2 = (hashCode * 59) + (text == null ? 43 : text.hashCode());
        String color = getColor();
        int hashCode3 = (hashCode2 * 59) + (color == null ? 43 : color.hashCode());
        JSONObject jsonObject = getJsonObject();
        return (hashCode3 * 59) + (jsonObject == null ? 43 : jsonObject.hashCode());
    }

    public DragDictModel() {
    }

    public DragDictModel(String value, String text) {
        this.value = value;
        this.text = text;
    }

    public DragDictModel(String value, String text, String color) {
        this.value = value;
        this.text = text;
        this.color = color;
    }

    public String getValue() {
        return this.value;
    }

    public String getText() {
        return this.text;
    }

    public String getColor() {
        return this.color;
    }

    public String getTitle() {
        return this.text;
    }

    public String getLabel() {
        return this.text;
    }

    public JSONObject getJsonObject() {
        return this.jsonObject;
    }
}
