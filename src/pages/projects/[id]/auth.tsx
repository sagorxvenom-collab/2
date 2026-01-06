import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Users } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/common/EmptyState';
import type { Project } from '@/lib/utils/types';

export default function AuthPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);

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

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Authentication</h1>
          <p className="text-muted-foreground mt-1">
            Manage authentication and user access
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>
              Create and manage users who can access your application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={Users}
              title="No users yet"
              description="Create an auth.users table in your database to start managing authentication"
              action={{
                label: 'Go to SQL Editor',
                onClick: () => router.push(`/projects/${id}/database/sql`),
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>JWT Settings</CardTitle>
            <CardDescription>
              Configure JWT token generation and validation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">JWT Secret</label>
              <p className="mt-1 text-sm text-muted-foreground">
                Automatically generated and stored securely
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Token Expiry</label>
              <p className="mt-1 text-sm text-muted-foreground">7 days</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



