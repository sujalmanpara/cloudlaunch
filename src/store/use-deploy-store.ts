import { create } from 'zustand';

export type DeployStep = 'plan' | 'provider' | 'region' | 'configure' | 'channels' | 'review' | 'deploying' | 'complete';

const STEPS: DeployStep[] = ['plan', 'provider', 'region', 'configure', 'channels', 'review', 'deploying', 'complete'];

interface DeployConfig {
  planId?: string;
  providerId?: string;
  regionId?: string;
  serverName?: string;
  openclawVersion?: string;
  channels?: string[];
  envVars?: Record<string, string>;
}

interface DeployState {
  /** Current wizard step */
  step: DeployStep;
  /** Accumulated deployment configuration */
  config: DeployConfig;
  /** Set current step */
  setStep: (step: DeployStep) => void;
  /** Advance to the next step */
  nextStep: () => void;
  /** Go back to the previous step */
  prevStep: () => void;
  /** Update deployment config (partial merge) */
  updateConfig: (partial: Partial<DeployConfig>) => void;
  /** Reset wizard to initial state */
  reset: () => void;
}

export const useDeployStore = create<DeployState>()((set, get) => ({
  step: 'plan',
  config: {},
  setStep: (step) => set({ step }),
  nextStep: () => {
    const idx = STEPS.indexOf(get().step);
    if (idx < STEPS.length - 1) set({ step: STEPS[idx + 1] });
  },
  prevStep: () => {
    const idx = STEPS.indexOf(get().step);
    if (idx > 0) set({ step: STEPS[idx - 1] });
  },
  updateConfig: (partial) => set((s) => ({ config: { ...s.config, ...partial } })),
  reset: () => set({ step: 'plan', config: {} }),
}));
