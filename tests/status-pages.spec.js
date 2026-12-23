import { test, expect } from "@playwright/test";

test("shows a friendly 404 page for an unknown route", async ({ page }) => {
  await page.goto("/a-route-that-does-not-exist");

  await expect(page.getByText("404 - Page not found")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "This route took a wrong turn." }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Go to homepage" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Go back" })).toBeVisible();
});

test("returns from the 404 page to the homepage", async ({ page }) => {
  await page.goto("/missing-page");
  await page.getByRole("link", { name: "Go to homepage" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByText("QR-ENABLED VEHICLE SERVICE SYSTEM"),
  ).toBeVisible();
});

test("the known homepage does not expose a crash or 404 fallback", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByText("404 - Page not found")).toHaveCount(0);
  await expect(page.getByText("Something went wrong")).toHaveCount(0);
});
