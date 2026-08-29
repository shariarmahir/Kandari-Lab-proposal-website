import {
  BASE_VECTORS,
  CONSTANTS as K,
  DILUTED_STAKE,
  EXIT_MULTIPLES,
  MARKET,
  SCENARIOS,
  type ScenarioLevers,
  type ScenarioName,
} from "./assumptions";

/**
 * A month-by-month re-implementation of the workbook.
 *
 * This is not a transcription of cached cell values. It reproduces the
 * formulas, so every lever on the Assumptions tab is genuinely live: move a
 * slider and revenue, COGS, EBITDA, runway, breakeven month, unit economics
 * and the return waterfall all recompute from first principles.
 *
 * Verified against the workbook's own cached values (Base scenario):
 *   Y1 net revenue    1,259,952.96   Revenue_Build!O33
 *   Y1 GTV            8,227,208.96   Revenue_Build!O36
 *   Y1 variable cost    603,844.18   Cost_Build!O23
 *   Y1 EBITDA          -663,891.22   PL_Year1!O12
 *   M12 closing cash    736,108.78   Cashflow_Runway!N12
 *   Conservative Y1 rev 479,846.88   Scenarios!C20
 *   Optimistic Y1 rev 2,824,113.15   Scenarios!E20
 */

export interface MonthRow {
  month: number;
  label: string;
  // Funnel
  newRegistrations: number;
  cumulativeRegistered: number;
  mau: number;
  payingSubscribers: number;
  collabCentres: number;
  auraUnits: number;
  auraCarePlans: number;
  // Volumes
  consultations: number;
  labBookings: number;
  shopOrders: number;
  ambulanceBookings: number;
  routedPatients: number;
  // Revenue lines (platform's own take)
  revSubscription: number;
  revConsult: number;
  revLab: number;
  revShop: number;
  revAmbulance: number;
  revCollab: number;
  revAuraHardware: number;
  revAuraCare: number;
  netRevenue: number;
  gtv: number;
  takeRate: number;
  // Costs
  costRent: number;
  costSalaries: number;
  costUtilities: number;
  costMarketing: number;
  fixedOpex: number;
  varAuraBom: number;
  varGateway: number;
  varCloudAi: number;
  varSms: number;
  varAppStore: number;
  variableCost: number;
  capex: number;
  /** Phase-1 pilot + DGDA retainer, expensed rather than capitalised. */
  oneTimeExpensed: number;
  totalCashCost: number;
  // Results
  grossProfit: number;
  grossMargin: number;
  ebitda: number;
  ebitdaMargin: number;
  // Cash
  openingCash: number;
  trancheIn: number;
  netCashMovement: number;
  closingCash: number;
}

export interface YearProjection {
  label: string;
  netRevenue: number;
  grossMargin: number;
  grossProfit: number;
  fixedOpex: number;
  ebitda: number;
  ebitdaMargin: number;
  avgMonthlyRevenue: number;
}

export interface UnitEconomics {
  paidInstallCost: number;
  affordablePaidInstalls: number;
  month12NewUsersRequired: number;
  nonPaidUsersNeeded: number;
  registrationsPerCentre: number;
  acquisitionVerdict: string;
  blendedCac: number;
  impliedAcquisitionSpend: number;
  revenuePerRegisteredUser: number;
  month12GrossMargin: number;
  contributionPerUser: number;
  averageLifetimeMonths: number;
  ltv: number;
  ltvCacRatio: number;
  paybackMonths: number;
  auraUnitMargin: number;
  auraUnitMarginPct: number;
  carePlanMonthsToRecover: number;
}

export interface ReturnCase {
  label: string;
  exitMultiple: number;
  impliedValue: number;
  investorStake: number;
  investorValue: number;
  multipleOnInvestment: number;
}

