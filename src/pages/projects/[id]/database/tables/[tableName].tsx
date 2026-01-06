import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Layout } from '@/components/layout/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import type { Project } from '@/lib/utils/types';

export default function TableEditorPage() {
  const router = useRouter();
  const { id, tableName } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout projectId={id as string} projectName={project?.name}>
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold">{tableName}</h1>
          <p className="text-muted-foreground mt-1">Manage your table data and structure</p>
        </div>

        <Tabs defaultValue="rows" className="space-y-4">
          <TabsList>
            <TabsTrigger value="rows">Rows</TabsTrigger>
            <TabsTrigger value="columns">Columns</TabsTrigger>
            <TabsTrigger value="indexes">Indexes</TabsTrigger>
            <TabsTrigger value="constraints">Constraints</TabsTrigger>
          </TabsList>

          <TabsContent value="rows">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground text-center py-12">
                  Table rows view - Use SQL Editor to query and modify data
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="columns">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground text-center py-12">
                  Column management - Use SQL Editor to alter table structure
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="indexes">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground text-center py-12">
                  Index management - Use SQL Editor to create indexes
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="constraints">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground text-center py-12">
                  Constraint management - Use SQL Editor to add constraints
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}



