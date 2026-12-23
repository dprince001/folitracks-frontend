import { test, expect } from "@playwright/test";

const publicModules = [
  ["/", "QR-ENABLED VEHICLE SERVICE SYSTEM"],
  ["/about", "Bringing Clarity & Confidence to Car Maintenance"],
  ["/services", "Making Car Servicing Simple Transparent, and Stress-free."],
  ["/terms", "Terms of Service"],
  ["/policy", "Privacy Policy"],
  ["/licensing", "Vehicle License Registration & Renewal"],
  ["/licensing/apply", "Start Vehicle Licensing Application"],
  ["/sign-up", "Welcome to Folitracks"],
  ["/login", "Access Your Vehicle Profile"],
  ["/reset-password", "Reset Password"],
  ["/forgot-password", "Forgot Password"],
  ["/admin/login", "Welcome Back Admin"],
  ["/admin/forgot-password", "Forgot Password"],
  ["/admin/reset-password", "Reset Password"],
];

test.beforeEach(async ({ page }) => {
  await page.route("https://api.folitracks.com/**", async (route) => {
    const url = route.request().url();
    let body = { data: [], status: 200 };

    if (url.includes("/vehicle") || url.includes("/admin/vehicle")) {
      body = { data: { vehicles: [], totalCount: 0 }, status: 200 };
    } else if (url.includes("/service-history")) {
      body = { data: { serviceHistory: [], totalCount: 0 }, status: 200 };
    } else if (url.includes("/vehicle-registration") || url.includes("/admin/registrations")) {
      body = { data: { registrations: [], totalCount: 0 }, status: 200 };
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(body),
    });
  });
});

for (const [path, heading] of publicModules) {
  test(`renders the public module: ${path}`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByText(heading, { exact: false }).first()).toBeVisible();
    await expect(page.getByText("404 - Page not found")).toHaveCount(0);
    await expect(page.getByText("Something went wrong")).toHaveCount(0);
  });
}

test.describe("authenticated user modules", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          accessToken: "test-user-token",
          user: {
            _id: "test-user",
            fullname: "Test Driver",
            email: "driver@example.com",
          },
        }),
      );
    });
  });

  const userModules = [
    ["/dashboard", "Welcome Test Driver"],
    ["/dashboard/vehicles", "Vehicles"],
    ["/dashboard/service-history", "Service History"],
    ["/dashboard/licensing", "Vehicle Licensing"],
    ["/dashboard/settings", "Settings"],
  ];

  for (const [path, heading] of userModules) {
    test(`renders the user module: ${path}`, async ({ page }) => {
      await page.goto(path);

      await expect(
        page.getByRole("heading", { name: heading, exact: false }).first(),
      ).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`${path.replace("/", "\\/")}/?$`));
      await expect(page.getByText("Something went wrong")).toHaveCount(0);
    });
  }
});

test.describe("authenticated admin modules", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          accessToken: "test-admin-token",
          fullname: "Test Admin",
          email: "admin@example.com",
          user: {
            fullname: "Test Admin",
            email: "admin@example.com",
          },
        }),
      );
    });
  });

  const adminModules = [
    ["/admin/dashboard", "Welcome Test Admin"],
    ["/admin/dashboard/applications", "Applications"],
    ["/admin/dashboard/service-history", "Service History"],
  ];

  for (const [path, heading] of adminModules) {
    test(`renders the admin module: ${path}`, async ({ page }) => {
      await page.goto(path);

      await expect(
        page.getByRole("heading", { name: heading, exact: false }).first(),
      ).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`${path.replace("/", "\\/")}/?$`));
      await expect(page.getByText("Something went wrong")).toHaveCount(0);
    });
  }
});
