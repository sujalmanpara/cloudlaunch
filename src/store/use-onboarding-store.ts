import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OnboardingStep = 'welcome' | 'connect-channel' | 'deploy-first' | 'install-skill' | 'invite-team' | 'complete';

const STEPS: OnboardingStep[] = ['welcome', 'connect-channel', 'deploy-first', 'install-skill', 'invite-team', 'complete'];

interface OnboardingState {
  /** Current onboarding step */
  currentStep: OnboardingStep;
  /** Set of completed step IDs */
  completedSteps: OnboardingStep[];
  /** Whether onboarding was dismissed */
  dismissed: boolean;
  /** Complete a step and auto-advance */
  completeStep: (step: OnboardingStep) => void;
  /** Skip to a specific step */
  goToStep: (step: OnboardingStep) => void;
  /** Dismiss onboarding entirely */
  dismiss: () => void;
  /** Reset onboarding */
  reset: () => void;
  /** Progress percentage 0-100 */
  progress: () => number;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      currentStep: 'welcome',
      completedSteps: [],
      dismissed: false,
      completeStep: (step) => {
        const completed = [...new Set([...get().completedSteps, step])];
        const idx = STEPS.indexOf(step);
        const next = idx < STEPS.length - 1 ? STEPS[idx + 1] : 'complete';
        set({ completedSteps: completed, currentStep: next });
      },
      goToStep: (step) => set({ currentStep: step }),
      dismiss: () => set({ dismissed: true }),
      reset: () => set({ currentStep: 'welcome', completedSteps: [], dismissed: false }),
      progress: () => {
        const { completedSteps } = get();
        return Math.round((completedSteps.length / (STEPS.length - 1)) * 100);
      },
    }),
    { name: 'onboarding-state' }
  )
);
