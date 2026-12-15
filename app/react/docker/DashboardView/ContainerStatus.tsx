import { Heart, Power } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Icon } from '@/react/components/Icon';

interface Props {
  stats: {
    running: number;
    stopped: number;
    healthy: number;
    unhealthy: number;
  };
}

export function ContainerStatus({ stats }: Props) {
  const { t } = useTranslation();

  return (
    <div className="pull-right">
      <div>
        <div className="vertical-center space-right pr-5">
          <Icon icon={Power} mode="success" size="sm" />
          {stats.running} {t('docker.dashboard.running', { defaultValue: 'running' })}
        </div>
        <div className="vertical-center space-right">
          <Icon icon={Power} mode="danger" size="sm" />
          {stats.stopped} {t('docker.dashboard.stopped', { defaultValue: 'stopped' })}
        </div>
      </div>
      <div>
        <div className="vertical-center space-right pr-5">
          <Icon icon={Heart} mode="success" size="sm" />
          {stats.healthy} {t('docker.dashboard.healthy', { defaultValue: 'healthy' })}
        </div>
        <div className="vertical-center space-right">
          <Icon icon={Heart} mode="danger" size="sm" />
          {stats.unhealthy} {t('docker.dashboard.unhealthy', { defaultValue: 'unhealthy' })}
        </div>
      </div>
    </div>
  );
}
