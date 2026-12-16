import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/investment_ep5.json";
import clips from "../../../lessons/investment_ep5.json";

export const InvestmentEp5New = makeInvestmentEpisode({
  lessonId: "investment_ep5",
  deck,
  clips,
  seed: 5,
});

export default InvestmentEp5New;
