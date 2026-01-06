import { query } from './connection';
import type { ConnectionConfig } from './connection';
import type { Table, Column, Index, Constraint } from '../utils/types';

export async function getTables(projectId: string, config: ConnectionConfig): Promise<Table[]> {
  const result = await query(
    projectId,
    config,
    `
      SELECT 
        schemaname as schema,
        tablename as name,
        n_live_tup as row_count
      FROM pg_stat_user_tables
      ORDER BY schemaname, tablename
    `
  );

  return result.rows.map((row) => ({
    schema: row.schema,
    name: row.name,
    rowCount: parseInt(row.row_count) || 0,
  }));
}

export async function getColumns(
  projectId: string,
  config: ConnectionConfig,
  tableName: string
): Promise<Column[]> {
  const result = await query(
    projectId,
    config,
    `
      SELECT 
        c.column_name as name,
        c.data_type as type,
        c.is_nullable = 'YES' as nullable,
        c.column_default as default,
        CASE WHEN pk.column_name IS NOT NULL THEN true ELSE false END as is_primary_key,
        CASE WHEN fk.column_name IS NOT NULL THEN true ELSE false END as is_foreign_key
      FROM information_schema.columns c
      LEFT JOIN (
        SELECT ku.column_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage ku
          ON tc.constraint_name = ku.constraint_name
        WHERE tc.constraint_type = 'PRIMARY KEY'
          AND tc.table_name = $1
      ) pk ON c.column_name = pk.column_name
      LEFT JOIN (
        SELECT ku.column_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage ku
          ON tc.constraint_name = ku.constraint_name
        WHERE tc.constraint_type = 'FOREIGN KEY'
          AND tc.table_name = $1
      ) fk ON c.column_name = fk.column_name
      WHERE c.table_name = $1
      ORDER BY c.ordinal_position
    `,
    [tableName]
  );

  return result.rows.map((row) => ({
    name: row.name,
    type: row.type,
    nullable: row.nullable,
    default: row.default,
    isPrimaryKey: row.is_primary_key,
    isForeignKey: row.is_foreign_key,
  }));
}

export async function getIndexes(
  projectId: string,
  config: ConnectionConfig,
  tableName: string
): Promise<Index[]> {
  const result = await query(
    projectId,
    config,
    `
      SELECT
        indexname as name,
        indexdef as definition
      FROM pg_indexes
      WHERE tablename = $1
      ORDER BY indexname
    `,
    [tableName]
  );

  return result.rows.map((row) => ({
    name: row.name,
    columns: [],
    isUnique: row.definition.includes('UNIQUE'),
    method: 'btree',
  }));
}

export async function getConstraints(
  projectId: string,
  config: ConnectionConfig,
  tableName: string
): Promise<Constraint[]> {
  const result = await query(
    projectId,
    config,
    `
      SELECT
        tc.constraint_name as name,
        tc.constraint_type as type,
        pg_get_constraintdef(c.oid) as definition
      FROM information_schema.table_constraints tc
      JOIN pg_constraint c ON c.conname = tc.constraint_name
      WHERE tc.table_name = $1
      ORDER BY tc.constraint_type, tc.constraint_name
    `,
    [tableName]
  );

  return result.rows.map((row) => ({
    name: row.name,
    type: row.type,
    definition: row.definition,
  }));
}



