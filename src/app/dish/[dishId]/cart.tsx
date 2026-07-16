import { useLocalSearchParams } from 'expo-router';

import { CartPreviewScreen } from '@/features/cart/CartPreviewScreen';

export default function CartPreviewRoute() {
  const { dishId } = useLocalSearchParams<{ dishId: string }>();
  return <CartPreviewScreen dishId={dishId} />;
}
