import { t } from "../i18n";
import type { LlmMessageDTO } from "lumiverse-spindle-types";
import type { SimulationScenario } from "./types";

export function seededRandom(seed: string): () => number {
  let value = 2166136261;
  for (const ch of seed) value = Math.imul(value ^ ch.charCodeAt(0), 16777619);
  return () => { value ^= value << 13; value ^= value >>> 17; value ^= value << 5; return (value >>> 0) / 4294967296; };
}
export const PAST_TURNS = 5;
/** Both future tests compare against the prompt that produced the latest reply, since that is what the provider cached. */
export function scenarios(seed: string, endsWithUser: boolean): { scenarios: [SimulationScenario, SimulationScenario, SimulationScenario] } {
  const random = seededRandom(seed);
  const words = [t("health.scenarios.sample.lantern"), t("health.scenarios.sample.harbour"), t("health.scenarios.sample.garden"), t("health.scenarios.sample.compass"), t("health.scenarios.sample.rain"), t("health.scenarios.sample.window"), t("health.scenarios.sample.bridge"), t("health.scenarios.sample.letter")];
  const word = () => words[Math.floor(random() * words.length)];
  const user: LlmMessageDTO = { role: "user", content: t("health.scenarios.iFoundANearTheWhatHappensNextCache", { p0: word(), p1: word() }) };
  // A chat waiting on a reply needs one first, or the new message would be two user turns in a row.
  const newTurn: LlmMessageDTO[] = endsWithUser ? [{ role: "assistant", content: t("health.scenarios.theSceneContinuesThisIsASyntheticReplyFor") }, user] : [user];
  return {
    scenarios: [
      { name: t("health.scenarios.reference"), purpose: t("health.scenarios.thePromptThatProducedYourLatestReplyFutureTurns"), messages: [] },
      { name: t("health.scenarios.regenerate"), purpose: t("health.scenarios.regeneratesYourLatestReplyThePromptShouldMatchExactly"), messages: [] },
      { name: t("health.scenarios.newTurn"), purpose: t("health.scenarios.sendsANewMessageRightAfterYourLatestReply"), messages: newTurn },
    ],
  };
}
