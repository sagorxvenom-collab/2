import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Shield } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/common/EmptyState';
import type { Project } from '@/lib/utils/types';

export default function PoliciesPage() {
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
          <h1 className="text-2xl font-bold">Row Level Security Policies</h1>
          <p className="text-muted-foreground mt-1">
            Create policies to control access to your data
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>RLS Overview</CardTitle>
            <CardDescription>
              Row Level Security (RLS) allows you to control which rows in a table can be read or modified by which users.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={Shield}
              title="No policies yet"
              description="Use the SQL Editor to create RLS policies with CREATE POLICY statements"
              action={{
                label: 'Go to SQL Editor',
                onClick: () => router.push(`/projects/${id}/database/sql`),
              }}
            />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



