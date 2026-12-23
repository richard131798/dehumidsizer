export type DampnessLevel = 'moderate' | 'very' | 'wet' | 'extreme';
export type DrainageMode = 'bucket' | 'gravity' | 'pump';
export type UnitClass = 'portable' | 'crawlspace' | 'whole-home' | 'commercial';

export interface DehumidifierModel {
  id: string;
  name: string;
  shortName: string;
  brand: string;
  unitClass: UnitClass;
  doePints: number; // 2019 DOE rated pints/day at 65°F, 60% RH
  legacyPints: number; // Pre-2019 AHAM equivalent at 80°F, 60% RH
  saturationPints: number; // Max extraction at 80°F/90% RH (or AHAM sat)
  ief: number; // Integrated Energy Factor (L/kWh) — Energy Star metric
  energyStarMostEfficient: boolean;
  minTempF: number; // Minimum rated operating temperature (°F)
  defrostType: 'standard-auto' | 'hot-gas-bypass' | 'slgr-microchannel';
  pumpLiftFt: number; // 0 if no built-in pump (gravity/bucket only)
  bucketPints: number; // 0 for commercial/whole-home drain-only units
  noiseDba: number;
  watts: number;
  airflowCfm: number;
  maxSqFt: number;
  priceTier: string; // Tier range only — NEVER hardcode live prices
  warrantyYears: number;
  affiliateSlug: 'midea' | 'frigidaire' | 'alorair' | 'aprilaire' | 'santafe' | 'hygrometer';
  bestFor: string;
  skipIf: string;
  standoutFeature: string;
}

export const SLIDER_BOUNDS = {
  sqft: { min: 300, max: 4500, step: 50, default: 1500 },
  ceilingFt: { min: 7, max: 12, step: 0.5, default: 8 },
  tempF: { min: 45, max: 80, step: 1, default: 62 },
  kwhRate: { min: 0.1, max: 0.45, step: 0.01, default: 0.17 },
} as const;

export const DAMPNESS_META: Record<
  DampnessLevel,
  {
    label: string;
    shortLabel: string;
    rhRange: string;
    rhMid: number;
    basePintsAt300: number;
    pintsPerSqFt: number;
    symptom: string;
  }
> = {
  moderate: {
    label: 'Moderately Damp (55–65% RH)',
    shortLabel: 'Moderately Damp',
    rhRange: '55–65% RH',
    rhMid: 60,
    basePintsAt300: 14,
    pintsPerSqFt: 0.0115,
    symptom: 'Slight musty odor only after heavy rain; cardboard softens slowly.',
  },
  very: {
    label: 'Very Damp (65–75% RH)',
    shortLabel: 'Very Damp',
    rhRange: '65–75% RH',
    rhMid: 70,
    basePintsAt300: 20,
    pintsPerSqFt: 0.0155,
    symptom: 'Persistent basement odor, cold pipes sweat, mildew on wood joists.',
  },
  wet: {
    label: 'Wet / Musty (75–85% RH)',
    shortLabel: 'Wet / Musty',
    rhRange: '75–85% RH',
    rhMid: 80,
    basePintsAt300: 27,
    pintsPerSqFt: 0.0205,
    symptom: 'Visible wall efflorescence, clammy air, damp concrete slab corners.',
  },
  extreme: {
    label: 'Extremely Wet / Standing Seepage (>85% RH)',
    shortLabel: 'Extreme Seepage',
    rhRange: '>85% RH',
    rhMid: 90,
    basePintsAt300: 35,
    pintsPerSqFt: 0.026,
    symptom: 'Active wall weeping, sump pit humidity, wet spots after storms.',
  },
};

export const DEHUMIDIFIERS: DehumidifierModel[] = [
  {
    id: 'midea-cube-50',
    name: 'Midea Cube 50-Pint',
    shortName: 'Midea Cube 50',
    brand: 'Midea',
    unitClass: 'portable',
    doePints: 50,
    legacyPints: 70,
    saturationPints: 72,
    ief: 2.05,
    energyStarMostEfficient: true,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 0,
    bucketPints: 32,
    noiseDba: 42,
    watts: 530,
    airflowCfm: 175,
    maxSqFt: 2500,
    priceTier: '$240–$290 tier',
    warrantyYears: 1,
    affiliateSlug: 'midea',
    bestFor: 'Finished or unfinished 1,200–2,400 sq ft basements with a floor drain or manual bucket emptying.',
    skipIf: 'You need an integrated condensate pump to lift water up to a utility sink or basement window.',
    standoutFeature: '3x-volume nested lift-and-twist bucket (32-pt capacity) plus 2.05 L/kWh Energy Star Most Efficient rating.',
  },
  {
    id: 'midea-cube-35',
    name: 'Midea Cube 35-Pint',
    shortName: 'Midea Cube 35',
    brand: 'Midea',
    unitClass: 'portable',
    doePints: 35,
    legacyPints: 50,
    saturationPints: 50,
    ief: 1.95,
    energyStarMostEfficient: true,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 0,
    bucketPints: 24,
    noiseDba: 41,
    watts: 385,
    airflowCfm: 145,
    maxSqFt: 1500,
    priceTier: '$190–$230 tier',
    warrantyYears: 1,
    affiliateSlug: 'midea',
    bestFor: 'Small-to-medium 400–1,300 sq ft basements, condos, and bedrooms where 41 dBA low noise matters.',
    skipIf: 'Your basement exceeds 1,400 sq ft or stays above 70% RH after rain—a 35-pint compressor will run nonstop.',
    standoutFeature: 'Compact lift-and-twist bucket reduces emptying trips by up to 3x compared to standard 35-pint units.',
  },
  {
    id: 'frigidaire-ffap5034w1',
    name: 'Frigidaire 50-Pint Pump (FFAP5034W1)',
    shortName: 'Frigidaire 50 Pump',
    brand: 'Frigidaire',
    unitClass: 'portable',
    doePints: 50,
    legacyPints: 70,
    saturationPints: 70,
    ief: 1.90,
    energyStarMostEfficient: false,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 16,
    bucketPints: 16.9,
    noiseDba: 47,
    watts: 565,
    airflowCfm: 185,
    maxSqFt: 2500,
    priceTier: '$270–$330 tier',
    warrantyYears: 1,
    affiliateSlug: 'frigidaire',
    bestFor: 'Basements without a floor drain that require continuous 16-ft vertical pump lift to a laundry sink.',
    skipIf: 'Your basement drops below 55°F in winter—standard frost-off defrost cycles cut output sharply.',
    standoutFeature: 'Reliable built-in 16-ft vertical condensate pump and washable antimicrobial mesh filter.',
  },
  {
    id: 'homelabs-50-doe',
    name: 'hOmeLabs 50-Pint (DOE)',
    shortName: 'hOmeLabs 50 DOE',
    brand: 'hOmeLabs',
    unitClass: 'portable',
    doePints: 50,
    legacyPints: 70,
    saturationPints: 70,
    ief: 1.85,
    energyStarMostEfficient: false,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 0,
    bucketPints: 14.4,
    noiseDba: 50,
    watts: 585,
    airflowCfm: 170,
    maxSqFt: 2400,
    priceTier: '$230–$280 tier',
    warrantyYears: 2,
    affiliateSlug: 'midea',
    bestFor: 'Budget-conscious 1,200–2,200 sq ft basements with a gravity floor drain and tolerance for 50 dBA airflow.',
    skipIf: 'You plan to use the unit in a quiet living space or need a built-in pump.',
    standoutFeature: '2-year manufacturer warranty with straightforward turbo fan mode for rapid post-storm drawdown.',
  },
  {
    id: 'ge-50-smart-pump',
    name: 'GE 50-Pint Smart Pump',
    shortName: 'GE 50 Smart Pump',
    brand: 'GE Appliances',
    unitClass: 'portable',
    doePints: 50,
    legacyPints: 70,
    saturationPints: 70,
    ief: 1.86,
    energyStarMostEfficient: false,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 16,
    bucketPints: 15.8,
    noiseDba: 49,
    watts: 575,
    airflowCfm: 180,
    maxSqFt: 2500,
    priceTier: '$290–$350 tier',
    warrantyYears: 1,
    affiliateSlug: 'frigidaire',
    bestFor: 'Smart-home owners needing remote SmartHQ humidity alerts plus 16-ft vertical pump discharge.',
    skipIf: 'You want maximum kWh efficiency or quietest bedroom-adjacent operation.',
    standoutFeature: 'Smart Dry auto-fan modulation adjusts fan speed to ambient RH plus integrated 16-ft condensate pump.',
  },
  {
    id: 'alorair-sentinel-hd55',
    name: 'AlorAir Sentinel HD55 Crawlspace',
    shortName: 'AlorAir HD55',
    brand: 'AlorAir',
    unitClass: 'crawlspace',
    doePints: 55,
    legacyPints: 75,
    saturationPints: 120,
    ief: 2.20,
    energyStarMostEfficient: true,
    minTempF: 33,
    defrostType: 'hot-gas-bypass',
    pumpLiftFt: 0,
    bucketPints: 0,
    noiseDba: 52,
    watts: 440,
    airflowCfm: 130,
    maxSqFt: 1800,
    priceTier: '$620–$750 tier',
    warrantyYears: 5,
    affiliateSlug: 'alorair',
    bestFor: 'Low-clearance crawlspaces and cold 45°F–58°F basements where portable units freeze up.',
    skipIf: 'You need a plug-and-play wheeled bucket unit for an apartment without a drain hose.',
    standoutFeature: 'True 33°F hot-gas defrosting coil, epoxy-coated evaporator, 440W low draw, and 5-year warranty.',
  },
  {
    id: 'alorair-storm-slgr-850x',
    name: 'AlorAir Storm SLGR 850X',
    shortName: 'AlorAir SLGR 850X',
    brand: 'AlorAir',
    unitClass: 'commercial',
    doePints: 85,
    legacyPints: 115,
    saturationPints: 180,
    ief: 2.55,
    energyStarMostEfficient: true,
    minTempF: 33,
    defrostType: 'slgr-microchannel',
    pumpLiftFt: 19.6,
    bucketPints: 0,
    noiseDba: 58,
    watts: 670,
    airflowCfm: 210,
    maxSqFt: 3500,
    priceTier: '$1,150–$1,380 tier',
    warrantyYears: 5,
    affiliateSlug: 'alorair',
    bestFor: 'Severe seepage, flood recovery, and large 2,200–4,500 sq ft wet basements requiring 19.6-ft pump lift.',
    skipIf: 'Your basement is a quiet finished rec room—58 dBA commercial airflow is noticeably loud.',
    standoutFeature: 'SLGR microchannel heat exchanger delivers 2.55 L/kWh even in low-grain/cool conditions with 19.6-ft pump.',
  },
  {
    id: 'aprilaire-e080',
    name: 'Aprilaire E080 Whole-Home',
    shortName: 'Aprilaire E080',
    brand: 'Aprilaire',
    unitClass: 'whole-home',
    doePints: 80,
    legacyPints: 110,
    saturationPints: 135,
    ief: 2.40,
    energyStarMostEfficient: true,
    minTempF: 40,
    defrostType: 'hot-gas-bypass',
    pumpLiftFt: 0,
    bucketPints: 0,
    noiseDba: 48,
    watts: 620,
    airflowCfm: 185,
    maxSqFt: 4400,
    priceTier: '$1,350–$1,650 tier',
    warrantyYears: 5,
    affiliateSlug: 'aprilaire',
    bestFor: 'Ducted whole-home HVAC integration or large 2,500–4,400 sq ft basements requiring quiet 48 dBA durability.',
    skipIf: 'You are renting or need a $250 portable unit you can roll into a closet in winter.',
    standoutFeature: 'US-assembled corrosion-resistant aluminum coils, MERV-8 filtration, and 5-year residential warranty.',
  },
  {
    id: 'santa-fe-compact70',
    name: 'Santa Fe Compact70',
    shortName: 'Santa Fe Compact70',
    brand: 'Santa Fe',
    unitClass: 'crawlspace',
    doePints: 70,
    legacyPints: 95,
    saturationPints: 130,
    ief: 2.45,
    energyStarMostEfficient: true,
    minTempF: 49,
    defrostType: 'hot-gas-bypass',
    pumpLiftFt: 0,
    bucketPints: 0,
    noiseDba: 55,
    watts: 560,
    airflowCfm: 150,
    maxSqFt: 2600,
    priceTier: '$1,450–$1,750 tier',
    warrantyYears: 6,
    affiliateSlug: 'santafe',
    bestFor: 'Encapsulated crawlspaces (1,200–2,600 sq ft) needing MERV-13 air filtration and a 6-year warranty.',
    skipIf: 'Ambient space drops below 48°F regularly—AlorAir HD55 or SLGR 850X handle 33°F–48°F better.',
    standoutFeature: 'Dual-stage MERV-13 filtration, 2.45 L/kWh efficiency, and 6-year manufacturer warranty.',
  },
  {
    id: 'lg-puricare-50',
    name: 'LG PuriCare 50-Pint',
    shortName: 'LG PuriCare 50',
    brand: 'LG',
    unitClass: 'portable',
    doePints: 50,
    legacyPints: 70,
    saturationPints: 70,
    ief: 1.92,
    energyStarMostEfficient: false,
    minTempF: 41,
    defrostType: 'standard-auto',
    pumpLiftFt: 0,
    bucketPints: 14.3,
    noiseDba: 46,
    watts: 550,
    airflowCfm: 176,
    maxSqFt: 2500,
    priceTier: '$260–$320 tier',
    warrantyYears: 1,
    affiliateSlug: 'midea',
    bestFor: 'Homeowners who empty buckets by hand and prioritize an ergonomic clear-view single-hand tank handle.',
    skipIf: 'You need a built-in condensate pump or want the highest kWh efficiency per pint.',
    standoutFeature: 'Clear front water-level window, ergonomic bucket handle, and internal thermal safety protection.',
  },
];

