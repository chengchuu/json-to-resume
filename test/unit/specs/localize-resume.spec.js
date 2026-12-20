import { afterEach, describe, expect, it, vi } from "vitest";
import { localizeResume } from "@/i18n/localize-resume.js";
import resume from "@/conf/resume.example.js";

describe("profile translations", () => {
  afterEach(() => vi.restoreAllMocks());

  it("matches nested items by ID across reordering and column changes", () => {
    const source = structuredClone(resume);
    source.companies.reverse();
    source.companies[1].products.reverse();
    source.personInfo.right.push(source.personInfo.left.shift());
    const before = structuredClone(source);
    const result = localizeResume(source, "en-GB");
    expect(result.companies[1].name).toBe("Shanghai Rabbit Tech");
    expect(result.companies[1].products[0].name).toBe("Tom and Jerry");
    expect(result.personInfo.right.at(-1).value).toBe("Mao Ning");
    expect(result.others[1].linkContent).toBe("Tianshan, Changning");
    expect(source).toEqual(before);
  });

  it("preserves original fields and print options while allowing intentional blank translations", () => {
    const source = {
      ...resume,
      defaultLocale: "en-US",
      locale: "zh-CN",
      individualProjects: [{
        id: "demo", name: "Demo", description: "Notes", hideInPrint: true, allowPrintBreak: true,
        details: [{ id: "role", name: "Role", valueHtml: "<em>Editor</em>" }],
      }],
    };
    const translated = localizeResume(source, source.locale, {
      "zh-CN": {
        individualProjects: {
          demo: {
            description: "", hideInPrint: false, allowPrintBreak: false,
            details: { role: { valueHtml: "<em>编辑</em>" } },
          },
        },
      },
    });
    expect(translated.individualProjects[0]).toEqual({
      id: "demo", name: "Demo", description: "", hideInPrint: true, allowPrintBreak: true,
      details: [{ id: "role", name: "Role", valueHtml: "<em>编辑</em>" }],
    });
    expect(localizeResume(source, "en-US")).toEqual(source);
  });

  it("uses only the original text if the translation file is absent", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(localizeResume(resume, "en-US", {})).toEqual(resume);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Missing en-US"));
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
    expect(() => localizeResume({ ...resume, skills: [{}] })).toThrow("Missing ID in skills");
  });
});
