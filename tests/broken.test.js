import { expect, test, vi } from "vitest";

const unused = 1;

test("uses a mock", () => {
  const mock = vi.fn(() => 200);

  expect(mock()).toBe(200);
});

test("never executes its expect", () => {
  for (const status of []) {
    expect(status).toBe(200);
  }
});
