import { cookingSessionReducer, createCookingSession, formatTimer, resolveTimer } from '@/domain/cooking/session';
import { defaultRecipeCustomization } from '@/fixtures/paneerButterMasala';

const START = 1_000_000;

describe('cooking session', () => {
  it('starts, pauses, resumes, extends, and expires a timer using timestamps', () => {
    let session = createCookingSession({ id: 'session', dishId: 'dish', customization: defaultRecipeCustomization, now: START });
    session = cookingSessionReducer(session, { type: 'startTimer', stepId: 'step_1', durationSeconds: 120, now: START });
    session = cookingSessionReducer(session, { type: 'pauseTimer', now: START + 30_000 });
    expect(session.timer?.remainingSeconds).toBe(90);
    session = cookingSessionReducer(session, { type: 'addMinute', now: START + 30_000 });
    expect(session.timer?.remainingSeconds).toBe(150);
    session = cookingSessionReducer(session, { type: 'resumeTimer', now: START + 40_000 });
    expect(resolveTimer(session.timer!, START + 190_000).status).toBe('complete');
  });

  it('enforces one active timer and advances step progress', () => {
    let session = createCookingSession({ id: 'session', dishId: 'dish', customization: defaultRecipeCustomization, now: START });
    session = cookingSessionReducer(session, { type: 'startTimer', stepId: 'step_1', durationSeconds: 60, now: START });
    expect(() => cookingSessionReducer(session, { type: 'startTimer', stepId: 'step_2', durationSeconds: 60, now: START })).toThrow('active step timer');
    session = cookingSessionReducer(session, { type: 'completeStep', stepId: 'step_1', stepCount: 2, now: START + 1 });
    expect(session.currentStepIndex).toBe(1);
    expect(session.completedStepIds).toContain('step_1');
    session = cookingSessionReducer(session, { type: 'completeStep', stepId: 'step_2', stepCount: 2, now: START + 2 });
    expect(session.status).toBe('finished');
  });

  it('formats a timer consistently', () => {
    expect(formatTimer(65)).toBe('01:05');
    expect(formatTimer(-1)).toBe('00:00');
  });
});
