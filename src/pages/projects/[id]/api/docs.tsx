import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FileText, Copy } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Project } from '@/lib/utils/types';

export default function APIDocsPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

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

  const baseUrl = `http://localhost:${project?.database.port || 5432}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const curlExample = `curl '${baseUrl}/rest/v1/your_table' \\
  -H "apikey: YOUR_ANON_KEY" \\
  -H "Authorization: Bearer YOUR_ANON_KEY"`;

  const jsExample = `const { data, error } = await fetch('${baseUrl}/rest/v1/your_table', {
  headers: {
    'apikey': 'YOUR_ANON_KEY',
    'Authorization': 'Bearer YOUR_ANON_KEY'
  }
}).then(res => res.json());`;

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">API Documentation</h1>
          <p className="text-muted-foreground mt-1">
            Auto-generated REST API documentation for your database
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Base URL</CardTitle>
            <CardDescription>Use this URL for all API requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <code className="flex-1 rounded-md bg-muted px-4 py-3 font-mono text-sm">
                {baseUrl}/rest/v1
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleCopy(`${baseUrl}/rest/v1`)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            {copied && <p className="text-sm text-primary mt-2">Copied!</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Endpoints</CardTitle>
            <CardDescription>REST API endpoints for your tables</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-mono text-sm font-semibold mb-2">
                GET /rest/v1/{'{table}'}
              </h4>
              <p className="text-sm text-muted-foreground">Select rows from a table</p>
            </div>
            <div>
              <h4 className="font-mono text-sm font-semibold mb-2">
                POST /rest/v1/{'{table}'}
              </h4>
              <p className="text-sm text-muted-foreground">Insert new rows into a table</p>
            </div>
            <div>
              <h4 className="font-mono text-sm font-semibold mb-2">
                PATCH /rest/v1/{'{table}'}?id=eq.{'{id}'}
              </h4>
              <p className="text-sm text-muted-foreground">Update existing rows</p>
            </div>
            <div>
              <h4 className="font-mono text-sm font-semibold mb-2">
                DELETE /rest/v1/{'{table}'}?id=eq.{'{id}'}
              </h4>
              <p className="text-sm text-muted-foreground">Delete rows from a table</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Examples</CardTitle>
            <CardDescription>Code examples for using the API</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="curl">
              <TabsList>
                <TabsTrigger value="curl">cURL</TabsTrigger>
                <TabsTrigger value="javascript">JavaScript</TabsTrigger>
              </TabsList>
              <TabsContent value="curl">
                <div className="relative">
                  <pre className="rounded-md bg-muted p-4 overflow-x-auto">
                    <code className="text-sm">{curlExample}</code>
                  </pre>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopy(curlExample)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="javascript">
                <div className="relative">
                  <pre className="rounded-md bg-muted p-4 overflow-x-auto">
                    <code className="text-sm">{jsExample}</code>
                  </pre>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopy(jsExample)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



