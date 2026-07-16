import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useApp } from '@/state/AppContext';
import { Screen } from '@/ui/Screen';
import { colors, radius, shadow, spacing } from '@/ui/theme';
import { formatMoney } from '@/ui/format';

const heroImage = require('../../../assets/images/paneer-butter-masala.png');

export function HomeScreen() {
  const router = useRouter();
  const { recipe } = useApp();
  const { dish } = recipe;

  return (
    <Screen testID="home-screen">
      <View style={styles.heroCopy}>
        <View style={styles.eyebrowRow}>
          <Text style={styles.eyebrow}>CIY · DEMO MODE</Text>
          <View style={styles.offlineBadge}><Text style={styles.offlineText}>Works offline</Text></View>
        </View>
        <Text style={styles.title}>What would you like to cook?</Text>
        <Text style={styles.subtitle}>Choose a dish. We’ll shape the plan, shop only for what’s missing, and stay with you at the stove.</Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Tonight’s golden path</Text>
        <Text style={styles.sectionMeta}>Curated for a reliable demo</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open ${dish.name}`}
        onPress={() => router.push({ pathname: '/dish/[dishId]', params: { dishId: dish.id } })}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <Image source={heroImage} style={styles.image} contentFit="cover" transition={150} />
        <View style={styles.cardBody}>
          <View style={styles.tagRow}>
            {dish.tags.slice(0, 2).map((tag) => <Text key={tag} style={styles.tag}>{tag}</Text>)}
          </View>
          <Text style={styles.dishName}>{dish.name}</Text>
          <Text style={styles.summary}>{dish.summary}</Text>
          <View style={styles.metadata}>
            <View style={styles.metaItem}><Ionicons name="time-outline" size={17} color={colors.textMuted} /><Text style={styles.metaText}>{dish.estimatedPrepMinutes + dish.estimatedCookMinutes} min</Text></View>
            <View style={styles.metaItem}><Ionicons name="restaurant-outline" size={17} color={colors.textMuted} /><Text style={styles.metaText}>{dish.difficulty}</Text></View>
            <View style={styles.metaItem}><Ionicons name="wallet-outline" size={17} color={colors.textMuted} /><Text style={styles.metaText}>{formatMoney(dish.estimatedCostPerServingPaise)}/serving</Text></View>
          </View>
          <View style={styles.openRow}>
            <Text style={styles.openText}>Personalize this dish</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          </View>
        </View>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroCopy: { gap: spacing.sm, paddingTop: spacing.sm },
  eyebrowRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1.2 },
  offlineBadge: { backgroundColor: colors.greenSoft, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.pill },
  offlineText: { color: colors.green, fontSize: 12, fontWeight: '700' },
  title: { color: colors.text, fontSize: 34, lineHeight: 40, fontWeight: '900' },
  subtitle: { color: colors.textMuted, fontSize: 16, lineHeight: 24 },
  sectionHeading: { gap: 2, marginTop: spacing.sm },
  sectionTitle: { color: colors.text, fontSize: 21, fontWeight: '800' },
  sectionMeta: { color: colors.textMuted, fontSize: 13 },
  card: { overflow: 'hidden', borderRadius: radius.lg, backgroundColor: colors.surface, ...shadow },
  pressed: { opacity: 0.9, transform: [{ scale: 0.995 }] },
  image: { width: '100%', aspectRatio: 4 / 3 },
  cardBody: { padding: spacing.lg, gap: spacing.sm },
  tagRow: { flexDirection: 'row', gap: spacing.sm },
  tag: { color: colors.green, backgroundColor: colors.greenSoft, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, fontSize: 12, fontWeight: '700' },
  dishName: { color: colors.text, fontSize: 25, fontWeight: '900' },
  summary: { color: colors.textMuted, fontSize: 15, lineHeight: 22 },
  metadata: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, paddingVertical: spacing.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  metaText: { color: colors.textMuted, fontSize: 13, textTransform: 'capitalize' },
  openRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
  openText: { color: colors.primary, fontSize: 15, fontWeight: '800' },
});
