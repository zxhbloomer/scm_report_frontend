// 原生组件注册元数据聚合：每次收集返回新数组与深一层新对象。
import { createDefaultFormConfig, defaultBaseConfig } from './component-metadata/defaults.js';
import getInputComponents from './component-metadata/input-components.js';
import getDateAndFileComponents from './component-metadata/date-file-components.js';
import getOrganizationComponents from './component-metadata/organization-components.js';
import getAttributeGroups from './component-metadata/attribute-groups.js';

export { createDefaultFormConfig, defaultBaseConfig, getAttributeGroups };

export function collectComponents() {
  return [...getInputComponents(), ...getDateAndFileComponents(), ...getOrganizationComponents()];
}
