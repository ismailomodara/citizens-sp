'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Navbar } from '@/components/navbar';

interface Official {
  id: string;
  name: string;
  email: string;
  country: string;
  role: string;
}

export default function AdminDashboard() {
  const t = useTranslations('dashboard.admin');
  const tCommon = useTranslations('common');
  const [officials, setOfficials] = useState<Official[]>([
    { id: '1', name: 'Omar Khalid', email: 'omar.khalid@government.gov', country: 'Saudi Arabia', role: 'Official' },
    { id: '2', name: 'Sarah Ahmed', email: 'sarah.ahmed@government.gov', country: 'United Arab Emirates', role: 'Official' },
    { id: '3', name: 'Ali Hassan', email: 'ali.hassan@government.gov', country: 'Egypt', role: 'Official' },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newOfficial, setNewOfficial] = useState({
    name: '',
    email: '',
    country: '',
    role: 'Official',
  });

  const handleAddOfficial = () => {
    if (newOfficial.name && newOfficial.email && newOfficial.country) {
      const official: Official = {
        id: Date.now().toString(),
        ...newOfficial,
      };
      setOfficials([...officials, official]);
      setNewOfficial({ name: '', email: '', country: '', role: 'Official' });
      setIsDialogOpen(false);
    }
  };

  const handleRemoveOfficial = (id: string) => {
    setOfficials(officials.filter(off => off.id !== id));
  };

  const officialsByCountry = officials.reduce((acc, official) => {
    if (!acc[official.country]) {
      acc[official.country] = [];
    }
    acc[official.country].push(official);
    return acc;
  }, {} as Record<string, Official[]>);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
            <p className="text-muted-foreground">{t('manageOfficials')}</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>{t('addOfficial')}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('addOfficial')}</DialogTitle>
                <DialogDescription>Add a new government official</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t('name')}</Label>
                  <Input
                    value={newOfficial.name}
                    onChange={(e) => setNewOfficial({ ...newOfficial, name: e.target.value })}
                    placeholder={t('name')}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('email')}</Label>
                  <Input
                    type="email"
                    value={newOfficial.email}
                    onChange={(e) => setNewOfficial({ ...newOfficial, email: e.target.value })}
                    placeholder={t('email')}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('country')}</Label>
                  <Select
                    value={newOfficial.country}
                    onValueChange={(value) => setNewOfficial({ ...newOfficial, country: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('country')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                      <SelectItem value="United Arab Emirates">United Arab Emirates</SelectItem>
                      <SelectItem value="Egypt">Egypt</SelectItem>
                      <SelectItem value="Jordan">Jordan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('role')}</Label>
                  <Select
                    value={newOfficial.role}
                    onValueChange={(value) => setNewOfficial({ ...newOfficial, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Official">Official</SelectItem>
                      <SelectItem value="Supervisor">Supervisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddOfficial} className="w-full">
                  {tCommon('submit')}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">{t('officialsByCountry')}</h2>
            {Object.entries(officialsByCountry).map(([country, countryOfficials]) => (
              <Card key={country} className="mb-4">
                <CardHeader>
                  <CardTitle>{country}</CardTitle>
                  <CardDescription>{countryOfficials.length} official(s)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {countryOfficials.map((official) => (
                      <div
                        key={official.id}
                        className="flex justify-between items-center p-4 border rounded-lg"
                      >
                        <div>
                          <p className="font-semibold">{official.name}</p>
                          <p className="text-sm text-muted-foreground">{official.email}</p>
                          <p className="text-sm text-muted-foreground">{official.role}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            {t('editOfficial')}
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleRemoveOfficial(official.id)}
                          >
                            {t('removeOfficial')}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

