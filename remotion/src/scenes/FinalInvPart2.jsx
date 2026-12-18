import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/final_inv_part2.json";
import clips from "../../../lessons/final_inv_part2.json";

export const FinalInvPart2 = makeInvestmentEpisode({
  lessonId: "final_inv_part2",
  deck,
  clips,
  seed: 12,
});

export default FinalInvPart2;
