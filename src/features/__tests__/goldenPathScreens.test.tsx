import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { createCookingSession } from '@/domain/cooking/session';
import { CartPreviewScreen } from '@/features/cart/CartPreviewScreen';
import { CookingModeScreen } from '@/features/cooking/CookingModeScreen';
import { DishDetailScreen } from '@/features/dish/DishDetailScreen';
import { HomeScreen } from '@/features/home/HomeScreen';
import { defaultRecipeCustomization, paneerButterMasalaRecipe } from '@/fixtures/paneerButterMasala';
import { AppProvider } from '@/state/AppContext';
import type { SessionStorage } from '@/state/sessionStorage';

const mockPush = jest.fn();
const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace, back: jest.fn() }),
}));

function memoryStorage(session: Awaited<ReturnType<SessionStorage['load']>> = null): SessionStorage {
  let current = session;
  return {
    load: jest.fn(async () => current),
    save: jest.fn(async (next) => { current = next; }),
    clear: jest.fn(async () => { current = null; }),
  };
}

function renderWithApp(ui: React.ReactElement, storage = memoryStorage()) {
  return render(<AppProvider storage={storage}>{ui}</AppProvider>);
}

describe('golden path screens', () => {
  beforeEach(() => { mockPush.mockClear(); mockReplace.mockClear(); });

  it('opens dish detail from Home', async () => {
    const storage = memoryStorage();
    renderWithApp(<HomeScreen />, storage);
    await waitFor(() => expect(storage.clear).toHaveBeenCalled());
    fireEvent.press(screen.getByLabelText(`Open ${paneerButterMasalaRecipe.dish.name}`));
    expect(mockPush).toHaveBeenCalledWith({ pathname: '/dish/[dishId]', params: { dishId: paneerButterMasalaRecipe.dish.id } });
  });

  it('updates scaled ingredients and pantry state on Dish Detail', async () => {
    const storage = memoryStorage();
    renderWithApp(<DishDetailScreen dishId={paneerButterMasalaRecipe.dish.id} />, storage);
    await waitFor(() => expect(storage.clear).toHaveBeenCalled());
    fireEvent.press(screen.getByText('2'));
    expect(screen.getByText(/200 g · cut into 2 cm cubes/)).toBeOnTheScreen();
    fireEvent.press(screen.getByText('Ripe tomatoes'));
    expect(screen.getByText('9')).toBeOnTheScreen();
  });

  it('loads product matches and prepares a clearly labelled demo cart', async () => {
    renderWithApp(<CartPreviewScreen dishId={paneerButterMasalaRecipe.dish.id} />);
    expect(await screen.findByText('Fresh Malai Paneer')).toBeOnTheScreen();
    fireEvent.press(screen.getByText('Prepare demo cart'));
    expect(await screen.findByText(/Demo cart prepared with/)).toBeOnTheScreen();
  });

  it('restores cooking progress, starts a timer, and advances a step', async () => {
    const session = createCookingSession({
      id: 'session_test', dishId: paneerButterMasalaRecipe.dish.id,
      customization: defaultRecipeCustomization, now: Date.now(),
    });
    renderWithApp(<CookingModeScreen sessionId={session.id} />, memoryStorage(session));
    await waitFor(() => expect(screen.getByText('Prep the base')).toBeOnTheScreen());
    fireEvent.press(screen.getByText('Mark step complete'));
    expect(await screen.findByText('Soften the aromatics')).toBeOnTheScreen();
    fireEvent.press(screen.getByText('Start 8 minute timer'));
    expect(screen.getByText('08:00')).toBeOnTheScreen();
  });
});
