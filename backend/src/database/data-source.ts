import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';

import { buildTypeOrmOptions } from './typeorm.options';

// Data source used only by the TypeORM CLI (migrations).
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default new DataSource(
  buildTypeOrmOptions({
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USERNAME ?? '',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? '',
  }),
);
