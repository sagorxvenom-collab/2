export interface Project {
  id: string;
  name: string;
  region: string;
  status: 'running' | 'stopped' | 'creating' | 'error';
  createdAt: Date;
  database: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
    containerId?: string;
  };
}

export interface Table {
  name: string;
  schema: string;
  rowCount: number;
  lastUpdated?: Date;
}

export interface Column {
  name: string;
  type: string;
  nullable: boolean;
  default?: string;
  isPrimaryKey: boolean;
  isForeignKey: boolean;
}

export interface Index {
  name: string;
  columns: string[];
  isUnique: boolean;
  method: string;
}

export interface Constraint {
  name: string;
  type: 'PRIMARY KEY' | 'FOREIGN KEY' | 'UNIQUE' | 'CHECK';
  definition: string;
}

export interface RLSPolicy {
  id: string;
  name: string;
  table: string;
  operation: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE' | 'ALL';
  using: string;
  withCheck?: string;
  enabled: boolean;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface APIKey {
  type: 'anon' | 'service_role';
  key: string;
  createdAt: Date;
}

export interface Bucket {
  id: string;
  name: string;
  public: boolean;
  createdAt: Date;
}

export interface StorageFile {
  name: string;
  path: string;
  size: number;
  type: string;
  updatedAt: Date;
}



