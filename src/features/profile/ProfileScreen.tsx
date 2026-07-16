import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useApp } from '@/state/AppContext';
import { Screen } from '@/ui/Screen';
import { Section } from '@/ui/Section';
import { colors, radius, spacing } from '@/ui/theme';

export function ProfileScreen() {
  const { customization } = useApp();
  return (
    <Screen testID="profile-screen">
      <View style={styles.intro}><Text style={styles.eyebrow}>PROFILE</Text><Text style={styles.title}>Your demo preferences</Text><Text style={styles.subtitle}>Everything here stays on this device. No account or real personal data is used.</Text></View>
      <View style={styles.demoCard}>
        <View style={styles.icon}><Ionicons name="flask-outline" size={27} color={colors.primary} /></View>
        <View style={styles.demoCopy}><Text style={styles.demoTitle}>Demo Mode</Text><Text style={styles.demoText}>Mock products · offline recipe · local cooking progress</Text></View>
      </View>
      <Section title="Current defaults">
        <Preference label="Servings" value={customization.servings.toString()} />
        <Preference label="Spice" value={customization.spiceLevel} />
        <Preference label="Shopping" value={customization.budgetMode === 'balanced' ? 'Low waste' : 'Lowest total'} />
        <Preference label="Diet" value="Vegetarian" />
      </Section>
      <Section title="Privacy by design" subtitle="The foundation stores only one active cooking session. It has no authentication tokens, addresses, payment details, or analytics." />
    </Screen>
  );
}

function Preference({ label, value }: { readonly label: string; readonly value: string }) {
  return <View style={styles.preference}><Text style={styles.preferenceLabel}>{label}</Text><Text style={styles.preferenceValue}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  intro: { gap: spacing.sm, paddingTop: spacing.sm },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1.1 },
  title: { color: colors.text, fontSize: 30, fontWeight: '900' },
  subtitle: { color: colors.textMuted, fontSize: 15, lineHeight: 22 },
  demoCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.md, backgroundColor: colors.primarySoft },
  icon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  demoCopy: { flex: 1, gap: 3 },
  demoTitle: { color: colors.primary, fontSize: 17, fontWeight: '900' },
  demoText: { color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  preference: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  preferenceLabel: { color: colors.textMuted, fontSize: 14 },
  preferenceValue: { color: colors.text, fontSize: 14, fontWeight: '800', textTransform: 'capitalize' },
});
