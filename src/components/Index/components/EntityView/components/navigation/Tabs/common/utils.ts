import { EntityConfig } from "../../../../../../../../config/entities";
import { Tab } from "../../../../../../../common/Tabs/tabs";

/**
 * Returns entity list tabs list for the tabs component.
 * @param entities - Entities config.
 * @returns tabs list.
 */
export function getEntityListTabs(entities: EntityConfig[]): Tab[] {
  return entities.map(
    ({
      annotation,
      label,
      route,
      tabIcon: icon,
      tabIconPosition: iconPosition,
    }) => ({
      annotation,
      icon,
      iconPosition,
      label,
      value: route,
    }),
  );
}

/**
 * Returns true if the entity is listed in the entity list tabs, meaning it doesn't set `excludeFromTabs`.
 * @param entity - Entity config.
 * @returns True if the entity is a tab.
 */
export function isEntityListTab(entity: EntityConfig): boolean {
  return !entity.excludeFromTabs;
}
