import { describe, expect, test } from "bun:test";
import { createTranslator, type MessageKey } from "../src/i18n";
import english from "../src/locales/en.json";
import korean from "../src/locales/ko.json";

const parameters = (text: string) => [...new Set(text.match(/\{p\d+\}/g) ?? [])].sort();
const ko = createTranslator("ko");

describe("Korean catalog", () => {
  test("covers every English key with a nonempty, renderable translation", () => {
    expect(Object.keys(korean).sort()).toEqual(Object.keys(english).sort());
    for (const key of Object.keys(english) as MessageKey[]) {
      expect(korean[key].trim().length, key).toBeGreaterThan(0);
      const sourceParameters = parameters(english[key]);
      // Korean does not use English singular/plural suffixes. It may omit those
      // arguments, but must never invent an argument the caller cannot provide.
      for (const parameter of parameters(korean[key])) expect(sourceParameters, key).toContain(parameter);
      for (const count of [0, 1, 2]) {
        const values = Object.fromEntries(sourceParameters.map(parameter => [parameter.slice(1, -1), count]));
        expect(ko(key, values), key).not.toMatch(/\{p\d+\}/);
        expect(ko(key, values).length, key).toBeGreaterThan(0);
      }
    }
  });

  test("selects Korean region variants, falls back to English and keeps macro examples literal", () => {
    expect(createTranslator("ko-KR")("frontend.health")).toBe("상태 점검");
    expect(createTranslator("ko", { ko: {} })("frontend.health")).toBe("Health");
    expect(createTranslator("unknown")("frontend.health")).toBe("Health");
    expect(ko("health.macro-analysis.onlyChangesIfYouChangeThisChatOrYour", { p0: "char" })).toContain("{{char}}");
    expect(ko("guard.cacheHasBeenBrokenAtDepth", { p0: 3 })).toBe("깊이 3에서 캐시 깨짐!");
    expect(ko("guard.plannedCacheRefresh")).toBe("계획된 캐시 갱신.");
    expect(() => ko("guard.cacheHasBeenBrokenAtDepth")).toThrow("Missing parameter");
  });
});
