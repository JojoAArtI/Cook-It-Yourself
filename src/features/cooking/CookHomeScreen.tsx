import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useApp } from '@/state/AppContext';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { colors, radius, shadow, spacing } from '@/ui/theme';

export function CookHomeScreen() {
  const router = useRouter();
  const { cookingSession, recipe, hydrated } = useApp();

  if (!hydrated) return <Screen><Text style={styles.loading}>Restoring your kitchen…</Text></Screen>;

  return (
    <Screen testID="cook-home-screen">
      <View style={styles.intro}><Text style={styles.eyebrow}>YOUR KITCHEN</Text><Text style={styles.title}>Cook calmly, one step at a time.</Text></View>
      {cookingSession ? (
        <View style={styles.sessionCard}>
          <View style={styles.icon}><Ionicons name={cookingSession.status === 'finished' ? 'checkmark' : 'flame-outline'} size={28} color={colors.primary} /></View>
          <Text style={styles.cardTitle}>{recipe.dish.name}</Text>
          <Text style={styles.cardMeta}>{cookingSession.status === 'finished' ? 'Finished session' : `Step ${cookingSession.currentStepIndex + 1} of ${recipe.steps.length} · progress saved locally`}</Text>
          <Button label={cookingSession.status === 'finished' ? 'View finished dish' : 'Resume cooking'} onPress={() => router.push({ pathname: '/cooking/[sessionId]', params: { sessionId: cookingSession.id } })} />
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Ionicons name="restaurant-outline" size={48} color={colors.primary} />
          <Text style={styles.cardTitle}>No active cooking session</Text>
          <Text style={styles.cardMeta}>Choose the demo dish and personalize it before you begin.</Text>
          <Button label="Find a dish" onPress={() => router.push('/')} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { gap: spacing.sm, paddingTop: spacing.sm },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1.1 },
  title: { color: colors.text, fontSize: 30, lineHeight: 37, fontWeight: '900' },
  loading: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xxl },
  sessionCard: { gap: spacing.md, padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.surface, ...shadow },
  emptyCard: { gap: spacing.lg, alignItems: 'center', padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.surface, ...shadow },
  icon: { width: 52, height: 52, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  cardTitle: { color: colors.text, fontSize: 22, fontWeight: '900', textAlign: 'center' },
  cardMeta: { color: colors.textMuted, fontSize: 15, lineHeight: 22, textAlign: 'center' },
});
