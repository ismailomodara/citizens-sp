'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';

export default function HomePage() {
  const t = useTranslations('homepage');
  const tCommon = useTranslations('common');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">{t('title')}</h1>
          <p className="text-2xl text-muted-foreground mb-6">{t('subtitle')}</p>
          <p className="text-lg max-w-2xl mx-auto mb-8">{t('description')}</p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg">{t('getStarted')}</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">{tCommon('login')}</Button>
            </Link>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t('features.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('features.issueReporting')}</CardTitle>
                <CardDescription>{t('features.issueReportingDesc')}</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t('features.serviceRequests')}</CardTitle>
                <CardDescription>{t('features.serviceRequestsDesc')}</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t('features.trackProgress')}</CardTitle>
                <CardDescription>{t('features.trackProgressDesc')}</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t('features.getUpdates')}</CardTitle>
                <CardDescription>{t('features.getUpdatesDesc')}</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
