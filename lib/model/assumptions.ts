/**
 * Every value below is transcribed directly from
 * Kandari-Lab_Financial_Model_2026.xlsx -> "Assumptions" tab, as published in
 * Kandari-Lab_Revenue_and_Operational_Cost_Detail.pdf.
 * The cell reference is named on each line so any figure can be audited
 * against the workbook in one step.
 */

export type ScenarioName = "Conservative" | "Base" | "Optimistic";

export interface ScenarioLevers {
  /** C53/D53:F53 - new-registration multiplier vs the Base plan vector */
  regMultiplier: number;
  /** C54 - monthly active users as % of cumulative registered */
  mauRate: number;
  /** C55 - paying subscribers as % of MAU */
  payingRate: number;
  /** C56 - consultations per MAU per month */
  consultPerMau: number;
  /** C57 - lab bookings per MAU per month */
  labPerMau: number;
  /** C58 - e-shop orders per MAU per month */
  shopPerMau: number;
  /** C59 - ambulance bookings per MAU per month */
  ambulancePerMau: number;
  /** C60 - Collab Centre rollout multiplier */
  collabMultiplier: number;
  /** C61 - Aura unit sales multiplier */
  auraMultiplier: number;
  /** C64 - Y2 average monthly revenue vs the Month-12 exit run-rate */
  y2Multiple: number;
  /** C65 - Y3 average monthly revenue vs the Y2 average */
  y3Multiple: number;
}

export const SCENARIOS: Record<ScenarioName, ScenarioLevers> = {
  Conservative: {
    regMultiplier: 0.5,
    mauRate: 0.32,
    payingRate: 0.018,
    consultPerMau: 0.045,
    labPerMau: 0.02,
    shopPerMau: 0.055,
    ambulancePerMau: 0.002,
    collabMultiplier: 0.6,
    auraMultiplier: 0.5,
    y2Multiple: 1.8,
    y3Multiple: 2.0,
  },
  Base: {
    regMultiplier: 1.0,
    mauRate: 0.4,
    payingRate: 0.03,
    consultPerMau: 0.06,
    labPerMau: 0.03,
    shopPerMau: 0.08,
    ambulancePerMau: 0.003,
    collabMultiplier: 1.0,
    auraMultiplier: 1.0,
    y2Multiple: 2.4,
    y3Multiple: 2.6,
  },
  Optimistic: {
    regMultiplier: 1.7,
    mauRate: 0.45,
    payingRate: 0.045,
    consultPerMau: 0.08,
    labPerMau: 0.042,
    shopPerMau: 0.11,
    ambulancePerMau: 0.0045,
    collabMultiplier: 1.5,
    auraMultiplier: 1.8,
    y2Multiple: 3.2,
    y3Multiple: 3.2,
  },
};

/** Assumptions!C77:N79 - the Base monthly acquisition vectors. */
export const BASE_VECTORS = {
  /** C77:N77 new registered users */
  newRegistrations: [0, 0, 0, 0, 1500, 2500, 3000, 3500, 4000, 4500, 5000, 6000],
  /** C78:N78 active Collab Centres */
  collabCentres: [0, 0, 0, 0, 5, 8, 12, 16, 20, 25, 30, 40],
  /** C79:N79 Aura units sold in month */
  auraUnits: [0, 0, 0, 0, 0, 0, 0, 0, 10, 15, 20, 30],
} as const;

