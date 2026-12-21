import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import Resume from "@/components/m-resume.vue";
import Experience from "@/components/m-resume-experience.vue";
import english from "@/i18n/en-US.example.js";
import resume from "@/conf/resume.example.js";
import { createResumeI18n, messages, resolveLocale } from "@/i18n/index.js";

describe("resume localization", () => {
  it.each([
    ["zh", "zh-CN"],
    ["zh-Hans", "zh-CN"],
    ["en", "en-US"],
    ["en-GB", "en-US"],
    ["fr-FR", "zh-CN"],
    ["invalid_tag", "zh-CN"],
    [undefined, "zh-CN"],
  ])("resolves %s to %s", (language, expected) => {
    expect(resolveLocale(language)).toBe(expected);
  });

  it.each([
    ["zh-CN", "：", ["基本信息", "工作经历", "项目经验", "开源贡献", "个人项目", "技术分享", "专业技能"]],
    ["en-US", ": ", ["Basic Information", "Work Experience", "Project Experience", "Open Source Contributions", "Personal Projects", "Writing & Speaking", "Technical Skills"]],
  ])("renders the complete %s dictionary", (locale, colon, headings) => {
    const i18n = createResumeI18n(locale);
    for (const [group, entries] of Object.entries(messages["zh-CN"])) {
      for (const key of Object.keys(entries)) {
        expect(i18n.global.te(`${group}.${key}`, locale)).toBe(true);
      }
    }
    const wrapper = mount(Resume, { global: { plugins: [i18n] } });
    expect(document.documentElement.lang).toBe(locale);
    const expected = resume.others.enabled ? [...headings, i18n.global.t("sections.others")] : headings;
    expect(wrapper.findAll("h3").map(node => node.text())).toEqual(expected);
    expect(wrapper.get(".resume-info-name").element.textContent).toBe((locale === "en-US" ? "Name" : "姓名") + colon);
    const content = locale === "en-US" ? english : resume;
    const company = locale === "en-US" ? english.companies["rabbit-tech"] : resume.companies.items[0];
    const switcher = wrapper.get(".language-switch");
    expect(switcher.findAll("[lang]").map(item => item.text())).toEqual(["中文", "English"]);
    expect(switcher.get("span[aria-current=true]").attributes("lang")).toBe(locale);
    expect(switcher.get("button").attributes("lang")).not.toBe(locale);
    expect(switcher.get("[aria-hidden=true]").text()).toBe("|");
    expect(wrapper.get("h1").text()).toBe(content.title);
    expect(document.title).toBe(content.pageAndFileName);
    expect(wrapper.get(".content-description").text()).toBe(company.description);
    expect(wrapper.get(".product-name").text()).toBe(locale === "en-US" ? "Black Cat Detective" : "黑猫警长");
    expect(wrapper.get(".progress-bar").attributes("aria-label")).toBe(locale === "en-US" ? "Feeding" : "喂猫");
    expect(wrapper.findAll(".project-highlights li").map(item => item.text()))
      .toEqual(resume.projects.items[2].highlights.map(item =>
        locale === "en-US" ? english.projects.xinjiang.highlights[item.id].text : item.text,
      ));
    const personal = wrapper.findAll(".resume-item").find(section => section.get("h3").text() === headings[4]);
    expect(personal.find(".resume-experience").exists()).toBe(false);
    const projects = personal.findAll(".patent-item");
    expect(projects).toHaveLength(3);
    projects.forEach((row, index) => {
      const project = resume.individualProjects.items[index];
      const text = locale === "en-US" ? english.individualProjects[project.id] : project;
      expect(row.text()).toContain(text.name);
      expect(row.findAll("a")).toHaveLength(1);
      expect(row.get("a").text()).toBe(text.linkContent);
      expect(row.get("a").attributes("href")).toBe(project.link);
    });
    const sharing = wrapper.findAll(".resume-item").find(section => section.get("h3").text() === headings[5]);
    expect(sharing.text()).toContain(locale === "en-US" ? "Article: Modeling" : "技术文章：用 TypeScript");
    expect(sharing.text()).toContain(locale === "en-US" ? "Talk: Building" : "演讲：用 React");
    const links = sharing.findAll("a");
    expect(links[0].text()).toBe(locale === "en-US" ? "Read article" : "阅读原文");
    expect(links[1].text()).toBe(locale === "en-US" ? "View slides" : "查看幻灯片");
    expect(links[1].attributes("href")).toBe("https://example.com/talks/react-care-checklist");
    expect(wrapper.find(".resume-footer").exists()).toBe(false);
    if (locale === "en-US") expect(wrapper.findAll(".resume-item").map(item => item.text()).join("")).not.toMatch(/\p{Script=Han}/u);
    wrapper.unmount();
  });

  it.each([
    ["zh-CN", "邮箱：", "（2017 年 9 月 - 2021 年 6 月）", "2022 年 6 月 - 至今"],
    ["en-US", "Email:", "(9/2017 - 6/2021)", "6/2022 - Present"],
  ])("formats labels and date ranges in %s", (locale, email, education, work) => {
    const wrapper = mount(Resume, { global: { plugins: [createResumeI18n(locale)] } });
    expect(wrapper.findAll(".resume-info-name")[2].text()).toBe(email);
    expect(wrapper.get(".resume-small").text()).toBe(education);
    expect(wrapper.get(".company").text().replace(/\s+/g, " ")).toContain(work);
    wrapper.unmount();
  });

  it("omits the button and its layout when only the original is available", () => {
    const wrapper = mount(Resume, {
      props: { profile: { ...resume, defaultLocale: "en-US", locale: "en-US" } },
      global: { plugins: [createResumeI18n("en-US")] },
    });
    expect(wrapper.find(".language-switch").exists()).toBe(false);
    expect(wrapper.get(".resume-title").classes()).not.toContain("has-language-switch");
    wrapper.unmount();
  });

  it("uses the original language throughout when the requested language is unavailable", ({ onTestFinished }) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    onTestFinished(() => warn.mockRestore());
    const profile = { ...resume, title: "Original", defaultLocale: "en-US", locale: "zh-CN" };
    const wrapper = mount(Resume, {
      props: { profile },
      global: { plugins: [createResumeI18n(profile.locale)] },
    });
    expect(wrapper.find(".language-switch").exists()).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("No usable zh-CN translation"));
    expect(document.documentElement.lang).toBe("en-US");
    expect(wrapper.get("h3").text()).toBe("Basic Information");
    expect(wrapper.get("h1").text()).toBe("Original");
    wrapper.unmount();
  });

  it("keeps custom labels and a single date without an implied end date", () => {
    const wrapper = mount(Resume, {
      global: { plugins: [createResumeI18n("en-US")] },
      props: {
        profile: {
          ...resume,
          personInfo: { left: [{ id: "award", label: "Award", value: "Gold", startDate: "2024-01" }], right: [] },
        },
      },
    });
    expect(wrapper.get(".resume-info-name").element.textContent).toBe("Award: ");
    expect(wrapper.get(".resume-small").text()).toBe("(1/2024)");
    wrapper.unmount();
  });
});

