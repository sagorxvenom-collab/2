import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Table as TableIcon, RefreshCw } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { TableSkeleton } from '@/components/common/SkeletonLoader';
import type { Table as TableType, Project } from '@/lib/utils/types';

export default function TablesPage() {
  const router = useRouter();
  const { id } = router.query;
  const [tables, setTables] = useState<TableType[]>([]);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (id) {
      loadProject();
      loadTables();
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

  const loadTables = async () => {
    try {
      const response = await fetch(`/api/database/tables?projectId=${id}`);
      if (!response.ok) {
        throw new Error('Failed to load tables');
      }
      const data = await response.json();
      setTables(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadTables();
  };

  if (loading) {
    return (
      <Layout projectId={id as string} projectName={project?.name}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Tables</h1>
          </div>
          <TableSkeleton />
        </div>
      </Layout>
    );
  }

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Tables</h1>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {tables.length === 0 ? (
          <EmptyState
            icon={TableIcon}
            title="No tables found"
            description="Create your first table using the SQL editor or import existing data"
            action={{
              label: 'Go to SQL Editor',
              onClick: () => router.push(`/projects/${id}/database/sql`),
            }}
          />
        ) : (
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Schema</TableHead>
                  <TableHead className="text-right">Rows</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tables.map((table) => (
                  <TableRow
                    key={`${table.schema}.${table.name}`}
                    className="cursor-pointer"
                    onClick={() => router.push(`/projects/${id}/database/tables/${table.name}`)}
                  >
                    <TableCell className="font-medium">{table.name}</TableCell>
                    <TableCell className="text-muted-foreground">{table.schema}</TableCell>
                    <TableCell className="text-right">{table.rowCount.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </Layout>
  );
}



