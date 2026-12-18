import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/final_inv_part3.json";
import clips from "../../../lessons/final_inv_part3.json";

export const FinalInvPart3 = makeInvestmentEpisode({
  lessonId: "final_inv_part3",
  deck,
  clips,
  seed: 14,
});

export default FinalInvPart3;
