'use client';

import { useLocale } from '@/lib/locale-provider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTranslations } from 'next-intl';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations('common');

  const handleLocaleChange = (newLocale: string) => {
    setLocale(newLocale as 'en' | 'ar');
  };

  return (
    <Select value={locale} onValueChange={handleLocaleChange}>
      <SelectTrigger className="w-[140px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">{t('english')}</SelectItem>
        <SelectItem value="ar">{t('arabic')}</SelectItem>
      </SelectContent>
    </Select>
  );
}

