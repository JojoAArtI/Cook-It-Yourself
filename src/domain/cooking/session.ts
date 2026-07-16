import type {
  CookingSession,
  CookingSessionAction,
  StepTimer,
} from '@/domain/cooking/types';
import type { RecipeCustomization } from '@/domain/recipes/types';

const ONE_MINUTE_SECONDS = 60;

export function createCookingSession(input: {
  readonly id: string;
  readonly dishId: string;
  readonly customization: RecipeCustomization;
  readonly now: number;
}): CookingSession {
  return {
    id: input.id,
    dishId: input.dishId,
    customization: input.customization,
    currentStepIndex: 0,
    completedStepIds: [],
    timer: null,
    status: 'active',
    startedAtEpochMs: input.now,
    updatedAtEpochMs: input.now,
  };
}

export function resolveTimer(timer: StepTimer, now: number): StepTimer {
  if (timer.status !== 'running' || timer.endsAtEpochMs === null) {
    return timer;
  }
  const remainingSeconds = Math.max(0, Math.ceil((timer.endsAtEpochMs - now) / 1000));
  return remainingSeconds === 0
    ? { ...timer, remainingSeconds: 0, status: 'complete', endsAtEpochMs: null }
    : { ...timer, remainingSeconds };
}

export function cookingSessionReducer(
  session: CookingSession,
  action: CookingSessionAction,
): CookingSession {
  switch (action.type) {
    case 'startTimer': {
      if (session.timer && session.timer.status !== 'complete' && session.timer.stepId !== action.stepId) {
        throw new Error('Finish or pause the active step timer before starting another timer.');
      }
      return {
        ...session,
        timer: {
          stepId: action.stepId,
          durationSeconds: action.durationSeconds,
          remainingSeconds: action.durationSeconds,
          status: 'running',
          endsAtEpochMs: action.now + action.durationSeconds * 1000,
        },
        updatedAtEpochMs: action.now,
      };
    }
    case 'pauseTimer': {
      if (!session.timer || session.timer.status !== 'running') return session;
      const resolved = resolveTimer(session.timer, action.now);
      return {
        ...session,
        timer: resolved.status === 'complete'
          ? resolved
          : { ...resolved, status: 'paused', endsAtEpochMs: null },
        updatedAtEpochMs: action.now,
      };
    }
    case 'resumeTimer': {
      if (!session.timer || session.timer.status !== 'paused') return session;
      return {
        ...session,
        timer: {
          ...session.timer,
          status: 'running',
          endsAtEpochMs: action.now + session.timer.remainingSeconds * 1000,
        },
        updatedAtEpochMs: action.now,
      };
    }
    case 'addMinute': {
      if (!session.timer) return session;
      const timer = resolveTimer(session.timer, action.now);
      const remainingSeconds = timer.remainingSeconds + ONE_MINUTE_SECONDS;
      return {
        ...session,
        timer: {
          ...timer,
          remainingSeconds,
          status: timer.status === 'complete' ? 'paused' : timer.status,
          endsAtEpochMs: timer.status === 'running'
            ? action.now + remainingSeconds * 1000
            : null,
        },
        updatedAtEpochMs: action.now,
      };
    }
    case 'tick': {
      if (!session.timer || session.timer.status !== 'running') return session;
      return { ...session, timer: resolveTimer(session.timer, action.now), updatedAtEpochMs: action.now };
    }
    case 'completeStep': {
      const completed = new Set(session.completedStepIds);
      completed.add(action.stepId);
      const isLastStep = session.currentStepIndex >= action.stepCount - 1;
      return {
        ...session,
        completedStepIds: [...completed],
        currentStepIndex: isLastStep ? session.currentStepIndex : session.currentStepIndex + 1,
        timer: null,
        status: isLastStep ? 'finished' : session.status,
        updatedAtEpochMs: action.now,
      };
    }
    case 'finish':
      return { ...session, status: 'finished', timer: null, updatedAtEpochMs: action.now };
  }
}

export function formatTimer(seconds: number): string {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
}
