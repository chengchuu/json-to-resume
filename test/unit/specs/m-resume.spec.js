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
    ["zh-CN", "：", ["基本信息", "工作经历", "项目经验", "个人项目", "技能", "其他"]],
    ["en-US", ": ", ["Basic Information", "Work Experience", "Project Experience", "Personal Projects", "Skills", "Additional Information"]],
  ])("renders the complete %s dictionary", (locale, colon, headings) => {
    const i18n = createResumeI18n(locale);
    for (const [group, entries] of Object.entries(messages["zh-CN"])) {
      for (const key of Object.keys(entries)) {
        expect(i18n.global.te(`${group}.${key}`, locale)).toBe(true);
      }
    }
    const wrapper = mount(Resume, { global: { plugins: [i18n] } });
    expect(document.documentElement.lang).toBe(locale);
    expect(wrapper.findAll("h3").map(node => node.text())).toEqual(headings);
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
    expect(wrapper.findAll(".resume-list-circle li").map(item => item.text()))
      .toEqual(resume.projects.items[2].highlights.map(item =>
        locale === "en-US" ? english.projects.xinjiang.highlights[item.id].text : item.text,
      ));
    expect(wrapper.get(".detail-name").text()).toBe(locale === "en-US" ? "Care checklist:" : "照护清单：");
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
    for (const key of ["personInfo", "companies", "projects", "individualProjects", "skills", "others"]) {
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

  it("filters nested entries after translation without mutating the profile", () => {
    const profile = structuredClone(resume);
    const job = profile.companies.items[0];
    job.tags[0].enabled = false;
    job.products.forEach(product => { product.enabled = false; });
    profile.projects.items[2].highlights[0].enabled = false;
    profile.individualProjects.items[0].details[1].enabled = false;
    const before = structuredClone(profile);
    const wrapper = render(profile, "en-US");
    expect(wrapper.get(".project-badge").text()).toBe("Care");
    expect(wrapper.get(".resume-experience").find(".products-badges").exists()).toBe(false);
    expect(wrapper.findAll(".resume-list-circle li")).toHaveLength(3);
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
    expect(wrapper.findAll(".resume-item")).toHaveLength(6);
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