export interface SizingInput {
  sqft: number;
  ceilingFt: number;
  dampness: DampnessLevel;
  tempF: number;
  drainage: DrainageMode;
  kwhRate: number;
}

export interface SizingResult {
  input: SizingInput;
  volumeCuFt: number;
  effectiveSqFt: number;
  baseDoePints: number;
  coldDerateMultiplier: number;
  recommendedDoePints: number;
  legacyPre2019Pints: number;
  lowTempWarning: boolean;
  desiccantAdvisory: boolean;
  targetRh: number;
  recommendedClass: UnitClass;
  topMatch: DehumidifierModel;
  runnerUp: DehumidifierModel;
  estimatedDailyHours: number;
  estimatedMonthlyKwh: number;
  estimatedMonthlyCostUsd: number;
}

export function clampInput(raw: Partial<SizingInput>): SizingInput {
  const sqft = Math.min(
    SLIDER_BOUNDS.sqft.max,
    Math.max(SLIDER_BOUNDS.sqft.min, Math.round((Number(raw.sqft) || SLIDER_BOUNDS.sqft.default) / 50) * 50),
  );
  const ceilingFt = Math.min(
    SLIDER_BOUNDS.ceilingFt.max,
    Math.max(SLIDER_BOUNDS.ceilingFt.min, Math.round((Number(raw.ceilingFt) || SLIDER_BOUNDS.ceilingFt.default) * 2) / 2),
  );
  const tempF = Math.min(
    SLIDER_BOUNDS.tempF.max,
    Math.max(SLIDER_BOUNDS.tempF.min, Math.round(Number(raw.tempF) || SLIDER_BOUNDS.tempF.default)),
  );
  const kwhRate = Math.min(
    SLIDER_BOUNDS.kwhRate.max,
    Math.max(SLIDER_BOUNDS.kwhRate.min, Math.round((Number(raw.kwhRate) || SLIDER_BOUNDS.kwhRate.default) * 100) / 100),
  );
  const dampness: DampnessLevel =
    raw.dampness && raw.dampness in DAMPNESS_META ? raw.dampness : 'very';
  const drainage: DrainageMode =
    raw.drainage === 'bucket' || raw.drainage === 'gravity' || raw.drainage === 'pump'
      ? raw.drainage
      : 'gravity';

  return { sqft, ceilingFt, dampness, tempF, drainage, kwhRate };
}

export function calculateDehumidifierSizing(raw: Partial<SizingInput>): SizingResult {
  const input = clampInput(raw);
  const meta = DAMPNESS_META[input.dampness];
  const volumeCuFt = Math.round(input.sqft * input.ceilingFt);
  const effectiveSqFt = Math.round(input.sqft * (input.ceilingFt / 8));

  const baseDoePints = Math.max(
    18,
    Math.round(meta.basePintsAt300 + Math.max(0, effectiveSqFt - 300) * meta.pintsPerSqFt),
  );

  // Compressor evaporator coils lose ~2.4% latent capacity per °F below 60°F
  const coldDerateMultiplier =
    input.tempF < 60 ? Number((1 + (60 - input.tempF) * 0.024).toFixed(2)) : 1;

  const recommendedDoePints = Math.min(130, Math.ceil(baseDoePints * coldDerateMultiplier));
  const legacyPre2019Pints = Math.round(recommendedDoePints * 1.4);
  const lowTempWarning = input.tempF < 60;
  const desiccantAdvisory = input.tempF <= 48;
  const targetRh = 45;

  let recommendedClass: UnitClass = 'portable';
  if (recommendedDoePints >= 75 || input.sqft >= 2800) {
    recommendedClass = input.drainage === 'pump' || input.dampness === 'extreme' ? 'commercial' : 'whole-home';
  } else if (lowTempWarning || input.ceilingFt <= 7.5 || recommendedDoePints >= 55) {
    recommendedClass = 'crawlspace';
  }

  // Score all 10 models deterministically
  const scored = DEHUMIDIFIERS.map((m) => {
    let score = 100;
    // Capacity fit
    if (m.doePints < recommendedDoePints * 0.85) {
      score -= (recommendedDoePints - m.doePints) * 2.2;
    } else if (m.doePints < recommendedDoePints) {
      score -= (recommendedDoePints - m.doePints) * 1.1;
    } else {
      // Slight preference for right-sizing without massive overspend
      const excess = m.doePints - recommendedDoePints;
      score -= Math.min(18, excess * 0.25);
    }

    // Cold temperature handling
    if (lowTempWarning) {
      if (m.defrostType === 'hot-gas-bypass' || m.defrostType === 'slgr-microchannel') {
        score += 24;
      } else {
        score -= 22;
      }
      if (input.tempF < m.minTempF + 4) score -= 18;
    }

    // Drainage compatibility
    if (input.drainage === 'pump') {
      if (m.pumpLiftFt > 0) score += 22;
      else if (m.unitClass === 'portable') score -= 16;
      else score -= 6; // pro units support external pump kit
    } else if (input.drainage === 'bucket') {
      if (m.bucketPints > 0) score += 18;
      else score -= 35; // drain-only crawlspace/whole-home cannot use bucket
    } else {
      // gravity hose works on all
      score += 4;
    }

    // Efficiency bonus
    score += (m.ief - 1.8) * 12;

    return { model: m, score };
  }).sort((a, b) => b.score - a.score);

  const topMatch = scored[0].model;
  const runnerUp = scored[1].model;

  const dutyRatio = Math.min(0.95, Math.max(0.28, recommendedDoePints / Math.max(30, topMatch.doePints) * 0.58));
  const estimatedDailyHours = Number((dutyRatio * 24).toFixed(1));
  const estimatedMonthlyKwh = Math.round((topMatch.watts / 1000) * estimatedDailyHours * 30);
  const estimatedMonthlyCostUsd = Number((estimatedMonthlyKwh * input.kwhRate).toFixed(2));

  return {
    input,
    volumeCuFt,
    effectiveSqFt,
    baseDoePints,
    coldDerateMultiplier,
    recommendedDoePints,
    legacyPre2019Pints,
    lowTempWarning,
    desiccantAdvisory,
    targetRh,
    recommendedClass,
    topMatch,
    runnerUp,
    estimatedDailyHours,
    estimatedMonthlyKwh,
    estimatedMonthlyCostUsd,
  };
}

