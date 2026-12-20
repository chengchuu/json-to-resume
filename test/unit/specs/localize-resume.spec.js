import { afterEach, describe, expect, it, vi } from "vitest";
import { availableLocales, localizeResume } from "@/i18n/localize-resume.js";
import resume from "@/conf/resume.example.js";

describe("available resume languages", () => {
  it.each([null, {}, { title: " " }, { companies: {} }, { projects: { missing: { name: "Unused" } } }])(
    "ignores missing, blank and unmatched translations (%j)",
    translation => {
      expect(availableLocales(resume, { "en-US": translation })).toEqual(["zh-CN"]);
    },
  );

  it("matches visible fields in both columns and nested arrays by ID", () => {
    const source = structuredClone(resume);
    const dictionaries = {
      "en-US": {
        personInfo: { school: { value: "School" } },
        projects: { xinjiang: { highlights: { sayram: { text: "Lake" } } } },
      },
    };
    expect(availableLocales(source, dictionaries)).toEqual(["zh-CN", "en-US"]);
    source.personInfo.enabled = false;
    expect(availableLocales(source, dictionaries)).toEqual(["zh-CN", "en-US"]);
    source.projects.items[2].highlights[0].enabled = false;
    expect(availableLocales(source, dictionaries)).toEqual(["zh-CN"]);
    source.projects.items[2].highlights[0].enabled = true;
    source.projects.enabled = false;
    expect(availableLocales(source, dictionaries)).toEqual(["zh-CN"]);
  });

  it("supports English originals with optional Chinese translations", () => {
    const source = { ...resume, defaultLocale: "en-US" };
    expect(availableLocales(source, {})).toEqual(["en-US"]);
    expect(availableLocales(source, { "zh-CN": { title: "简历" } })).toEqual(["zh-CN", "en-US"]);
  });
});

describe("profile translations", () => {
  afterEach(() => vi.restoreAllMocks());

  it("matches nested items by ID across reordering and column changes", () => {
    const source = structuredClone(resume);
    source.companies.items.reverse();
    source.companies.items[1].products.reverse();
    source.personInfo.right.push(source.personInfo.left.shift());
    const before = structuredClone(source);
    const result = localizeResume(source, "en-GB");
    expect(result.companies.items[1].name).toBe("Shanghai Rabbit Tech");
    expect(result.companies.items[1].products[0].name).toBe("Tom and Jerry");
    expect(result.personInfo.right.at(-1).value).toBe("Mao Ning");
    expect(result.others.items[1].linkContent).toBe("Tianshan, Changning");
    expect(source).toEqual(before);
  });

  it("preserves original fields and print options while allowing intentional blank translations", () => {
    const source = {
      ...resume,
      defaultLocale: "en-US",
      locale: "zh-CN",
      individualProjects: { items: [{
        id: "demo", enabled: false, name: "Demo", description: "Notes", hideInPrint: true, allowPrintBreak: true,
        details: [{ id: "role", name: "Role", valueHtml: "<em>Editor</em>" }],
      }] },
    };
    const translated = localizeResume(source, source.locale, {
      "zh-CN": {
        individualProjects: {
          demo: {
            enabled: true, description: "", hideInPrint: false, allowPrintBreak: false,
            details: { role: { valueHtml: "<em>编辑</em>" } },
          },
        },
      },
    });
    expect(translated.individualProjects.items[0]).toEqual({
      id: "demo", enabled: false, name: "Demo", description: "", hideInPrint: true, allowPrintBreak: true,
      details: [{ id: "role", name: "Role", valueHtml: "<em>编辑</em>" }],
    });
    expect(localizeResume(source, "en-US")).toEqual(source);
  });

  it("uses only the original text if the translation file is absent", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(localizeResume(resume, "en-US", {})).toEqual(resume);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Missing en-US"));
  });

  it("falls back for null entries and lists without losing valid translations", () => {
    const result = localizeResume(resume, "en-US", {
      "en-US": {
        companies: {
          "rabbit-tech": null,
          "meow-education": { name: "Meow", tags: null },
        },
        personInfo: null,
      },
    });
    expect(result.companies.items[0]).toEqual(resume.companies.items[0]);
    expect(result.companies.items[1].name).toBe("Meow");
    expect(result.companies.items[1].tags).toEqual(resume.companies.items[1].tags);
    expect(result.personInfo).toEqual(resume.personInfo);
  });

  it("warns about unknown IDs without adding items", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = localizeResume(resume, "en-US", { "en-US": { projects: { extra: { name: "Extra" } } } });
    expect(result.projects).toEqual(resume.projects);
    expect(warn).toHaveBeenCalledWith("Unknown translation ID: projects.extra");
  });

  it("requires unique IDs even in the original language", () => {
    const source = structuredClone(resume);
    source.personInfo.right.push(source.personInfo.left[0]);
    expect(() => localizeResume(source)).toThrow("Duplicate ID in personInfo: name");
    expect(() => localizeResume({ ...resume, skills: { items: [{}] } })).toThrow("Missing ID in skills");
  });
});
