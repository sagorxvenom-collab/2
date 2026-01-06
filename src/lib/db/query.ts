import { query } from './connection';
import type { ConnectionConfig } from './connection';

export async function executeSQL(
  projectId: string,
  config: ConnectionConfig,
  sql: string
): Promise<{ rows: any[]; rowCount: number; fields: any[] }> {
  try {
    const result = await query(projectId, config, sql);
    
    return {
      rows: result.rows,
      rowCount: result.rowCount || 0,
      fields: result.fields,
    };
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export async function getRows(
  projectId: string,
  config: ConnectionConfig,
  tableName: string,
  options: {
    limit?: number;
    offset?: number;
    orderBy?: string;
    orderDir?: 'ASC' | 'DESC';
  } = {}
): Promise<any[]> {
  const limit = options.limit || 50;
  const offset = options.offset || 0;
  const orderBy = options.orderBy || 'id';
  const orderDir = options.orderDir || 'ASC';

  const result = await query(
    projectId,
    config,
    `SELECT * FROM "${tableName}" ORDER BY "${orderBy}" ${orderDir} LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  return result.rows;
}

export async function insertRow(
  projectId: string,
  config: ConnectionConfig,
  tableName: string,
  data: Record<string, any>
): Promise<any> {
  const columns = Object.keys(data);
  const values = Object.values(data);
  const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');

  const result = await query(
    projectId,
    config,
    `INSERT INTO "${tableName}" (${columns.map(c => `"${c}"`).join(', ')}) VALUES (${placeholders}) RETURNING *`,
    values
  );

  return result.rows[0];
}

export async function updateRow(
  projectId: string,
  config: ConnectionConfig,
  tableName: string,
  id: any,
  data: Record<string, any>
): Promise<any> {
  const columns = Object.keys(data);
  const values = Object.values(data);
  const setClause = columns.map((col, i) => `"${col}" = $${i + 1}`).join(', ');

  const result = await query(
    projectId,
    config,
    `UPDATE "${tableName}" SET ${setClause} WHERE id = $${columns.length + 1} RETURNING *`,
    [...values, id]
  );

  return result.rows[0];
}

export async function deleteRow(
  projectId: string,
  config: ConnectionConfig,
  tableName: string,
  id: any
): Promise<boolean> {
  await query(
    projectId,
    config,
    `DELETE FROM "${tableName}" WHERE id = $1`,
    [id]
  );

  return true;
}



