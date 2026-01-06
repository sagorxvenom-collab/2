import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import { Play, Download } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import type { Project } from '@/lib/utils/types';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export default function SQLEditorPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<Project | null>(null);
  const [sql, setSql] = useState('SELECT * FROM your_table LIMIT 10;');
  const [results, setResults] = useState<any>(null);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState('');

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

  const handleExecute = async () => {
    setExecuting(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/database/sql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: id, sql }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Query execution failed');
      }

      setResults(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setExecuting(false);
    }
  };

  const handleDownloadCSV = () => {
    if (!results || !results.rows.length) return;

    const headers = results.fields.map((f: any) => f.name);
    const csv = [
      headers.join(','),
      ...results.rows.map((row: any) =>
        headers.map((h: string) => JSON.stringify(row[h] || '')).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'query_results.csv';
    a.click();
  };

  return (
    <Layout projectId={id as string} projectName={project?.name}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">SQL Editor</h1>
          <div className="flex space-x-2">
            {results && results.rows.length > 0 && (
              <Button variant="outline" size="sm" onClick={handleDownloadCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            )}
            <Button onClick={handleExecute} disabled={executing}>
              {executing ? (
                <LoadingSpinner size="sm" />
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Run Query
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="rounded-lg border overflow-hidden">
          <Editor
            height="300px"
            defaultLanguage="sql"
            value={sql}
            onChange={(value) => setSql(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>

        {error && (
          <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
            <h3 className="font-semibold text-destructive mb-2">Error</h3>
            <pre className="text-sm text-destructive whitespace-pre-wrap">{error}</pre>
          </div>
        )}

        {results && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                Results ({results.rowCount} row{results.rowCount !== 1 ? 's' : ''})
              </h3>
            </div>

            {results.rows.length === 0 ? (
              <div className="rounded-lg border p-8 text-center text-muted-foreground">
                Query executed successfully with no results
              </div>
            ) : (
              <div className="rounded-lg border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {results.fields.map((field: any) => (
                        <TableHead key={field.name}>{field.name}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.rows.map((row: any, idx: number) => (
                      <TableRow key={idx}>
                        {results.fields.map((field: any) => (
                          <TableCell key={field.name}>
                            {row[field.name] !== null && row[field.name] !== undefined
                              ? String(row[field.name])
                              : 'NULL'}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}



