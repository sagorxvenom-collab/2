import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Settings as SettingsIcon, AlertTriangle } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import type { Project } from '@/lib/utils/types';

export default function SettingsPage() {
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

  const handleDeleteProject = async () => {
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/projects');
      } else {
        alert('Failed to delete project');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to delete project');
    }
  };

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your project settings and configuration
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Project Information</CardTitle>
            <CardDescription>General information about your project</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Project Name</label>
              <p className="mt-1 text-muted-foreground">{project?.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Project ID</label>
              <code className="block mt-1 text-sm text-muted-foreground">{id}</code>
            </div>
            <div>
              <label className="text-sm font-medium">Region</label>
              <div className="mt-1">
                <Badge variant="outline">{project?.region}</Badge>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Status</label>
              <div className="mt-1">
                <Badge variant={project?.status === 'running' ? 'default' : 'secondary'}>
                  {project?.status}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Created</label>
              <p className="mt-1 text-muted-foreground">
                {project?.createdAt && new Date(project.createdAt).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Database Configuration</CardTitle>
            <CardDescription>Database connection details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Host</label>
              <code className="block mt-1 text-sm text-muted-foreground">
                {project?.database.host}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">Port</label>
              <code className="block mt-1 text-sm text-muted-foreground">
                {project?.database.port}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">Database</label>
              <code className="block mt-1 text-sm text-muted-foreground">
                {project?.database.database}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">User</label>
              <code className="block mt-1 text-sm text-muted-foreground">
                {project?.database.user}
              </code>
            </div>
            <div>
              <label className="text-sm font-medium">Container ID</label>
              <code className="block mt-1 text-sm text-muted-foreground truncate">
                {project?.database.containerId}
              </code>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <span>Danger Zone</span>
            </CardTitle>
            <CardDescription>
              Irreversible actions that will permanently affect your project
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete Project</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the project,
                    all its data, and stop the Docker container.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteProject}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete Project
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}



