import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/investment_ep6.json";
import clips from "../../../lessons/investment_ep6.json";

export const InvestmentEp6New = makeInvestmentEpisode({
  lessonId: "investment_ep6",
  deck,
  clips,
  seed: 6,
});

export default InvestmentEp6New;
