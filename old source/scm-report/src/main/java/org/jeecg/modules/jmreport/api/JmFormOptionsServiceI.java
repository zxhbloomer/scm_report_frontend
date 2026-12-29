package org.jeecg.modules.jmreport.api;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import org.jeecg.modules.jmreport.api.vo.DeptOptionsVO;
import org.jeecg.modules.jmreport.api.vo.OptionsResult;
import org.jeecg.modules.jmreport.api.vo.RoleOptionsVO;
import org.jeecg.modules.jmreport.api.vo.UserOptionsVO;
import org.jeecg.modules.jmreport.common.constant.JmConst;
import org.jeecg.modules.jmreport.common.util.OkConvertUtils;

/* loaded from: jimureport-spring-boot-starter-1.9.3.jar:org/jeecg/modules/jmreport/api/JmFormOptionsServiceI.class */
public interface JmFormOptionsServiceI {
    default OptionsResult<UserOptionsVO> getUserList(String username, String realname, Integer pageNo, Integer pageSize, String ids, Boolean queryAll) {
        List<UserOptionsVO> subList;
        ArrayList<UserOptionsVO> arrayList = new ArrayList();
        for (int i = 0; i < 12; i++) {
            UserOptionsVO userOptionsVO = new UserOptionsVO();
            userOptionsVO.setUsername("admin" + i);
            userOptionsVO.setAvatar(JmConst.STRING_EMPTY);
            userOptionsVO.setRealname("管理员" + i);
            userOptionsVO.setId(i + JmConst.STRING_EMPTY);
            arrayList.add(userOptionsVO);
        }
        if (OkConvertUtils.isNotEmpty(ids)) {
            List asList = Arrays.asList(ids.split(JmConst.COMMA));
            subList = (List) arrayList.stream().filter(obj -> {
                return asList.contains(obj.getId());
            }).collect(Collectors.toList());
        } else {
            subList = arrayList.subList((pageNo.intValue() - 1) * 10, pageNo.intValue() * 10);
        }
        ArrayList arrayList2 = new ArrayList();
        subList.forEach(item -> {
            if (OkConvertUtils.isNotEmpty(username)) {
                if (username.equals(item.getUsername())) {
                    arrayList2.add(item);
                }
            } else {
                if (OkConvertUtils.isNotEmpty(realname)) {
                    if (realname.equals(item.getRealname())) {
                        arrayList2.add(item);
                        return;
                    }
                    return;
                }
                arrayList2.add(item);
            }
        });
        OptionsResult<UserOptionsVO> optionsResult = new OptionsResult<>();
        optionsResult.setData(arrayList2);
        optionsResult.setTotal(11);
        return optionsResult;
    }

    default OptionsResult<RoleOptionsVO> getRoleList(String roleName, Integer pageNo, Integer pageSize, String ids, Boolean queryAll) {
        List<RoleOptionsVO> subList;
        ArrayList<RoleOptionsVO> arrayList = new ArrayList();
        for (int i = 0; i < 12; i++) {
            RoleOptionsVO roleOptionsVO = new RoleOptionsVO();
            roleOptionsVO.setId(i + JmConst.STRING_EMPTY);
            roleOptionsVO.setRoleName("CEO" + i);
            arrayList.add(roleOptionsVO);
        }
        if (OkConvertUtils.isNotEmpty(ids)) {
            List asList = Arrays.asList(ids.split(JmConst.COMMA));
            subList = (List) arrayList.stream().filter(obj -> {
                return asList.contains(obj.getId());
            }).collect(Collectors.toList());
        } else {
            subList = arrayList.subList((pageNo.intValue() - 1) * 10, pageNo.intValue() * 10);
        }
        ArrayList arrayList2 = new ArrayList();
        subList.forEach(item -> {
            if (OkConvertUtils.isNotEmpty(roleName)) {
                if (roleName.equals(item.getRoleName())) {
                    arrayList2.add(item);
                    return;
                }
                return;
            }
            arrayList2.add(item);
        });
        OptionsResult<RoleOptionsVO> optionsResult = new OptionsResult<>();
        optionsResult.setData(arrayList2);
        optionsResult.setTotal(11);
        return optionsResult;
    }

