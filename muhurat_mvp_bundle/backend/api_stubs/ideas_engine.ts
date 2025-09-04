// Lightweight scoring + selection (pseudo-implementation for MVP)
export type Idea = {
  symbol: string; name: string; sector: string; cap: 'Large'|'Mid'|'Small';
  conviction: number; risk: number; liquidity: number; dividend_yield: number;
  eligible: boolean; max_weight: number; thesis_short: string;
};

export type Persona = { risk: 'C'|'M'|'A'; stability: number; growth: number; dividend: number };

const riskTargetVal = { C: 0.25, M: 0.5, A: 0.75 };

export function scoreIdea(idea: Idea, persona: Persona) {
  const rt = riskTargetVal[persona.risk];
  // weights by risk
  const w = persona.risk === 'C' ? {w1:.35,w2:.35,w3:.15,w4:.10,w5:.05} :
            persona.risk === 'M' ? {w1:.40,w2:.30,w3:.15,w4:.10,w5:.05} :
                                   {w1:.45,w2:.20,w3:.10,w4:.10,w5:.15};
  const themeMatch = (persona.growth * (idea.cap !== 'Large' ? 1 : 0)) +
                     (persona.stability * (idea.cap === 'Large' ? 1 : 0)) +
                     (persona.dividend * (idea.dividend_yield > 1.5 ? 1 : 0));
  const volPenalty = 0; // simplified for MVP
  const s = w.w1*idea.conviction +
            w.w2*(1 - Math.abs(idea.risk - rt)) +
            w.w3*idea.liquidity -
            w.w4*volPenalty +
            w.w5*themeMatch;
  return s;
}