describe("section visibility", () => {
  function render (profile, locale = "zh-CN") {
    return mount(Resume, {
      props: { profile },
      global: { plugins: [createResumeI18n(locale)] },
    });
  }

  it.each(["disabled", "empty", "all items disabled"])("omits entire sections when %s", state => {
    const profile = structuredClone(resume);
    for (const key of ["personInfo", "companies", "projects", "openSourceContributions", "individualProjects", "skills", "writingAndSpeaking", "others"]) {
      const section = profile[key];
      if (state === "disabled") section.enabled = false;
      for (const list of key === "personInfo" ? [section.left, section.right] : [section.items]) {
        if (state === "empty") list.length = 0;
        if (state === "all items disabled") list.forEach(item => { item.enabled = false; });
      }
    }
    const wrapper = render(profile);
    expect(wrapper.find(".resume-item").exists()).toBe(false);
    expect(wrapper.get("h1").text()).toBe(resume.title);
    wrapper.unmount();
  });

  it("requires explicit opt-in for additional information", () => {
    const profile = structuredClone(resume);
    delete profile.others.enabled;
    const wrapper = render(profile);
    expect(wrapper.text()).not.toContain("USHOWART");
    expect(wrapper.findAll("h3")).toHaveLength(7);
    wrapper.unmount();
  });

  it("restores bilingual optional entries and hides empty sections", async () => {
    const profile = structuredClone(resume);
    profile.others.enabled = true;
    const wrapper = render(profile, "en-US");
    const last = () => wrapper.findAll(".resume-item").at(-1);
    expect(last().get("h3").text()).toBe("Additional Information");
    expect(last().findAll("a").map(link => link.text())).toEqual(["Tianshan, Changning", "View Album", "View Checklist"]);
    expect(last().text()).toContain("Volunteering:");
    expect(last().text()).toContain("Summary:");
    await wrapper.get(".language-switch button").trigger("click");
    expect(wrapper.findAll("h3").slice(-3).map(node => node.text())).toEqual(["技术分享", "专业技能", "其他"]);
    expect(last().text()).toContain("自我总结");
    expect(last().findAll("a").map(link => link.text())).toEqual(["长宁天山", "查看相册", "查看准备清单"]);
    const others = structuredClone(profile.others);
    others.items.forEach(item => { item.enabled = false; });
    await wrapper.setProps({ profile: { ...profile, others } });
    expect(last().get("h3").text()).toBe("专业技能");
    wrapper.unmount();
  });

  it.each([["zh-CN", "。"], ["en-US", "."]])("preserves configured %s punctuation before links", (locale, period) => {
    const profile = structuredClone(resume);
    profile.others.enabled = true;
    const wrapper = render(profile, locale);
    const rows = wrapper.findAll(".resume-item").at(-1).findAll(".patent-item");
    for (const id of ["photo-journal", "workshop"]) {
      const index = profile.others.items.findIndex(item => item.id === id);
      const entry = locale === "en-US" ? english.others[id] : profile.others.items[index];
      expect(entry.name.endsWith(period)).toBe(id === "workshop");
      expect(entry.linkContent).not.toMatch(/[。.]$/);
      expect(rows[index].text()).toBe(entry.name + entry.linkContent);
      expect(rows[index].get("a").text()).toBe(entry.linkContent);
    }
    wrapper.unmount();
  });

  it.each([["zh-CN", "："], ["en-US", ": "]])("keeps the %s topic and description before the link", (locale, colon) => {
    const entry = { id: "meetup", name: "Meetup", description: "Notes.", link: "https://example.com", linkContent: "More" };
    const wrapper = render({ ...resume, others: { enabled: true, items: [entry] } }, locale);
    const row = wrapper.findAll(".patent-item").at(-1);
    expect(row.text()).toBe("Meetup" + colon + "Notes.More");
    expect(row.get("a").text()).toBe("More");
    wrapper.unmount();
  });

  it("accepts a custom heading, plain topics and links without captions", () => {
    const others = {
      enabled: true,
      title: "社区活动",
      items: [
        { id: "meetup", name: "交流会", link: "https://example.com/" },
        { id: "service", name: "志愿服务" },
        { id: "draft", name: "草稿", enabled: false },
      ],
    };
    const wrapper = render({ ...resume, others });
    const section = wrapper.findAll(".resume-item").at(-1);
    expect(section.get("h3").text()).toBe("社区活动");
    expect(section.findAll("a")).toHaveLength(1);
    const rows = section.findAll(".patent-item");
    expect(rows[0].get("a.resume-inline-link").text()).toBe(others.items[0].link);
    expect(rows[0].text()).toBe(others.items[0].name + others.items[0].link);
    expect(rows[1].text()).toBe("志愿服务");
    expect(rows[1].find(".resume-inline-link").exists()).toBe(false);
    expect(section.text()).not.toContain("草稿");
    wrapper.unmount();
  });

  it("keeps enabled items in order and preserves the remaining personal information column", () => {
    const profile = structuredClone(resume);
    delete profile.skills.enabled;
    profile.skills.items[0].enabled = false;
    profile.skills.items[1].enabled = true;
    profile.personInfo.left.forEach(item => { item.enabled = false; });
    profile.companies.items[0].enabled = false;
    profile.companies.items[1].hideInPrint = true;
    profile.companies.items[1].allowPrintBreak = true;
    const wrapper = render(profile, "en-US");
    expect(wrapper.findAll(".resume-item-between ul").map(column => column.findAll("li").length)).toEqual([0, 3]);
    expect(wrapper.get(".skill-name").text()).toBe("Walking");
    expect(wrapper.findAll(".skill-item")).toHaveLength(7);
    expect(wrapper.text()).not.toContain("Shanghai Rabbit Tech");
    const entry = wrapper.get(".resume-experience");
    expect(entry.text()).toContain("Shenzhen Meow Education");
    expect(entry.classes()).toEqual(expect.arrayContaining(["hide-in-print", "allow-print-break"]));
    wrapper.unmount();
  });

  it("groups translated contributions by repository and filters individual entries", () => {
    const profile = structuredClone(resume);
    const [ts, react] = profile.openSourceContributions.items;
    react.enabled = false;
    ts.hideInPrint = true;
    ts.allowPrintBreak = true;
    ts.contributions.unshift(
      { id: "hidden", enabled: false, type: "pr", number: 1, description: "Hidden" },
      { id: "invalid", type: "issue", number: -1, description: "Invalid" },
      { id: "report", type: "issue", number: 2, description: "Report" },
    );
    const wrapper = render(profile, "en-US");
    const section = wrapper.findAll(".resume-item").find(item => item.get("h3").text() === "Open Source Contributions");
    expect(section.findAll(".resume-experience")).toHaveLength(1);
    expect(section.get(".resume-experience").classes()).toEqual(expect.arrayContaining(["hide-in-print", "allow-print-break"]));
    expect(section.findAll("li a").map(link => link.attributes("href"))).toEqual([
      "https://github.com/microsoft/TypeScript/issues/2",
      "https://github.com/microsoft/TypeScript/pull/51865",
      "https://github.com/microsoft/TypeScript/pull/46827",
      "https://github.com/microsoft/TypeScript/pull/39094",
    ]);
    expect(section.text()).toContain(english.openSourceContributions.typescript.contributions["const-type-parameters"].description);
    expect(section.text()).not.toContain("Hidden");
    wrapper.unmount();
  });

  it("does not generate misleading GitHub links for invalid contribution records", () => {
    const profile = structuredClone(resume);
    const [ts, react] = profile.openSourceContributions.items;
    ts.contributions = [
      { id: "unknown", type: "other", number: 2 },
      { id: "zero", type: "pr", number: 0 },
      { id: "fraction", type: "issue", number: 1.5 },
    ];
    react.repository = "react";
    const wrapper = render(profile);
    expect(wrapper.text()).not.toContain("开源贡献");
    wrapper.unmount();
  });

  it("omits repositories with no visible contributions and their empty section", () => {
    const profile = structuredClone(resume);
    const [ts, react] = profile.openSourceContributions.items;
    ts.contributions = [];
    react.contributions.forEach(item => { item.enabled = false; });
    const wrapper = render(profile);
    expect(wrapper.text()).not.toContain("开源贡献");
    expect(wrapper.find('a[href^="https://github.com/"]').exists()).toBe(false);
    wrapper.unmount();
  });

  it("keeps personal projects compact and respects visibility and print options", () => {
    const profile = structuredClone(resume);
    const items = profile.individualProjects.items;
    items.length = 1;
    items.push(
      { id: "hidden", enabled: false, name: "Hidden", link: "https://example.com/hidden" },
      {
        id: "demo", name: "Demo", link: "https://example.com/demo", linkContent: "GitHub",
        description: "Extra", iconName: "line-cat", hideInPrint: true, allowPrintBreak: true,
      },
    );
    const wrapper = render(profile);
    const personal = wrapper.findAll(".resume-item").find(section => section.get("h3").text() === "个人项目");
    const rows = personal.findAll(".patent-item");
    expect(rows).toHaveLength(2);
    expect(rows[0].classes()).toContain("keep-together");
    expect(rows[1].classes()).toContain("hide-in-print");
    expect(rows[1].classes()).not.toContain("keep-together");
    expect(rows[1].text()).toBe(items[2].name + items[2].linkContent);
    expect(rows[1].find(".icon-line-cat").exists()).toBe(false);
    wrapper.unmount();
  });

  it("filters nested entries after translation without mutating the profile", () => {
    const profile = structuredClone(resume);
    const job = profile.companies.items[0];
    job.tags[0].enabled = false;
    job.products.forEach(product => { product.enabled = false; });
    profile.projects.items[2].highlights[0].enabled = false;
    profile.projects.items[0].details = [
      { id: "checklist", name: "Care checklist", value: "Food" },
      { id: "handover", name: "Handover notes", value: "Notes", enabled: false },
    ];
    const before = structuredClone(profile);
    const wrapper = render(profile, "en-US");
    expect(wrapper.get(".project-badge").text()).toBe("Care");
    expect(wrapper.get(".resume-experience").find(".products-badges").exists()).toBe(false);
    expect(wrapper.findAll(".project-highlights li")).toHaveLength(3);
    expect(wrapper.text()).not.toContain("Sayram Lake");
    expect(wrapper.findAll(".project-detail")).toHaveLength(1);
    expect(wrapper.text()).not.toContain("Handover notes");
    expect(profile).toEqual(before);
    wrapper.unmount();
  });
});

