import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/investment_ep3.json";
import clips from "../../../lessons/investment_ep3.json";

export const InvestmentEp3New = makeInvestmentEpisode({
  lessonId: "investment_ep3",
  deck,
  clips,
  seed: 3,
});

export default InvestmentEp3New;
