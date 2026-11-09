import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: process.env.SCHEMA_PATH!,
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
