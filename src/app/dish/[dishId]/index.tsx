import { useLocalSearchParams } from 'expo-router';

import { DishDetailScreen } from '@/features/dish/DishDetailScreen';

export default function DishDetailRoute() {
  const { dishId } = useLocalSearchParams<{ dishId: string }>();
  return <DishDetailScreen dishId={dishId} />;
}
