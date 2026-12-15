import { PageHeader } from '@@/PageHeader';
import { useTranslation } from 'react-i18next';

import { useDeleteNetworkListMutation } from '../queries/useDeleteNetworkListMutation';

import { NetworksDatatable } from './NetworksDatatable';

export function ListView() {
  const { t } = useTranslation();
  const removeMutation = useDeleteNetworkListMutation();

  return (
    <>
      <PageHeader
        title={t('pages.networkList', { defaultValue: 'Network List' })}
        breadcrumbs={[t('common.networks', { defaultValue: 'Networks' })]}
        reload
      />

      <NetworksDatatable
        onRemove={(networks) => removeMutation.mutate({ networks })}
      />
    </>
  );
}
