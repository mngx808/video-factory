import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/final_inv_part1.json";
import clips from "../../../lessons/final_inv_part1.json";

export const FinalInvPart1 = makeInvestmentEpisode({
  lessonId: "final_inv_part1",
  deck,
  clips,
  seed: 11,
});

export default FinalInvPart1;
