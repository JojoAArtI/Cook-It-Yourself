import type { RecipeCustomization } from '@/domain/recipes/types';

export type CookingSessionStatus = 'active' | 'finished';
export type TimerStatus = 'running' | 'paused' | 'complete';

export interface StepTimer {
  readonly stepId: string;
  readonly durationSeconds: number;
  readonly remainingSeconds: number;
  readonly status: TimerStatus;
  readonly endsAtEpochMs: number | null;
}

export interface CookingSession {
  readonly id: string;
  readonly dishId: string;
  readonly customization: RecipeCustomization;
  readonly currentStepIndex: number;
  readonly completedStepIds: readonly string[];
  readonly timer: StepTimer | null;
  readonly status: CookingSessionStatus;
  readonly startedAtEpochMs: number;
  readonly updatedAtEpochMs: number;
}

export type CookingSessionAction =
  | { readonly type: 'startTimer'; readonly stepId: string; readonly durationSeconds: number; readonly now: number }
  | { readonly type: 'pauseTimer'; readonly now: number }
  | { readonly type: 'resumeTimer'; readonly now: number }
  | { readonly type: 'addMinute'; readonly now: number }
  | { readonly type: 'tick'; readonly now: number }
  | { readonly type: 'completeStep'; readonly stepId: string; readonly stepCount: number; readonly now: number }
  | { readonly type: 'finish'; readonly now: number };
