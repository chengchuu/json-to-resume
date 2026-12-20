const { expect, test } = require("@playwright/test");

test("keeps the original resume layout on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("./");
  await expect(page.locator(".product-badge").first()).toBeVisible();
  await expect(page.locator(".resume-item-between")).toHaveCSS("flex-direction", "row");
  await expect(page.locator(".company").first()).toHaveCSS("flex-direction", "row");
  for (const selector of [".project-name", ".project-badges", ".products-badges"]) {
    await expect(page.locator(selector).first()).toHaveCSS("flex-wrap", "nowrap");
  }
  await expect(page.locator(".content-description").first()).toHaveCSS("overflow-wrap", "normal");
});

test("renders the sole resume page without browser errors", async ({ page, baseURL }) => {
  const pageErrors = [];
  const failedResources = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    if (new URL(response.url()).origin === new URL(baseURL).origin && response.status() >= 400) {
      failedResources.push(response.url());
    }
  });
  page.on("requestfailed", request => {
    if (new URL(request.url()).origin === new URL(baseURL).origin) failedResources.push(request.url());
  });

  await page.goto("./");
  await expect(page).toHaveURL(baseURL);
  await expect(page).toHaveTitle("猫宁-初级喂猫师");
  await expect(page.locator(".resume-title h1")).toHaveText("初级喂猫师");
  await expect(page.locator(".project-badge").first()).toBeVisible();
  await expect(page.locator(".skill-progress .progress-bar").first()).toBeVisible();
  await expect(page.locator(".resume-footer")).toContainText("💖 制作人： Cheng（完）");
  const progress = page.getByRole("progressbar", { name: "喂猫", exact: true });
  await expect(progress).toHaveAttribute("aria-valuenow", "95");
  const fraction = await progress.evaluate(bar => bar.offsetWidth / bar.parentElement.offsetWidth);
  expect(fraction).toBeCloseTo(0.95, 2);
  await expect(page.locator(".product-badge").first()).toHaveAttribute("href", "https://example.com/");
  await expect(page.locator(".product-badge").first()).toHaveAttribute("target", "_blank");
  await expect(page.locator(".resume-item.hide")).toHaveCount(0);
  await expect(page.locator(".project-detail")).toHaveCount(2);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator(".resume-info-name").first()).toHaveText("姓名：");
  await expect(page).toHaveURL(baseURL);
  await expect(page.locator(".resume-title h1")).toHaveText("初级喂猫师");
  await expect(page).toHaveTitle("猫宁-初级喂猫师");
  const work = page.locator(".resume-item").filter({ hasText: "工作经历" });
  const entries = work.locator(".resume-experience");
  await entries.first().evaluate(element => element.classList.add("hide-in-print"));
  await page.emulateMedia({ media: "print" });
  const highlights = page.locator(".content-description > .resume-list-circle > li");
  await expect(highlights).toHaveCount(4);
  await expect(highlights.first()).toHaveCSS("break-inside", "avoid");
  await expect(entries.first()).toBeHidden();
  await expect(entries.last()).toBeVisible();
  await expect(entries.last()).toHaveCSS("break-inside", "avoid");
  await expect(entries.last().locator(".content-title")).toHaveCSS("break-after", "avoid");
  await entries.last().evaluate(element => element.classList.add("allow-print-break"));
  await expect(entries.last()).toHaveCSS("break-inside", "auto");
  await expect(entries.last().locator(".content-description")).toHaveCSS("orphans", "3");
  await expect(entries.last().locator(".content-description")).toHaveCSS("widows", "3");
  await entries.evaluateAll(items => items.forEach(item => item.classList.add("hide-in-print")));
  await expect(entries.last()).toBeHidden();
  await expect(work.getByRole("heading", { name: "工作经历" })).toBeVisible();
  await page.emulateMedia({ media: "screen" });
  await expect(entries.first()).toBeVisible();
  if (process.env.E2E_MODE) {
    for (const file of ["robots.txt", "sitemap.xml"]) {
      const response = await page.request.get(new URL(file, baseURL).href);
      expect(response.status()).toBe(200);
      expect(await response.text()).toContain("https://chengchuu.github.io/json-to-resume/");
    }
  }
  expect(pageErrors).toEqual([]);
  expect(failedResources).toEqual([]);
});
