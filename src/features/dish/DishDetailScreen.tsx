import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { formatQuantity } from '@/domain/recipes/recipeMath';
import type { BudgetMode, SpiceLevel } from '@/domain/recipes/types';
import { useApp } from '@/state/AppContext';
import { Button } from '@/ui/Button';
import { ChoiceChip } from '@/ui/ChoiceChip';
import { Screen } from '@/ui/Screen';
import { Section } from '@/ui/Section';
import { colors, radius, spacing } from '@/ui/theme';

const heroImage = require('../../../assets/images/paneer-butter-masala.png');
const SERVING_OPTIONS = [2, 3, 4, 6] as const;
const SPICE_OPTIONS = ['mild', 'medium', 'hot'] as const satisfies readonly SpiceLevel[];
const BUDGET_OPTIONS = ['balanced', 'value'] as const satisfies readonly BudgetMode[];

export function DishDetailScreen({ dishId }: { readonly dishId: string }) {
  const router = useRouter();
  const {
    recipe, customization, scaledIngredients, missingIngredients,
    updateCustomization, togglePantryIngredient, startCooking,
  } = useApp();

  if (dishId !== recipe.dish.id) {
    return <Screen><Text style={styles.title}>Dish not found</Text><Button label="Back home" onPress={() => router.replace('/')} /></Screen>;
  }

  const openCooking = () => {
    const session = startCooking();
    router.push({ pathname: '/cooking/[sessionId]', params: { sessionId: session.id } });
  };

  return (
    <Screen testID="dish-detail-screen" contentStyle={styles.screenContent}>
      <Image source={heroImage} style={styles.hero} contentFit="cover" />
      <View style={styles.intro}>
        <View style={styles.badgeRow}>
          <Text style={styles.vegBadge}>● Vegetarian</Text>
          <Text style={styles.timeBadge}>Standard plan · 65 min</Text>
        </View>
        <Text style={styles.title}>{recipe.dish.name}</Text>
        <Text style={styles.description}>{recipe.dish.summary}</Text>
      </View>

      <Section title="Make it yours" subtitle="Every active choice changes the ingredient plan or product match.">
        <Text style={styles.controlLabel}>Servings</Text>
        <View style={styles.chipRow}>
          {SERVING_OPTIONS.map((servings) => (
            <ChoiceChip key={servings} label={servings.toString()} selected={customization.servings === servings} onPress={() => updateCustomization({ servings })} />
          ))}
        </View>
        <Text style={styles.controlLabel}>Spice</Text>
        <View style={styles.chipRow}>
          {SPICE_OPTIONS.map((spiceLevel) => (
            <ChoiceChip key={spiceLevel} label={spiceLevel[0]!.toUpperCase() + spiceLevel.slice(1)} selected={customization.spiceLevel === spiceLevel} onPress={() => updateCustomization({ spiceLevel })} />
          ))}
        </View>
        <Text style={styles.controlLabel}>Shopping preference</Text>
        <View style={styles.chipRow}>
          {BUDGET_OPTIONS.map((budgetMode) => (
            <ChoiceChip key={budgetMode} label={budgetMode === 'balanced' ? 'Low waste' : 'Lowest total'} selected={customization.budgetMode === budgetMode} onPress={() => updateCustomization({ budgetMode })} />
          ))}
        </View>
        <View style={styles.lockedRow}>
          <Ionicons name="lock-closed-outline" size={17} color={colors.textMuted} />
          <Text style={styles.lockedText}>This seed supports the vegetarian, standard-time recipe only.</Text>
        </View>
      </Section>

      <Section title="What’s already in your kitchen?" subtitle="Tap an eligible ingredient to keep it out of the demo cart.">
        <View style={styles.pantryList}>
          {scaledIngredients.map((item) => {
            const selected = customization.pantryIngredientIds.includes(item.ingredientId);
            return (
              <Pressable
                key={item.ingredientId}
                disabled={!item.pantryEligible}
                onPress={() => togglePantryIngredient(item.ingredientId)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected, disabled: !item.pantryEligible }}
                style={[styles.pantryRow, !item.pantryEligible && styles.requiredRow]}
              >
                <Ionicons name={selected ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={selected ? colors.green : colors.border} />
                <View style={styles.pantryCopy}>
                  <Text style={styles.ingredientName}>{item.ingredient.name}</Text>
                  <Text style={styles.quantity}>{formatQuantity(item.scaledQuantity, item.unit)}{item.note ? ` · ${item.note}` : ''}</Text>
                </View>
                {!item.pantryEligible ? <Text style={styles.requiredText}>Shop</Text> : null}
              </Pressable>
            );
          })}
        </View>
      </Section>

      <View style={styles.summaryBar}>
        <Text style={styles.summaryNumber}>{missingIngredients.length}</Text>
        <View style={styles.summaryCopy}><Text style={styles.summaryTitle}>ingredients missing</Text><Text style={styles.summarySubtitle}>from your current pantry check</Text></View>
      </View>

      <Button label="Review missing ingredients" onPress={() => router.push({ pathname: '/dish/[dishId]/cart', params: { dishId } })} />
      <Button label="Start cooking with what I have" variant="secondary" onPress={openCooking} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screenContent: { paddingTop: 0 },
  hero: { marginHorizontal: -spacing.lg, width: undefined, aspectRatio: 4 / 3 },
  intro: { gap: spacing.sm },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  vegBadge: { color: colors.green, backgroundColor: colors.greenSoft, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.pill, fontSize: 12, fontWeight: '700' },
  timeBadge: { color: colors.textMuted, backgroundColor: colors.surfaceMuted, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.pill, fontSize: 12, fontWeight: '700' },
  title: { color: colors.text, fontSize: 30, fontWeight: '900' },
  description: { color: colors.textMuted, fontSize: 16, lineHeight: 24 },
  controlLabel: { color: colors.text, fontSize: 14, fontWeight: '800', marginTop: spacing.xs },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  lockedRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center', backgroundColor: colors.surfaceMuted, padding: spacing.md, borderRadius: radius.sm },
  lockedText: { flex: 1, color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  pantryList: { gap: spacing.xs },
  pantryRow: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: spacing.sm },
  requiredRow: { opacity: 0.78 },
  pantryCopy: { flex: 1, gap: 2 },
  ingredientName: { color: colors.text, fontSize: 15, fontWeight: '700' },
  quantity: { color: colors.textMuted, fontSize: 13 },
  requiredText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  summaryBar: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.md, backgroundColor: colors.primarySoft },
  summaryNumber: { color: colors.primary, fontSize: 32, fontWeight: '900' },
  summaryCopy: { gap: 2 },
  summaryTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  summarySubtitle: { color: colors.textMuted, fontSize: 13 },
});