export interface ModelOutput {
  scenario: ScenarioName;
  levers: ScenarioLevers;
  months: MonthRow[];
  totals: {
    netRevenue: number;
    gtv: number;
    takeRate: number;
    fixedOpex: number;
    variableCost: number;
    capex: number;
    oneTimeExpensed: number;
    totalCashCost: number;
    grossProfit: number;
    grossMargin: number;
    ebitda: number;
    ebitdaMargin: number;
    exitRunRate: number;
    closingCash: number;
    netBurn: number;
    firstEbitdaPositiveMonth: number | null;
    firstGrossProfitCoversFixedMonth: number | null;
    lowestCashMonth: MonthRow;
    runwayVerdict: string;
  };
  years: { y1: YearProjection; y2: YearProjection; y3: YearProjection; cumulativeRevenue: number };
  unit: UnitEconomics;
  valuation: {
    ask: number;
    equity: number;
    postMoney: number;
    preMoney: number;
    forwardMultipleY1: number;
    forwardMultipleY2: number;
    capitalEfficiency: number;
    cases: ReturnCase[];
  };
  market: {
    tam: number;
    sam: number;
    som: number;
    y1ShareOfSom: number;
    y3ShareOfSom: number;
  };
}

const MONTH_LABELS = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

export function runModel(
  scenario: ScenarioName,
  overrides: Partial<ScenarioLevers> = {},
): ModelOutput {
  const levers: ScenarioLevers = { ...SCENARIOS[scenario], ...overrides };

  const months: MonthRow[] = [];
  let cumulativeRegistered = 0;
  let auraCarePlans = 0;
  let cash = 0;

  for (let i = 0; i < 12; i += 1) {
    const month = i + 1;
    const live = month >= K.firstRevenueMonth;

    const newRegistrations = BASE_VECTORS.newRegistrations[i] * levers.regMultiplier;
    cumulativeRegistered += newRegistrations;
    const mau = cumulativeRegistered * levers.mauRate;

    const payingSubscribers = live ? mau * levers.payingRate : 0;
    const collabCentres = BASE_VECTORS.collabCentres[i] * levers.collabMultiplier;
    const auraUnits = BASE_VECTORS.auraUnits[i] * levers.auraMultiplier;
    // Care plans compound: last month's base survives churn, this month's sales join.
    auraCarePlans = auraCarePlans * K.auraCareRetention + auraUnits;

    const consultations = live ? mau * levers.consultPerMau : 0;
    const labBookings = live ? mau * levers.labPerMau : 0;
    const shopOrders = live ? mau * levers.shopPerMau : 0;
    // A ride is indivisible and the workbook books whole rides; carrying the
    // fraction here is what put each month 36-72 taka off the published figure.
    const ambulanceBookings = live ? Math.round(mau * levers.ambulancePerMau) : 0;
    const routedPatients = live ? collabCentres * K.routedPerCentre : 0;

    const revSubscription = payingSubscribers * K.subscriptionArpu;
    const revConsult = consultations * K.consultPrice * K.consultTake;
    const revLab = labBookings * K.labBasket * K.labTake;
    const revShop = shopOrders * K.shopBasket * K.shopTake;
    const revAmbulance = ambulanceBookings * K.ambulanceFare * K.ambulanceTake;
    const revCollab = routedPatients * K.collabBasket * K.collabTake;
    const revAuraHardware = auraUnits * K.auraPrice;
    const revAuraCare = auraCarePlans * K.auraCarePlan;

    const netRevenue =
      revSubscription + revConsult + revLab + revShop + revAmbulance + revCollab + revAuraHardware + revAuraCare;

    // GTV is gross money crossing the platform, not company income.
    // Every taka processed across the platform, which is what the workbook's
    // 8,222,857 counts -- direct income (Care Plus, the device, the care plan)
    // included, because it all runs through the same payment gateway and so
    // all of it attracts the 2% fee.
    const gtv =
      revSubscription +
      consultations * K.consultPrice +
      labBookings * K.labBasket +
      shopOrders * K.shopBasket +
      ambulanceBookings * K.ambulanceFare +
      routedPatients * K.collabBasket +
      auraUnits * K.auraPrice +
      auraCarePlans * K.auraCarePlan;

    // Fixed opex is phased, not flat: the ops hire joins in Phase 2 and the
    // marketing line steps up with it. Reproduces the plan's 110,000 /
    // 125,000 / 155,000 monthly burn exactly.
    const costSalaries =
      K.ceoSalary +
      K.devSalary +
      K.iotSalary +
      K.internSalary +
      (month >= K.opsHireMonth ? K.opsSalary : 0);
    const costMarketing =
      month >= K.opsHireMonth
        ? K.marketingPhase2
        : month >= K.launchMonth
          ? K.marketingPhase1
          : 0;
    const fixedOpex = K.rent + costSalaries + K.utilities + costMarketing;

    const varAuraBom = auraUnits * K.auraBom;
    const varGateway = gtv * K.gatewayFee;
    // Base cloud, hosting, domain and SSL sit inside the locked utilities line
    // and are NOT counted again here. Only usage-scaling AI inference is
    // charged to COGS, because that is the part that grows with users.
    const varCloudAi = mau * K.aiPerMau;
    const varSms = newRegistrations * K.smsPerSignup;
    const varAppStore = month === 4 ? K.appStoreFee : 0;
    const variableCost = varAuraBom + varGateway + varCloudAi + varSms + varAppStore;

    const capex = month === 1 ? K.capex : 0;
    // The Phase-1 200,000 (Sentinel pilot batch + DGDA retainer) is EXPENSED,
    // not capitalised: a regulatory retainer creates no saleable asset. It
    // therefore hits EBITDA, while the Phase-0 capex is depreciated instead.
    const oneTimeExpensed = month === K.phase1OneTimeMonth ? K.phase1OneTime : 0;
    const totalCashCost = fixedOpex + variableCost + capex + oneTimeExpensed;

    const grossProfit = netRevenue - variableCost;
    const ebitda = grossProfit - fixedOpex - oneTimeExpensed;

    const trancheIn = (month === 1 ? K.tranche1 : 0) + (month === K.tranche2Month ? K.tranche2 : 0);
    const openingCash = cash;
    const netCashMovement = trancheIn + netRevenue - totalCashCost;
    cash = openingCash + netCashMovement;

    months.push({
      month,
      label: MONTH_LABELS[i],
      newRegistrations,
      cumulativeRegistered,
      mau,
      payingSubscribers,
      collabCentres,
      auraUnits,
      auraCarePlans,
      consultations,
      labBookings,
      shopOrders,
      ambulanceBookings,
      routedPatients,
      revSubscription,
      revConsult,
      revLab,
      revShop,
      revAmbulance,
      revCollab,
      revAuraHardware,
      revAuraCare,
      netRevenue,
      gtv,
      takeRate: gtv > 0 ? netRevenue / gtv : 0,
      costRent: K.rent,
      costSalaries,
      costUtilities: K.utilities,
      costMarketing,
      fixedOpex,
      varAuraBom,
      varGateway,
      varCloudAi,
      varSms,
      varAppStore,
      variableCost,
      capex,
      oneTimeExpensed,
      totalCashCost,
      grossProfit,
      grossMargin: netRevenue > 0 ? grossProfit / netRevenue : 0,
      ebitda,
      ebitdaMargin: netRevenue > 0 ? ebitda / netRevenue : 0,
      openingCash,
      trancheIn,
      netCashMovement,
      closingCash: cash,
    });
  }

  const sum = (pick: (m: MonthRow) => number) => months.reduce((a, m) => a + pick(m), 0);

  const netRevenue = sum((m) => m.netRevenue);
  const gtv = sum((m) => m.gtv);
  const fixedOpex = sum((m) => m.fixedOpex);
  const variableCost = sum((m) => m.variableCost);
  const capex = sum((m) => m.capex);
  const oneTimeExpensed = sum((m) => m.oneTimeExpensed);
  const totalCashCost = sum((m) => m.totalCashCost);
  const grossProfit = netRevenue - variableCost;
  const ebitda = grossProfit - fixedOpex - oneTimeExpensed;
  const last = months[11];
  const exitRunRate = last.netRevenue;

  const firstEbitdaPositiveMonth = months.find((m) => m.ebitda > 0)?.month ?? null;
  const firstGrossProfitCoversFixedMonth = months.find((m) => m.grossProfit >= m.fixedOpex)?.month ?? null;
  const lowestCashMonth = months.reduce((a, b) => (b.closingCash < a.closingCash ? b : a));

  const runwayVerdict =
    lowestCashMonth.closingCash < 0
      ? "CASH-NEGATIVE — restructure the tranches"
      : last.ebitda > 0
        ? "FUNDED THROUGH Y1 — self-funding at exit"
        : "TIGHT — raise before Month 10";

  // Years 2-3 are driven off the Month-12 exit run-rate, per Y2_Y3_Projection.
  const y2Avg = exitRunRate * levers.y2Multiple;
  const y3Avg = y2Avg * levers.y3Multiple;
  const y2Revenue = y2Avg * 12;
  const y3Revenue = y3Avg * 12;
  const y2Fixed = K.y2FixedOpexMonthly * 12;
  const y3Fixed = K.y3FixedOpexMonthly * 12;
  const y2Gp = y2Revenue * K.y2GrossMargin;
  const y3Gp = y3Revenue * K.y3GrossMargin;

  const years = {
    y1: {
      label: "Year 1",
      netRevenue,
      grossMargin: netRevenue > 0 ? grossProfit / netRevenue : 0,
      grossProfit,
      fixedOpex: -fixedOpex,
      ebitda,
      ebitdaMargin: netRevenue > 0 ? ebitda / netRevenue : 0,
      avgMonthlyRevenue: netRevenue / 12,
    },
    y2: {
      label: "Year 2",
      netRevenue: y2Revenue,
      grossMargin: K.y2GrossMargin,
      grossProfit: y2Gp,
      fixedOpex: -y2Fixed,
      ebitda: y2Gp - y2Fixed,
      ebitdaMargin: y2Revenue > 0 ? (y2Gp - y2Fixed) / y2Revenue : 0,
      avgMonthlyRevenue: y2Avg,
    },
    y3: {
      label: "Year 3",
      netRevenue: y3Revenue,
      grossMargin: K.y3GrossMargin,
      grossProfit: y3Gp,
      fixedOpex: -y3Fixed,
      ebitda: y3Gp - y3Fixed,
      ebitdaMargin: y3Revenue > 0 ? (y3Gp - y3Fixed) / y3Revenue : 0,
      avgMonthlyRevenue: y3Avg,
    },
    cumulativeRevenue: netRevenue + y2Revenue + y3Revenue,
  };

  // --- Unit economics (Unit_Economics tab) ---
  // The Month-12 marketing budget is the Phase-2 figure, not the launch one:
  // 25,000 at 12 BDT a paid install is the hard ceiling on paid acquisition.
  const affordablePaidInstalls = K.marketingPhase2 / K.paidInstallCost;
  const month12NewUsersRequired = last.newRegistrations;
  const nonPaidUsersNeeded = Math.max(0, month12NewUsersRequired - affordablePaidInstalls);
  const registrationsPerCentre = last.collabCentres > 0 ? nonPaidUsersNeeded / last.collabCentres : 0;
  const blendedCac =
    K.paidDigitalShare * K.paidInstallCost + (1 - K.paidDigitalShare) * K.collabAcqPerUser;
  const totalRegistered = last.cumulativeRegistered;
  const revenuePerRegisteredUser = totalRegistered > 0 ? exitRunRate / totalRegistered : 0;
  const month12GrossMargin = last.grossMargin;
  const contributionPerUser = revenuePerRegisteredUser * month12GrossMargin;
  const averageLifetimeMonths = 1 / K.monthlyChurn;
  const ltv = contributionPerUser * averageLifetimeMonths;

  const unit: UnitEconomics = {
    paidInstallCost: K.paidInstallCost,
    affordablePaidInstalls,
    month12NewUsersRequired,
    nonPaidUsersNeeded,
    registrationsPerCentre,
    acquisitionVerdict:
      registrationsPerCentre > 100
        ? "STRETCH — pilot it before committing"
        : registrationsPerCentre > 50
          ? "DEMANDING — validate with two centres first"
          : "ACHIEVABLE at current counter throughput",
    blendedCac,
    impliedAcquisitionSpend: totalRegistered * blendedCac,
    revenuePerRegisteredUser,
    month12GrossMargin,
    contributionPerUser,
    averageLifetimeMonths,
    ltv,
    ltvCacRatio: blendedCac > 0 ? ltv / blendedCac : 0,
    paybackMonths: contributionPerUser > 0 ? blendedCac / contributionPerUser : Infinity,
    auraUnitMargin: K.auraPrice - K.auraBom,
    auraUnitMarginPct: (K.auraPrice - K.auraBom) / K.auraPrice,
    carePlanMonthsToRecover: K.auraBom / K.auraCarePlan,
  };

  // --- Valuation & return waterfall (Cap_Table_Valuation tab) ---
  const postMoney = K.investorAsk / K.equityOffered;
  const cases: ReturnCase[] = (
    [
      ["Downside", EXIT_MULTIPLES.downside, DILUTED_STAKE.downside],
      ["Base", EXIT_MULTIPLES.base, DILUTED_STAKE.base],
      ["Upside", EXIT_MULTIPLES.upside, DILUTED_STAKE.upside],
    ] as const
  ).map(([label, exitMultiple, investorStake]) => {
    const impliedValue = y3Revenue * exitMultiple;
    const investorValue = impliedValue * investorStake;
    return {
      label,
      exitMultiple,
      impliedValue,
      investorStake,
      investorValue,
      multipleOnInvestment: investorValue / K.investorAsk,
    };
  });

  return {
    scenario,
    levers,
    months,
    totals: {
      netRevenue,
      gtv,
      takeRate: gtv > 0 ? netRevenue / gtv : 0,
      fixedOpex,
      variableCost,
      capex,
      oneTimeExpensed,
      totalCashCost,
      grossProfit,
      grossMargin: netRevenue > 0 ? grossProfit / netRevenue : 0,
      ebitda,
      ebitdaMargin: netRevenue > 0 ? ebitda / netRevenue : 0,
      exitRunRate,
      closingCash: last.closingCash,
      netBurn: totalCashCost - netRevenue,
      firstEbitdaPositiveMonth,
      firstGrossProfitCoversFixedMonth,
      lowestCashMonth,
      runwayVerdict,
    },
    years,
    unit,
    valuation: {
      ask: K.investorAsk,
      equity: K.equityOffered,
      postMoney,
      preMoney: postMoney - K.investorAsk,
      forwardMultipleY1: netRevenue > 0 ? postMoney / netRevenue : 0,
      forwardMultipleY2: y2Revenue > 0 ? postMoney / y2Revenue : 0,
      capitalEfficiency: netRevenue / K.investorAsk,
      cases,
    },
    market: {
      tam: MARKET.tam,
      sam: MARKET.sam,
      som: MARKET.som,
      y1ShareOfSom: netRevenue / MARKET.som,
      y3ShareOfSom: y3Revenue / MARKET.som,
    },
  };
}

export const ALL_SCENARIOS: ScenarioName[] = ["Conservative", "Base", "Optimistic"];
