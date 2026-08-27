"use client";

import * as React from "react";
import { runModel, type ModelOutput } from "@/lib/model/engine";
import { SCENARIOS, type ScenarioLevers, type ScenarioName } from "@/lib/model/assumptions";

interface ModelContextValue {
  scenario: ScenarioName;
  setScenario: (s: ScenarioName) => void;
  overrides: Partial<ScenarioLevers>;
  setLever: (key: keyof ScenarioLevers, value: number) => void;
  resetLevers: () => void;
  isDirty: boolean;
  model: ModelOutput;
  /** The three scenarios computed side by side, untouched by overrides. */
  comparison: Record<ScenarioName, ModelOutput>;
  dark: boolean;
  setDark: (v: boolean) => void;
}

const ModelContext = React.createContext<ModelContextValue | null>(null);

export function ModelProvider({ children }: { children: React.ReactNode }) {
  const [scenario, setScenarioState] = React.useState<ScenarioName>("Base");
  const [overrides, setOverrides] = React.useState<Partial<ScenarioLevers>>({});
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const setScenario = React.useCallback((s: ScenarioName) => {
    setScenarioState(s);
    setOverrides({}); // switching scenarios clears manual edits, so the label never lies
  }, []);

  const setLever = React.useCallback((key: keyof ScenarioLevers, value: number) => {
    setOverrides((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetLevers = React.useCallback(() => setOverrides({}), []);

  const model = React.useMemo(() => runModel(scenario, overrides), [scenario, overrides]);

  const comparison = React.useMemo(
    () =>
      ({
        Conservative: runModel("Conservative"),
        Base: runModel("Base"),
        Optimistic: runModel("Optimistic"),
      }) as Record<ScenarioName, ModelOutput>,
    [],
  );

  const isDirty = React.useMemo(
    () =>
      Object.entries(overrides).some(
        ([k, v]) => v !== undefined && v !== SCENARIOS[scenario][k as keyof ScenarioLevers],
      ),
    [overrides, scenario],
  );

  const value: ModelContextValue = {
    scenario,
    setScenario,
    overrides,
    setLever,
    resetLevers,
    isDirty,
    model,
    comparison,
    dark,
    setDark,
  };

  return <ModelContext.Provider value={value}>{children}</ModelContext.Provider>;
}

export function useModel() {
  const ctx = React.useContext(ModelContext);
  if (!ctx) throw new Error("useModel must be used inside <ModelProvider>");
  return ctx;
}