    default OptionsResult<DeptOptionsVO> getDepartmentList(String departName, String parentId, String ids) {
        String departName2 = OkConvertUtils.isEmpty(departName) ? null : departName;
        String parentId2 = OkConvertUtils.isEmpty(parentId) ? null : parentId;
        String ids2 = OkConvertUtils.isEmpty(ids) ? null : ids;
        ArrayList arrayList = new ArrayList();
        if (ids2 != null && !ids2.isEmpty()) {
            if (ids2.contains("1")) {
                DeptOptionsVO deptOptionsVO = new DeptOptionsVO();
                deptOptionsVO.setId("1");
                deptOptionsVO.setDepartName("积木报表团队");
                deptOptionsVO.setParentId(JmConst.STRING_EMPTY);
                deptOptionsVO.setIzLeaf(0);
                arrayList.add(deptOptionsVO);
            }
            if (ids2.contains("2")) {
                DeptOptionsVO deptOptionsVO2 = new DeptOptionsVO();
                deptOptionsVO2.setId("2");
                deptOptionsVO2.setDepartName("研发部");
                deptOptionsVO2.setParentId("1");
                deptOptionsVO2.setIzLeaf(1);
                arrayList.add(deptOptionsVO2);
            }
            if (ids2.contains("3")) {
                DeptOptionsVO deptOptionsVO3 = new DeptOptionsVO();
                deptOptionsVO3.setId(String.valueOf(2));
                deptOptionsVO3.setDepartName("财务部1");
                deptOptionsVO3.setParentId("1");
                deptOptionsVO3.setIzLeaf(1);
                arrayList.add(deptOptionsVO3);
            }
        } else if (OkConvertUtils.isNotEmpty(departName2) && "研发部".equals(departName2)) {
            DeptOptionsVO deptOptionsVO4 = new DeptOptionsVO();
            deptOptionsVO4.setId("1");
            deptOptionsVO4.setDepartName("积木报表团队");
            deptOptionsVO4.setParentId(JmConst.STRING_EMPTY);
            deptOptionsVO4.setIzLeaf(0);
            ArrayList arrayList2 = new ArrayList();
            DeptOptionsVO deptOptionsVO5 = new DeptOptionsVO();
            deptOptionsVO5.setId("2");
            deptOptionsVO5.setDepartName("研发部");
            deptOptionsVO5.setParentId("1");
            deptOptionsVO5.setIzLeaf(1);
            arrayList2.add(deptOptionsVO5);
            deptOptionsVO4.setChildren(arrayList2);
            arrayList.add(deptOptionsVO4);
        } else if (OkConvertUtils.isEmpty(parentId2)) {
            DeptOptionsVO deptOptionsVO6 = new DeptOptionsVO();
            deptOptionsVO6.setId("1");
            deptOptionsVO6.setDepartName("积木报表团队");
            deptOptionsVO6.setParentId(JmConst.STRING_EMPTY);
            deptOptionsVO6.setIzLeaf(0);
            arrayList.add(deptOptionsVO6);
        } else if ("1".equals(parentId2)) {
            for (int i = 0; i < 2; i++) {
                DeptOptionsVO deptOptionsVO7 = new DeptOptionsVO();
                if (i == 0) {
                    deptOptionsVO7.setId(String.valueOf(i + 2));
                    deptOptionsVO7.setDepartName("研发部");
                    deptOptionsVO7.setParentId("1");
                    deptOptionsVO7.setIzLeaf(1);
                    arrayList.add(deptOptionsVO7);
                } else {
                    deptOptionsVO7.setId(String.valueOf(i + 2));
                    deptOptionsVO7.setDepartName("财务部" + i);
                    deptOptionsVO7.setParentId("1");
                    deptOptionsVO7.setIzLeaf(1);
                    arrayList.add(deptOptionsVO7);
                }
            }
        }
        OptionsResult<DeptOptionsVO> optionsResult = new OptionsResult<>();
        optionsResult.setData(arrayList);
        return optionsResult;
    }
}