export const CONSTANTS = {
  // A. Funding & capital structure (LOCKED)
  // The ask is the arithmetic sum of the three-phase plan: 640,000 + 825,000
  // + 465,000 = 1,930,000. Plan and ask reconcile to zero.
  investorAsk: 1_930_000, // C9
  equityOffered: 0.2, // C10
  tranche1: 965_000, // C11 - 50% at signing
  tranche2: 965_000, // C12 - milestone-gated, not calendar-gated
  // Set to 5, NOT 7: Tranche 1 is fully consumed by the end of Month 5
  // (640,000 across Phase 0 plus 325,000 in Month 5).
  tranche2Month: 5, // C13

  // B. Fixed operating expense - PHASED (LOCKED: no salary added, no line invented)
  // Phase 0 = M1-M4 @ 110,000 · Phase 1 = M5-M9 @ 125,000 · Phase 2 = M10-M12 @ 155,000
  ceoSalary: 40_000, // C17 - LOCKED
  devSalary: 25_000, // C18 - LOCKED
  iotSalary: 20_000, // C19 - raised from 15,000 per the new plan
  opsSalary: 20_000, // C20 - ops/growth hire, joins in Phase 2
  opsHireMonth: 10, // Phase 2 start
  internSalary: 0, // interns are unpaid, carried at zero
  rent: 15_000, // C21 - raised from 10,000 per the new plan
  utilities: 10_000, // C22 - base cloud, domain and SSL sit INSIDE this line
  marketingPhase1: 15_000, // C23 - from the launch month
  marketingPhase2: 25_000, // C23 - from Month 10

  // Phase-0 one-time: trade licence, docs, furniture, PC, tooling - CAPITALISED
  capex: 200_000, // C24 - Month 1
  // Phase-1 one-time: Sentinel pilot batch + DGDA retainer - EXPENSED
  // (a regulatory retainer creates no saleable asset)
  phase1OneTime: 200_000, // C24 - Month 5
  phase1OneTimeMonth: 5,

  // C. Variable cost / cost of goods sold (absent from the source plan, added here)
  gatewayFee: 0.02, // C26 - bKash/Nagad/SSLCommerz mid-band
  aiPerMau: 4.0, // C28 - RAG symptom search + CNN report analysis
  smsPerSignup: 0.6, // C29 - two OTPs per signup
  auraBom: 2_350, // C30 - Sentinel Year-1 build cost
  auraBomTarget: 2_000, // C30 - founder's volume target, modelled from Year 2
  appStoreFee: 12_000, // C31 - Month 4 only
  collabAcqPerUser: 35, // C32
  paidDigitalShare: 0.25, // C33

  // D. Pricing
  subscriptionArpu: 299, // C36 - Care Plus, single tier
  consultPrice: 350, // C37
  consultTake: 0.2, // C38 - doubled from 10% to 20% flat; doctor receives 280
  labBasket: 900, // C39
  labTake: 0.1, // C40 - LOCKED
  shopBasket: 650, // C41
  shopTake: 0.05, // C42 - LOCKED
  ambulanceFare: 1_800, // C43
  ambulanceTake: 0.1, // C44 - LOCKED
  collabBasket: 500, // C45
  collabTake: 0.1, // C46 - LOCKED
  routedPerCentre: 40, // C47 - roughly 1.3 patients a day
  auraPrice: 2_500, // C48 - LOCKED
  auraCarePlan: 199, // C49 - reduced from 299 per the new plan
  auraCareRetention: 0.9, // C50 - 10% monthly churn

  // F. Year 2 - Year 3
  y2FixedOpexMonthly: 450_000, // C66 - ~9 FTE on real salaries
  y3FixedOpexMonthly: 1_400_000, // C67 - divisional + clinical + regulatory
  y2GrossMargin: 0.72, // C68
  y3GrossMargin: 0.76, // C69

  // G. Timeline & accounting policy (LOCKED)
  launchMonth: 5, // C72 - Shukh v1 on Play Store
  firstRevenueMonth: 6, // C73
  depreciationYears: 3, // C74 - straight line on the Phase-0 capex

  // Unit economics inputs (Unit_Economics tab)
  paidInstallCost: 12, // C5 - Meta CPI for health apps in Bangladesh
  monthlyChurn: 0.04, // C22 - implies a ~25-month average life
} as const;

/**
 * Assumptions!B16:E33 - the phased fixed operating plan, month by month.
 * Phase 0 M1-M4 = 110,000 · Phase 1 M5-M9 = 125,000 · Phase 2 M10-M12 = 155,000.
 * Reproduced by the engine rather than hardcoded, so a lever change still flows.
 */
export const PHASES = [
  { name: "Phase 0", from: 1, to: 4, monthlyBurn: 110_000, total: 640_000 },
  { name: "Phase 1", from: 5, to: 9, monthlyBurn: 125_000, total: 825_000 },
  { name: "Phase 2", from: 10, to: 12, monthlyBurn: 155_000, total: 465_000 },
] as const;

/** Market_Sizing tab. */
export const MARKET = {
  population: 175_000_000, // C5
  internetSubscriptions: 135_940_000, // C6
  uniqueDiscount: 0.5, // C7
  uniqueInternetUsers: 67_970_000, // C8
  outOfPocketShare: 0.73, // C9
  urbanMonthlyOopSpend: 1_605, // C10
  tam: 90_000_000_000, // C13
  samShare: 0.28, // C14
  sam: 25_200_000_000, // C15
  somShare: 0.35, // C16
  som: 8_820_000_000, // C17
} as const;

/** Cap_Table_Valuation!C28:E28 - investor stake after a Series A dilution. */
export const DILUTED_STAKE = { downside: 0.14, base: 0.16, upside: 0.17 } as const;
/** Cap_Table_Valuation!C25:E25 - exit revenue multiple applied to Year 3. */
export const EXIT_MULTIPLES = { downside: 2, base: 4, upside: 6 } as const;
