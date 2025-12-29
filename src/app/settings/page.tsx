'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Settings, ArrowLeft, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface SettingsData {
  postbackUrl: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    postbackUrl: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/settings');
      const data = await response.json();

      if (data.success) {
        setSettings(data.data);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch settings',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Success',
          description: 'Settings saved successfully',
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to save settings',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to save settings',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleCopyPostbackUrl = () => {
    const postbackUrl = `${window.location.origin}/api/postback`;
    navigator.clipboard.writeText(postbackUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    toast({
      title: 'Copied!',
      description: 'Postback URL copied to clipboard',
    });
  };

  const postbackUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/api/postback`;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Settings</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push('/report')}>
              Reports
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        {/* Postback URL Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Postback URL</CardTitle>
            <CardDescription>
              Copy this URL and set it as your postback URL in ClickDealer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                value={postbackUrl}
                readOnly
                className="font-mono text-sm"
              />
              <Button onClick={handleCopyPostbackUrl} variant="outline">
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Postback Parameters Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Postback Parameters</CardTitle>
            <CardDescription>
              ClickDealer will send these parameters to your postback URL
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">subid</div>
                  <div className="text-xs text-muted-foreground">Sub ID from your tracking link</div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">payout</div>
                  <div className="text-xs text-muted-foreground">Lead payout amount (USD)</div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">country</div>
                  <div className="text-xs text-muted-foreground">2-letter country code (US, ID, GB, etc.)</div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">type</div>
                  <div className="text-xs text-muted-foreground">Event type: lead or click</div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">ip</div>
                  <div className="text-xs text-muted-foreground">User IP address</div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-semibold text-sm">time</div>
                  <div className="text-xs text-muted-foreground">Timestamp in ISO format</div>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-md">
                <div className="text-sm font-semibold mb-2">Example Postback Request:</div>
                <pre className="text-xs bg-background p-3 rounded overflow-x-auto">
{`POST /api/postback
{
  "subid": "your_subid_123",
  "payout": 5.50,
  "country": "ID",
  "type": "lead",
  "ip": "192.168.1.1",
  "time": "2024-01-15T10:30:00Z"
}`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Integration Settings</CardTitle>
            <CardDescription>
              Configure additional settings for your ClickDealer integration
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label htmlFor="postbackUrl" className="block text-sm font-medium mb-2">
                    Postback URL (Optional)
                  </label>
                  <Input
                    id="postbackUrl"
                    placeholder="https://yourdomain.com/api/postback"
                    value={settings.postbackUrl}
                    onChange={(e) =>
                      setSettings({ ...settings, postbackUrl: e.target.value })
                    }
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    This is a reference URL. The actual postback URL is shown above.
                  </p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? 'Saving...' : 'Save Settings'}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="mt-6 border-yellow-200 dark:border-yellow-800">
          <CardHeader>
            <CardTitle className="text-yellow-800 dark:text-yellow-400">Important Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">⚠</span>
                <span>
                  This uses in-memory storage. Data will be lost when the server restarts or after deployment.
                  For production, consider using a database service.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">ℹ</span>
                <span>
                  Make sure to add Sub ID parameters to your ClickDealer tracking links to track performance.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>
                  Use the "Add Test Data" button on the dashboard to test the integration before going live.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
