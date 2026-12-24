import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

export interface DatabaseConnectionConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

/** `ts` when running from source (ts-node / TypeORM CLI), `js` when running the compiled build. */
const fileExtension = __filename.endsWith('.ts') ? 'ts' : 'js';

/**
 * Shared TypeORM options used by both the Nest application and the TypeORM CLI.
 * Schema changes are applied exclusively through migrations: `synchronize` is always off.
 */
export function buildTypeOrmOptions(config: DatabaseConnectionConfig): DataSourceOptions {
  return {
    type: 'mysql',
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    database: config.database,
    // Connection collation; tables are created with utf8mb4 / utf8mb4_unicode_ci by the migrations.
    charset: 'utf8mb4_unicode_ci',
    timezone: 'Z',
    entities: [join(__dirname, '..', '**', `*.entity.${fileExtension}`)],
    migrations: [join(__dirname, 'migrations', `*.${fileExtension}`)],
    migrationsTableName: 'migrations',
    migrationsTransactionMode: 'each',
    synchronize: false,
    dropSchema: false,
    migrationsRun: false,
    logging: process.env.NODE_ENV === 'development' ? ['error', 'warn', 'migration'] : ['error'],
  };
}
