import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Copy, Key as KeyIcon, Eye, EyeOff } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/utils/types';

export default function APIKeysPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [showKeys, setShowKeys] = useState({ anon: false, service: false });
  const [copied, setCopied] = useState({ anon: false, service: false });

  // Mock API keys - in production, these would be generated and stored securely
  const apiKeys = {
    anon: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${id || 'project'}.anon`,
    service: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${id || 'project'}.service`,
  };

  useEffect(() => {
    if (id) {
      loadProject();
    }
  }, [id]);

  const loadProject = async () => {
    try {
      const response = await fetch(`/api/projects/${id}`);
      if (response.ok) {
        const data = await response.json();
        setProject(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleCopy = (key: 'anon' | 'service', value: string) => {
    navigator.clipboard.writeText(value);
    setCopied({ ...copied, [key]: true });
    setTimeout(() => setCopied({ ...copied, [key]: false }), 2000);
  };

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">API Keys</h1>
          <p className="text-muted-foreground mt-1">
            Manage your project API keys for authentication
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>Anon Key</span>
                  <Badge variant="outline">Public</Badge>
                </CardTitle>
                <CardDescription className="mt-2">
                  This key is safe to use in a browser if you have enabled Row Level Security for your tables and configured policies.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-2">
              <code className="flex-1 rounded-md bg-muted px-4 py-3 font-mono text-sm">
                {showKeys.anon ? apiKeys.anon : '•'.repeat(60)}
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowKeys({ ...showKeys, anon: !showKeys.anon })}
              >
                {showKeys.anon ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy('anon', apiKeys.anon)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            {copied.anon && (
              <p className="text-sm text-primary">Copied to clipboard!</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>Service Role Key</span>
                  <Badge variant="destructive">Secret</Badge>
                </CardTitle>
                <CardDescription className="mt-2">
                  This key has the ability to bypass Row Level Security. Never share it publicly.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-2">
              <code className="flex-1 rounded-md bg-muted px-4 py-3 font-mono text-sm">
                {showKeys.service ? apiKeys.service : '•'.repeat(60)}
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowKeys({ ...showKeys, service: !showKeys.service })}
              >
                {showKeys.service ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy('service', apiKeys.service)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            {copied.service && (
              <p className="text-sm text-primary">Copied to clipboard!</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-muted-foreground/20">
          <CardHeader>
            <CardTitle>Database Connection</CardTitle>
            <CardDescription>
              Connection details for direct database access
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-sm font-medium">Host</label>
              <code className="block mt-1 rounded-md bg-muted px-4 py-2 text-sm">
                {project?.database.host || 'localhost'}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">Port</label>
              <code className="block mt-1 rounded-md bg-muted px-4 py-2 text-sm">
                {project?.database.port || '5432'}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">Database</label>
              <code className="block mt-1 rounded-md bg-muted px-4 py-2 text-sm">
                {project?.database.database || 'postgres'}
              </code>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



