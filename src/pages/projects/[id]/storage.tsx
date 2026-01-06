import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { FolderOpen, Plus } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import type { Project } from '@/lib/utils/types';

export default function StoragePage() {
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Storage</h1>
            <p className="text-muted-foreground mt-1">
              Manage files and buckets for your project
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Bucket
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Storage Buckets</CardTitle>
            <CardDescription>
              Create buckets to organize and store your files
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={FolderOpen}
              title="No buckets yet"
              description="Create your first storage bucket to start uploading files"
              action={{
                label: 'Create Bucket',
                onClick: () => alert('Bucket creation feature coming soon'),
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Storage Features</CardTitle>
            <CardDescription>What you can do with storage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-1">Public and Private Buckets</h4>
              <p className="text-sm text-muted-foreground">
                Control who can access your files with public or private buckets
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Folder Organization</h4>
              <p className="text-sm text-muted-foreground">
                Organize files into folders within buckets
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">File Upload</h4>
              <p className="text-sm text-muted-foreground">
                Upload files via API or drag & drop interface
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Signed URLs</h4>
              <p className="text-sm text-muted-foreground">
                Generate temporary signed URLs for private files
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



