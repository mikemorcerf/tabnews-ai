import { expect, inject, test } from "vitest";

const url = inject("url");

test("home returns 200 and shows Under Construction", async () => {
  const response = await fetch(url);

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Under Construction");
});

test("unknown address returns 404", async () => {
  const response = await fetch(`${url}/this-page-does-not-exist`);

  expect(response.status).toBe(404);
});
