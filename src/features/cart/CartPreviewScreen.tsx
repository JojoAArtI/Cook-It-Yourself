import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { calculateRecommendationTotal } from '@/domain/cart/recommendations';
import { formatQuantity, getPantryIngredients } from '@/domain/recipes/recipeMath';
import { useApp } from '@/state/AppContext';
import { Button } from '@/ui/Button';
import { Screen } from '@/ui/Screen';
import { Section } from '@/ui/Section';
import { formatMoney } from '@/ui/format';
import { colors, radius, spacing } from '@/ui/theme';

export function CartPreviewScreen({ dishId }: { readonly dishId: string }) {
  const {
    recipe, customization, scaledIngredients, recommendations, cart,
    commerceBusy, errorMessage, loadRecommendations, prepareCart,
  } = useApp();
  const pantryItems = getPantryIngredients(scaledIngredients, customization);

  useEffect(() => {
    if (dishId === recipe.dish.id && recommendations.length === 0 && !commerceBusy && !errorMessage) {
      void loadRecommendations();
    }
  }, [commerceBusy, dishId, errorMessage, loadRecommendations, recommendations.length, recipe.dish.id]);

  if (dishId !== recipe.dish.id) {
    return <Screen><Text style={styles.title}>Cart plan not found</Text></Screen>;
  }

  return (
    <Screen testID="cart-preview-screen">
      <View style={styles.demoBanner}>
        <Ionicons name="flask-outline" size={22} color={colors.warning} />
        <View style={styles.bannerCopy}><Text style={styles.bannerTitle}>Demo cart</Text><Text style={styles.bannerText}>Seeded products only. No live Swiggy account, order, or payment is used.</Text></View>
      </View>

      <View style={styles.intro}>
        <Text style={styles.eyebrow}>PANTRY-AWARE PLAN</Text>
        <Text style={styles.title}>Only shop for what’s missing</Text>
        <Text style={styles.subtitle}>Pack choices favor {customization.budgetMode === 'balanced' ? 'lower waste' : 'the lowest total'} for {customization.servings} servings.</Text>
      </View>

      <Section title={`Already available · ${pantryItems.length}`}>
        {pantryItems.map((item) => (
          <View key={item.ingredientId} style={styles.simpleLine}>
            <Ionicons name="checkmark-circle" size={20} color={colors.green} />
            <Text style={styles.lineName}>{item.ingredient.name}</Text>
            <Text style={styles.lineMeta}>{formatQuantity(item.scaledQuantity, item.unit)}</Text>
          </View>
        ))}
      </Section>

      <Section title={`Recommended products · ${recommendations.length}`} subtitle="Review the exact mock variant before preparing the cart.">
        {commerceBusy && recommendations.length === 0 ? <Text style={styles.loading}>Matching seeded products…</Text> : null}
        {recommendations.map((recommendation) => (
          <View key={recommendation.need.ingredientId} style={styles.productLine}>
            <View style={styles.productIcon}><Ionicons name="basket-outline" size={22} color={colors.primary} /></View>
            <View style={styles.productCopy}>
              <Text style={styles.lineName}>{recommendation.product.displayName}</Text>
              <Text style={styles.lineMeta}>{recommendation.product.brand} · {recommendation.variant.label} × {recommendation.quantity}</Text>
              <Text style={styles.reason}>{recommendation.reason}</Text>
            </View>
            <Text style={styles.price}>{formatMoney(recommendation.lineTotalPaise)}</Text>
          </View>
        ))}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        {errorMessage ? <Button label="Try seeded matches again" variant="quiet" onPress={() => void loadRecommendations()} /> : null}
      </Section>

      <View style={styles.totalCard}>
        <View><Text style={styles.totalLabel}>{cart ? 'Prepared demo cart' : 'Estimated item total'}</Text><Text style={styles.feeNote}>Demo delivery fee · ₹0</Text></View>
        <Text style={styles.total}>{formatMoney(cart?.grandTotalPaise ?? calculateRecommendationTotal(recommendations))}</Text>
      </View>

      {cart ? (
        <View style={styles.success}><Ionicons name="checkmark-circle" size={24} color={colors.green} /><Text style={styles.successText}>Demo cart prepared with {cart.lines.length} items. Nothing was ordered.</Text></View>
      ) : (
        <Button label="Prepare demo cart" loading={commerceBusy && recommendations.length > 0} disabled={recommendations.length === 0} onPress={() => void prepareCart()} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  demoBanner: { flexDirection: 'row', gap: spacing.md, backgroundColor: colors.warningSoft, padding: spacing.md, borderRadius: radius.md },
  bannerCopy: { flex: 1, gap: 2 },
  bannerTitle: { color: colors.warning, fontSize: 14, fontWeight: '900' },
  bannerText: { color: colors.textMuted, fontSize: 13, lineHeight: 18 },
  intro: { gap: spacing.sm },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '900', letterSpacing: 1 },
  title: { color: colors.text, fontSize: 28, lineHeight: 34, fontWeight: '900' },
  subtitle: { color: colors.textMuted, fontSize: 15, lineHeight: 22 },
  simpleLine: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 36 },
  lineName: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
  lineMeta: { color: colors.textMuted, fontSize: 13 },
  loading: { color: colors.textMuted, paddingVertical: spacing.lg, textAlign: 'center' },
  productLine: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  productIcon: { width: 42, height: 42, borderRadius: radius.sm, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  productCopy: { flex: 1, gap: 3 },
  reason: { color: colors.green, fontSize: 12, fontWeight: '700' },
  price: { color: colors.text, fontSize: 15, fontWeight: '800' },
  error: { color: colors.danger, fontSize: 14 },
  totalCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.lg },
  totalLabel: { color: colors.text, fontSize: 16, fontWeight: '800' },
  feeNote: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  total: { color: colors.text, fontSize: 24, fontWeight: '900' },
  success: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.greenSoft, borderRadius: radius.md, padding: spacing.lg },
  successText: { flex: 1, color: colors.green, fontSize: 14, lineHeight: 20, fontWeight: '700' },
});
