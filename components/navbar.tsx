'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';

export function Navbar() {
  const t = useTranslations('common');

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-lg">
            {t('home')}
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Link href="/login">
            <Button variant="ghost">{t('login')}</Button>
          </Link>
          <Link href="/signup">
            <Button>{t('signup')}</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

