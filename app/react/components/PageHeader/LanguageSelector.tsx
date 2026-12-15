import { useTranslation } from 'react-i18next';

import { SegmentedControl } from '@@/form-components/SegmentedControl';

const languageItems = [
  { id: 'zh-CN', label: '简体中文', title: '简体中文' },
  { id: 'en', label: 'English', title: 'English' },
];

export function LanguageSelector() {
  const { i18n, t } = useTranslation();
  const activeLanguage = i18n.resolvedLanguage || i18n.language;

  return (
    <SegmentedControl
      label={t('common.language', { defaultValue: 'Language' })}
      items={languageItems}
      activeId={activeLanguage.startsWith('zh') ? 'zh-CN' : 'en'}
      onChange={(language) => {
        document.documentElement.lang = language;
        void i18n.changeLanguage(language);
      }}
      size="md"
    />
  );
}
