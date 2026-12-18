import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/final_inv_part4.json";
import clips from "../../../lessons/final_inv_part4.json";

export const FinalInvPart4 = makeInvestmentEpisode({
  lessonId: "final_inv_part4",
  deck,
  clips,
  seed: 16,
});

export default FinalInvPart4;