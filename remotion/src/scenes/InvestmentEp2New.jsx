import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/investment_ep2.json";
import clips from "../../../lessons/investment_ep2.json";

export const InvestmentEp2New = makeInvestmentEpisode({
  lessonId: "investment_ep2",
  deck,
  clips,
  seed: 2,
});

export default InvestmentEp2New;
