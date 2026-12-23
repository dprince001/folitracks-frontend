import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test("validates email login fields", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in with Email" }).click();

  await page.getByRole("button", { name: "Sign In", exact: true }).click();

  await expect(page.getByText("Invalid email address")).toBeVisible();
  await expect(page.getByText("Password is required")).toBeVisible();
});

test("logs in with email and stores the authenticated user", async ({ page }) => {
  await page.route("**/auth/login", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: 200,
        message: "Login successful",
        data: {
          accessToken: "test-access-token",
          user: {
            id: "test-user",
            email: "driver@example.com",
            fullname: "Test Driver",
          },
        },
      }),
    });
  });

  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in with Email" }).click();
  await page.getByPlaceholder("youremail@example.com").fill("driver@example.com");
  await page.getByPlaceholder("••••••••••••").fill("password123");
  await page.getByRole("button", { name: "Sign In", exact: true }).click();

  await expect(page).toHaveURL(/\/dashboard$/);

  const userInfo = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("userInfo")),
  );
  expect(userInfo.accessToken).toBe("test-access-token");
  expect(userInfo.user.email).toBe("driver@example.com");
});

test("shows an authentication error for rejected credentials", async ({
  page,
}) => {
  await page.route("**/auth/login", async (route) => {
    await route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Invalid email or password",
      }),
    });
  });

  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in with Email" }).click();
  await page.getByPlaceholder("youremail@example.com").fill("wrong@example.com");
  await page.getByPlaceholder("••••••••••••").fill("wrong-password");
  await page.getByRole("button", { name: "Sign In", exact: true }).click();

  await expect(page.getByText("Invalid email or password")).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});
