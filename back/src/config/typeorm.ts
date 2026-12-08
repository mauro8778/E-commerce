import {config as dotenvConfig} from 'dotenv';
import{registerAs} from '@nestjs/config';
import { DataSource,DataSourceOptions }from 'typeorm';

import { existsSync } from 'fs';

const envPath = existsSync('.env') ? '.env' : existsSync('development.env') ? 'development.env' : undefined;
dotenvConfig(envPath ? { path: envPath } : undefined);

const databaseUrl = process.env.DATABASE_URL;
const useSsl = process.env.DB_SSL === 'true' || Boolean(databaseUrl);

const config = {
    type: 'postgres',
    ...(databaseUrl
      ? { url: databaseUrl }
      : {
          host: process.env.DB_HOST,
          port: process.env.DB_PORT as unknown as number,
          username: process.env.DB_USERNAME,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
        }),
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    schema: process.env.DB_SCHEMA || 'public',
    entities: ['dist/**/*.entity{.ts,.js}'],
    autoLoadEntities: true,
    logging: process.env.NODE_ENV !== 'production',
    synchronize: process.env.DB_SYNC === 'true' || process.env.NODE_ENV !== 'production',
    dropSchema: false,
    migrations: ['dist/migrations/*{.ts,.js}'],
}
export default registerAs('typeorm', () => config)
export const connectionSource = new DataSource(config as DataSourceOptions)