import { expect, inject, test } from "vitest";

const url = inject("url");

test("GET /api/v1/status returns the database status", async () => {
  const response = await fetch(`${url}/api/v1/status`);
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    opened_connections: 1,
  });
});
