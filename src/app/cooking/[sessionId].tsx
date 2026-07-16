import { useLocalSearchParams } from 'expo-router';

import { CookingModeScreen } from '@/features/cooking/CookingModeScreen';

export default function CookingModeRoute() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  return <CookingModeScreen sessionId={sessionId} />;
}
