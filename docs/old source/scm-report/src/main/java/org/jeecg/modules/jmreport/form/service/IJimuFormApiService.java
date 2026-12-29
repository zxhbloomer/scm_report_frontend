package org.jeecg.modules.jmreport.form.service;

import java.util.List;
import java.util.Map;
import org.jeecg.modules.jmreport.api.vo.DeptOptionsVO;
import org.jeecg.modules.jmreport.api.vo.OptionsResult;
import org.jeecg.modules.jmreport.api.vo.RoleOptionsVO;
import org.jeecg.modules.jmreport.api.vo.UserOptionsVO;
import org.jeecg.modules.jmreport.common.p009vo.JmDictModel;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/form/service/IJimuFormApiService.class */
public interface IJimuFormApiService {
    List<JmDictModel> getDictList(String str, String str2, Integer num, Integer num2, Boolean bool);

    List<Map<String, Object>> getTableDictList(String str, String str2, Integer num, Integer num2, Boolean bool) throws Exception;

    OptionsResult<UserOptionsVO> getUserList(String str, String str2, Integer num, Integer num2, String str3, String str4, Boolean bool);

    OptionsResult<RoleOptionsVO> getRoleList(String str, Integer num, Integer num2, String str2, String str3, Boolean bool);

    OptionsResult<DeptOptionsVO> getDepartmentList(String str, String str2, String str3, String str4);

    Map<String, Object> getPopupList(Integer num, Integer num2, String str, String str2, Boolean bool);
}
