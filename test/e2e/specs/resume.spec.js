const { expect, test } = require("@playwright/test");
const { others } = require("../../../src/conf/resume.example.js").default;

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

test("centers list icons on the first line when text wraps", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "English" }).click();
  const row = page.locator(".patent-item").filter({ has: page.locator('span[class^="icon-"]') }).last();
  for (const media of ["screen", "print"]) {
    await page.emulateMedia({ media });
    const metrics = await row.evaluate(element => {
      element.style.width = "320px";
      const [icon, text] = element.children;
      const rect = icon.getBoundingClientRect();
      const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
      return {
        lines: text.offsetHeight / lineHeight,
        offset: rect.top + rect.height / 2 - text.getBoundingClientRect().top - lineHeight / 2,
        width: rect.width,
        height: rect.height,
      };
    });
    expect(metrics.lines).toBeGreaterThan(1);
    expect(Math.abs(metrics.offset)).toBeLessThan(1);
    expect(metrics.width).toBe(metrics.height);
  }
});

test("spaces inline links without brackets and wraps only oversized labels", async ({ page }) => {
  await page.goto("./");
  const links = page.locator(".resume-list-circle li a, .patent-item a");
  await expect(links).toHaveCount(others.enabled ? 15 : 12);
  for (const link of await links.all()) {
    const gap = await link.evaluate(anchor => {
      const text = document.createRange();
      text.selectNodeContents(anchor.parentElement);
      text.setEndBefore(anchor);
      return anchor.getBoundingClientRect().left - text.getBoundingClientRect().right;
    });
    expect(gap).toBeCloseTo(8, 0);
    await expect(link.locator("..")).not.toContainText(/\[|\]/);
  }

  const preview = page.getByRole("link", { name: "在线预览" });
  const layout = await preview.evaluate(anchor => {
    const row = anchor.parentElement;
    const height = anchor.offsetHeight;
    row.style.width = "150px";
    const movedIntact = anchor.offsetTop > row.offsetTop && anchor.offsetHeight === height;
    anchor.textContent = "https://example.com/" + "x".repeat(100);
    return { movedIntact, wrapped: anchor.offsetHeight > height, fits: row.scrollWidth <= row.clientWidth };
  });
  expect(layout).toEqual({ movedIntact: true, wrapped: true, fits: true });
});

test("switches the displayed language without changing the URL or print layout", async ({ page, baseURL }) => {
  await page.goto("./");
  const switcher = page.locator(".language-switch");
  const button = switcher.getByRole("button");
  const current = switcher.locator("span[aria-current=true]");
  await expect(switcher.locator(":scope > *")).toHaveText(["中文", "|", "English"]);
  await expect(current).toHaveText("中文");
  await expect(current).toHaveCSS("font-weight", "600");
  await expect(button).toHaveCSS("text-decoration-line", "underline");
  const title = page.locator("h1");
  const original = await title.boundingBox();
  await expect(button).toHaveText("English");
  await expect(button).toHaveAttribute("lang", "en-US");
  await button.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
  await expect(page).toHaveTitle("Mao Ning - Junior Cat Sitter");
  await expect(title).toHaveText("Junior Cat Sitter");
  await expect(page.locator(".resume-info-name").first()).toHaveText("Name:");
  await expect(page.locator(".company").first()).toContainText("Shanghai Rabbit Tech");
  await expect(page.locator(".company").first()).toContainText("6/2022");
  const contributions = page.locator(".resume-item").filter({ hasText: "Open Source Contributions" });
  await expect(contributions.getByRole("link", { name: "TypeScript" })).toHaveAttribute("href", "https://github.com/microsoft/TypeScript");
  await expect(contributions.getByRole("link", { name: "PR #51865" })).toHaveAttribute("href", "https://github.com/microsoft/TypeScript/pull/51865");
  await expect(contributions.getByRole("link", { name: "Issue #24502" })).toHaveAttribute("href", "https://github.com/react/react/issues/24502");
  await expect(contributions.locator("li a")).toHaveText([
    "PR #51865", "PR #46827", "PR #39094", "Issue #24502", "Issue #14920", "PR #14068",
  ]);
  await expect(contributions).toContainText("Added const type parameters");
  await expect(contributions).not.toContainText("Example:");
  await expect(switcher.locator(":scope > *")).toHaveText(["中文", "|", "English"]);
  await expect(current).toHaveText("English");
  await expect(button).toHaveText("中文");
  await expect(button).toHaveCSS("text-decoration-line", "underline");
  await expect(page).toHaveURL(baseURL);

  await page.emulateMedia({ media: "print" });
  await expect(switcher).toHaveCSS("display", "none");
  await expect(contributions.locator(".resume-experience").first()).toHaveCSS("break-inside", "avoid");
  const personal = page.locator(".resume-item").filter({ hasText: "Personal Projects" });
  await expect(personal.locator(".patent-item").first()).toHaveCSS("break-inside", "avoid");
  await expect(personal.getByRole("link", { name: "Live Demo" })).toBeVisible();
  await expect(personal.getByRole("link", { name: "Live Demo" })).toHaveCSS("margin-inline-start", "8px");
  await expect(contributions.locator("li").first()).toHaveCSS("break-inside", "avoid");
  await expect(title).toHaveText("Junior Cat Sitter");
  await page.emulateMedia({ media: "screen" });
  await button.press("Enter");
  await expect(button).toBeFocused();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page).toHaveTitle("猫宁-初级喂猫师");
  await expect(title).toHaveText("初级喂猫师");
  expect(await title.boundingBox()).toEqual(original);
  await button.click();
  await page.reload();
  await expect(title).toHaveText("初级喂猫师");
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
  const lastSection = page.locator(".m-resume > .resume-item:visible").last();
  await expect(lastSection).toHaveCSS("border-bottom-width", "1px");
  await expect(page.locator(".resume-footer")).toHaveCount(0);
  const progress = page.getByRole("progressbar", { name: "喂猫", exact: true });
  await expect(progress).toHaveAttribute("aria-valuenow", "95");
  const fraction = await progress.evaluate(bar => bar.offsetWidth / bar.parentElement.offsetWidth);
  expect(fraction).toBeCloseTo(0.95, 2);
  await expect(page.locator(".product-badge").first()).toHaveAttribute("href", "https://example.com/");
  await expect(page.locator(".product-badge").first()).toHaveAttribute("target", "_blank");
  await expect(page.locator(".resume-item")).toHaveCount(others.enabled ? 8 : 7);
  const contributions = page.locator(".resume-item").filter({ hasText: "开源贡献" });
  await expect(contributions).toContainText("为泛型参数引入 const 修饰符");
  await expect(contributions).not.toContainText("示例：");
  const personal = page.locator(".resume-item").filter({ hasText: "个人项目" });
  await expect(personal.getByRole("link")).toHaveText(["在线预览", "查看模板", "打开地图"]);
  await expect(personal.locator(".resume-experience")).toHaveCount(0);
  await expect(page.locator(".products-badges:empty")).toHaveCount(0);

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
  await expect(lastSection).toHaveCSS("border-bottom-width", "1px");
  const highlights = page.locator(".project-highlights > li");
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