export interface SpaceScenario {
  slug: string;
  title: string; // <= 57 chars final rendered
  h1: string;
  metaDescription: string;
  preset: SizingInput;
  quickVerdict: string;
  workedProof: string[];
  installationNotes: string[];
  whoShouldSkip: string[];
  faq: { q: string; a: string }[];
}

export const SPACE_SCENARIOS: SpaceScenario[] = [
  {
    slug: '1500-sqft-damp-basement',
    title: '1,500 Sq Ft Damp Basement Dehumidifier Size',
    h1: 'Dehumidifier Size for a 1,500 Sq Ft Damp Basement',
    metaDescription: 'Exact 2019 DOE pint sizing for a 1,500 sq ft very damp basement (65–75% RH), runtime cost at $0.17/kWh, and pump vs gravity picks.',
    preset: { sqft: 1500, ceilingFt: 8, dampness: 'very', tempF: 62, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'Buy a 50-pint DOE 2019 dehumidifier (equivalent to an old 70-pint AHAM unit) with a built-in 16-ft pump if you lack a floor drain, or the Midea Cube 50 if you can run a gravity hose.',
    workedProof: [
      'Volume & AHAM Load: A 1,500 sq ft basement with an 8 ft ceiling holds 12,000 cu ft of air. At Very Damp (65–75% RH) conditions, continuous moisture intrusion through concrete foundation walls adds roughly 39 pints/day of latent load.',
      'DOE 2019 Rating Translation: Under the 2019 DOE test standard (65°F, 60% RH), a 35-pint unit runs at 100% duty cycle and still stalls around 54% RH. Stepping up to a 50-pint DOE unit (70-pint legacy rating) cuts duty cycle to ~11.5 hours/day.',
      'Operating Cost Math: At 530–565W draw and 11.5 hours/day, a 50-pint Energy Star unit consumes ~190 kWh/month, or roughly $32/month at $0.17/kWh. Running an undersized 35-pint unit 22 hours/day actually costs more per pint removed.',
    ],
    installationNotes: [
      'Place the unit at least 12 inches off foundation walls so intake airflow draws across the dampest perimeter.',
      'If using a built-in pump (like Frigidaire FFAP5034W1), keep vertical lift under 14 ft to preserve head pressure and prevent check-valve chatter.',
      'Verify baseline RH with a separate digital hygrometer placed 15 ft away—onboard sensors read 3–6% lower near exhaust vents.',
    ],
    whoShouldSkip: [
      'Skip portable 50-pint units if your basement stays below 58°F in spring/fall; frost-off cycles will cut removal by 25–35%. Upgrade to the AlorAir Sentinel HD55.',
      'Skip dehumidification alone if you see active water trickling through foundation cracks—fix exterior downspout grading and sump discharge first.',
    ],
    faq: [
      { q: 'Is a 50-pint DOE dehumidifier big enough for 1,500 sq ft?', a: 'Yes, for moderately damp to very damp 1,500 sq ft basements above 60°F. A 50-pint DOE 2019 model equals the pre-2019 70-pint class and easily holds 45–50% RH.' },
      { q: 'Should I set my basement dehumidifier to 45% or 50% RH?', a: 'Set 45% RH in summer to prevent dust mites and mold on joists, and relax to 50% RH in shoulder seasons to cut monthly kWh by 18–22%.' },
    ],
  },
  {
    slug: 'crawlspace-encapsulated-1200-sqft',
    title: '1,200 Sq Ft Crawlspace Dehumidifier Sizing',
    h1: 'Encapsulated 1,200 Sq Ft Crawlspace Dehumidifier Size',
    metaDescription: 'Why portable dehumidifiers freeze in 54°F crawlspaces, exact DOE pint load for 1,200 sq ft, and AlorAir HD55 vs Santa Fe Compact70 math.',
    preset: { sqft: 1200, ceilingFt: 7, dampness: 'wet', tempF: 54, drainage: 'gravity', kwhRate: 0.17 },
    quickVerdict: 'Install a 55-to-70 pint horizontal crawlspace unit with hot-gas defrost (AlorAir Sentinel HD55 or Santa Fe Compact70). Do not place a vertical residential bucket unit in a 54°F crawlspace.',
    workedProof: [
      'Cold-Coil Derating Proof: Even with a 7 ft effective clearance (8,400 cu ft), 1,200 sq ft of wet ground vapor at 54°F demands a 1.14x cold-coil derating multiplier, pushing true DOE capacity from 40 pints to 46+ pints.',
      'Why Residential Portables Fail Here: Standard retail compressors use passive fan-only defrost. At 54°F, coil frost forms every 25–35 minutes, cutting real extraction below 25 pints/day and shortening compressor life.',
      'Horizontal Airflow & Vapor Barrier Synergy: With a 12-to-20 mil vapor barrier sealed to piers, a 55-pint AlorAir HD55 (440W, 2.20 L/kWh) holds sub-50% RH on ~10–12 hours/day of runtime (~$24/month at $0.17/kWh).',
    ],
    installationNotes: [
      'Elevate the unit on hanging straps or composite leveling blocks so the 3/4-inch gravity drain slopes continuously at 1/4 inch per foot.',
      'Close and insulate all exterior foundation vents before running the dehumidifier—open vents pull 90°F humid outdoor air directly into the crawlspace.',
      'Add a remote wired humidistat or wireless hygrometer probe at the far corner opposite the unit.',
    ],
    whoShouldSkip: [
      'Skip crawlspace dehumidifiers entirely until standing puddles and unsealed dirt floors are covered with an overlapped 12+ mil vapor barrier.',
      'Skip the Santa Fe Compact70 if winter crawlspace temperatures dip into the 40°F–47°F range; choose AlorAir HD55 (rated down to 33°F).',
    ],
    faq: [
      { q: 'Can I put a regular Midea or Frigidaire dehumidifier in a crawlspace?', a: 'No. Residential vertical units cannot clear low joist heights, lack 33°F hot-gas defrost, and void warranties when operated in unconditioned crawlspaces.' },
      { q: 'How many pints do I need for a 1,200 sq ft crawlspace?', a: 'A 55-pint DOE crawlspace unit (like AlorAir HD55) handles encapsulated 1,200 sq ft spaces; step up to 70 pints if soil moisture is high or ceilings exceed 4–5 ft.' },
    ],
  },
  {
    slug: '50-pint-doe-vs-70-pint-old-rating',
    title: '50-Pint DOE vs 70-Pint Old Rating Explained',
    h1: '50-Pint DOE 2019 vs 70-Pint Pre-2019 Rating Guide',
    metaDescription: 'Why a new 50-pint DOE dehumidifier equals an old 70-pint AHAM model: exact 65°F vs 80°F test math and conversion chart.',
    preset: { sqft: 1800, ceilingFt: 8, dampness: 'very', tempF: 65, drainage: 'gravity', kwhRate: 0.17 },
    quickVerdict: 'A 2019 DOE 50-pint dehumidifier has the exact same compressor capacity as a pre-2019 70-pint unit. The Department of Energy lowered the test temperature from 80°F to 65°F to match real basements.',
    workedProof: [
      'The 1.4x Conversion Ratio: Before June 2019, manufacturers rated units at 80°F and 60% RH (93 grains/lb of moisture). Under the current DOE Appendix X1 standard, units are tested at 65°F and 60% RH (55 grains/lb)—40% less moisture in the air.',
      'Direct Mapping: Old 30-pint = New 20–22 pint DOE; Old 50-pint = New 35 pint DOE; Old 70-pint = New 50 pint DOE. Buying a 50-pint DOE unit today replaces a 2017-era 70-pint workhorse.',
      'Why Sizing Charts Mislead Buyers: Outdated blogs still tell homeowners with 1,800 sq ft damp basements to buy a "70-pint portable." In 2026, portable residential units top out at 50 DOE pints—anything labeled 70+ DOE pints is a commercial/crawlspace machine.',
    ],
    installationNotes: [
      'Always verify the yellow EnergyGuide or spec sheet states "DOE 2019" or "at 65°F, 60% RH"—some third-party Amazon listings still advertise 80°F saturation pints in the title.',
      'Compare Integrated Energy Factor (IEF in L/kWh) rather than wattage alone; 2.05 L/kWh removes 11% more water per dollar than 1.85 L/kWh.',
    ],
    whoShouldSkip: [
      'Skip any unbranded listing claiming "70-pint portable for $180"—it is quoting 80°F/90% RH saturation numbers, not DOE 2019 rated pints.',
      'Skip single 50-pint portables if your 1,800 sq ft basement has active seepage (>85% RH); step up to an 80-pint Aprilaire E080 or AlorAir SLGR 850X.',
    ],
    faq: [
      { q: 'Did dehumidifiers get weaker after 2019?', a: 'No. The hardware stayed identical; only the federal testing temperature dropped from 80°F to 65°F so labels reflect real basement performance.' },
      { q: 'How do I convert an old 70-pint recommendation to 2026 ratings?', a: 'Divide the pre-2019 pint number by 1.4. A 70-pint legacy recommendation equals 50 pints under the current DOE 2019 rating.' },
    ],
  },
  {
    slug: 'cold-basement-50f-dehumidifier',
    title: '50°F Cold Basement Dehumidifier Sizing',
    h1: 'Best Dehumidifier Size for a Cold 50°F Basement',
    metaDescription: 'At 50°F, standard 50-pint portables frost over and lose 24%+ capacity. Calculate derated DOE pints and compare 33°F hot-gas defrost units.',
    preset: { sqft: 1200, ceilingFt: 8, dampness: 'wet', tempF: 50, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'At 50°F ambient temperature, apply a 1.24x cold-coil derating multiplier and choose a hot-gas defrost unit rated down to 33°F (AlorAir Sentinel HD55 or Storm SLGR 850X).',
    workedProof: [
      'Evaporator Frost Physics: To condense moisture from 50°F air at 80% RH (dew point 44°F), the evaporator coil must drop below 32°F. Standard portables ice over rapidly and spend 25–40% of runtime in compressor-off defrost.',
      'Worked Load Calculation: A 1,200 sq ft wet basement needs 45 base DOE pints at 65°F. Multiply by 1.24x for 50°F operation = 56 effective DOE pints required.',
      'Why SLGR & Hot-Gas Bypass Win: Hot-gas bypass injects warm refrigerant directly into the evaporator for 3–5 minutes instead of shutting off for 20 minutes, sustaining steady moisture removal down to 33°F.',
    ],
    installationNotes: [
      'Avoid placing the dehumidifier directly against uninsulated stone or block walls where surface air is 3–5°F colder than room center.',
      'If your basement stays below 45°F all winter, a rotary desiccant dehumidifier outperforms every refrigerant compressor.',
    ],
    whoShouldSkip: [
      'Skip Frigidaire FFAP5034W1, hOmeLabs 50, and LG PuriCare 50 in 45°F–55°F cellars—even though spec sheets list "41°F minimum," real output collapses below 58°F.',
      'Skip oversized 85-pint commercial blowers if your cold basement is under 900 sq ft and only moderately damp; the AlorAir HD55 is quieter and draws 230W less.',
    ],
    faq: [
      { q: 'Why does my basement dehumidifier freeze up at 50 degrees?', a: 'At 50°F, the coil surface drops below freezing to reach the air dew point. Without hot-gas bypass defrost, ice blocks airflow and halts condensation.' },
      { q: 'Should I buy a desiccant or compressor dehumidifier for 50°F?', a: 'At 50°F–58°F, a 33°F-rated hot-gas compressor (AlorAir HD55) uses half the electricity of a desiccant. Switch to desiccant only if temperatures stay below 45°F.' },
    ],
  },
  {
    slug: '500-sqft-musty-basement',
    title: '500 Sq Ft Musty Basement Dehumidifier Size',
    h1: 'Dehumidifier Size for a 500 Sq Ft Musty Basement',
    metaDescription: 'Right-sized DOE 2019 capacity for a compact 500 sq ft basement (55–65% RH): why 35 pints beats 50 pints on noise and kWh.',
    preset: { sqft: 500, ceilingFt: 8, dampness: 'moderate', tempF: 64, drainage: 'bucket', kwhRate: 0.17 },
    quickVerdict: 'A 35-pint DOE dehumidifier (Midea Cube 35) is the exact right fit for a 500 sq ft moderately damp basement—delivering 41 dBA quiet operation and ~385W draw.',
    workedProof: [
      'Compact Load Math: 500 sq ft × 8 ft ceiling = 4,000 cu ft. At 55–65% RH, baseline load is 17 DOE pints/day. A 35-pint DOE unit covers peak summer spikes with 2x headroom without short-cycling.',
      'Bucket Convenience: In a 500 sq ft space without a drain, the Midea Cube 35 nested 24-pint bucket needs emptying only once every 2–3 days instead of twice daily.',
      'Monthly Electricity Cost: Running ~7.5 hours/day at 385W uses ~87 kWh/month ($14.79/month at $0.17/kWh).',
    ],
    installationNotes: [
      'Keep interior closet and laundry doors louvered or cracked 2 inches so dry air circulates across stagnant corners.',
      'Check the washable intake screen every 30 days—compact basements accumulate dryer lint quickly.',
    ],
    whoShouldSkip: [
      'Skip 35-pint units if your 500 sq ft room has active wall seepage (>85% RH) or opens via an unsealed stairwell to a 1,500 sq ft main floor.',
      'Skip drain-only crawlspace units like AlorAir HD55 here—you are paying for commercial hardware you do not need.',
    ],
    faq: [
      { q: 'Is a 50-pint dehumidifier overkill for 500 sq ft?', a: 'For moderate dampness, yes—a 50-pint unit draws 150W more and cycles more frequently. Only step up to 50 pints if humidity exceeds 75% RH.' },
      { q: 'How often will I empty a bucket in a 500 sq ft basement?', a: 'Expect every 24–48 hours with a standard 12-pint tank, or every 3–4 days with a 24-pint Midea Cube 35.' },
    ],
  },
  {
    slug: '1000-sqft-finished-basement',
    title: '1,000 Sq Ft Finished Basement Dehumidifier',
    h1: 'Quiet Dehumidifier Size for a 1,000 Sq Ft Finished Basement',
    metaDescription: 'Size a low-noise dehumidifier for a 1,000 sq ft finished basement with carpet or drywall. Exact DOE 2019 pints, dBA limits, and pump options.',
    preset: { sqft: 1000, ceilingFt: 8, dampness: 'moderate', tempF: 66, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'Choose a 35-to-50 pint DOE unit rated under 47 dBA. If you have a floor drain, Midea Cube 50 (42 dBA) is the quietest; if you need vertical lift to a sink, Frigidaire FFAP5034W1 (47 dBA) is the cleanest turnkey pick.',
    workedProof: [
      'Finished-Space Moisture Budget: Carpet, drywall, and upholstery absorb ambient vapor above 55% RH. For 1,000 sq ft (8,000 cu ft) at 55–65% RH, target 23–35 DOE pints/day to keep RH locked at 45%.',
      'Acoustics vs Capacity Tradeoff: A 50-pint unit on LOW fan speed removes more moisture at 42–44 dBA than a 35-pint unit screaming on HIGH fan speed at 49 dBA.',
      'Energy Cost: At ~8.5 hours/day on a 530W Energy Star Most Efficient compressor, monthly power is ~135 kWh ($23/month at $0.17/kWh).',
    ],
    installationNotes: [
      'Set the unit on a 1/2-inch rubber anti-vibration pad on LVP or tile flooring to eliminate 60Hz compressor hum.',
      'Route pump tubing neatly along baseboard trim into a mechanical closet utility sink or sump crock.',
    ],
    whoShouldSkip: [
      'Skip commercial blowers (AlorAir SLGR 850X at 58 dBA or Santa Fe Compact70 at 55 dBA) unless you can hide them in a separate ducted utility room.',
      'Skip units without auto-restart if your neighborhood experiences summer brownouts.',
    ],
    faq: [
      { q: 'What humidity level protects finished basement drywall and carpet?', a: 'Maintain 45–50% RH year-round. Mold spores germinate on gypsum paper and tack strips once relative humidity stays above 60% for 48+ hours.' },
      { q: 'Will a dehumidifier warm up my finished basement?', a: 'Yes, by roughly 2–4°F due to latent heat of condensation and compressor motor heat—a welcome bonus in cool basements.' },
    ],
  },
  {
    slug: '2000-sqft-wet-basement',
    title: '2,000 Sq Ft Wet Basement Dehumidifier Size',
    h1: 'Dehumidifier Size for a 2,000 Sq Ft Wet Basement',
    metaDescription: 'Why a single 50-pint portable struggles in a 2,000 sq ft wet basement (75–85% RH): worked DOE 2019 math comparing 70–85 pint pro units vs dual 50s.',
    preset: { sqft: 2000, ceilingFt: 8.5, dampness: 'wet', tempF: 60, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'A 2,000 sq ft wet basement needs 65–70 DOE pints/day. Skip undersized single 50-pint portables—install either an Aprilaire E080 / AlorAir SLGR 850X or two 50-pint portables placed at opposite ends.',
    workedProof: [
      'Effective Volume Adjustment: 2,000 sq ft with an 8.5 ft ceiling equals 17,000 cu ft (2,125 effective sq ft). At 75–85% RH, base load hits 65 DOE pints/day.',
      'Single 50-Pint Failure Mode: A single 50-pint retail unit runs 24 hours/day, overheats its compressor, and still leaves far corners at 62% RH due to limited 175 CFM throw.',
      'Pro Single-Unit vs Dual-Portable Math: One AlorAir SLGR 850X (85 DOE pts, 2.55 L/kWh, 19.6-ft pump) draws 670W and finishes the job in ~11 hours/day ($38/mo), whereas two 50-pint portables draw 1,100W combined ($52+/mo).',
    ],
    installationNotes: [
      'If your 2,000 sq ft basement is partitioned into 3+ rooms, add jumper grilles or duct the supply outlet of a whole-home unit into the farthest room.',
      'Use a dedicated 15A GFCI circuit—do not share the outlet with a sump pump or chest freezer.',
    ],
    whoShouldSkip: [
      'Skip bucket drainage completely at 65+ pints/day—you would empty a standard 15-pint tank 4 times every 24 hours.',
      'Skip Santa Fe Compact70 without an external condensate pump kit if you have no floor drain.',
    ],
    faq: [
      { q: 'Is one 80-pint commercial dehumidifier better than two 50-pint portables?', a: 'Yes for durability and power bills: commercial units carry 5-year warranties, higher IEF (2.40–2.55 L/kWh), and better cold-coil defrost.' },
      { q: 'Can I run two 50-pint units on the same outlet?', a: 'No. Two 50-pint compressors draw ~10A running and 18A+ combined startup surge, which will trip a 15A breaker.' },
    ],
  },
  {
    slug: '3000-sqft-whole-home-dehumidifier',
    title: '3,000 Sq Ft Whole-Home Dehumidifier Size',
    h1: 'Whole-Home Dehumidifier Sizing for 3,000 Sq Ft',
    metaDescription: 'Calculate exact DOE 2019 pint load for a 3,000 sq ft home (9 ft ceilings), HVAC ducted integration with Aprilaire E080, and kWh math.',
    preset: { sqft: 3000, ceilingFt: 9, dampness: 'very', tempF: 68, drainage: 'gravity', kwhRate: 0.17 },
    quickVerdict: 'Specify an 80-to-85 pint DOE whole-home ducted dehumidifier (Aprilaire E080). Portable retail units cannot move enough CFM to balance humidity across 27,000 cu ft.',
    workedProof: [
      'Ceiling-Height Volume Multiplier: 3,000 sq ft × 9 ft ceilings = 27,000 cu ft (equivalent to 3,375 sq ft at 8 ft). At Very Damp load (65–75% RH), calculated latent demand reaches 68 DOE pints/day.',
      'HVAC Ducting Advantage: Tying an Aprilaire E080 (80 DOE pints, 2.40 L/kWh) into the central return/supply plenum distributes dry 45% RH air evenly without running the main 3-to-5 ton AC compressor.',
      'Cooling Bill Offset: Lowering indoor RH from 65% to 48% lets most households raise the AC thermostat 2–3°F with identical comfort, offsetting 40–60% of the dehumidifier kWh.',
    ],
    installationNotes: [
      'Install a backdraft damper on the dehumidifier supply tie-in so main HVAC static pressure does not force air backward through the dehumidifier.',
      'Terminate the 3/4-inch PVC condensate line with a P-trap into the existing air-handler condensate pump or floor drain.',
    ],
    whoShouldSkip: [
      'Skip portable 50-pint units for 3,000 sq ft—they only dehumidify the single room they sit in.',
      'Skip the E080 if you live in a coastal Gulf/Southeast climate with leaky ductwork; step up to a 100–130 pint whole-home model.',
    ],
    faq: [
      { q: 'Does a whole-home dehumidifier replace central AC?', a: 'No, it removes latent moisture independently so your central AC stops over-cooling the house just to feel dry on muggy 74°F days.' },
      { q: 'How long does an Aprilaire E080 last compared to a portable unit?', a: 'Whole-home units typically run 8–12 years (backed by a 5-year warranty), compared to 2–4 years for $250 retail portables.' },
    ],
  },
  {
    slug: '4000-sqft-standing-seepage-cellar',
    title: '4,000 Sq Ft Extreme Seepage Cellar Sizing',
    h1: 'Dehumidifier Sizing for a 4,000 Sq Ft Extreme Seepage Cellar',
    metaDescription: 'High-load psychrometric sizing for a 4,000 sq ft >85% RH wet cellar at 56°F: why you need 85+ pint SLGR capacity plus waterproofing.',
    preset: { sqft: 4000, ceilingFt: 9, dampness: 'extreme', tempF: 56, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'A 4,000 sq ft cellar with >85% RH and 56°F air exceeds any single residential machine (130+ DOE pints required). Deploy an AlorAir Storm SLGR 850X (plus a second unit if seepage persists) and address bulk water drainage immediately.',
    workedProof: [
      'Extreme Load Calculation: 4,000 sq ft × 9 ft = 36,000 cu ft. Under Extreme Seepage (>85% RH) with a 1.10x cold-coil multiplier at 56°F, latent demand caps at 130+ DOE pints/day.',
      'Bulk Water Rule: Every 1 gallon of standing seepage that evaporates adds 8 pints of moisture load. Sump sealing and French drain repair cut dehumidifier load by 50–70% overnight.',
      'Commercial Pump Requirement: The AlorAir Storm SLGR 850X extracts 85 DOE pints (180 pints at saturation) with a 19.6-ft built-in heavy-duty pump and 33°F SLGR coil.',
    ],
    installationNotes: [
      'Seal open sump pits with airtight gasketed covers—an open sump basin continuously feeds 80–95% RH vapor into the cellar.',
      'Add two high-velocity air movers across damp concrete slabs during the first 72 hours of drawdown.',
    ],
    whoShouldSkip: [
      'Skip every consumer portable dehumidifier (Midea, Frigidaire, GE, LG)—all will run 24/7 until compressor failure.',
      'Skip buying a second dehumidifier before sealing the sump pit and extending downspouts 10 ft from the foundation.',
    ],
    faq: [
      { q: 'Can one dehumidifier dry a 4,000 sq ft wet basement?', a: 'Only after bulk seepage is stopped. With active weeping (>85% RH), you need 120–160 DOE pints of combined commercial capacity (e.g., two SLGR 850X units or an 850X + HD55).' },
      { q: 'How long does it take to bring an 85% RH cellar down to 50%?', a: 'With properly sized SLGR capacity and no new water entry, expect 4–7 days for structural concrete and wood framing to equilibrate.' },
    ],
  },
  {
    slug: 'unheated-garage-800-sqft-48f',
    title: 'Unheated 800 Sq Ft Garage at 48°F Sizing',
    h1: 'Dehumidifier Size for an Unheated 800 Sq Ft Garage (48°F)',
    metaDescription: 'Protect tools and classic cars from rust in a 48°F unheated garage. Cold-coil derating math, 33°F hot-gas defrost vs desiccant.',
    preset: { sqft: 800, ceilingFt: 10, dampness: 'wet', tempF: 48, drainage: 'gravity', kwhRate: 0.17 },
    quickVerdict: 'At 48°F with 10 ft ceilings (8,000 cu ft), standard garage portables ice over. Use the AlorAir Sentinel HD55 (33°F hot-gas defrost) for 45°F–58°F seasons, or add a rotary desiccant unit if winter temps drop below 42°F.',
    workedProof: [
      'High-Ceiling & Cold Derating: 800 sq ft × 10 ft ceiling = 8,000 cu ft (1,000 effective sq ft). Wet load (42 base DOE pints) × 1.29x derate at 48°F = 55 effective DOE pints required.',
      'Rust Prevention Threshold: Bare steel tools and cast-iron table saws begin flash-rusting above 55% RH, especially when warm humid air hits cold metal after a cold night.',
      'Garage Door Infiltration: Poorly sealed overhead garage doors leak 2–4 air changes per hour. Replacing bottom rubber astragal and perimeter weatherstripping cuts runtime by 40%.',
    ],
    installationNotes: [
      'Keep the unit elevated 18 inches off the garage slab per fuel-vapor safety best practices (NEC/IRC mechanical clearance).',
      'Run the 3/4-inch gravity drain through a rim joist or side wall with an exterior freeze-safe slope.',
    ],
    whoShouldSkip: [
      'Skip running any dehumidifier in a detached garage with huge gaps under the overhead door—you cannot dehumidify the outdoors.',
      'Skip residential 35-to-50 pint bucket units below 55°F; they will spend half their life in defrost.',
    ],
    faq: [
      { q: 'What humidity prevents tool rust in a garage?', a: 'Keep relative humidity at or below 50% RH (45% RH ideal for cast-iron woodworking tables and classic cars).' },
      { q: 'Will an AlorAir HD55 work at 45–48°F?', a: 'Yes. Its hot-gas bypass defrost is rated down to 33°F, though moisture extraction slows naturally as cold air holds less absolute water.' },
    ],
  },
  {
    slug: 'high-ceiling-12ft-basement-1600-sqft',
    title: 'High-Ceiling 12 Ft Basement (1,600 Sq Ft)',
    h1: 'Dehumidifier Sizing for a 12 Ft High-Ceiling 1,600 Sq Ft Basement',
    metaDescription: 'Why 12 ft ceilings add 50% more air volume to a 1,600 sq ft basement: exact DOE 2019 pint sizing and airflow CFM calculation.',
    preset: { sqft: 1600, ceilingFt: 12, dampness: 'very', tempF: 63, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: '12 ft ceilings multiply your air volume by 1.5x (equivalent to a 2,400 sq ft standard basement). Step up to a 55-to-70 pint DOE class unit—a single 50-pint portable will sit near its ceiling limit.',
    workedProof: [
      'The 1.5x Cubic-Foot Reality: Standard sizing charts assume 8 ft ceilings. A 1,600 sq ft space with 12 ft ceilings holds 19,200 cu ft—equal to 2,400 sq ft at 8 ft height.',
      'DOE Pint Calculation: At Very Damp (65–75% RH), 2,400 effective sq ft requires 53 DOE pints/day. A 50-pint pump unit (Frigidaire FFAP5034W1) works only if RH stays under 70%; above 70% RH, upgrade to a 70–85 pint class unit.',
      'Airflow Stratification: Tall ceilings trap warm humid air near joists. Pair your dehumidifier with a low-speed ceiling fan set to updraft or pick a 185+ CFM blower.',
    ],
    installationNotes: [
      'Measure pump lift carefully—a 12 ft basement ceiling often puts utility sinks or grade-level exit holes 10–13 ft above the slab, near the top of a 16 ft pump curve.',
      'Use 3/8-inch ID kink-resistant vinyl tubing with gentle sweeps to minimize head loss.',
    ],
    whoShouldSkip: [
      'Skip 35-pint units entirely in 12 ft basements—their 145 CFM fan cannot turn over 19,200 cu ft of air.',
      'Skip gravity-only units unless you have an active floor drain right next to the unit.',
    ],
    faq: [
      { q: 'Do high ceilings really change dehumidifier size?', a: 'Yes. Dehumidifiers process cubic feet of air, not just floor area. Going from 8 ft to 12 ft ceilings increases air volume by 50%.' },
      { q: 'Can a built-in pump lift water over a 12 ft basement wall?', a: 'A 16 ft rated pump (Frigidaire/GE) can clear 12 ft vertically if horizontal run is short (<15 ft). For longer runs, use the 19.6 ft pump on the AlorAir SLGR 850X.' },
    ],
  },
  {
    slug: 'flood-recovery-1400-sqft-extreme',
    title: 'Flood Recovery 1,400 Sq Ft Dehumidifier Size',
    h1: 'Flood Recovery Dehumidifier Size for 1,400 Sq Ft',
    metaDescription: 'Rapid structural drying math for a 1,400 sq ft flooded basement (>85% RH): why 85-pint SLGR commercial capacity beats retail portables.',
    preset: { sqft: 1400, ceilingFt: 8, dampness: 'extreme', tempF: 62, drainage: 'pump', kwhRate: 0.17 },
    quickVerdict: 'For post-flood structural drying in 1,400 sq ft (>85% RH), deploy an 85-pint DOE commercial SLGR unit (AlorAir Storm SLGR 850X) with 19.6-ft continuous pump discharge and high-CFM air movers.',
    workedProof: [
      '48-Hour Mold Window: Wet drywall, sill plates, and subfloors begin active mold colonization within 24–48 hours. At >85% RH across 1,400 sq ft, peak moisture load hits 64+ DOE pints/day (and 140–180 pints/day at high saturation).',
      'SLGR vs Standard Refrigerant: As room RH drops from 85% toward 40% during structural drying, standard portables lose 60% of their extraction rate. SLGR microchannel coils maintain strong low-grain removal down to 35% RH.',
      'Continuous Pump Safety: Built-in 19.6-ft purge pumps evacuate up to 180 pints/day unattended without ever shutting off for a full bucket.',
    ],
    installationNotes: [
      'Extract all standing water with a wet-vac or submersible pump first—dehumidifiers dry bound structural moisture, not puddles.',
      'Remove soaked carpet pad and cut flood-damaged drywall 12–24 inches above the high-water line to expose wet studs.',
    ],
    whoShouldSkip: [
      'Skip buying a $250 50-pint bucket unit for active flood restoration—by the time it pulls RH below 60%, mold has already colonized wall cavities.',
      'Skip running dehumidifiers with basement windows open; create a closed drying chamber.',
    ],
    faq: [
      { q: 'How many days does it take to dry a flooded 1,400 sq ft basement?', a: 'With an 85-pint SLGR dehumidifier and 2–3 air movers, structural wood framing typically reaches <15% moisture content in 3–5 days.' },
      { q: 'Should I rent or buy a commercial SLGR dehumidifier?', a: 'Tool-rental yards charge $75–$110/day for an 85-pint LGR. If your basement floods more than once or stays damp every summer, owning an AlorAir SLGR 850X pays for itself in two events.' },
    ],
  },
];

export interface ComparisonPair {
  slug: string;
  modelAId: string;
  modelBId: string;
  title: string; // <= 57 chars
  h1: string;
  metaDescription: string;
  winnerId: string;
  winnerSummary: string;
  deepDive: string[];
  whoShouldSkipBoth: string[];
  presetLink: SizingInput;
}

export const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    slug: 'midea-cube-50-vs-frigidaire-ffap5034w1',
    modelAId: 'midea-cube-50',
    modelBId: 'frigidaire-ffap5034w1',
    title: 'Midea Cube 50 vs Frigidaire FFAP5034W1 Pump',
    h1: 'Midea Cube 50-Pint vs Frigidaire 50-Pint Pump (FFAP5034W1)',
    metaDescription: 'Head-to-head 2026 comparison: Midea Cube 50 (2.05 IEF, 42 dBA) vs Frigidaire FFAP5034W1 (16-ft pump). Exact kWh cost and basement verdict.',
    winnerId: 'midea-cube-50',
    winnerSummary: 'Buy the Midea Cube 50 if you have a floor drain or empty buckets manually (5 dBA quieter, 8% lower power bill, 3x bucket size). Buy the Frigidaire FFAP5034W1 if you have NO floor drain and need a 16-ft built-in pump.',
    deepDive: [
      'Drainage Decides This Matchup Instantly: Both models share an identical 50-pint DOE 2019 rating (70-pint legacy equivalent). The Frigidaire FFAP5034W1 integrates a 16-ft vertical condensate pump right out of the box, whereas the standard Midea Cube 50 relies on its giant 32-pint nested bucket or a gravity hose.',
      'Noise & Efficiency Proof: On the test bench, Midea Cube 50 hits 2.05 L/kWh (Energy Star Most Efficient) at 530W and 42 dBA. Frigidaire draws 565W (1.90 L/kWh) at 47 dBA. Over a 6-month humid season (12 hrs/day at $0.17/kWh), Midea saves ~$13–$18 in electricity and sounds noticeably softer in finished spaces.',
      'Maintenance & Footprint: Midea Cube nests down to half height for winter closet storage. Frigidaire wins on filter ergonomics with an easy-slide front antimicrobial mesh screen.',
    ],
    whoShouldSkipBoth: [
      'Skip both 50-pint portables if your basement stays below 58°F—choose the AlorAir Sentinel HD55 with 33°F hot-gas defrost.',
      'Skip both if your wet basement exceeds 2,200 sq ft at >75% RH; step up to an 80–85 pint pro unit.',
    ],
    presetLink: { sqft: 1500, ceilingFt: 8, dampness: 'very', tempF: 63, drainage: 'pump', kwhRate: 0.17 },
  },
  {
    slug: 'midea-cube-50-vs-homelabs-50-doe',
    modelAId: 'midea-cube-50',
    modelBId: 'homelabs-50-doe',
    title: 'Midea Cube 50 vs hOmeLabs 50-Pint (DOE)',
    h1: 'Midea Cube 50-Pint vs hOmeLabs 50-Pint DOE',
    metaDescription: 'Midea Cube 50 vs hOmeLabs 50 DOE: 2.05 vs 1.85 L/kWh efficiency, 42 vs 50 dBA noise, 32-pt vs 14.4-pt tank, and 2-year warranty check.',
    winnerId: 'midea-cube-50',
    winnerSummary: 'Midea Cube 50 wins for 9 out of 10 basements: 8 dBA quieter, 11% more energy-efficient (2.05 vs 1.85 L/kWh), and more than double the bucket capacity (32 vs 14.4 pints). Pick hOmeLabs only if you prioritize its 2-year warranty.',
    deepDive: [
      'Acoustic Gap (42 dBA vs 50 dBA): Because decibels are logarithmic, 50 dBA on the hOmeLabs 50 sounds roughly 75% louder to the human ear than 42 dBA on the Midea Cube 50. In an open stairwell or finished rec room, that gap is immediate.',
      'Energy & Bucket Math: At 530W vs 585W, Midea saves ~20 kWh/month on heavy summer duty. Without a floor drain, Midea’s 32-pint tank cuts bucket trips in half compared to hOmeLabs’ 14.4-pint tank.',
      'Warranty Edge: hOmeLabs includes a 2-year warranty (vs Midea’s 1-year standard warranty), making it a reasonable fallback if you run a gravity hose in an isolated mechanical room.',
    ],
    whoShouldSkipBoth: [
      'Skip both if you need a built-in condensate pump—neither includes one. Choose Frigidaire FFAP5034W1 instead.',
      'Skip both in cold 45°F–56°F crawlspaces where hot-gas defrost is mandatory.',
    ],
    presetLink: { sqft: 1600, ceilingFt: 8, dampness: 'very', tempF: 64, drainage: 'gravity', kwhRate: 0.17 },
  },
  {
    slug: 'midea-cube-50-vs-midea-cube-35',
    modelAId: 'midea-cube-50',
    modelBId: 'midea-cube-35',
    title: 'Midea Cube 50 vs Midea Cube 35-Pint',
    h1: 'Midea Cube 50-Pint vs Midea Cube 35-Pint',
    metaDescription: 'Should you buy the Midea Cube 35 or 50-pint? Compare 50 vs 35 DOE pints, 385W vs 530W draw, room sq ft cutoff, and bucket size.',
    winnerId: 'midea-cube-50',
    winnerSummary: 'Choose the Midea Cube 50 for any basement over 1,000 sq ft or above 65% RH—it removes 43% more moisture for a modest tier jump. Choose the Midea Cube 35 strictly for 400–1,000 sq ft rooms with moderate dampness.',
    deepDive: [
      'The 1,000 Sq Ft Cutoff: The Cube 35 (35 DOE pints, 50-pint legacy) handles 400–1,000 sq ft effortlessly at 385W and 41 dBA. Push it into a 1,500 sq ft damp basement and it runs 22+ hours/day without reaching 45% RH.',
      'Efficiency Paradox: Even though the Cube 50 draws 530W vs 385W, its higher 2.05 L/kWh IEF (vs 1.95 L/kWh) means it consumes slightly LESS electricity per pint of water removed.',
      'Weight & Emptying Ergonomics: A full 32-pint tank on the Cube 50 weighs ~34 lbs of water; the Cube 35’s 24-pint tank weighs ~25 lbs—easier to carry up stairs if you lack a floor drain.',
    ],
    whoShouldSkipBoth: [
      'Skip both Midea Cube models if you require a built-in vertical pump—look at Frigidaire FFAP5034W1 or GE 50 Smart Pump.',
      'Skip both for unheated 50°F crawlspaces.',
    ],
    presetLink: { sqft: 1100, ceilingFt: 8, dampness: 'moderate', tempF: 65, drainage: 'bucket', kwhRate: 0.17 },
  },
  {
    slug: 'frigidaire-ffap5034w1-vs-ge-50-smart-pump',
    modelAId: 'frigidaire-ffap5034w1',
    modelBId: 'ge-50-smart-pump',
    title: 'Frigidaire 50 Pump vs GE 50 Smart Pump',
    h1: 'Frigidaire FFAP5034W1 vs GE 50-Pint Smart Pump',
    metaDescription: 'Two 50-pint built-in 16-ft pump dehumidifiers compared: Frigidaire FFAP5034W1 vs GE 50 Smart Pump on noise, SmartHQ Wi-Fi, IEF, and wattage.',
    winnerId: 'frigidaire-ffap5034w1',
    winnerSummary: 'Frigidaire FFAP5034W1 edges out GE for pure basement reliability (2 dBA quieter, slightly higher 1.90 vs 1.86 L/kWh efficiency, larger 16.9-pt tank). Pick the GE 50 Smart Pump if you specifically want SmartHQ mobile app alerts.',
    deepDive: [
      'Identical 16-Ft Vertical Lift: Both units solve the exact same homeowner pain point—draining a basement without a floor drain into a utility sink or sump pit up to 16 feet high.',
      'Real Operating Differences: Frigidaire runs at 47 dBA / 565W (1.90 IEF) with a 16.9-pint tank. GE runs at 49 dBA / 575W (1.86 IEF) with a 15.8-pint tank and Smart Dry auto-fan logic.',
      'Connected Monitoring: If you travel frequently or manage a vacation property basement, GE’s SmartHQ app notifications for filter cleaning or pump-line blockage justify the small efficiency tradeoff.',
    ],
    whoShouldSkipBoth: [
      'Skip both pump portables if you already have a working floor drain—gravity-drain Midea Cube 50 is quieter, more efficient, and removes one mechanical pump failure point.',
      'Skip both below 58°F ambient basement temperature.',
    ],
    presetLink: { sqft: 1600, ceilingFt: 8, dampness: 'very', tempF: 62, drainage: 'pump', kwhRate: 0.17 },
  },
  {
    slug: 'alorair-sentinel-hd55-vs-santa-fe-compact70',
    modelAId: 'alorair-sentinel-hd55',
    modelBId: 'santa-fe-compact70',
    title: 'AlorAir Sentinel HD55 vs Santa Fe Compact70',
    h1: 'AlorAir Sentinel HD55 vs Santa Fe Compact70',
    metaDescription: 'Crawlspace showdown: AlorAir HD55 (55 DOE pts, 33°F hot-gas defrost, 440W) vs Santa Fe Compact70 (70 DOE pts, MERV-13, 6-yr warranty).',
    winnerId: 'alorair-sentinel-hd55',
    winnerSummary: 'AlorAir Sentinel HD55 wins on value and cold-weather resilience (33°F rating, 440W draw, half the tier cost) for 800–1,800 sq ft crawlspaces. Santa Fe Compact70 wins for 1,800–2,600 sq ft encapsulated spaces needing MERV-13 filtration and a 6-year warranty.',
    deepDive: [
      'Cold-Temperature Floor (33°F vs 49°F): This is the critical technical split. AlorAir HD55 operates reliably down to 33°F via hot-gas bypass defrost, whereas Santa Fe Compact70 is rated down to 49°F. In northern unheated crawlspaces, HD55 keeps running when Compact70 stalls.',
      'Capacity & Efficiency: Santa Fe Compact70 pulls 70 DOE pints/day at 2.45 L/kWh (560W) with MERV-13 filtration. AlorAir HD55 pulls 55 DOE pints/day at 2.20 L/kWh (440W) with a MERV-1 filter.',
      'Total Cost of Ownership: At roughly half the upfront hardware tier, AlorAir HD55 achieves faster payback for standard 1,000–1,600 sq ft crawlspaces, while Santa Fe targets premium whole-crawlspace indoor air quality.',
    ],
    whoShouldSkipBoth: [
      'Skip both if you need a wheeled portable unit with an internal bucket for a condo or finished bedroom.',
      'Skip both if you need a built-in high-lift pump out of the box—add an external condensate pump or step up to AlorAir Storm SLGR 850X.',
    ],
    presetLink: { sqft: 1400, ceilingFt: 7, dampness: 'wet', tempF: 52, drainage: 'gravity', kwhRate: 0.17 },
  },
  {
    slug: 'aprilaire-e080-vs-santa-fe-compact70',
    modelAId: 'aprilaire-e080',
    modelBId: 'santa-fe-compact70',
    title: 'Aprilaire E080 vs Santa Fe Compact70',
    h1: 'Aprilaire E080 Whole-Home vs Santa Fe Compact70',
    metaDescription: 'Compare Aprilaire E080 (80 DOE pts, 48 dBA, 40°F) vs Santa Fe Compact70 (70 DOE pts, 2.45 IEF, MERV-13) for whole-home and crawlspace installs.',
    winnerId: 'aprilaire-e080',
    winnerSummary: 'Aprilaire E080 wins for ducted whole-home HVAC and large 2,200–4,400 sq ft basements (80 vs 70 DOE pints, 7 dBA quieter, 40°F vs 49°F low-temp rating). Santa Fe Compact70 wins in tight crawlspaces where horizontal clearance and MERV-13 filtration matter.',
    deepDive: [
      'Capacity & Acoustics: Aprilaire E080 extracts 80 DOE pints/day at 48 dBA (185 CFM). Santa Fe Compact70 extracts 70 DOE pints/day at 55 dBA (150 CFM). Inside a basement utility room below a living room, that 7 dBA difference is huge.',
      'Filtration & Efficiency: Santa Fe holds a narrow efficiency edge (2.45 vs 2.40 L/kWh) and includes MERV-13 filtration (vs MERV-8 on Aprilaire E080), plus a 6-year vs 5-year warranty.',
      'Low-Temperature Margin: Aprilaire E080 operates down to 40°F vs 49°F on the Compact70, offering wider shoulder-season coverage in cool northern basements.',
    ],
    whoShouldSkipBoth: [
      'Skip both $1,350+ pro units if you only have a 1,200 sq ft moderately damp basement above 62°F—a Midea Cube 50 handles it for a fraction of the cost.',
      'Skip both for active flood recovery without an external pump; the AlorAir Storm SLGR 850X includes a 19.6-ft pump built in.',
    ],
    presetLink: { sqft: 2800, ceilingFt: 9, dampness: 'very', tempF: 64, drainage: 'gravity', kwhRate: 0.17 },
  },
  {
    slug: 'alorair-sentinel-hd55-vs-midea-cube-50',
    modelAId: 'alorair-sentinel-hd55',
    modelBId: 'midea-cube-50',
    title: 'AlorAir HD55 vs Midea Cube 50-Pint',
    h1: 'AlorAir Sentinel HD55 vs Midea Cube 50-Pint',
    metaDescription: 'Commercial crawlspace unit vs top consumer portable: AlorAir HD55 (440W, 33°F, 5-yr warranty) vs Midea Cube 50 (42 dBA, $240–$290 tier).',
    winnerId: 'midea-cube-50',
    winnerSummary: 'Buy Midea Cube 50 for normal 60°F+ basements (10 dBA quieter, less than half the price, optional bucket). Buy AlorAir HD55 for crawlspaces, 45°F–58°F cold cellars, or when you want a 5-year warranty and 90W lower power draw.',
    deepDive: [
      'Temperature Is the Dividing Line: Above 60°F, the Midea Cube 50 matches the HD55’s 50–55 DOE pint output while running 10 dBA quieter (42 vs 52 dBA). Below 58°F, Midea’s coil frosts over while AlorAir’s 33°F hot-gas defrost keeps pulling water.',
      'Power & Longevity Math: AlorAir HD55 draws just 440W (2.20 L/kWh) vs 530W (2.05 L/kWh) on Midea Cube 50 and carries a 5-year warranty vs 1 year. Over 5 years of 24/7 crawlspace service, replacing two $260 portables costs nearly the same as one HD55.',
      'Form Factor: HD55 is a drain-only horizontal metal chassis designed to hang from joists; Midea Cube is a vertical consumer appliance on casters.',
    ],
    whoShouldSkipBoth: [
      'Skip both if you need a built-in vertical pump without buying an external condensate pump—pick Frigidaire FFAP5034W1 or AlorAir SLGR 850X.',
      'Skip both for 3,000+ sq ft whole-home ducted HVAC.',
    ],
    presetLink: { sqft: 1400, ceilingFt: 8, dampness: 'wet', tempF: 56, drainage: 'gravity', kwhRate: 0.17 },
  },
  {
    slug: 'alorair-storm-slgr-850x-vs-aprilaire-e080',
    modelAId: 'alorair-storm-slgr-850x',
    modelBId: 'aprilaire-e080',
    title: 'AlorAir SLGR 850X vs Aprilaire E080',
    h1: 'AlorAir Storm SLGR 850X vs Aprilaire E080 Whole-Home',
    metaDescription: 'Heavyweight 80–85 pint comparison: AlorAir Storm SLGR 850X (2.55 IEF, 19.6-ft pump, 33°F) vs Aprilaire E080 (48 dBA, ducted HVAC).',
    winnerId: 'aprilaire-e080',
    winnerSummary: 'Choose Aprilaire E080 for permanent, quiet (48 dBA) whole-home HVAC ducted control. Choose AlorAir Storm SLGR 850X for extreme basement seepage, flood recovery, cold 33°F–50°F cellars, or built-in 19.6-ft pump lift.',
    deepDive: [
      'Application DNA: Both deliver 80–85 DOE pints/day and 5-year warranties, but they solve different jobs. Aprilaire E080 is built for quiet, set-and-forget central ducting (48 dBA). Storm SLGR 850X is a rugged 210 CFM restoration beast (58 dBA) built for wet concrete and low-grain extraction.',
      'Efficiency & Low-Temp Performance: SLGR microchannel technology gives the 850X a 2.55 L/kWh IEF (vs 2.40 L/kWh on E080) and operation down to 33°F (vs 40°F).',
      'Condensate Handling: Storm 850X ships with an integrated 19.6-ft heavy-duty purge pump; Aprilaire E080 uses gravity drain unless paired with an external condensate pump.',
    ],
    whoShouldSkipBoth: [
      'Skip both if your space is under 1,800 sq ft and moderately damp—you are overspending by $900+.',
      'Skip Storm 850X inside an open finished living area where 58 dBA fan noise will disrupt conversation.',
    ],
    presetLink: { sqft: 3000, ceilingFt: 9, dampness: 'wet', tempF: 58, drainage: 'pump', kwhRate: 0.17 },
  },
  {
    slug: 'lg-puricare-50-vs-midea-cube-50',
    modelAId: 'lg-puricare-50',
    modelBId: 'midea-cube-50',
    title: 'LG PuriCare 50 vs Midea Cube 50-Pint',
    h1: 'LG PuriCare 50-Pint vs Midea Cube 50-Pint',
    metaDescription: 'LG PuriCare 50 vs Midea Cube 50-pint DOE: bucket ergonomics, 46 vs 42 dBA noise, 1.92 vs 2.05 L/kWh IEF, and basement sizing verdict.',
    winnerId: 'midea-cube-50',
    winnerSummary: 'Midea Cube 50 wins on efficiency (2.05 vs 1.92 IEF), noise (42 vs 46 dBA), and tank volume (32 vs 14.3 pints). Pick LG PuriCare 50 only if you prefer a lighter single-hand bucket you carry up stairs daily.',
    deepDive: [
      'Bucket Ergonomics vs Volume: LG PuriCare 50’s signature feature is its slim, clear-window 14.3-pint bucket with a single-hand top handle (~15 lbs when full). Midea Cube 50 holds 32 pints (~34 lbs full), which halves emptying frequency but feels heavier on stairs.',
      'Operating Cost & Noise: Midea Cube 50 runs 4 dBA quieter (42 vs 46 dBA) and draws 20W less (530W vs 550W) with Energy Star Most Efficient certification.',
      'Continuous Gravity Drain: If you connect a standard garden hose to a floor drain, LG’s bucket advantage disappears and Midea Cube 50 wins across every metric.',
    ],
    whoShouldSkipBoth: [
      'Skip both if you need a built-in vertical pump—choose Frigidaire FFAP5034W1.',
      'Skip both in cold 45°F–56°F basements or crawlspaces.',
    ],
    presetLink: { sqft: 1500, ceilingFt: 8, dampness: 'very', tempF: 64, drainage: 'bucket', kwhRate: 0.17 },
  },
  {
    slug: 'frigidaire-ffap5034w1-vs-lg-puricare-50',
    modelAId: 'frigidaire-ffap5034w1',
    modelBId: 'lg-puricare-50',
    title: 'Frigidaire FFAP5034W1 vs LG PuriCare 50',
    h1: 'Frigidaire 50-Pint Pump vs LG PuriCare 50-Pint',
    metaDescription: 'Compare Frigidaire FFAP5034W1 (built-in 16-ft pump) vs LG PuriCare 50 (ergonomic bucket, 46 dBA): exact specs and drainage verdict.',
    winnerId: 'frigidaire-ffap5034w1',
    winnerSummary: 'Frigidaire FFAP5034W1 wins for hands-free basement operation thanks to its built-in 16-ft vertical pump and larger 16.9-pt tank. Choose LG PuriCare 50 only if you strictly want manual bucket emptying with a lightweight handle.',
    deepDive: [
      'Pump vs Manual Bucket: Both pull 50 DOE pints/day at nearly identical efficiency (1.90 vs 1.92 L/kWh) and noise (47 vs 46 dBA). Frigidaire eliminates daily bucket hauling by pumping condensate 16 ft vertically into a sink or drain pipe.',
      'Airflow & Coverage: Frigidaire moves slightly more air (185 vs 176 CFM), helping dry partitioned 1,500–2,200 sq ft basements more evenly.',
      'Thermal Safety & Build: LG includes internal thermal-overload protection and a clear front water gauge; Frigidaire counters with a washable antimicrobial filter and proven pump assembly.',
    ],
    whoShouldSkipBoth: [
      'Skip both if you have a floor drain and want the quietest 42 dBA / 2.05 IEF unit—Midea Cube 50 beats both.',
      'Skip both for crawlspaces below 58°F.',
    ],
    presetLink: { sqft: 1500, ceilingFt: 8, dampness: 'very', tempF: 63, drainage: 'pump', kwhRate: 0.17 },
  },
];

export function getModelById(id: string): DehumidifierModel | undefined {
  return DEHUMIDIFIERS.find((m) => m.id === id);
}

export function buildPresetQuery(input: Partial<SizingInput>): string {
  const c = clampInput(input);
  const params = new URLSearchParams({
    sqft: String(c.sqft),
    ceiling: String(c.ceilingFt),
    damp: c.dampness,
    temp: String(c.tempF),
    drain: c.drainage,
  });
  return `/?${params.toString()}`;
}
