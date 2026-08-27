/**
 * Every value below is transcribed directly from
 * Kandari-Lab_Financial_Model_UPDATE.xlsx -> "Assumptions" tab.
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
    payingRate: 0.02,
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
    payingRate: 0.035,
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
    payingRate: 0.05,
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
  investorAsk: 1_600_000, // C9
  equityOffered: 0.2, // C10
  tranche1: 800_000, // C11
  tranche2: 800_000, // C12
  tranche2Month: 6, // C13

  // B. Fixed operating expenses (LOCKED - no salaries added)
  rent: 10_000, // C16
  ceoSalary: 40_000, // C17
  devSalary: 25_000, // C18
  iotSalary: 15_000, // C19
  internSalary: 0, // C20 - four interns, unpaid
  utilities: 10_000, // C21
  marketing: 15_000, // C22 - starts in the launch month
  capex: 200_000, // C23 - one-time, Month 1

  // C. Variable costs (absent from the source plan, added by the model)
  gatewayFee: 0.02, // C26
  cloudFixed: 6_000, // C27 - from Month 3
  aiPerMau: 4.0, // C28
  smsPerSignup: 0.6, // C29
  auraBom: 2_300, // C30
  appStoreFee: 12_000, // C31 - Month 4 only
  collabAcqPerUser: 35, // C32
  paidDigitalShare: 0.25, // C33

  // D. Pricing (corrected - see Corrections_Log)
  subscriptionArpu: 250, // C36
  consultPrice: 350, // C37
  consultTake: 0.1, // C38
  labBasket: 900, // C39
  labTake: 0.1, // C40
  shopBasket: 650, // C41
  shopTake: 0.05, // C42
  ambulanceFare: 1_800, // C43
  ambulanceTake: 0.1, // C44
  collabBasket: 500, // C45
  collabTake: 0.1, // C46
  routedPerCentre: 40, // C47
  auraPrice: 2_500, // C48
  auraCarePlan: 299, // C49
  auraCareRetention: 0.9, // C50

  // F. Year 2 - Year 3
  y2FixedOpexMonthly: 450_000, // C66
  y3FixedOpexMonthly: 1_400_000, // C67
  y2GrossMargin: 0.72, // C68
  y3GrossMargin: 0.76, // C69

  // G. Timeline (LOCKED)
  launchMonth: 5, // C72
  firstRevenueMonth: 6, // C73

  // Unit economics inputs (Unit_Economics tab)
  paidInstallCost: 12, // C5
  monthlyChurn: 0.04, // C22
} as const;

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
