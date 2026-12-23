import { Client } from "pg";

const config = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL, ssl: true }
  : {
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    };

export async function query(text, values) {
  const client = new Client(config);

  await client.connect();
  try {
    return await client.query(text, values);
  } finally {
    await client.end();
  }
}
