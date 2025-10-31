'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Navbar } from '@/components/navbar';

interface CitizenRequest {
  id: string;
  citizenName: string;
  type: string;
  title: string;
  status: string;
  createdAt: string;
}

export default function OfficialDashboard() {
  const t = useTranslations('dashboard.official');
  const tCommon = useTranslations('common');
  const [requests, setRequests] = useState<CitizenRequest[]>([
    { id: '1', citizenName: 'Ahmed Ali', type: 'ID Renewal', title: 'ID Renewal Request', status: 'pending', createdAt: '2024-01-15' },
    { id: '2', citizenName: 'Fatima Hassan', type: 'License Application', title: 'Driver License Application', status: 'pending', createdAt: '2024-01-14' },
    { id: '3', citizenName: 'Mohammed Salim', type: 'Other', title: 'Birth Certificate Request', status: 'inProgress', createdAt: '2024-01-13' },
  ]);
  const [selectedRequest, setSelectedRequest] = useState<CitizenRequest | null>(null);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [updateStatus, setUpdateStatus] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');

  const handleApprove = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'approved' } : req
    ));
  };

  const handleReject = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'rejected' } : req
    ));
  };

  const handleSendUpdate = () => {
    if (selectedRequest && updateStatus) {
      setRequests(requests.map(req => 
        req.id === selectedRequest.id ? { ...req, status: updateStatus } : req
      ));
      // In a real app, this would send a notification to the citizen
      console.log('Sending update to citizen:', updateMessage);
      setIsUpdateDialogOpen(false);
      setSelectedRequest(null);
      setUpdateStatus('');
      setUpdateMessage('');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'Pending', variant: 'outline' },
      inProgress: { label: 'In Progress', variant: 'secondary' },
      approved: { label: 'Approved', variant: 'default' },
      rejected: { label: 'Rejected', variant: 'destructive' },
      completed: { label: 'Completed', variant: 'default' },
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
          <p className="text-muted-foreground">{t('manageRequests')}</p>
        </div>

        <Tabs defaultValue="pending" className="w-full">
          <TabsList>
            <TabsTrigger value="pending">{t('pendingRequests')}</TabsTrigger>
            <TabsTrigger value="all">{t('allRequests')}</TabsTrigger>
          </TabsList>
          <TabsContent value="pending" className="mt-6">
            <div className="grid gap-4">
              {requests.filter(r => r.status === 'pending').map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>
                          {request.citizenName} • {request.type} • {request.createdAt}
                        </CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(request.id)}
                      >
                        {t('approve')}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleReject(request.id)}
                      >
                        {t('reject')}
                      </Button>
                      <Dialog open={isUpdateDialogOpen && selectedRequest?.id === request.id} onOpenChange={(open) => {
                        setIsUpdateDialogOpen(open);
                        if (open) setSelectedRequest(request);
                        else setSelectedRequest(null);
                      }}>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedRequest(request)}
                          >
                            {t('sendUpdate')}
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>{t('sendUpdate')}</DialogTitle>
                            <DialogDescription>{t('updateStatus')}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label>{t('updateStatus')}</Label>
                              <Select
                                value={updateStatus}
                                onValueChange={setUpdateStatus}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder={t('updateStatus')} />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="inProgress">In Progress</SelectItem>
                                  <SelectItem value="approved">Approved</SelectItem>
                                  <SelectItem value="completed">Completed</SelectItem>
                                  <SelectItem value="rejected">Rejected</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>{t('notifyCitizen')}</Label>
                              <Input
                                value={updateMessage}
                                onChange={(e) => setUpdateMessage(e.target.value)}
                                placeholder="Update message for citizen..."
                              />
                            </div>
                            <Button onClick={handleSendUpdate} className="w-full">
                              {tCommon('submit')}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="all" className="mt-6">
            <div className="grid gap-4">
              {requests.map((request) => (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{request.title}</CardTitle>
                        <CardDescription>
                          {request.citizenName} • {request.type} • {request.createdAt}
                        </CardDescription>
                      </div>
                      {getStatusBadge(request.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm">
                      {t('viewDetails')}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

