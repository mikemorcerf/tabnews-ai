import { query } from "../../../../infra/database";

export async function GET() {
  const { rows } = await query(
    `SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (SELECT count(*)::int FROM pg_stat_activity WHERE datname = $1) AS opened_connections`,
    [process.env.POSTGRES_DB],
  );

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: { database: rows[0] },
  });
}
