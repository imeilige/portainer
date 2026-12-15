import { Database, GitBranch } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { SidebarItem } from './SidebarItem';
import { SidebarSection } from './SidebarSection';

export function AppDeliverySidebar() {
  const { t } = useTranslation();

  return (
    <SidebarSection title={t('navigation.appDelivery')}>
      <SidebarItem
        label={t('navigation.workflows')}
        to="portainer.gitops.workflows"
        icon={GitBranch}
        data-cy="portainerSidebar-workflows"
      />

      <SidebarItem
        label={t('navigation.sources')}
        to="portainer.gitops.sources"
        icon={Database}
        data-cy="portainerSidebar-sources"
      />
    </SidebarSection>
  );
}
