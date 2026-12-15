import { fireEvent, render, screen } from '@testing-library/react';

import { LanguageSelector } from './LanguageSelector';

const { changeLanguage, mockUseTranslation } = vi.hoisted(() => ({
  changeLanguage: vi.fn(),
  mockUseTranslation: vi.fn((language = 'en') => ({
    i18n: { language, changeLanguage },
    t: (key: string) => key,
  })),
}));

vi.mock('react-i18next', () => ({
  useTranslation: mockUseTranslation,
}));

test('switches to Chinese and synchronizes the document language', () => {
  render(<LanguageSelector />);

  fireEvent.click(screen.getByRole('radio', { name: '简体中文' }));

  expect(changeLanguage).toHaveBeenCalledWith('zh-CN');
  expect(document.documentElement.lang).toBe('zh-CN');
});

test('marks the active language as selected', () => {
  mockUseTranslation.mockReturnValue({
    i18n: { language: 'zh-CN', changeLanguage },
    t: (key: string) => key,
  });

  render(<LanguageSelector />);

  expect(screen.getByRole('radio', { name: '简体中文' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'English' })).not.toBeChecked();
});
