'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Activity, DollarSign, Users, MousePointer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface PostbackData {
  id: string;
  subid: string;
  payout: number;
  country: string;
  type: 'lead' | 'click';
  ip: string;
  time: string;
}

interface Statistics {
  totalClicks: number;
  totalLeads: number;
  totalRevenue: number;
  conversionRate: number;
}

// Country code to flag emoji mapping
const countryFlags: Record<string, string> = {
  US: '🇺🇸',
  ID: '🇮🇩',
  GB: '🇬🇧',
  FR: '🇫🇷',
  DE: '🇩🇪',
  CA: '🇨🇦',
  AU: '🇦🇺',
  JP: '🇯🇵',
  IN: '🇮🇳',
  BR: '🇧🇷',
  MX: '🇲🇽',
  ES: '🇪🇸',
  IT: '🇮🇹',
  NL: '🇳🇱',
  RU: '🇷🇺',
  KR: '🇰🇷',
  CN: '🇨🇳',
  SG: '🇸🇬',
  MY: '🇲🇾',
  TH: '🇹🇭',
  VN: '🇻🇳',
  PH: '🇵🇭',
  ZA: '🇿🇦',
  AR: '🇦🇷',
  CO: '🇨🇴',
  PE: '🇵🇪',
  CL: '🇨🇱',
  PL: '🇵🇱',
  TR: '🇹🇷',
  SA: '🇸🇦',
  AE: '🇦🇪',
  NG: '🇳🇬',
  EG: '🇪🇬',
  KE: '🇰🇪',
};

function getCountryFlag(countryCode: string): string {
  return countryFlags[countryCode.toUpperCase()] || '🌐';
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function Dashboard() {
  const [postbacks, setPostbacks] = useState<PostbackData[]>([]);
  const [stats, setStats] = useState<Statistics>({
    totalClicks: 0,
    totalLeads: 0,
    totalRevenue: 0,
    conversionRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'leads' | 'clicks'>('all');
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    fetchData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch postbacks
      const postbacksRes = await fetch('/api/postback');
      const postbacksData = await postbacksRes.json();

      // Fetch statistics
      const statsRes = await fetch('/api/stats');
      const statsData = await statsRes.json();

      if (postbacksData.success && statsData.success) {
        setPostbacks(postbacksData.data);
        setStats(statsData.data);
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch data',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredPostbacks = postbacks.filter(postback => {
    if (activeTab === 'all') return true;
    return postback.type === activeTab;
  });

  const sortedPostbacks = [...filteredPostbacks].sort((a, b) =>
    new Date(b.time).getTime() - new Date(a.time).getTime()
  );

  const handleTestClick = async () => {
    try {
      const testData = [
        {
          subid: 'test_001',
          payout: 2.5,
          country: 'US',
          type: 'click' as const,
          ip: '192.168.1.1',
          time: new Date().toISOString(),
        },
        {
          subid: 'test_002',
          payout: 5.0,
          country: 'ID',
          type: 'lead' as const,
          ip: '192.168.1.2',
          time: new Date().toISOString(),
        },
        {
          subid: 'test_003',
          payout: 3.0,
          country: 'GB',
          type: 'lead' as const,
          ip: '192.168.1.3',
          time: new Date().toISOString(),
        },
      ];

      for (const data of testData) {
        await fetch('/api/postback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });
      }

      toast({
        title: 'Success',
        description: 'Test data added successfully',
      });

      await fetchData();
    } catch (error) {
      console.error('Error adding test data:', error);
      toast({
        title: 'Error',
        description: 'Failed to add test data',
        variant: 'destructive',
      });
    }
  };

  const handleClearData = async () => {
    if (!confirm('Are you sure you want to clear all data?')) {
      return;
    }

    try {
      // Clear all data
      await fetch('/api/postback', {
        method: 'DELETE',
      });

      toast({
        title: 'Success',
        description: 'All data cleared',
      });

      await fetchData();
    } catch (error) {
      console.error('Error clearing data:', error);
      toast({
        title: 'Error',
        description: 'Failed to clear data',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">ClickDealer Postback Tracker</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/report')}>
              Reports
            </Button>
            <Button variant="outline" onClick={() => router.push('/settings')}>
              Settings
            </Button>
            <Button onClick={handleTestClick} size="sm">
              Add Test Data
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
              <MousePointer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClicks}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLeads}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.conversionRate.toFixed(2)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Postback Table */}
        <Card>
          <CardHeader>
            <CardTitle>Postback History</CardTitle>
            <CardDescription>View all clicks and leads from ClickDealer</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
              <TabsList className="grid w-full max-w-[400px] grid-cols-3">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="leads">Leads</TabsTrigger>
                <TabsTrigger value="clicks">Clicks</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-4">
                <div className="rounded-md border max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Sub ID</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>IP Address</TableHead>
                        <TableHead>Payout</TableHead>
                        <TableHead>Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8">
                            Loading...
                          </TableCell>
                        </TableRow>
                      ) : sortedPostbacks.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No data available. Click "Add Test Data" to see sample data.
                          </TableCell>
                        </TableRow>
                      ) : (
                        sortedPostbacks.map((postback) => (
                          <TableRow key={postback.id}>
                            <TableCell>
                              <Badge variant={postback.type === 'lead' ? 'default' : 'secondary'}>
                                {postback.type.toUpperCase()}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium">{postback.subid}</TableCell>
                            <TableCell>
                              <span className="text-2xl">{getCountryFlag(postback.country)}</span>
                              <span className="ml-2">{postback.country}</span>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{postback.ip}</TableCell>
                            <TableCell>
                              {postback.type === 'lead' ? formatCurrency(postback.payout) : '-'}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {formatDateTime(postback.time)}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
