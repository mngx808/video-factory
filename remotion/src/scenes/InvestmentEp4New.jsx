import { makeInvestmentEpisode } from "./InvestmentAutoEpisode";
import deck from "../decks/investment_ep4.json";
import clips from "../../../lessons/investment_ep4.json";

export const InvestmentEp4New = makeInvestmentEpisode({
  lessonId: "investment_ep4",
  deck,
  clips,
  seed: 4,
});

export default InvestmentEp4New;
