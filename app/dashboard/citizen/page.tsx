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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Navbar } from '@/components/navbar';

interface Request {
  id: string;
  type: string;
  title: string;
  status: string;
  createdAt: string;
}

export default function CitizenDashboard() {
  const t = useTranslations('dashboard.citizen');
  const tCommon = useTranslations('common');
  const [requests, setRequests] = useState<Request[]>([
    { id: '1', type: 'ID Renewal', title: 'ID Renewal Request', status: 'pending', createdAt: '2024-01-15' },
    { id: '2', type: 'License Application', title: 'Driver License Application', status: 'inProgress', createdAt: '2024-01-10' },
  ]);
  
  const [newRequest, setNewRequest] = useState({
    type: '',
    title: '',
    description: '',
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateRequest = () => {
    if (newRequest.type && newRequest.title) {
      const request: Request = {
        id: Date.now().toString(),
        type: newRequest.type,
        title: newRequest.title,
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
      };
      setRequests([...requests, request]);
      setNewRequest({ type: '', title: '', description: '' });
      setIsDialogOpen(false);
    }
  };

  const handleWithdraw = (id: string) => {
    setRequests(requests.filter(req => req.id !== id));
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: t('pending'), variant: 'outline' },
      inProgress: { label: t('inProgress'), variant: 'secondary' },
      approved: { label: t('approved'), variant: 'default' },
      rejected: { label: t('rejected'), variant: 'destructive' },
      completed: { label: t('completed'), variant: 'default' },
    };
    const statusInfo = statusMap[status] || statusMap.pending;
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>{t('makeRequest')}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('newRequest')}</DialogTitle>
                <DialogDescription>{t('requestDetails')}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t('requestType')}</Label>
                  <Select
                    value={newRequest.type}
                    onValueChange={(value) => setNewRequest({ ...newRequest, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('requestType')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="idRenewal">{t('idRenewal')}</SelectItem>
                      <SelectItem value="licenseApplication">{t('licenseApplication')}</SelectItem>
                      <SelectItem value="other">{t('other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('requestTitle')}</Label>
                  <Input
                    value={newRequest.title}
                    onChange={(e) => setNewRequest({ ...newRequest, title: e.target.value })}
                    placeholder={t('requestTitle')}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t('description')}</Label>
                  <Input
                    value={newRequest.description}
                    onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                    placeholder={t('description')}
                  />
                </div>
                <Button onClick={handleCreateRequest} className="w-full">
                  {tCommon('submit')}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">{t('myRequests')}</TabsTrigger>
            <TabsTrigger value="pending">{t('pending')}</TabsTrigger>
            <TabsTrigger value="inProgress">{t('inProgress')}</TabsTrigger>
            <TabsTrigger value="completed">{t('completed')}</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-6">
            <div className="grid gap-4">
              {requests.map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>{request.type} • {request.createdAt}</CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleWithdraw(request.id)}
                      >
                        {t('withdraw')}
                      </Button>
                      <Button variant="outline" size="sm">
                        {t('updateRequest')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="pending">
            <div className="grid gap-4">
              {requests.filter(r => r.status === 'pending').map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>{request.type} • {request.createdAt}</CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="inProgress">
            <div className="grid gap-4">
              {requests.filter(r => r.status === 'inProgress').map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>{request.type} • {request.createdAt}</CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="completed">
            <div className="grid gap-4">
              {requests.filter(r => r.status === 'completed').map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>{request.type} • {request.createdAt}</CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

