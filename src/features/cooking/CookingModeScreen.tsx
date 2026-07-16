import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { formatTimer } from '@/domain/cooking/session';
import type { CookingStep } from '@/domain/recipes/types';
import { useApp } from '@/state/AppContext';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { colors, radius, shadow, spacing } from '@/ui/theme';

export function CookingModeScreen({ sessionId }: { readonly sessionId: string }) {
  const router = useRouter();
  const { recipe, cookingSession, updateCooking, clearCookingSession } = useApp();

  useEffect(() => {
    if (cookingSession?.timer?.status !== 'running') return;
    const interval = setInterval(() => updateCooking({ type: 'tick', now: Date.now() }), 1000);
    return () => clearInterval(interval);
  }, [cookingSession?.timer?.status, updateCooking]);

  if (!cookingSession || cookingSession.id !== sessionId) {
    return (
      <Screen edges={['top', 'bottom']}>
        <View style={styles.empty}>
          <Ionicons name="restaurant-outline" size={44} color={colors.primary} />
          <Text style={styles.finishedTitle}>This cooking session isn’t available.</Text>
          <Button label="Back to Cook" onPress={() => router.replace('/cook')} />
        </View>
      </Screen>
    );
  }

  if (cookingSession.status === 'finished') {
    return (
      <Screen testID="cooking-finished-screen" edges={['top', 'bottom']}>
        <View style={styles.finishedCard}>
          <View style={styles.doneIcon}><Ionicons name="checkmark" size={42} color={colors.surface} /></View>
          <Text style={styles.finishedTitle}>Dinner is ready.</Text>
          <Text style={styles.finishedSubtitle}>You finished {recipe.dish.name}. Take a breath, plate it up, and enjoy.</Text>
          <Button label="Cook this again" onPress={() => router.replace({ pathname: '/dish/[dishId]', params: { dishId: recipe.dish.id } })} />
          <Button label="Clear session" variant="secondary" onPress={() => void clearCookingSession().then(() => router.replace('/'))} />
        </View>
      </Screen>
    );
  }

  const step: CookingStep | undefined = recipe.steps[cookingSession.currentStepIndex];
  if (!step) return null;
  const timer = cookingSession.timer?.stepId === step.id ? cookingSession.timer : null;
  const progress = ((cookingSession.currentStepIndex + 1) / recipe.steps.length) * 100;

  return (
    <Screen testID="cooking-mode-screen" edges={['top', 'bottom']}>
      <Pressable accessibilityRole="button" accessibilityLabel="Exit cooking mode" onPress={() => router.back()} style={styles.exitButton}>
        <Ionicons name="chevron-down" size={20} color={colors.textMuted} />
        <Text style={styles.exitText}>Save and exit</Text>
      </Pressable>
      <View style={styles.topRow}>
        <View><Text style={styles.eyebrow}>COOKING MODE</Text><Text style={styles.dishName}>{recipe.dish.name}</Text></View>
        <Text style={styles.stepCount}>{cookingSession.currentStepIndex + 1}/{recipe.steps.length}</Text>
      </View>
      <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>

      <View style={styles.stepCard}>
        <Text style={styles.stepLabel}>STEP {cookingSession.currentStepIndex + 1}</Text>
        <Text style={styles.stepTitle}>{step.title}</Text>
        <Text style={styles.instruction}>{step.instruction}</Text>

        <View style={styles.chipRow}>
          <View style={styles.infoChip}><Ionicons name="time-outline" size={16} color={colors.textMuted} /><Text style={styles.infoChipText}>About {step.expectedMinutes} min</Text></View>
          {step.equipment.map((item) => <View key={item} style={styles.infoChip}><Ionicons name="build-outline" size={15} color={colors.textMuted} /><Text style={styles.infoChipText}>{item}</Text></View>)}
        </View>

        <View style={styles.cueCard}>
          <Text style={styles.cueLabel}>WHAT TO LOOK FOR</Text>
          <Text style={styles.cueText}>{step.visualCue}</Text>
        </View>
        <View style={styles.rescueCard}>
          <Ionicons name="help-buoy-outline" size={20} color={colors.warning} />
          <Text style={styles.rescueText}>{step.rescueTip}</Text>
        </View>
      </View>

      {step.timerSeconds ? (
        <View style={styles.timerCard}>
          <Text style={styles.timerLabel}>{timer?.status === 'complete' ? 'TIMER COMPLETE' : 'STEP TIMER'}</Text>
          <Text style={styles.timerValue}>{formatTimer(timer?.remainingSeconds ?? step.timerSeconds)}</Text>
          {!timer ? <Button label={`Start ${step.expectedMinutes} minute timer`} onPress={() => updateCooking({ type: 'startTimer', stepId: step.id, durationSeconds: step.timerSeconds!, now: Date.now() })} /> : null}
          {timer?.status === 'running' ? <Button label="Pause timer" variant="secondary" onPress={() => updateCooking({ type: 'pauseTimer', now: Date.now() })} /> : null}
          {timer?.status === 'paused' ? <Button label="Resume timer" variant="secondary" onPress={() => updateCooking({ type: 'resumeTimer', now: Date.now() })} /> : null}
          {timer ? <Button label="Add 1 minute" variant="quiet" onPress={() => updateCooking({ type: 'addMinute', now: Date.now() })} /> : null}
        </View>
      ) : null}

      <Button
        label={cookingSession.currentStepIndex === recipe.steps.length - 1 ? 'Finish dish' : 'Mark step complete'}
        onPress={() => updateCooking({ type: 'completeStep', stepId: step.id, stepCount: recipe.steps.length, now: Date.now() })}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  exitButton: { alignSelf: 'flex-start', minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  exitText: { color: colors.textMuted, fontSize: 14, fontWeight: '700' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1.2 },
  dishName: { color: colors.text, fontSize: 17, fontWeight: '800', marginTop: 3 },
  stepCount: { color: colors.textMuted, fontSize: 16, fontWeight: '800' },
  progressTrack: { height: 7, borderRadius: radius.pill, backgroundColor: colors.border, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.primary },
  stepCard: { gap: spacing.lg, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.xl, ...shadow },
  stepLabel: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1 },
  stepTitle: { color: colors.text, fontSize: 30, lineHeight: 35, fontWeight: '900' },
  instruction: { color: colors.text, fontSize: 18, lineHeight: 29 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  infoChip: { flexDirection: 'row', gap: spacing.xs, alignItems: 'center', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.pill, backgroundColor: colors.surfaceMuted },
  infoChipText: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  cueCard: { gap: spacing.xs, padding: spacing.md, borderLeftWidth: 4, borderLeftColor: colors.green, backgroundColor: colors.greenSoft, borderRadius: radius.sm },
  cueLabel: { color: colors.green, fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  cueText: { color: colors.text, fontSize: 14, lineHeight: 21 },
  rescueCard: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.warningSoft, borderRadius: radius.sm },
  rescueText: { flex: 1, color: colors.textMuted, fontSize: 13, lineHeight: 19 },
  timerCard: { alignItems: 'stretch', gap: spacing.md, backgroundColor: colors.text, borderRadius: radius.lg, padding: spacing.xl },
  timerLabel: { color: colors.primarySoft, fontSize: 12, fontWeight: '900', letterSpacing: 1, textAlign: 'center' },
  timerValue: { color: colors.surface, fontSize: 58, fontWeight: '900', fontVariant: ['tabular-nums'], textAlign: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  finishedCard: { alignItems: 'center', gap: spacing.lg, paddingVertical: spacing.xxl },
  doneIcon: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.green },
  finishedTitle: { color: colors.text, fontSize: 28, fontWeight: '900', textAlign: 'center' },
  finishedSubtitle: { color: colors.textMuted, fontSize: 16, lineHeight: 24, textAlign: 'center' },
});