describe("resume rendering", () => {
  it("preserves the title, highlights, personal projects, and skill values", () => {
    const wrapper = mount(Resume, { global: { plugins: [createResumeI18n(resume.locale)] } });
    expect(document.title).toBe(resume.pageAndFileName);
    expect(wrapper.find(".resume-title h1").text()).toBe(resume.title);
    expect(wrapper.find(".resume-small").text()).toContain("2017");
    expect(wrapper.find(".content-description > ul").exists()).toBe(true);
    expect(wrapper.findAll(".resume-item")).toHaveLength(resume.others.enabled ? 8 : 7);
    wrapper.findAll('[role="progressbar"]').forEach((bar, index) => {
      const skill = resume.skills.items[index];
      expect(bar.attributes("aria-label")).toBe(skill.name);
      expect(bar.attributes("aria-valuenow")).toBe(String(skill.level));
      expect(bar.attributes("aria-valuemax")).toBe("100");
      expect(bar.element.style.width).toBe(skill.level + "%");
      expect(bar.element.parentElement.style.height).toBe("12px");
    });
    wrapper.unmount();
  });

  it("preserves badges, optional links, colors, detail HTML, and print markers", () => {
    const wrapper = mount(Experience, {
      global: { plugins: [createResumeI18n("en-US")] },
      props: {
        title: "Projects",
        projects: [{
          name: "Project",
          hideInPrint: true,
          tags: [{ name: "Tag", bgc: "orange" }],
          descriptionHtml: "<strong>Description</strong>",
          details: [{ name: "Detail", valueHtml: "<em>Value</em>" }],
          products: [
            { name: "Linked", link: "https://example.com/", bgc: "cyan", bgcColor: "#123456" },
            { name: "Plain" },
            { name: "Empty link", link: "" },
          ],
        }],
      },
    });
    expect(wrapper.find(".project-badge").classes()).toEqual(expect.arrayContaining(["badge", "badge-pill", "badge-secondary", "orange"]));
    const badges = wrapper.findAll(".product-badge");
    expect(badges[0].element.tagName).toBe("A");
    expect(badges[0].attributes("href")).toBe("https://example.com/");
    expect(badges[0].attributes("target")).toBe("_blank");
    expect(badges[0].attributes("rel")).toBe("noopener");
    expect(badges[0].element.style.backgroundColor).toBe("rgb(18, 52, 86)");
    expect(badges).toHaveLength(3);
    for (const badge of badges.slice(1)) {
      expect(badge.element.tagName).toBe("SPAN");
      expect(badge.attributes("href")).toBeUndefined();
      expect(badge.attributes("target")).toBeUndefined();
      expect(badge.attributes("rel")).toBeUndefined();
    }
    expect(wrapper.find(".content-description strong").text()).toBe("Description");
    expect(wrapper.get(".detail-name").element.textContent).toBe("Detail: ");
    expect(wrapper.find(".detail-content em").text()).toBe("Value");
    expect(wrapper.find(".resume-experience").classes()).toContain("hide-in-print");
    wrapper.unmount();
  });

  it("renders regular text and highlights literally", () => {
    const wrapper = mount(Experience, {
      props: {
        title: "Projects",
        projects: [{
          name: "<b>Project</b>",
          description: "<strong>Description</strong>",
          highlights: [{ id: "first", text: "<i>Highlight</i>" }],
        }],
      },
    });
    expect(wrapper.find(".products-badges").exists()).toBe(false);
    expect(wrapper.get(".project-name").text()).toBe("<b>Project</b>");
    expect(wrapper.get(".content-description").text()).toContain("<strong>Description</strong>");
    expect(wrapper.get(".list-group-item").text()).toBe("<i>Highlight</i>");
    wrapper.unmount();
  });

  it("allows only opted-in projects to split across printed pages", () => {
    const wrapper = mount(Experience, {
      props: {
        title: "Projects",
        projects: [{ name: "Short" }, { name: "Long", allowPrintBreak: true }],
      },
    });
    const entries = wrapper.findAll(".resume-experience");
    expect(entries[0].classes()).not.toContain("allow-print-break");
    expect(entries[1].classes()).toContain("allow-print-break");
    wrapper.unmount();
  });

  it("hides an empty experience section", () => {
    const wrapper = mount(Experience, { props: { projects: [], title: "Empty" } });
    expect(wrapper.find(".resume-item").exists()).toBe(false);
    expect(wrapper.findAll(".resume-experience")).toHaveLength(0);
    wrapper.unmount();
  });
});
